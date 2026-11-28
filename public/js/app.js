(() => {
  const I18N = {
    es: {
      searchPlaceholder: 'Buscar noticias...',
      countryLabel: 'País',
      allCountries: 'Todos',
      newsLangLabel: 'Idioma noticia',
      allLanguages: 'Todos',
      withPhoto: 'Con foto',
      uiLangLabel: 'Interfaz',
      catTop: 'Principales',
      catBusiness: 'Negocios',
      catTechnology: 'Tecnología',
      catScience: 'Ciencia',
      catHealth: 'Salud',
      catSports: 'Deportes',
      catEntertainment: 'Entretenimiento',
      catWorld: 'Mundo',
      breakingTag: 'ÚLTIMA HORA',
      cacheHit: 'Caché: Instantáneo (0 créditos)',
      cacheFresh: 'Caché: Actualizado (TTL 15m)',
      cacheDemo: 'Caché: Modo Demo',
      demoBanner: 'Modo demostración activo: configura NEWSDATA_API_KEY en .env o Vercel para noticias en vivo.',
      feedSubheading: 'Selección editorial con caché inteligente de 16 artículos por página',
      readMoreBtn: 'Leer más',
      minRead: 'min de lectura',
      prevPage: 'Anterior',
      nextPage: 'Siguiente',
      tabFullReader: 'Noticia completa',
      tabWebView: 'Vista web (WebView)',
      officialSource: 'Ir a la fuente oficial',
      closeBtn: 'Cerrar',
      ttsTitle: 'Narrador de voz (TTS)',
      ttsReady: 'Listo',
      ttsPlaying: 'Narrando...',
      ttsPaused: 'En pausa',
      ttsPlay: '▶ Escuchar',
      ttsPause: '⏸ Pausar',
      ttsStop: '⏹ Detener',
      takeawaysTitle: 'Puntos clave del reporte',
      shareLabel: 'Difundir:',
      nativeShare: 'Compartir',
      copyLink: 'Copiar enlace',
      linkCopied: '¡Enlace copiado!',
      reloadWebview: '↻ Recargar vista',
      webviewNoticeTitle: 'Vista embebida protegida por el medio',
      webviewNoticeDesc: 'Si el portal de origen bloquea la carga dentro de marcos externos (X-Frame-Options / CSP), puedes leer el artículo completo aquí mismo o abrirlo en su sitio oficial.',
      backToReader: 'Volver a lectura completa',
      backToTop: '↑ Volver arriba',
      loadingArticle: 'Extrayendo reportaje completo desde la fuente...',
      translationHint: 'Idioma de lectura e interfaz activo: Español (ES).',
      justNow: 'Hace unos segundos',
      minsAgo: (n) => `Hace ${n} min`,
      hoursAgo: (n) => `Hace ${n} h`,
      yesterday: 'Ayer',
      daysAgo: (n) => `Hace ${n} días`,
      authorKicker: 'AUTORÍA DEL PROYECTO — INTELIGENCIA ARTIFICIAL',
      authorRole: 'Ingeniería en Sistemas · Universidad Dominicana O&M · Desarrollador Full Stack & IA',
      authorBio: 'Portal desarrollado como proyecto final de Inteligencia Artificial en la Universidad Dominicana O&M, integrando consumo seguro de NewsData.io mediante proxy en Node.js/Express y funciones Serverless en Vercel, paginación acumulativa de 16 artículos con caché TTL, internacionalización reactiva (ES/EN/FR) y síntesis de voz Web Speech API.'
    },
    en: {
      searchPlaceholder: 'Search news...',
      countryLabel: 'Country',
      allCountries: 'All',
      newsLangLabel: 'Article lang',
      allLanguages: 'All',
      withPhoto: 'With photo',
      uiLangLabel: 'Interface',
      catTop: 'Top Stories',
      catBusiness: 'Business',
      catTechnology: 'Technology',
      catScience: 'Science',
      catHealth: 'Health',
      catSports: 'Sports',
      catEntertainment: 'Entertainment',
      catWorld: 'World',
      breakingTag: 'BREAKING NEWS',
      cacheHit: 'Cache: Instant (0 credits)',
      cacheFresh: 'Cache: Updated (15m TTL)',
      cacheDemo: 'Cache: Demo Mode',
      demoBanner: 'Demo mode active: set NEWSDATA_API_KEY in .env or Vercel for live news.',
      feedSubheading: 'Curated news feed with smart 16-article page caching',
      readMoreBtn: 'Read more',
      minRead: 'min read',
      prevPage: 'Previous',
      nextPage: 'Next',
      tabFullReader: 'Full Article',
      tabWebView: 'Web View',
      officialSource: 'Go to official source',
      closeBtn: 'Close',
      ttsTitle: 'Voice Narrator (TTS)',
      ttsReady: 'Ready',
      ttsPlaying: 'Speaking...',
      ttsPaused: 'Paused',
      ttsPlay: '▶ Listen',
      ttsPause: '⏸ Pause',
      ttsStop: '⏹ Stop',
      takeawaysTitle: 'Key Takeaways',
      shareLabel: 'Share:',
      nativeShare: 'Share',
      copyLink: 'Copy link',
      linkCopied: 'Link copied!',
      reloadWebview: '↻ Reload view',
      webviewNoticeTitle: 'Embedded view restricted by publisher',
      webviewNoticeDesc: 'If the source website blocks external iframes (X-Frame-Options / CSP), you can read the full story right here or open the official source.',
      backToReader: 'Back to full reader',
      backToTop: '↑ Back to top',
      loadingArticle: 'Extracting full report from publisher...',
      translationHint: 'Active reading & interface language: English (EN).',
      justNow: 'Just now',
      minsAgo: (n) => `${n}m ago`,
      hoursAgo: (n) => `${n}h ago`,
      yesterday: 'Yesterday',
      daysAgo: (n) => `${n}d ago`,
      authorKicker: 'PROJECT AUTHORSHIP — ARTIFICIAL INTELLIGENCE',
      authorRole: 'Systems Engineering · Universidad Dominicana O&M · Full Stack & AI Developer',
      authorBio: 'News portal built as a final Artificial Intelligence project at Universidad Dominicana O&M, integrating secure NewsData.io proxy routes via Node.js/Express and Vercel Serverless Functions, cumulative 16-card TTL pagination, reactive i18n (ES/EN/FR), and Web Speech TTS narration.'
    },
    fr: {
      searchPlaceholder: 'Rechercher des actualités...',
      countryLabel: 'Pays',
      allCountries: 'Tous',
      newsLangLabel: 'Langue article',
      allLanguages: 'Toutes',
      withPhoto: 'Avec photo',
      uiLangLabel: 'Interface',
      catTop: 'À la une',
      catBusiness: 'Économie',
      catTechnology: 'Technologie',
      catScience: 'Science',
      catHealth: 'Santé',
      catSports: 'Sports',
      catEntertainment: 'Divertissement',
      catWorld: 'Monde',
      breakingTag: 'DERNIÈRE HEURE',
      cacheHit: 'Cache : Instantané (0 crédit)',
      cacheFresh: 'Cache : Mis à jour (TTL 15m)',
      cacheDemo: 'Cache : Mode Démo',
      demoBanner: 'Mode démonstration actif : configurez NEWSDATA_API_KEY dans .env ou Vercel pour les actualités en direct.',
      feedSubheading: 'Sélection éditoriale avec cache intelligent de 16 articles par page',
      readMoreBtn: 'Lire plus',
      minRead: 'min de lecture',
      prevPage: 'Précédent',
      nextPage: 'Suivant',
      tabFullReader: 'Article complet',
      tabWebView: 'Vue Web',
      officialSource: 'Aller à la source officielle',
      closeBtn: 'Fermer',
      ttsTitle: 'Narrateur vocal (TTS)',
      ttsReady: 'Prêt',
      ttsPlaying: 'Lecture...',
      ttsPaused: 'En pause',
      ttsPlay: '▶ Écouter',
      ttsPause: '⏸ Pause',
      ttsStop: '⏹ Arrêter',
      takeawaysTitle: 'Points clés du reportage',
      shareLabel: 'Partager :',
      nativeShare: 'Partager',
      copyLink: 'Copier le lien',
      linkCopied: 'Lien copié !',
      reloadWebview: '↻ Recharger la vue',
      webviewNoticeTitle: 'Vue intégrée protégée par le média',
      webviewNoticeDesc: 'Si le site d’origine bloque les iframes externes (X-Frame-Options / CSP), lisez l’article complet ici ou ouvrez la source officielle.',
      backToReader: 'Retour à la lecture complète',
      backToTop: '↑ Haut de page',
      loadingArticle: 'Extraction de l’article complet depuis la source...',
      translationHint: 'Langue de lecture et d’interface active : Français (FR).',
      justNow: 'À l’instant',
      minsAgo: (n) => `Il y a ${n} min`,
      hoursAgo: (n) => `Il y a ${n} h`,
      yesterday: 'Hier',
      daysAgo: (n) => `Il y a ${n} j`,
      authorKicker: 'AUTEUR DU PROJET — INTELLIGENCE ARTIFICIELLE',
      authorRole: 'Génie des Systèmes · Universidad Dominicana O&M · Développeur Full Stack & IA',
      authorBio: 'Portail d’actualités réalisé comme projet final d’Intelligence Artificielle à l’Universidad Dominicana O&M, intégrant un proxy sécurisé NewsData.io sous Node.js/Express et Vercel Serverless, une pagination de 16 articles avec cache TTL, une interface multilingue (ES/EN/FR) et la synthèse vocale Web Speech API.'
    }
  };

  const state = {
    uiLang: localStorage.getItem('vortex_ui_lang') || 'es',
    theme: localStorage.getItem('aurum_theme') || 'dark',
    category: 'top',
    q: '',
    country: 'all',
    language: 'all',
    image: false,
    page: 1,
    currentArticles: [],
    activeArticle: null,
    activeParagraphs: [],
    ttsVolume: 1,
    ttsQueue: [],
    ttsIndex: 0
  };

  const cacheManager = new window.NewsCacheManager({ pageSize: 16 });
  let searchDebounceTimer = null;

  const els = {
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    mobileMenuToggle: document.getElementById('mobileMenuToggle'),
    controlsDrawer: document.getElementById('controlsDrawer'),
    countrySelect: document.getElementById('countrySelect'),
    newsLangSelect: document.getElementById('newsLangSelect'),
    withImageToggle: document.getElementById('withImageToggle'),
    uiLangSelect: document.getElementById('uiLangSelect'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeIcon: document.getElementById('themeIcon'),
    categoriesTrack: document.getElementById('categoriesTrack'),
    tickerText: document.getElementById('tickerText'),
    cacheStatusText: document.getElementById('cacheStatusText'),
    demoBanner: document.getElementById('demoBanner'),
    demoBannerText: document.getElementById('demoBannerText'),
    feedHeading: document.getElementById('feedHeading'),
    feedSubheading: document.getElementById('feedSubheading'),
    resultsCounter: document.getElementById('resultsCounter'),
    newsGrid: document.getElementById('newsGrid'),
    paginationBar: document.getElementById('paginationBar'),
    articleModal: document.getElementById('articleModal'),
    tabFullReader: document.getElementById('tabFullReader'),
    tabWebView: document.getElementById('tabWebView'),
    panelFullReader: document.getElementById('panelFullReader'),
    panelWebView: document.getElementById('panelWebView'),
    modalOfficialLink: document.getElementById('modalOfficialLink'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    modalMetaChips: document.getElementById('modalMetaChips'),
    modalTitle: document.getElementById('modalTitle'),
    modalTranslationNote: document.getElementById('modalTranslationNote'),
    modalHeroImg: document.getElementById('modalHeroImg'),
    modalTakeawaysList: document.getElementById('modalTakeawaysList'),
    modalArticleContent: document.getElementById('modalArticleContent'),
    shareWhatsappBtn: document.getElementById('shareWhatsappBtn'),
    shareXBtn: document.getElementById('shareXBtn'),
    nativeShareBtn: document.getElementById('nativeShareBtn'),
    copyLinkBtn: document.getElementById('copyLinkBtn'),
    webviewUrlLabel: document.getElementById('webviewUrlLabel'),
    articleIframe: document.getElementById('articleIframe'),
    reloadWebviewBtn: document.getElementById('reloadWebviewBtn'),
    backToReaderBtn: document.getElementById('backToReaderBtn'),
    webviewExternalBtn: document.getElementById('webviewExternalBtn'),
    audioWaveDot: document.getElementById('audioWaveDot'),
    ttsStatusLabel: document.getElementById('ttsStatusLabel'),
    ttsPlayBtn: document.getElementById('ttsPlayBtn'),
    ttsPauseBtn: document.getElementById('ttsPauseBtn'),
    ttsStopBtn: document.getElementById('ttsStopBtn'),
    volumeIcon: document.getElementById('volumeIcon'),
    volDownBtn: document.getElementById('volDownBtn'),
    ttsVolumeSlider: document.getElementById('ttsVolumeSlider'),
    volUpBtn: document.getElementById('volUpBtn'),
    ttsVolumeBadge: document.getElementById('ttsVolumeBadge')
  };

  function t(key) {
    const dict = I18N[state.uiLang] || I18N.es;
    return dict[key] !== undefined ? dict[key] : key;
  }

  function applyTheme(theme) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('aurum_theme', state.theme);
    els.themeIcon.textContent = state.theme === 'dark' ? '☀️' : '🌙';
  }

  function applyTranslations() {
    document.documentElement.lang = state.uiLang;
    els.uiLangSelect.value = state.uiLang;
    els.searchInput.placeholder = t('searchPlaceholder');

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') {
        node.textContent = val;
      }
    });

    const activeCatBtn = els.categoriesTrack.querySelector('.cat-btn.active span');
    if (activeCatBtn) {
      els.feedHeading.textContent = activeCatBtn.textContent;
    }
    els.feedSubheading.textContent = t('feedSubheading');
    els.demoBannerText.textContent = t('demoBanner');
  }

  function formatRelativeDate(dateStr) {
    if (!dateStr) return t('justNow');
    const parsed = new Date(dateStr);
    if (Number.isNaN(parsed.getTime())) return t('justNow');

    const diffSec = Math.max(0, Math.floor((Date.now() - parsed.getTime()) / 1000));
    if (diffSec < 60) return t('justNow');
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return t('minsAgo')(diffMin);
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return t('hoursAgo')(diffHr);
    const diffDay = Math.floor(diffHr / 24);
    if (diffDay === 1) return t('yesterday');
    return t('daysAgo')(diffDay);
  }

  function estimateReadMinutes(article) {
    const text = `${article.title || ''} ${article.description || ''} ${article.content || ''}`;
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 180));
  }

  function renderSkeletons() {
    els.newsGrid.innerHTML = Array.from({ length: 16 })
      .map(
        () => `
        <article class="skeleton-card" aria-hidden="true">
          <div class="skeleton-thumb shimmer"></div>
          <div class="skeleton-lines">
            <div class="skeleton-line short shimmer"></div>
            <div class="skeleton-line medium shimmer"></div>
            <div class="skeleton-line shimmer"></div>
            <div class="skeleton-line shimmer"></div>
            <div class="skeleton-line btn-placeholder shimmer"></div>
          </div>
        </article>
      `
      )
      .join('');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderCards(articles) {
    els.newsGrid.innerHTML = articles
      .map((item, idx) => {
        const category = Array.isArray(item.category) && item.category[0] ? item.category[0] : state.category;
        const source = item.source_name || item.source_id || 'Vortex Wire';
        const relDate = formatRelativeDate(item.pubDate);
        const summary = window.NewsCacheManager.truncateToWords(
          item.description || item.content || item.title,
          20
        );
        const mins = estimateReadMinutes(item);
        const imgSrc = item.image_url || '/assets/fallback-news.svg';

        return `
          <article class="news-card">
            <div class="card-media">
              <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(item.title)}" loading="lazy" onerror="this.src='/assets/fallback-news.svg'" />
            </div>
            <div class="card-body">
              <div class="card-meta-row">
                <span class="card-cat-badge">${escapeHtml(category)}</span>
                <span class="card-source-date">${escapeHtml(source)} · ${escapeHtml(relDate)}</span>
              </div>
              <h2 class="card-title">${escapeHtml(item.title)}</h2>
              <p class="card-summary">${escapeHtml(summary)}</p>
              <div class="card-footer">
                <span class="read-time-label">⏱ ${mins} ${escapeHtml(t('minRead'))}</span>
                <button type="button" class="card-open-btn" data-article-index="${idx}">
                  ${escapeHtml(t('readMoreBtn'))}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    if (articles.length > 0) {
      els.tickerText.textContent = articles
        .slice(0, 6)
        .map((a) => a.title)
        .join('  •  ');
    }
  }

  function renderPagination(hasMorePages) {
    const current = state.page;
    const totalShown = hasMorePages ? Math.max(current + 1, 3) : current;
    const buttons = [];

    buttons.push(
      `<button type="button" class="page-btn" data-page="${current - 1}" ${current <= 1 ? 'disabled' : ''}>${escapeHtml(t('prevPage'))}</button>`
    );

    for (let p = 1; p <= totalShown; p += 1) {
      buttons.push(
        `<button type="button" class="page-btn ${p === current ? 'active' : ''}" data-page="${p}">${p}</button>`
      );
    }

    buttons.push(
      `<button type="button" class="page-btn" data-page="${current + 1}" ${!hasMorePages ? 'disabled' : ''}>${escapeHtml(t('nextPage'))}</button>`
    );

    els.paginationBar.innerHTML = buttons.join('');
  }

  async function loadNews(resetPage = false) {
    if (resetPage) state.page = 1;
    renderSkeletons();

    const result = await cacheManager.getPage(
      {
        category: state.category,
        q: state.q,
        country: state.country,
        language: state.language,
        image: state.image
      },
      state.page,
      state.uiLang
    );

    state.currentArticles = result.items;
    renderCards(result.items);
    renderPagination(result.hasMorePages);

    els.resultsCounter.textContent = `${result.items.length} / ${result.totalCached}`;
    if (result.demoMode) {
      els.cacheStatusText.textContent = t('cacheDemo');
      els.demoBanner.classList.remove('hidden');
    } else {
      els.demoBanner.classList.add('hidden');
      els.cacheStatusText.textContent = result.fromCache ? t('cacheHit') : t('cacheFresh');
    }
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    state.ttsQueue = [];
    state.ttsIndex = 0;
    els.audioWaveDot.classList.remove('speaking');
    els.ttsStatusLabel.textContent = t('ttsReady');
  }

  function pickVoiceForLang(langCode) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const prefix = langCode === 'en' ? 'en' : langCode === 'fr' ? 'fr' : 'es';
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(`${prefix}-`)) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  }

  function splitIntoChunks(text) {
    const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
    const chunks = [];
    let current = '';
    for (const s of sentences) {
      if ((current + s).length > 220 && current) {
        chunks.push(current.trim());
        current = s;
      } else {
        current += ` ${s}`;
      }
    }
    if (current.trim()) chunks.push(current.trim());
    return chunks;
  }

  function speakNextChunk() {
    if (!('speechSynthesis' in window)) return;
    if (state.ttsIndex >= state.ttsQueue.length) {
      stopSpeech();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(state.ttsQueue[state.ttsIndex]);
    const langTag = state.uiLang === 'en' ? 'en-US' : state.uiLang === 'fr' ? 'fr-FR' : 'es-ES';
    utterance.lang = langTag;
    const chosenVoice = pickVoiceForLang(state.uiLang);
    if (chosenVoice) utterance.voice = chosenVoice;
    utterance.volume = state.ttsVolume;
    utterance.rate = 1;

    utterance.onstart = () => {
      els.audioWaveDot.classList.add('speaking');
      els.ttsStatusLabel.textContent = t('ttsPlaying');
    };

    utterance.onend = () => {
      state.ttsIndex += 1;
      speakNextChunk();
    };

    utterance.onerror = () => {
      stopSpeech();
    };

    window.speechSynthesis.speak(utterance);
  }

  function startSpeech() {
    if (!('speechSynthesis' in window) || !state.activeArticle) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      els.audioWaveDot.classList.add('speaking');
      els.ttsStatusLabel.textContent = t('ttsPlaying');
      return;
    }

    stopSpeech();
    const fullText = [state.activeArticle.title, ...state.activeParagraphs].join('. ');
    state.ttsQueue = splitIntoChunks(fullText);
    state.ttsIndex = 0;
    speakNextChunk();
  }

  function pauseSpeech() {
    if ('speechSynthesis' in window && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      els.audioWaveDot.classList.remove('speaking');
      els.ttsStatusLabel.textContent = t('ttsPaused');
    }
  }

  function updateVolume(val) {
    const clamped = Math.max(0, Math.min(100, Number(val)));
    state.ttsVolume = clamped / 100;
    els.ttsVolumeSlider.value = String(clamped);
    els.ttsVolumeBadge.textContent = `${clamped}%`;
    els.volumeIcon.textContent = clamped === 0 ? '🔇' : clamped < 50 ? '🔉' : '🔊';
  }

  function switchModalTab(tab) {
    stopSpeech();
    const isReader = tab === 'reader';
    els.tabFullReader.classList.toggle('active', isReader);
    els.tabFullReader.setAttribute('aria-selected', String(isReader));
    els.tabWebView.classList.toggle('active', !isReader);
    els.tabWebView.setAttribute('aria-selected', String(!isReader));
    els.panelFullReader.classList.toggle('hidden', !isReader);
    els.panelWebView.classList.toggle('hidden', isReader);
  }

  async function openArticleModal(article) {
    stopSpeech();
    state.activeArticle = article;
    switchModalTab('reader');

    const officialUrl = article.link || 'https://newsdata.io/';
    const sourceName = article.source_name || article.source_id || 'Vortex Wire';
    const pubFormatted = article.pubDate ? new Date(article.pubDate).toLocaleString(state.uiLang) : '';
    const articleLang = (article.language || 'es').toUpperCase();

    els.modalTitle.textContent = article.title || '';
    els.modalHeroImg.src = article.image_url || '/assets/fallback-news.svg';
    els.modalOfficialLink.href = officialUrl;
    els.webviewExternalBtn.href = officialUrl;
    els.webviewUrlLabel.textContent = officialUrl;
    els.articleIframe.src = officialUrl;

    if (article.language && article.language.toLowerCase() !== state.uiLang) {
      els.modalTranslationNote.textContent = `${t('translationHint')} (${articleLang} → ${state.uiLang.toUpperCase()})`;
      els.modalTranslationNote.classList.remove('hidden');
    } else {
      els.modalTranslationNote.classList.add('hidden');
    }

    const encodedUrl = encodeURIComponent(officialUrl);
    const encodedTitle = encodeURIComponent(article.title || 'VORTEX PRESS');
    els.shareWhatsappBtn.href = `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`;
    els.shareXBtn.href = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;

    const baseParagraphs = [article.description, article.content]
      .filter((p) => typeof p === 'string' && p.trim().length > 0)
      .map((p) => p.trim());

    state.activeParagraphs = baseParagraphs.length > 0 ? baseParagraphs : [article.title];
    els.modalArticleContent.innerHTML = `<p><em>${escapeHtml(t('loadingArticle'))}</em></p>` +
      state.activeParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');

    els.modalTakeawaysList.innerHTML = [
      article.title,
      article.description || state.activeParagraphs[0],
      `${sourceName} · ${pubFormatted}`
    ]
      .filter(Boolean)
      .map((point) => `<li>${escapeHtml(point)}</li>`)
      .join('');

    els.modalMetaChips.innerHTML = [
      sourceName,
      pubFormatted,
      `${estimateReadMinutes(article)} ${t('minRead')}`
    ]
      .filter(Boolean)
      .map((chip) => `<span class="meta-chip">${escapeHtml(chip)}</span>`)
      .join('');

    els.articleModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    if (article.link && article.link.startsWith('http')) {
      try {
        const res = await fetch(`/api/article-full?url=${encodeURIComponent(article.link)}`);
        const data = await res.json();
        if (state.activeArticle === article && Array.isArray(data.paragraphs) && data.paragraphs.length > 0) {
          state.activeParagraphs = data.paragraphs;
          els.modalArticleContent.innerHTML = data.paragraphs
            .map((p) => `<p>${escapeHtml(p)}</p>`)
            .join('');

          const chips = [
            sourceName,
            data.author ? `✍️ ${data.author}` : null,
            pubFormatted,
            `${data.wordCount || 0} palabras`
          ].filter(Boolean);
          els.modalMetaChips.innerHTML = chips
            .map((chip) => `<span class="meta-chip">${escapeHtml(chip)}</span>`)
            .join('');
        } else if (state.activeArticle === article) {
          els.modalArticleContent.innerHTML = state.activeParagraphs
            .map((p) => `<p>${escapeHtml(p)}</p>`)
            .join('');
        }
      } catch {
        if (state.activeArticle === article) {
          els.modalArticleContent.innerHTML = state.activeParagraphs
            .map((p) => `<p>${escapeHtml(p)}</p>`)
            .join('');
        }
      }
    }
  }

  function closeArticleModal() {
    stopSpeech();
    els.articleModal.classList.add('hidden');
    els.articleIframe.src = 'about:blank';
    document.body.style.overflow = '';
    state.activeArticle = null;
  }

  els.searchInput.addEventListener('input', (e) => {
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
      state.q = e.target.value;
      loadNews(true);
    }, 400);
  });

  els.clearSearchBtn.addEventListener('click', () => {
    els.searchInput.value = '';
    state.q = '';
    loadNews(true);
  });

  els.mobileMenuToggle.addEventListener('click', () => {
    const isOpen = els.controlsDrawer.classList.toggle('open');
    els.mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  els.countrySelect.addEventListener('change', (e) => {
    state.country = e.target.value;
    loadNews(true);
  });

  els.newsLangSelect.addEventListener('change', (e) => {
    state.language = e.target.value;
    loadNews(true);
  });

  els.withImageToggle.addEventListener('change', (e) => {
    state.image = e.target.checked;
    loadNews(true);
  });

  els.uiLangSelect.addEventListener('change', (e) => {
    stopSpeech();
    state.uiLang = e.target.value;
    localStorage.setItem('vortex_ui_lang', state.uiLang);
    applyTranslations();
    renderCards(state.currentArticles);
    renderPagination(true);
    if (state.activeArticle) {
      openArticleModal(state.activeArticle);
    }
  });

  els.themeToggleBtn.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  els.categoriesTrack.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-btn');
    if (!btn) return;
    els.categoriesTrack.querySelectorAll('.cat-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.category = btn.getAttribute('data-category') || 'top';
    applyTranslations();
    loadNews(true);
  });

  els.newsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.card-open-btn');
    if (!btn) return;
    const idx = Number(btn.getAttribute('data-article-index'));
    if (!Number.isNaN(idx) && state.currentArticles[idx]) {
      openArticleModal(state.currentArticles[idx]);
    }
  });

  els.paginationBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.page-btn');
    if (!btn || btn.disabled) return;
    const targetPage = Number(btn.getAttribute('data-page'));
    if (!Number.isNaN(targetPage) && targetPage >= 1 && targetPage !== state.page) {
      state.page = targetPage;
      loadNews(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  els.tabFullReader.addEventListener('click', () => switchModalTab('reader'));
  els.tabWebView.addEventListener('click', () => switchModalTab('webview'));
  els.backToReaderBtn.addEventListener('click', () => switchModalTab('reader'));
  els.reloadWebviewBtn.addEventListener('click', () => {
    if (state.activeArticle && state.activeArticle.link) {
      els.articleIframe.src = state.activeArticle.link;
    }
  });

  els.closeModalBtn.addEventListener('click', closeArticleModal);
  els.articleModal.addEventListener('click', (e) => {
    if (e.target === els.articleModal) closeArticleModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.articleModal.classList.contains('hidden')) {
      closeArticleModal();
    }
  });

  els.ttsPlayBtn.addEventListener('click', startSpeech);
  els.ttsPauseBtn.addEventListener('click', pauseSpeech);
  els.ttsStopBtn.addEventListener('click', stopSpeech);
  els.ttsVolumeSlider.addEventListener('input', (e) => updateVolume(e.target.value));
  els.volDownBtn.addEventListener('click', () => updateVolume(Math.round(state.ttsVolume * 100) - 10));
  els.volUpBtn.addEventListener('click', () => updateVolume(Math.round(state.ttsVolume * 100) + 10));

  els.copyLinkBtn.addEventListener('click', async () => {
    if (!state.activeArticle || !state.activeArticle.link) return;
    try {
      await navigator.clipboard.writeText(state.activeArticle.link);
      const prev = els.copyLinkBtn.textContent;
      els.copyLinkBtn.textContent = t('linkCopied');
      setTimeout(() => {
        els.copyLinkBtn.textContent = prev;
      }, 1800);
    } catch {
      // Ignorar si clipboard no está permitido
    }
  });

  els.nativeShareBtn.addEventListener('click', async () => {
    if (!state.activeArticle) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: state.activeArticle.title,
          url: state.activeArticle.link || window.location.href
        });
      } catch {
        // Cancelado por el usuario
      }
    } else {
      els.copyLinkBtn.click();
    }
  });

  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }

  applyTheme(state.theme);
  applyTranslations();
  loadNews(true);
})();