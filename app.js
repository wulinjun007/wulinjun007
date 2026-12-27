(() => {
  'use strict';

  const SITES = Array.isArray(window.SITES) ? window.SITES : [];
  const CATEGORY_ORDER = ['游戏交互与作品集', '智能座舱与 HMI', '设计与创意工具', 'AI 与工作流', '商业与职业研究', '生活与知识探索'];
  const CATEGORY_META = {
    '游戏交互与作品集': { slug: 'game', no: '01', colorVar: '--cat-game', desc: '游戏 UX、玩法机制、交互规范与作品集' },
    '智能座舱与 HMI': { slug: 'hmi', no: '02', colorVar: '--cat-hmi', desc: '车载交互、座舱模式、设计研究与出行体验' },
    '设计与创意工具': { slug: 'design', no: '03', colorVar: '--cat-design', desc: '设计系统、动效参考、组件资产与创意工作台' },
    'AI 与工作流': { slug: 'ai', no: '04', colorVar: '--cat-ai', desc: '智能体、自动化、可验证的 AI 工作流与研究' },
    '商业与职业研究': { slug: 'business', no: '05', colorVar: '--cat-business', desc: '收入、职业、产业、商业决策与机会研究' },
    '生活与知识探索': { slug: 'life', no: '06', colorVar: '--cat-life', desc: '生活技能、健康安全、叙事与知识地图' }
  };
  const TIER_ORDER = ['S', 'A', 'B', 'C'];
  const TIER_META = {
    S: { label: '旗舰', desc: '深度、完整度与原创性最突出的核心作品' },
    A: { label: '精选', desc: '完成度高、可反复使用的工具与研究' },
    B: { label: '实用', desc: '范围清晰、解决具体问题的轻量站点' },
    C: { label: '实验', desc: '原型、演示与小规模探索项目' }
  };

  const SITE_NO = new Map(SITES.map((site, index) => [site.name, String(index + 1).padStart(3, '0')]));
  const SITE_BY_NAME = new Map(SITES.map((site) => [site.name, site]));
  const FEATURED = SITES.filter((site) => site.featured).slice(0, 6);
  const LATEST = SITES[SITES.length - 1] || null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = (value) => String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const tierOf = (site) => (TIER_META[site.tier] ? site.tier : 'B');
  const catColor = (site) => `var(${(CATEGORY_META[site.category] || {}).colorVar || '--accent'})`;
  const noOf = (site) => SITE_NO.get(site.name) || '000';
  const imageAlt = (site) => site.image_alt || `${site.title} 网站首页截图`;

  const ICON_EXPAND = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.2 2.5H2.5v3.7M9.8 2.5h3.7v3.7M13.5 9.8v3.7H9.8M2.5 9.8v3.7h3.7"/></svg>';

  const state = { query: '', tier: 'ALL' };
  let visibleSites = [];
  const CARD_CACHE = new Map();
  // Lighter, 960px-wide version of the largest hero screenshot.
  const HERO_IMAGE_OVERRIDES = { 'siyang-suo-hmi': 'assets/siyang-suo-hmi-hero.webp' };

  /* ------------------------------------------------------------------------
     Markup helpers
     ------------------------------------------------------------------------ */

  function tierBadge(tier) {
    return `<span class="tier-badge" data-tier="${tier}"><b>${tier}</b>${TIER_META[tier].label}</span>`;
  }

  function cardHTML(site, opts = {}) {
    const cacheKey = `${site.name}:${opts.lastOdd ? 'odd' : 'std'}`;
    if (CARD_CACHE.has(cacheKey)) return CARD_CACHE.get(cacheKey);
    const tier = tierOf(site);
    const idx = noOf(site);
    const isS = tier === 'S';
    const classes = ['site-card'];
    if (isS) classes.push('is-s');
    if (opts.lastOdd) classes.push('is-last-odd');
    const html = `<article class="${classes.join(' ')}" data-name="${esc(site.name)}" style="--cat:${catColor(site)}">
      <button class="card-thumb" type="button" data-preview="${esc(site.name)}" aria-label="放大查看 ${esc(site.title)} 首页截图">
        <img src="assets/${esc(site.image)}" alt="${esc(imageAlt(site))}" width="960" height="600" loading="${opts.eager ? 'eager' : 'lazy'}" fetchpriority="low" decoding="async">
        ${tierBadge(tier)}
        <span class="card-zoom" aria-hidden="true">${ICON_EXPAND}放大预览</span>
      </button>
      <div class="card-body">
        <div class="card-meta"><i class="cat-dot" aria-hidden="true"></i><span class="meta-cat">${esc(site.category)}</span><span class="idx">No. ${idx}</span></div>
        <h3><a href="${esc(site.url)}" target="_blank" rel="noopener noreferrer">${esc(site.title)}</a></h3>
        <p class="card-desc">${esc(site.description)}</p>
        <div class="card-foot">
          <a class="card-visit" href="${esc(site.url)}" target="_blank" rel="noopener noreferrer">访问网站 <span aria-hidden="true">↗</span></a>
          <div class="card-foot-right">
            <a class="card-repo" href="${esc(site.repo)}" target="_blank" rel="noopener noreferrer">源码 <span aria-hidden="true">↗</span></a>
            <button class="card-zoom-btn" type="button" data-preview="${esc(site.name)}" aria-label="放大查看 ${esc(site.title)} 首页截图" title="放大预览">${ICON_EXPAND}</button>
          </div>
        </div>
      </div>
    </article>`;
    CARD_CACHE.set(cacheKey, html);
    return html;
  }

  function featureCardHTML(site, index) {
    const tier = tierOf(site);
    return `<article class="feature-card" style="--cat:${catColor(site)}">
      <button class="fc-media" type="button" data-preview="${esc(site.name)}" aria-label="放大查看 ${esc(site.title)} 首页截图">
        <img src="assets/${esc(site.image)}" alt="${esc(imageAlt(site))}" width="960" height="600" loading="lazy" fetchpriority="low" decoding="async">
      </button>
      <span class="fc-shade" aria-hidden="true"></span>
      <div class="fc-top">${tierBadge(tier)}<span class="fc-no">No. ${noOf(site)}</span></div>
      <div class="fc-content">
        <span class="fc-cat"><i aria-hidden="true"></i>${esc(site.category)}</span>
        <h3><a href="${esc(site.url)}" target="_blank" rel="noopener noreferrer">${esc(site.title)}</a></h3>
        <p class="fc-desc">${esc(site.description)}</p>
        <div class="fc-foot">
          <span class="fc-links">
            <a href="${esc(site.url)}" target="_blank" rel="noopener noreferrer">访问网站 <span aria-hidden="true">↗</span></a>
            <a class="muted" href="${esc(site.repo)}" target="_blank" rel="noopener noreferrer">源码 <span aria-hidden="true">↗</span></a>
          </span>
          <button class="fc-zoom" type="button" data-preview="${esc(site.name)}" aria-label="放大查看 ${esc(site.title)} 首页截图" title="放大预览">${ICON_EXPAND}</button>
        </div>
      </div>
    </article>`;
  }

  /* ------------------------------------------------------------------------
     Static chrome: counts, hero, strip, legend, footers, mobile lists
     ------------------------------------------------------------------------ */

  function updateDynamicText() {
    const total = SITES.length;
    const cats = CATEGORY_ORDER.length;
    const tiers = TIER_ORDER.length;
    document.title = `网站图集 | 吴林骏 · ${total} 个网站`;
    const introCount = $('#intro-count');
    if (introCount) introCount.textContent = String(total);
    $$('[data-count]').forEach((el) => {
      el.textContent = String(total);
    });
    const winCount = $('#window-count');
    if (winCount) winCount.textContent = `${total} sites`;
    const stripLabel = $('.strip-label');
    if (stripLabel) stripLabel.textContent = `收录 ${total} 个公开网站 · ${cats} 大内容类型 · ${tiers} 级价值分层`;
    const annLong = $('.announcement-main .ann-long');
    if (annLong) annLong.textContent = `${total} 个公开网站，按类型与价值整理。`;
    const footerMeta = $('#footer-meta');
    if (footerMeta) footerMeta.textContent = `采集于 2026.12 · ${total} 个公开网站 · ${cats} 大类型 · ${tiers} 级价值`;
    const resultCount = $('#result-count');
    if (resultCount) resultCount.textContent = `${total} 个网站`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', `吴林骏的网站图集：用真实首页截图，按 ${cats} 大类型与 S/A/B/C 四级价值，整理 ${total} 个公开网站——游戏交互、智能座舱、设计工具、AI 工作流、商业研究与生活探索。`);
    if (LATEST) {
      const pill = $('#latest-pill');
      if (pill) {
        pill.href = LATEST.url;
        const text = $('.new-text', pill);
        if (text) text.textContent = LATEST.title;
      }
    }
  }

  function renderHero() {
    const mosaic = $('#hero-mosaic');
    if (!mosaic) return;
    // Keep the dark HMI hero as the tall tile when available, and showcase
    // five different screenshots across the mosaic.
    const picks = FEATURED.length >= 6
      ? [FEATURED[1], FEATURED[0], FEATURED[2], FEATURED[3], FEATURED[5]]
      : FEATURED.slice(0, 5);
    mosaic.innerHTML = picks.map((site, index) => {
      const tier = tierOf(site);
      const src = HERO_IMAGE_OVERRIDES[site.name] || `assets/${esc(site.image)}`;
      const eager = index < 2;
      const priority = index === 0 ? 'high' : eager ? 'auto' : 'low';
      return `<button class="hm-tile" type="button" data-preview="${esc(site.name)}" style="--cat:${catColor(site)}" aria-label="放大查看 ${esc(site.title)} 首页截图">
        <img src="${src}" alt="${esc(imageAlt(site))}" width="960" height="600" loading="${eager ? 'eager' : 'lazy'}" fetchpriority="${priority}" decoding="async">
        <span class="hm-shade" aria-hidden="true"></span>
        <span class="hm-caption">
          <span class="hm-kicker"><b class="hm-tier" data-tier="${tier}">${tier}</b>${TIER_META[tier].label} · ${esc(site.category)}</span>
          <span class="hm-title">${esc(site.title)}</span>
          <span class="hm-sub">${esc(site.description)}</span>
        </span>
      </button>`;
    }).join('');
    const grid = $('#featured-grid');
    if (grid) grid.innerHTML = FEATURED.map((site, index) => featureCardHTML(site, index)).join('');
  }

  function renderCategoryStrip() {
    const host = $('#category-strip');
    if (!host) return;
    host.innerHTML = CATEGORY_ORDER.map((cat) => {
      const meta = CATEGORY_META[cat];
      const count = SITES.filter((site) => site.category === cat).length;
      return `<a class="strip-item" href="#cat-${meta.slug}" style="--cat:var(${meta.colorVar})">
        <span class="cat-dot" aria-hidden="true"></span>
        <span>${esc(cat)}</span>
        <span class="strip-count">${count}</span>
      </a>`;
    }).join('');
  }

  function renderTierLegend() {
    const host = $('#tier-legend');
    if (!host) return;
    host.innerHTML = TIER_ORDER.map((tier) => {
      const count = SITES.filter((site) => tierOf(site) === tier).length;
      return `<button class="tier-legend-item" type="button" data-tier="${tier}" data-tier-shortcut="${tier}" aria-label="只看 ${tier} · ${TIER_META[tier].label}（${count} 个）">
        <span class="tl-top"><span class="tier-mark" aria-hidden="true">${tier}</span><strong>${TIER_META[tier].label}</strong><span class="tl-count">${count} 个</span></span>
        <p>${TIER_META[tier].desc}</p>
        <span class="tl-cta">只看 ${tier} 级 <span aria-hidden="true">→</span></span>
      </button>`;
    }).join('');
  }

  function renderTierFilter() {
    const host = $('#tier-filter');
    if (!host) return;
    const buttons = [{ key: 'ALL', label: '全部' }, ...TIER_ORDER.map((tier) => ({ key: tier, label: TIER_META[tier].label, letter: tier }))];
    host.innerHTML = buttons.map((btn) => `<button class="tf-btn" type="button" data-tier="${btn.key}" aria-pressed="${btn.key === state.tier}">${btn.letter ? `<span class="tf-letter">${btn.letter}</span>` : ''}${esc(btn.label)}</button>`).join('');
    host.addEventListener('click', (event) => {
      const btn = event.target.closest('button[data-tier]');
      if (!btn) return;
      state.tier = btn.dataset.tier;
      syncTierButtons();
      renderDirectory();
    });
  }

  function syncTierButtons() {
    $$('#tier-filter .tf-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.tier === state.tier));
    });
  }

  function renderCatChips() {
    const host = $('#cat-chips');
    if (!host) return;
    const all = `<button class="cat-chip is-active" type="button" data-cat-chip="__all">全部站点 <span class="cat-count">${SITES.length}</span></button>`;
    const chips = CATEGORY_ORDER.map((cat) => {
      const meta = CATEGORY_META[cat];
      const count = SITES.filter((site) => site.category === cat).length;
      return `<button class="cat-chip" type="button" data-cat-chip="${esc(cat)}" style="--cat:var(${meta.colorVar})"><span class="cat-dot" aria-hidden="true"></span>${esc(cat)} <span class="cat-count">${count}</span></button>`;
    }).join('');
    host.innerHTML = all + chips;
  }

  function renderFooterAndMobile() {
    const footerCats = $('#footer-categories');
    if (footerCats) {
      footerCats.innerHTML = CATEGORY_ORDER.map((cat) => {
        const meta = CATEGORY_META[cat];
        const count = SITES.filter((site) => site.category === cat).length;
        return `<li><a href="#cat-${meta.slug}"><span class="f-dot" style="--cat:var(${meta.colorVar})"></span>${esc(cat)}<span class="f-count">${count}</span></a></li>`;
      }).join('');
    }
    const footerTiers = $('#footer-tiers');
    if (footerTiers) {
      footerTiers.innerHTML = TIER_ORDER.map((tier) => {
        const count = SITES.filter((site) => tierOf(site) === tier).length;
        return `<li><button class="link-btn" type="button" data-tier="${tier}" data-tier-shortcut="${tier}"><span class="tier-mark" aria-hidden="true">${tier}</span>${tier} · ${TIER_META[tier].label}<span class="f-count">${count}</span></button></li>`;
      }).join('');
    }
    const mobileCats = $('#mobile-cats');
    if (mobileCats) {
      mobileCats.innerHTML = CATEGORY_ORDER.map((cat) => {
        const meta = CATEGORY_META[cat];
        const count = SITES.filter((site) => site.category === cat).length;
        return `<a class="mobile-cat" href="#cat-${meta.slug}" style="--cat:var(${meta.colorVar})"><span class="cat-dot" aria-hidden="true"></span>${esc(cat)}<span class="count">${count}</span></a>`;
      }).join('');
    }
    const mobileTiers = $('#mobile-tiers');
    if (mobileTiers) {
      mobileTiers.innerHTML = TIER_ORDER.map((tier) => {
        const count = SITES.filter((site) => tierOf(site) === tier).length;
        return `<button class="mobile-tier" type="button" data-tier="${tier}" data-tier-shortcut="${tier}"><span class="tier-mark" aria-hidden="true">${tier}</span>${TIER_META[tier].label}<span class="count">${count}</span></button>`;
      }).join('');
    }
  }

  /* ------------------------------------------------------------------------
     Filtering + directory
     ------------------------------------------------------------------------ */

  function matches(site) {
    if (state.tier !== 'ALL' && tierOf(site) !== state.tier) return false;
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    return [site.title, site.description, site.category, site.name, site.tier, TIER_META[tierOf(site)].label]
      .join(' ').toLowerCase().includes(q);
  }

  function getFiltered() {
    const out = [];
    for (const cat of CATEGORY_ORDER) {
      const group = SITES.filter((site) => site.category === cat && matches(site));
      if (!group.length) continue;
      for (const tier of TIER_ORDER) {
        for (const site of group) if (tierOf(site) === tier) out.push(site);
      }
    }
    return out;
  }

  function filteredCountForCategory(cat, filtered) {
    return filtered.filter((site) => site.category === cat).length;
  }

  function renderDirectory() {
    const host = $('#sections');
    if (!host) return;
    const filtered = getFiltered();
    visibleSites = filtered;
    const parts = [];

    for (const cat of CATEGORY_ORDER) {
      const items = filtered.filter((site) => site.category === cat);
      if (!items.length) continue;
      const meta = CATEGORY_META[cat];
      const countChips = TIER_ORDER.map((tier) => {
        const n = items.filter((site) => tierOf(site) === tier).length;
        return n ? `<span class="cat-count-chip" data-tier="${tier}"><b>${tier}</b>${TIER_META[tier].label} ${n}</span>` : '';
      }).join('');

      const tierBlocks = TIER_ORDER.map((tier) => {
        const group = items.filter((site) => tierOf(site) === tier);
        if (!group.length) return '';
        const cards = group.map((site, index) => cardHTML(site, {
          lastOdd: tier === 'S' && group.length % 2 === 1 && index === group.length - 1
        })).join('');
        return `<div class="tier-block" data-tier="${tier}">
          <div class="tier-head">
            <span class="tier-mark" aria-hidden="true">${tier}</span>
            <strong>${tier} · ${TIER_META[tier].label}</strong>
            <span class="tier-desc">${TIER_META[tier].desc}</span>
            <span class="tier-line" aria-hidden="true"></span>
            <span class="tier-count">${group.length}</span>
          </div>
          <div class="cards-grid">${cards}</div>
        </div>`;
      }).join('');

      parts.push(`<section class="category" id="cat-${meta.slug}" data-category="${esc(cat)}" aria-labelledby="cat-title-${meta.slug}" style="--cat:var(${meta.colorVar})">
        <header class="category-head">
          <span class="cat-no" aria-hidden="true">${meta.no}</span>
          <div class="cat-heading">
            <h2 id="cat-title-${meta.slug}">${esc(cat)}</h2>
            <p>${esc(meta.desc)}</p>
          </div>
          <div class="cat-counts" aria-label="${esc(cat)}各分级数量">${countChips}</div>
        </header>
        ${tierBlocks}
      </section>`);
    }

    host.innerHTML = parts.join('');
    const active = state.query.trim() !== '' || state.tier !== 'ALL';
    const empty = $('#empty');
    if (empty) empty.hidden = filtered.length !== 0;
    const rc = $('#result-count');
    if (rc) rc.textContent = active ? `显示 ${filtered.length} / ${SITES.length} 个网站` : `${SITES.length} 个网站`;
    const clearBtn = $('#filter-clear');
    if (clearBtn) clearBtn.hidden = !active;
    updateCatChipCounts(filtered);
    updateScrollSpy();
  }

  function updateCatChipCounts(filtered) {
    $$('#cat-chips .cat-chip').forEach((chip) => {
      const cat = chip.dataset.catChip;
      const countEl = $('.cat-count', chip);
      if (cat === '__all') {
        if (countEl) countEl.textContent = String(filtered.length);
        chip.classList.toggle('is-empty', filtered.length === 0);
        return;
      }
      const count = filteredCountForCategory(cat, filtered);
      if (countEl) countEl.textContent = String(count);
      chip.classList.toggle('is-empty', count === 0);
    });
  }

  /* ------------------------------------------------------------------------
     Search + reset
     ------------------------------------------------------------------------ */

  function clearFilters({ focusSearch = false } = {}) {
    state.query = '';
    state.tier = 'ALL';
    const input = $('#search');
    if (input) input.value = '';
    syncTierButtons();
    renderDirectory();
    if (focusSearch && input) input.focus();
  }

  function initSearch() {
    const input = $('#search');
    if (!input) return;
    let searchTimer = 0;
    input.addEventListener('input', () => {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(() => {
        state.query = input.value;
        renderDirectory();
      }, 60);
    });
    input.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (input.value) {
        window.clearTimeout(searchTimer);
        input.value = '';
        state.query = '';
        renderDirectory();
      } else {
        input.blur();
      }
    });
    document.addEventListener('keydown', (event) => {
      const tag = (event.target && event.target.tagName) || '';
      if (event.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(tag) && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        input.focus();
        input.select();
      }
    });
    const clearBtn = $('#filter-clear');
    if (clearBtn) clearBtn.addEventListener('click', () => clearFilters({ focusSearch: false }));
    const reset = $('#reset');
    if (reset) reset.addEventListener('click', () => clearFilters({ focusSearch: true }));
  }

  /* ------------------------------------------------------------------------
     Navigation: scroll spy, header state, category chips, mobile drawer
     ------------------------------------------------------------------------ */

  function scrollToElement(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: 'auto', block: 'start' });
  }

  function setActiveChip(cat) {
    $$('#cat-chips .cat-chip').forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.catChip === cat);
    });
  }

  function updateScrollSpy() {
    const sections = $$('.category');
    if (!sections.length) {
      setActiveChip('__all');
      return;
    }
    const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 72;
    const line = headerH + 158;
    let active = '__all';
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= line) active = section.dataset.category;
      else break;
    }
    setActiveChip(active);
  }

  function updateHeader() {
    const header = $('#site-header');
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      scrollTicking = false;
      updateHeader();
      updateScrollSpy();
    });
  }

  function initCategoryChips() {
    const host = $('#cat-chips');
    if (!host) return;
    host.addEventListener('click', (event) => {
      const chip = event.target.closest('.cat-chip');
      if (!chip) return;
      const cat = chip.dataset.catChip;
      if (cat === '__all') {
        setActiveChip('__all');
        scrollToElement($('#directory'));
        return;
      }
      const meta = CATEGORY_META[cat];
      const target = meta ? document.getElementById(`cat-${meta.slug}`) : null;
      if (!target) return;
      setActiveChip(cat);
      scrollToElement(target);
    });
  }

  // Tier shortcuts (legend cards, mega menu, mobile drawer, footer)
  function setTierShortcut(tier, { scroll = true } = {}) {
    if (!TIER_ORDER.includes(tier)) return;
    state.tier = tier;
    syncTierButtons();
    renderDirectory();
    closeNav();
    closeMobileMenu();
    if (scroll) scrollToElement($('#directory'));
  }

  function initTierShortcuts() {
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-tier-shortcut]');
      if (!trigger) return;
      event.preventDefault();
      setTierShortcut(trigger.dataset.tierShortcut, { scroll: true });
    });
  }

  /* ------------------------------------------------------------------------
     Desktop mega menus
     ------------------------------------------------------------------------ */

  const navLayer = $('#nav-dropdown-layer');
  const navTriggers = $$('.nav-trigger');
  let openNav = null;
  let openTrigger = null;

  function categoryMenuHTML() {
    const items = CATEGORY_ORDER.map((cat) => {
      const meta = CATEGORY_META[cat];
      const count = SITES.filter((site) => site.category === cat).length;
      return `<a class="dd-cat" href="#cat-${meta.slug}" data-menu-link style="--cat:var(${meta.colorVar})">
        <span class="dd-dot" aria-hidden="true"></span>
        <span class="dd-body">
          <span class="dd-title">${esc(cat)}<em>${meta.no} · ${count} 个</em></span>
          <span class="dd-desc">${esc(meta.desc)}</span>
        </span>
      </a>`;
    }).join('');
    const latest = LATEST
      ? `<a class="dd-new" href="${esc(LATEST.url)}" target="_blank" rel="noopener noreferrer"><span class="new-tag">New</span><span>最新收录</span><span class="dd-new-title">${esc(LATEST.title)}</span><span class="dd-new-arrow" aria-hidden="true">→</span></a>`
      : '';
    return `<div class="nav-panel">
      <div class="nav-panel-inner">
        ${items}
        <div class="dd-foot">${latest}<a class="dd-all" href="#directory" data-menu-link>全部 ${SITES.length} 个网站 <span aria-hidden="true">↓</span></a></div>
      </div>
    </div>`;
  }

  function tierMenuHTML() {
    const items = TIER_ORDER.map((tier) => {
      const count = SITES.filter((site) => tierOf(site) === tier).length;
      return `<button class="dd-tier" type="button" data-tier="${tier}" data-tier-shortcut="${tier}">
        <span class="dd-tier-top"><span class="tier-mark" aria-hidden="true">${tier}</span>${TIER_META[tier].label}<span class="dd-tier-count">${count}</span></span>
        <p>${TIER_META[tier].desc}</p>
      </button>`;
    }).join('');
    return `<div class="nav-panel">
      <div class="nav-panel-inner">
        ${items}
        <div class="nav-panel-foot">
          <span class="dd-new"><span class="new-tag">Tip</span><span>每个类型内都按 S → A → B → C 排序</span></span>
          <a class="dd-all" href="#directory" data-menu-link>进入目录 <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </div>`;
  }

  function openNavMenu(name, trigger, { focusFirst = false } = {}) {
    if (!navLayer) return;
    closeMobileMenu();
    openNav = name;
    openTrigger = trigger;
    navTriggers.forEach((btn) => btn.setAttribute('aria-expanded', String(btn === trigger)));
    navLayer.dataset.menu = name;
    navLayer.innerHTML = name === 'categories' ? categoryMenuHTML() : tierMenuHTML();
    navLayer.hidden = false;
    if (focusFirst) {
      const first = navLayer.querySelector('a[href], button');
      if (first) first.focus({ preventScroll: true });
    }
  }

  function closeNav({ restoreFocus = false } = {}) {
    if (!openNav) return;
    const previous = openTrigger;
    openNav = null;
    openTrigger = null;
    if (navLayer) {
      navLayer.hidden = true;
      navLayer.innerHTML = '';
      navLayer.removeAttribute('data-menu');
    }
    navTriggers.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
    if (restoreFocus && previous) previous.focus({ preventScroll: true });
  }

  function initNavMenus() {
    if (!navLayer) return;
    navTriggers.forEach((trigger) => {
      const name = trigger.dataset.menu;
      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (openNav === name) closeNav();
        else openNavMenu(name, trigger);
      });
      trigger.addEventListener('pointerenter', () => {
        if (openNav && openNav !== name) openNavMenu(name, trigger);
      });
      trigger.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          openNavMenu(name, trigger, { focusFirst: true });
        }
      });
    });

    navLayer.addEventListener('click', (event) => {
      if (event.target.closest('[data-menu-link]')) closeNav();
    });

    navLayer.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeNav({ restoreFocus: true });
        return;
      }
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      const items = $$('a[href], button:not([disabled])', navLayer);
      if (!items.length) return;
      const current = items.indexOf(document.activeElement);
      let next = current;
      if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = items.length - 1;
      else if (event.key === 'ArrowDown') next = current < 0 ? 0 : (current + 1) % items.length;
      else if (event.key === 'ArrowUp') next = current <= 0 ? items.length - 1 : current - 1;
      event.preventDefault();
      items[next].focus({ preventScroll: true });
    });

    document.addEventListener('pointerdown', (event) => {
      if (!openNav) return;
      if (navLayer.contains(event.target)) return;
      if (event.target.closest && event.target.closest('.nav-trigger')) return;
      closeNav();
    });

    window.addEventListener('scroll', () => {
      if (openNav) closeNav();
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Mobile drawer
     ------------------------------------------------------------------------ */

  const mobileMenu = $('#mobile-menu');
  const menuToggle = $('#menu-toggle');

  function openMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    closeNav();
    mobileMenu.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', '关闭导航菜单');
    document.documentElement.classList.add('menu-open');
    const first = mobileMenu.querySelector('a[href], button');
    if (first) first.focus({ preventScroll: true });
  }

  function closeMobileMenu({ restoreFocus = false } = {}) {
    if (!mobileMenu || mobileMenu.hidden) return;
    mobileMenu.hidden = true;
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', '打开导航菜单');
    }
    document.documentElement.classList.remove('menu-open');
    if (restoreFocus && menuToggle) menuToggle.focus({ preventScroll: true });
  }

  function initMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    menuToggle.addEventListener('click', () => {
      if (mobileMenu.hidden) openMobileMenu();
      else closeMobileMenu();
    });
    mobileMenu.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (link) closeMobileMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024) closeMobileMenu();
    });
  }

  /* ------------------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------------------ */

  const lightbox = $('#lightbox');
  let lbList = [];
  let lbIndex = 0;

  function lbRender() {
    const site = lbList[lbIndex];
    if (!site || !lightbox) return;
    const tier = tierOf(site);
    const img = $('#lb-img');
    if (img) {
      img.src = `assets/${site.image}`;
      img.alt = imageAlt(site);
    }
    const title = $('#lb-title');
    if (title) title.textContent = site.title;
    const desc = $('#lb-desc');
    if (desc) desc.textContent = site.description;
    const badges = $('#lb-badges');
    if (badges) {
      badges.innerHTML = `<span class="lb-pill lb-pill-tier" data-tier="${tier}"><b>${tier} · ${TIER_META[tier].label}</b></span><span class="lb-pill"><b>${esc(site.category)}</b></span><span class="lb-pill">No. ${noOf(site)}</span>`;
    }
    const visit = $('#lb-visit');
    if (visit) visit.href = site.url;
    const repo = $('#lb-repo');
    if (repo) repo.href = site.repo;
    const lbNo = $('#lb-no');
    if (lbNo) lbNo.textContent = `No. ${noOf(site)}`;
    const pos = $('#lb-pos');
    if (pos) pos.textContent = `${lbIndex + 1} / ${lbList.length}`;
    const prev = $('#lb-prev');
    if (prev) prev.disabled = lbIndex <= 0;
    const next = $('#lb-next');
    if (next) next.disabled = lbIndex >= lbList.length - 1;
  }

  function openLightbox(name) {
    const site = SITE_BY_NAME.get(name);
    if (!site || !lightbox) return;
    const inVisible = visibleSites.some((item) => item.name === name);
    lbList = inVisible && visibleSites.length ? visibleSites.slice() : SITES.slice();
    lbIndex = Math.max(0, lbList.findIndex((item) => item.name === name));
    lbRender();
    if (!lightbox.open) {
      lightbox.showModal();
      document.documentElement.classList.add('lb-open');
    }
  }

  function stepLightbox(delta) {
    const nextIndex = lbIndex + delta;
    if (nextIndex < 0 || nextIndex >= lbList.length) return;
    lbIndex = nextIndex;
    lbRender();
  }

  function closeLightbox() {
    if (lightbox && lightbox.open) lightbox.close();
  }

  function initLightbox() {
    if (!lightbox) return;
    const closeBtn = $('#lb-close');
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    const prev = $('#lb-prev');
    if (prev) prev.addEventListener('click', () => stepLightbox(-1));
    const next = $('#lb-next');
    if (next) next.addEventListener('click', () => stepLightbox(1));
    lightbox.addEventListener('close', () => {
      document.documentElement.classList.remove('lb-open');
    });
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (event) => {
      if (!lightbox.open) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
      }
    });
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-preview]');
      if (!trigger) return;
      event.preventDefault();
      openLightbox(trigger.dataset.preview);
    });
  }

  /* ------------------------------------------------------------------------
     Global escape handling
     ------------------------------------------------------------------------ */

  function initGlobalKeys() {
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (lightbox && lightbox.open) return;
      if (openNav) {
        event.preventDefault();
        closeNav({ restoreFocus: true });
      } else if (mobileMenu && !mobileMenu.hidden) {
        event.preventDefault();
        closeMobileMenu({ restoreFocus: true });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */

  function init() {
    updateDynamicText();
    renderHero();
    renderCategoryStrip();
    renderTierLegend();
    renderTierFilter();
    renderCatChips();
    renderFooterAndMobile();
    initSearch();
    initCategoryChips();
    initNavMenus();
    initMobileMenu();
    initLightbox();
    initTierShortcuts();
    initGlobalKeys();
    updateHeader();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    // Let the pre-rendered hero and featured sections paint first, then build
    // the long directory on the next tick (the skeleton is visible meanwhile).
    window.setTimeout(renderDirectory, 0);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // Optional offline/repeat-visit acceleration. Network-first for HTML/data,
  // cache-first for versioned static assets (see sw.js for details).
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js?v=20261227b').catch(() => {});
    });
  }
})();
