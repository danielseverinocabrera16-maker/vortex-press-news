const NEWSDATA_BASE_URL = 'https://newsdata.io/api/1/latest';

function getFriendlyErrorMessage(status, lang = 'es') {
  const messages = {
    es: {
      401: 'Clave de API no autorizada. Verifica NEWSDATA_API_KEY en Vercel.',
      403: 'Acceso denegado por NewsData.io o filtro no permitido.',
      422: 'Parámetros de consulta inválidos para NewsData.io.',
      429: 'Límite de peticiones alcanzado en NewsData.io.',
      504: 'La consulta a NewsData.io superó el tiempo de espera.',
      default: 'Error al consultar las noticias en el servidor.'
    },
    en: {
      401: 'Unauthorized API key. Check NEWSDATA_API_KEY in Vercel.',
      403: 'Access denied by NewsData.io or filter not allowed.',
      422: 'Invalid query parameters for NewsData.io.',
      429: 'NewsData.io rate limit reached.',
      504: 'Upstream NewsData.io request timed out.',
      default: 'Server error while fetching news.'
    },
    fr: {
      401: 'Clé API non autorisée. Vérifiez NEWSDATA_API_KEY sur Vercel.',
      403: 'Accès refusé par NewsData.io ou filtre non autorisé.',
      422: 'Paramètres de requête invalides pour NewsData.io.',
      429: 'Limite de requêtes NewsData.io atteinte.',
      504: 'Délai dépassé lors de la requête vers NewsData.io.',
      default: 'Erreur serveur lors de la récupération des actualités.'
    }
  };
  const dict = messages[lang] || messages.es;
  return dict[status] || dict.default;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: true, message: 'Method not allowed' });
  }

  const query = req.query || {};
  const lang = ['es', 'en', 'fr'].includes(query.uiLang) ? query.uiLang : 'es';
  const apiKey = (process.env.NEWSDATA_API_KEY || '').trim();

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
    const val = query[key];
    if (typeof val === 'string' && val.trim() !== '' && val.trim().toLowerCase() !== 'all') {
      params.set(key, val.trim());
    }
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(`${NEWSDATA_BASE_URL}?${params.toString()}`, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) VortexPress-Vercel/1.0'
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

    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300');
    return res.status(200).json({
      status: payload.status || 'ok',
      totalResults: payload.totalResults || 0,
      results: Array.isArray(payload.results) ? payload.results : [],
      nextPage: payload.nextPage || null,
      demoMode: false
    });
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
};