class NewsCacheManager {
  constructor(options = {}) {
    this.pageSize = options.pageSize || 16;
    this.ttlMs = options.ttlMs || 15 * 60 * 1000;
    this.storagePrefix = 'vortex_news_cache_v1:';
    this.memoryStore = new Map();
  }

  static truncateToWords(text, maxWords = 20) {
    if (!text || typeof text !== 'string') return '';
    const clean = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    const words = clean.split(' ');
    if (words.length <= maxWords) return clean;
    return `${words.slice(0, maxWords).join(' ')}...`;
  }

  buildFilterKey(filters) {
    const normalized = {
      category: filters.category || 'top',
      q: (filters.q || '').trim().toLowerCase(),
      country: filters.country || 'all',
      language: filters.language || 'all',
      image: filters.image ? '1' : '0'
    };
    return JSON.stringify(normalized);
  }

  getBucket(filterKey) {
    const now = Date.now();
    const mem = this.memoryStore.get(filterKey);
    if (mem && now < mem.expiresAt) {
      return mem;
    }

    try {
      const raw = sessionStorage.getItem(this.storagePrefix + filterKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && now < parsed.expiresAt) {
          this.memoryStore.set(filterKey, parsed);
          return parsed;
        }
        sessionStorage.removeItem(this.storagePrefix + filterKey);
      }
    } catch {
      // Ignorar errores de cuota de sessionStorage
    }

    return null;
  }

  saveBucket(filterKey, bucket) {
    const entry = {
      articles: bucket.articles || [],
      nextPage: bucket.nextPage || null,
      totalResults: bucket.totalResults || (bucket.articles ? bucket.articles.length : 0),
      demoMode: Boolean(bucket.demoMode),
      expiresAt: bucket.expiresAt || Date.now() + this.ttlMs
    };
    this.memoryStore.set(filterKey, entry);
    try {
      sessionStorage.setItem(this.storagePrefix + filterKey, JSON.stringify(entry));
    } catch {
      // Ignorar si el almacenamiento del navegador está lleno
    }
    return entry;
  }

  deduplicateArticles(existingList, incomingList) {
    const seen = new Set(
      existingList.map((item) => item.article_id || item.link || item.title)
    );
    const merged = [...existingList];

    for (const item of incomingList) {
      if (!item || !item.title) continue;
      const uid = item.article_id || item.link || item.title;
      if (!seen.has(uid)) {
        seen.add(uid);
        merged.push(item);
      }
    }
    return merged;
  }

  getDemoArticles(filters) {
    const base = Array.isArray(window.VORTEX_MOCK_NEWS) ? window.VORTEX_MOCK_NEWS : [];
    const cat = filters.category || 'top';
    const q = (filters.q || '').trim().toLowerCase();

    let filtered = base.filter((item) => {
      const cats = Array.isArray(item.category) ? item.category : [item.category];
      const matchCat = cat === 'top' || cats.includes(cat);
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q));
      return matchCat && matchQ;
    });

    if (filtered.length === 0) {
      filtered = [...base];
    }

    const expanded = [];
    let idx = 0;
    while (expanded.length < this.pageSize && filtered.length > 0) {
      const sourceItem = filtered[idx % filtered.length];
      expanded.push({
        ...sourceItem,
        article_id: `${sourceItem.article_id}-p${idx + 1}`
      });
      idx += 1;
    }
    return expanded;
  }

  async getPage(filters, pageNumber = 1, uiLang = 'es') {
    const filterKey = this.buildFilterKey(filters);
    const neededCount = pageNumber * this.pageSize;
    let bucket = this.getBucket(filterKey);

    if (bucket && (bucket.articles.length >= neededCount || !bucket.nextPage || bucket.demoMode)) {
      const start = (pageNumber - 1) * this.pageSize;
      return {
        items: bucket.articles.slice(start, start + this.pageSize),
        totalCached: bucket.articles.length,
        hasMorePages: Boolean(bucket.nextPage) || bucket.articles.length > start + this.pageSize,
        fromCache: true,
        demoMode: bucket.demoMode
      };
    }

    let articles = bucket ? [...bucket.articles] : [];
    let nextPage = bucket ? bucket.nextPage : null;
    let totalResults = bucket ? bucket.totalResults : 0;
    let demoMode = false;
    let attempts = 0;
    const maxAttempts = 5;

    while (articles.length < neededCount && attempts < maxAttempts) {
      if (attempts > 0 && !nextPage) break;

      const params = new URLSearchParams({ uiLang });
      if (filters.category && filters.category !== 'top') params.set('category', filters.category);
      if (filters.q && filters.q.trim()) params.set('q', filters.q.trim());
      if (filters.country && filters.country !== 'all') params.set('country', filters.country);
      if (filters.language && filters.language !== 'all') params.set('language', filters.language);
      if (filters.image) params.set('image', '1');
      if (nextPage) params.set('page', nextPage);

      try {
        const res = await fetch(`/api/news?${params.toString()}`);
        const data = await res.json();

        if (data.demoMode || data.error) {
          demoMode = true;
          articles = this.getDemoArticles(filters);
          nextPage = null;
          totalResults = articles.length;
          break;
        }

        const incoming = Array.isArray(data.results) ? data.results : [];
        articles = this.deduplicateArticles(articles, incoming);
        nextPage = data.nextPage || null;
        totalResults = data.totalResults || articles.length;
        attempts += 1;

        if (!nextPage || incoming.length === 0) break;
      } catch {
        demoMode = true;
        articles = this.getDemoArticles(filters);
        nextPage = null;
        totalResults = articles.length;
        break;
      }
    }

    if (articles.length === 0) {
      demoMode = true;
      articles = this.getDemoArticles(filters);
      totalResults = articles.length;
    }

    const saved = this.saveBucket(filterKey, {
      articles,
      nextPage,
      totalResults,
      demoMode
    });

    const start = (pageNumber - 1) * this.pageSize;
    return {
      items: saved.articles.slice(start, start + this.pageSize),
      totalCached: saved.articles.length,
      hasMorePages: Boolean(saved.nextPage) || saved.articles.length > start + this.pageSize,
      fromCache: false,
      demoMode: saved.demoMode
    };
  }
}

window.NewsCacheManager = NewsCacheManager;