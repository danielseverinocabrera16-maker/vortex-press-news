require('dotenv').config();
const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
const NEWSDATA_BASE_URL = 'https://newsdata.io/api/1/latest';
const CACHE_TTL_MS = 15 * 60 * 1000;

const serverCache = new Map();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function getCachedValue(key) {
  const entry = serverCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    serverCache.delete(key);
    return null;
  }
  return entry.data;
}

function setCachedValue(key, data, ttlMs = CACHE_TTL_MS) {
  serverCache.set(key, {
    data,
    expiresAt: Date.now() + ttlMs
  });
}

function getFriendlyErrorMessage(status, lang = 'es') {
  const messages = {
    es: {
      401: 'Clave de API no autorizada. Verifica NEWSDATA_API_KEY en tu entorno.',
      403: 'Acceso denegado por NewsData.io o filtro no disponible en el plan actual.',
      422: 'Parámetros de consulta inválidos para NewsData.io.',
      429: 'Límite de peticiones alcanzado en NewsData.io. Se usará caché o modo demo.',
      504: 'La consulta externa tardó demasiado en responder.',
      default: 'No se pudieron obtener las noticias en este momento.'
    },
    en: {
      401: 'Unauthorized API key. Check NEWSDATA_API_KEY in your environment.',
      403: 'Access denied by the news API or filter restricted on current plan.',
      422: 'Invalid query parameters for NewsData.io.',
      429: 'NewsData.io rate limit reached. Falling back to cache or demo mode.',
      504: 'Upstream request timed out.',
      default: 'Unable to load news articles right now.'
    },
    fr: {
      401: 'Clé API non autorisée. Vérifiez NEWSDATA_API_KEY dans votre environnement.',
      403: 'Accès refusé par NewsData.io ou filtre non autorisé.',
      422: 'Paramètres de requête invalides pour NewsData.io.',
      429: 'Limite de requêtes NewsData.io atteinte. Repli sur cache ou mode démo.',
      504: 'Délai d’attente dépassé lors de la requête externe.',
      default: 'Impossible de charger les actualités pour le moment.'
    }
  };
  const dict = messages[lang] || messages.es;
  return dict[status] || dict.default;
}

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    service: 'VORTEX PRESS Local Server',
    hasApiKey: Boolean(process.env.NEWSDATA_API_KEY && process.env.NEWSDATA_API_KEY.trim()),
    timestamp: new Date().toISOString()
  });
});

app.get('/api/news', async (req, res) => {
  const apiKey = (process.env.NEWSDATA_API_KEY || '').trim();
  const lang = ['es', 'en', 'fr'].includes(req.query.uiLang) ? req.query.uiLang : 'es';

  if (!apiKey) {
    return res.status(200).json({
      demoMode: true,
      results: [],
      nextPage: null,
      message: getFriendlyErrorMessage(401, lang)
    });
  }

  const params = new URLSearchParams({ apikey: apiKey });
  const allowedKeys = ['category', 'q', 'country', 'language', 'image', 'page'];

  for (const key of allowedKeys) {
    const val = req.query[key];
    if (typeof val === 'string' && val.trim() !== '' && val.trim().toLowerCase() !== 'all') {
      params.set(key, val.trim());
    }
  }

  const cacheKey = `news:${params.toString().replace(/apikey=[^&]+/, 'apikey=MASKED')}`;
  const cached = getCachedValue(cacheKey);
  if (cached) {
    return res.status(200).json({ ...cached, cached: true });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(`${NEWSDATA_BASE_URL}?${params.toString()}`, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) VortexPress/1.0'
      }
    });

    clearTimeout(timeoutId);
    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      return res.status(response.status).json({
        error: true,
        status: response.status,
        message: payload?.results?.message || getFriendlyErrorMessage(response.status, lang)
      });
    }

    const normalized = {
      status: payload.status || 'ok',
      totalResults: payload.totalResults || 0,
      results: Array.isArray(payload.results) ? payload.results : [],
      nextPage: payload.nextPage || null,
      demoMode: false,
      cached: false
    };

    setCachedValue(cacheKey, normalized);
    return res.status(200).json(normalized);
  } catch (err) {
    clearTimeout(timeoutId);
    const isTimeout = err && err.name === 'AbortError';
    const status = isTimeout ? 504 : 500;
    return res.status(status).json({
      error: true,
      status,
      message: getFriendlyErrorMessage(status, lang)
    });
  }
});

function extractArticleFromHtml(html, targetUrl) {
  const cleanHtml = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<header[\s\S]*?<\/header>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<aside[\s\S]*?<\/aside>/gi, ' ');

  const authorMatch =
    cleanHtml.match(/<meta[^>]+name=["']author["'][^>]+content=["']([^"']+)["']/i) ||
    cleanHtml.match(/class=["'][^"']*author[^"']*["'][^>]*>([^<]{3,80})</i);

  const author = authorMatch && authorMatch[1]
    ? authorMatch[1].replace(/<[^>]+>/g, '').trim()
    : null;

  const paragraphMatches = [...cleanHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)];
  const paragraphs = [];
  const seen = new Set();

  for (const m of paragraphMatches) {
    const text = m[1]
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/&laquo;|&raquo;/gi, '"')
      .replace(/\s+/g, ' ')
      .trim();

    const lower = text.toLowerCase();
    const isNoise =
      lower.includes('cookie') ||
      lower.includes('suscríbete') ||
      lower.includes('subscribe') ||
      lower.includes('política de privacidad') ||
      lower.includes('privacy policy') ||
      lower.includes('all rights reserved');

    if (text.length >= 60 && !isNoise && !seen.has(text)) {
      seen.add(text);
      paragraphs.push(text);
    }
    if (paragraphs.length >= 18) break;
  }

  return {
    url: targetUrl,
    author,
    paragraphs,
    wordCount: paragraphs.join(' ').split(/\s+/).filter(Boolean).length
  };
}

app.get('/api/article-full', async (req, res) => {
  const rawUrl = (req.query.url || '').trim();
  if (!rawUrl) {
    return res.status(400).json({ error: true, message: 'URL requerida.' });
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(rawUrl);
    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      throw new Error('Protocolo inválido');
    }
  } catch {
    return res.status(400).json({ error: true, message: 'URL inválida.' });
  }

  const cacheKey = `article:${parsedUrl.toString()}`;
  const cached = getCachedValue(cacheKey);
  if (cached) {
    return res.status(200).json({ ...cached, cached: true });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 9000);

  try {
    const response = await fetch(parsedUrl.toString(), {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
      }
    });

    clearTimeout(timeoutId);
    if (!response.ok) {
      return res.status(502).json({
        error: true,
        message: 'No se pudo acceder al artículo original desde el servidor.'
      });
    }

    const html = await response.text();
    const extracted = extractArticleFromHtml(html, parsedUrl.toString());
    setCachedValue(cacheKey, extracted, 15 * 60 * 1000);

    return res.status(200).json({ ...extracted, cached: false });
  } catch {
    clearTimeout(timeoutId);
    return res.status(504).json({
      error: true,
      message: 'Tiempo agotado o bloqueo al extraer el artículo completo.'
    });
  }
});

app.get(/(.*)/, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`VORTEX PRESS ejecutándose en http://localhost:${PORT}`);
});