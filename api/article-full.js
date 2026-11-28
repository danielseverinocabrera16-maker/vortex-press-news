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

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: true, message: 'Method not allowed' });
  }

  const rawUrl = ((req.query && req.query.url) || '').trim();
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
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=300');
    return res.status(200).json(extracted);
  } catch {
    clearTimeout(timeoutId);
    return res.status(504).json({
      error: true,
      message: 'Tiempo agotado o bloqueo al extraer el artículo completo.'
    });
  }
};