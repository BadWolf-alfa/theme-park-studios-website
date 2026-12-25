/**
 * Theme Park Studio — Landing Page Controller
 * Handles ES/EN language switching, dynamic rendering from data/project-data.js,
 * interactive showcase tabs, mobile menu, and scroll-reveal animations.
 */

(() => {
  const DATA = window.TPS_DATA;
  const STORAGE_KEY = 'tps_site_lang';

  const ICONS = {
    coaster: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h20"/><path d="M4 18V9c2-4 5-4 7 0s5 4 7 0 2-2 2-2v11"/><circle cx="11" cy="9" r="2"/></svg>`,
    story: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    economy: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    weather: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M13 13l-2 4h3l-2 4"/></svg>`,
    audio: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    tools: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`
  };

  let currentLang = detectInitialLang();
  let activeTabId = 'builder';

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get('lang');
    if (fromUrl && DATA.i18n[fromUrl]) return fromUrl;

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && DATA.i18n[saved]) return saved;
    } catch (_) {
      // Ignore storage errors
    }

    const browserLang = (navigator.language || '').slice(0, 2).toLowerCase();
    if (browserLang === 'en') return 'en';
    return DATA.meta.defaultLang || 'es';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function renderShowcase(t) {
    const tabsEl = document.getElementById('showcaseTabs');
    tabsEl.innerHTML = t.showcase.tabs
      .map(
        (tab) =>
          `<button type="button" role="tab" aria-selected="${tab.id === activeTabId}" class="showcase-tab${tab.id === activeTabId ? ' is-active' : ''}" data-tab="${escapeHtml(tab.id)}">${escapeHtml(tab.label)}</button>`
      )
      .join('');

    const current = t.showcase.tabs.find((x) => x.id === activeTabId) || t.showcase.tabs[0];
    const img = document.getElementById('showcaseImg');

    if (img.getAttribute('src') !== current.image) {
      img.classList.add('is-fading');
      setTimeout(() => {
        img.src = current.image;
        img.alt = current.alt;
        img.classList.remove('is-fading');
      }, 150);
    } else {
      img.alt = current.alt;
    }

    setText('conceptBadge', t.showcase.conceptBadge);
    setText('showcaseHeading', current.heading);
    setText('showcaseText', current.text);

    tabsEl.querySelectorAll('.showcase-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTabId = btn.dataset.tab;
        renderShowcase(DATA.i18n[currentLang]);
      });
    });
  }

  function render(lang) {
    currentLang = DATA.i18n[lang] ? lang : 'es';
    const t = DATA.i18n[currentLang];

    document.documentElement.lang = currentLang;
    document.title = t.pageTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', t.pageDesc);

    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {
      // Ignore storage errors
    }

    // Update language buttons
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === currentLang);
    });

    // Nav links
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const keys = el.dataset.i18n.split('.');
      let val = t;
      for (const k of keys) val = val && val[k];
      if (typeof val === 'string') el.textContent = val;
    });

    // Hero
    setText('heroStatus', t.hero.status);
    setText('heroTitle', t.hero.title);
    setText('heroSubtitle', t.hero.subtitle);
    setText('heroCtaPrimary', t.hero.ctaPrimary);
    setText('heroCtaSecondary', t.hero.ctaSecondary);
    setText('heroNote', t.hero.note);

    // Stats
    document.getElementById('statsGrid').innerHTML = t.stats
      .map(
        (s) => `
        <div class="stat-cell">
          <div class="stat-value">${escapeHtml(s.value)}</div>
          <div class="stat-label">${escapeHtml(s.label)}</div>
        </div>`
      )
      .join('');

    // Showcase
    setText('showcaseEyebrow', t.showcase.eyebrow);
    setText('showcaseTitle', t.showcase.title);
    renderShowcase(t);

    // Features
    setText('featuresEyebrow', t.features.eyebrow);
    setText('featuresTitle', t.features.title);
    setText('featuresSubtitle', t.features.subtitle);
    document.getElementById('featuresGrid').innerHTML = t.features.items
      .map(
        (item) => `
        <article class="feature-card reveal is-visible">
          <div class="feature-icon" aria-hidden="true">${ICONS[item.icon] || ''}</div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.text)}</p>
        </article>`
      )
      .join('');

    // DLCs
    setText('dlcsEyebrow', t.dlcs.eyebrow);
    setText('dlcsTitle', t.dlcs.title);
    setText('dlcsSubtitle', t.dlcs.subtitle);
    document.getElementById('dlcsGrid').innerHTML = t.dlcs.items
      .map(
        (dlc) => `
        <article class="dlc-card reveal is-visible">
          <div class="dlc-meta">
            <span class="dlc-version">${escapeHtml(dlc.version)}</span>
            <span class="dlc-min">${escapeHtml(dlc.minGame)}</span>
          </div>
          <h3>${escapeHtml(dlc.name)}</h3>
          <p class="dlc-desc">${escapeHtml(dlc.desc)}</p>
          <ul class="dlc-list">
            ${dlc.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>
          <div class="dlc-status">${escapeHtml(t.dlcs.devBadge)}</div>
        </article>`
      )
      .join('');

    // Specs
    setText('specsEyebrow', t.specs.eyebrow);
    setText('specsTitle', t.specs.title);
    setText('specsSubtitle', t.specs.subtitle);
    document.getElementById('specsBoard').innerHTML = t.specs.rows
      .map(
        (row) => `
        <div class="spec-row">
          <span class="spec-label">${escapeHtml(row.label)}</span>
          <span class="spec-value">${escapeHtml(row.value)}</span>
        </div>`
      )
      .join('');

    // Roadmap
    setText('roadmapEyebrow', t.roadmap.eyebrow);
    setText('roadmapTitle', t.roadmap.title);
    setText('roadmapSubtitle', t.roadmap.subtitle);
    document.getElementById('roadmapGrid').innerHTML = t.roadmap.groups
      .map(
        (group) => `
        <div class="roadmap-col reveal is-visible">
          <h3>${escapeHtml(group.title)}</h3>
          <div class="roadmap-items">
            ${group.items
              .map(
                (item) => `
                <div class="roadmap-item">
                  <span class="roadmap-badge is-${escapeHtml(item.status)}">${escapeHtml(t.roadmap.statusLabels[item.status] || item.status)}</span>
                  <h4>${escapeHtml(item.name)}</h4>
                  <p>${escapeHtml(item.desc)}</p>
                </div>`
              )
              .join('')}
          </div>
        </div>`
      )
      .join('');

    setText('noDownloadTitle', t.roadmap.noDownloadBox.title);
    setText('noDownloadText', t.roadmap.noDownloadBox.text);

    // Devlog
    setText('devlogEyebrow', t.devlog.eyebrow);
    setText('devlogTitle', t.devlog.title);
    setText('devlogSubtitle', t.devlog.subtitle);
    document.getElementById('devlogList').innerHTML = t.devlog.items
      .map(
        (entry) => `
        <li class="devlog-entry">
          <span class="devlog-version">${escapeHtml(entry.version)}</span>
          <h3>${escapeHtml(entry.title)}</h3>
          <p>${escapeHtml(entry.text)}</p>
        </li>`
      )
      .join('');

    // Footer
    setText('footerDev', DATA.meta.developer);
    setText('footerTagline', t.footer.tagline);
    setText('footerContact', `${DATA.meta.domain} · ${DATA.meta.email}`);
    setText('footerUpdateNote', t.footer.updateNote);
    setText('footerRights', `© ${DATA.meta.year} ${DATA.meta.developer}. ${t.footer.rights}`);
  }

  // Event bindings
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => render(btn.dataset.lang));
  });

  const menuToggle = document.getElementById('menuToggle');
  const siteNav = document.getElementById('siteNav');
  menuToggle.addEventListener('click', () => {
    const open = siteNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const header = document.getElementById('siteHeader');
  window.addEventListener(
    'scroll',
    () => {
      header.classList.toggle('scrolled', window.scrollY > 24);
    },
    { passive: true }
  );

  // Scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // Initial render
  render(currentLang);
})();
