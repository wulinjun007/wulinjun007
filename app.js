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
  const SITE_NO = new Map(SITES.map((site, i) => [site.name, String(i + 1).padStart(3, '0')]));
  const SITE_BY_NAME = new Map(SITES.map(site => [site.name, site]));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const $ = sel => document.querySelector(sel);
  const esc = value => String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const tierLabel = site => `${site.tier || 'B'} · ${TIER_META[site.tier || 'B'].label}`;
  const catColor = site => `var(${(CATEGORY_META[site.category] || {}).colorVar || '--accent'})`;

  const state = { query: '', tier: 'ALL' };
  let visibleSites = [];
  let revealObserver = null;

  /* ---------- Theme ---------- */
  function applyTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#30343b' : '#f5f5f7');
    const btn = $('#theme-toggle');
    if (btn) btn.setAttribute('aria-label', next === 'dark' ? '切换到浅色外观' : '切换到深色外观');
  }
  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem('gallery-theme'); } catch (err) { /* ignore */ }
    applyTheme(saved || document.documentElement.dataset.theme || 'light');
    const btn = $('#theme-toggle');
    if (btn) btn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('gallery-theme', next); } catch (err) { /* ignore */ }
    });
  }

  /* ---------- Filtering ---------- */
  function matches(site) {
    if (state.tier !== 'ALL' && (site.tier || 'B') !== state.tier) return false;
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    return [site.title, site.description, site.category, site.name, site.tier, TIER_META[site.tier || 'B'].label]
      .join(' ').toLowerCase().includes(q);
  }
  function getFiltered() {
    const out = [];
    for (const cat of CATEGORY_ORDER) {
      const group = SITES.filter(site => site.category === cat && matches(site));
      if (!group.length) continue;
      for (const tier of TIER_ORDER) {
        for (const site of group) if ((site.tier || 'B') === tier) out.push(site);
      }
    }
    return out;
  }

  /* ---------- Card markup ---------- */
  function cardHTML(site, opts = {}) {
    const tier = site.tier || 'B';
    const cls = opts.feature ? 'feature-card' : 'card';
    const loading = opts.eager ? 'eager' : 'lazy';
    return `<article class="${cls}" data-name="${esc(site.name)}" style="--cat-color:${catColor(site)}">
      <button class="thumb" type="button" data-preview="${esc(site.name)}" aria-label="放大查看 ${esc(site.title)} 首页截图">
        <img src="assets/${esc(site.image)}" alt="${esc(site.image_alt || site.title + ' 网站首页截图')}" width="960" height="600" loading="${loading}" decoding="async">
        <span class="tier-badge" data-tier="${tier}"><b>${tier}</b>${TIER_META[tier].label}</span>
      </button>
      <div class="card-body">
        <div class="card-meta"><span class="dot" aria-hidden="true"></span><span>${esc(site.category)}</span><span class="idx">No. ${SITE_NO.get(site.name) || '000'}</span></div>
        <h3><a href="${esc(site.url)}" target="_blank" rel="noopener noreferrer">${esc(site.title)}</a></h3>
        <p class="card-desc">${esc(site.description)}</p>
        <div class="card-actions">
          <a class="visit" href="${esc(site.url)}" target="_blank" rel="noopener noreferrer">访问网站 <span aria-hidden="true">↗</span></a>
          <a class="repo" href="${esc(site.repo)}" target="_blank" rel="noopener noreferrer">源码 <span aria-hidden="true">↗</span></a>
          <button class="zoom" type="button" data-preview="${esc(site.name)}">看大图</button>
        </div>
      </div>
    </article>`;
  }

  /* ---------- Static chrome (nav, filters, featured, hero) ---------- */
  function renderCatNav() {
    const nav = $('#cat-nav');
    if (!nav) return;
    const all = `<a class="cat-link is-active" href="#directory" data-cat="__all"><span class="cat-dot" aria-hidden="true"></span><span class="cat-name">全部站点</span><span class="cat-count">${SITES.length}</span></a>`;
    const links = CATEGORY_ORDER.map(cat => {
      const meta = CATEGORY_META[cat];
      const count = SITES.filter(site => site.category === cat).length;
      return `<a class="cat-link" href="#cat-${meta.slug}" data-cat="${esc(cat)}" style="--c:var(${meta.colorVar})">
        <span class="cat-dot" aria-hidden="true"></span><span class="cat-name">${esc(cat)}</span><span class="cat-count">${count}</span>
      </a>`;
    }).join('');
    nav.innerHTML = all + links;
    nav.addEventListener('click', event => {
      const link = event.target.closest('.cat-link');
      if (!link) return;
      const cat = link.dataset.cat;
      if (cat === '__all') {
        event.preventDefault();
        const target = $('#directory');
        if (target) target.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
        setActiveNav('__all');
        return;
      }
      const target = document.getElementById(`cat-${CATEGORY_META[cat].slug}`);
      if (!target) {
        event.preventDefault();
        return;
      }
      event.preventDefault();
      target.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
      setActiveNav(cat);
    });
  }
  function setActiveNav(cat) {
    document.querySelectorAll('.cat-link').forEach(link => {
      link.classList.toggle('is-active', link.dataset.cat === cat);
    });
  }
  function updateNavCounts() {
    const filtered = getFiltered();
    document.querySelectorAll('.cat-link').forEach(link => {
      const cat = link.dataset.cat;
      const countEl = link.querySelector('.cat-count');
      if (cat === '__all') {
        if (countEl) countEl.textContent = filtered.length;
        link.classList.toggle('is-empty', filtered.length === 0);
        return;
      }
      const count = filtered.filter(site => site.category === cat).length;
      if (countEl) countEl.textContent = count;
      link.classList.toggle('is-empty', count === 0);
    });
  }
  function renderTierFilter() {
    const host = $('#tier-filter');
    if (!host) return;
    const buttons = [{ key: 'ALL', label: '全部' }, ...TIER_ORDER.map(t => ({ key: t, label: TIER_META[t].label, letter: t }))];
    host.innerHTML = buttons.map(btn => `<button type="button" data-tier="${btn.key}" aria-pressed="${btn.key === state.tier}">${btn.letter ? `<span class="tf-letter">${btn.letter}</span>` : ''}${esc(btn.label)}</button>`).join('');
    host.addEventListener('click', event => {
      const btn = event.target.closest('button[data-tier]');
      if (!btn) return;
      state.tier = btn.dataset.tier;
      host.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      renderDirectory();
    });
  }
  function renderTierLegend() {
    const host = $('#tier-legend');
    if (!host) return;
    host.innerHTML = TIER_ORDER.map(tier => {
      const count = SITES.filter(site => (site.tier || 'B') === tier).length;
      return `<div class="tier-legend-item">
        <span class="tier-dot tier-dot-${tier.toLowerCase()}" aria-hidden="true">${tier}</span>
        <span><strong>${TIER_META[tier].label} · ${count} 个</strong>${TIER_META[tier].desc}</span>
      </div>`;
    }).join('');
  }
  function renderHeroAndFeatured() {
    const featured = SITES.filter(site => site.featured).slice(0, 6);
    const mosaicSites = [featured[0], featured[1], featured[2], featured[3], featured[5]].filter(Boolean);
    const mosaic = $('#hero-mosaic');
    if (mosaic) {
      mosaic.innerHTML = mosaicSites.map((site, i) => `<button type="button" data-preview="${esc(site.name)}" aria-label="放大查看 ${esc(site.title)} 首页截图" style="--cat-color:${catColor(site)}">
        <img src="assets/${esc(site.image)}" alt="${esc(site.image_alt || site.title + ' 网站首页截图')}" width="960" height="600" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async">
        <span class="tile-title">${esc(site.title)}</span>
      </button>`).join('');
    }
    const grid = $('#featured-grid');
    if (grid) grid.innerHTML = featured.map((site, i) => cardHTML(site, { feature: true, eager: i < 3 })).join('');
    const stats = $('#hero-stats');
    if (stats) {
      const dts = stats.querySelectorAll('dt');
      if (dts[0]) dts[0].textContent = String(SITES.length);
      if (dts[1]) dts[1].textContent = String(CATEGORY_ORDER.length);
      if (dts[2]) dts[2].textContent = String(TIER_ORDER.length);
    }
    const intro = document.querySelector('.intro');
    if (intro) intro.textContent = intro.textContent.replace(/\d+\s*个公开网站/, `${SITES.length} 个公开网站`);
    document.title = `网站图集 | 吴林骏 · ${SITES.length} 个网站`;
  }

  /* ---------- Directory render ---------- */
  function renderDirectory() {
    const host = $('#sections');
    if (!host) return;
    const filtered = getFiltered();
    visibleSites = filtered;
    const parts = [];
    for (const cat of CATEGORY_ORDER) {
      const items = filtered.filter(site => site.category === cat);
      if (!items.length) continue;
      const meta = CATEGORY_META[cat];
      const counts = TIER_ORDER.map(t => [t, items.filter(site => (site.tier || 'B') === t).length]).filter(([, n]) => n > 0);
      const countChips = counts.map(([t, n]) => `<span><b>${t}</b>${TIER_META[t].label} ${n}</span>`).join('');
      const tiers = TIER_ORDER.map(tier => {
        const group = items.filter(site => (site.tier || 'B') === tier);
        if (!group.length) return '';
        return `<div class="tier-block" data-tier="${tier}">
          <div class="tier-head">
            <span class="tier-mark" data-tier="${tier}" aria-hidden="true">${tier}</span>
            <strong>${tier} · ${TIER_META[tier].label}</strong>
            <span class="tier-desc">${TIER_META[tier].desc}</span>
            <span class="tier-rule" aria-hidden="true"></span>
            <span class="tier-count">${group.length}</span>
          </div>
          <div class="grid">${group.map(site => cardHTML(site)).join('')}</div>
        </div>`;
      }).join('');
      parts.push(`<section class="category" id="cat-${meta.slug}" data-category="${esc(cat)}" aria-labelledby="cat-title-${meta.slug}" style="--cat-color:var(${meta.colorVar})">
        <header class="cat-head">
          <span class="cat-no" aria-hidden="true">${meta.no}</span>
          <div>
            <div class="cat-title-row"><h2 id="cat-title-${meta.slug}">${esc(cat)}</h2></div>
            <p class="cat-desc">${esc(meta.desc)}</p>
          </div>
          <div class="cat-counts" aria-label="${esc(cat)}各分级数量">${countChips}</div>
        </header>
        ${tiers}
      </section>`);
    }
    host.innerHTML = parts.join('');
    const empty = $('#empty');
    if (empty) empty.hidden = filtered.length !== 0;
    const rc = $('#result-count');
    if (rc) {
      const active = state.query.trim() || state.tier !== 'ALL';
      rc.textContent = active ? `显示 ${filtered.length} / ${SITES.length} 个网站` : `共 ${SITES.length} 个网站`;
    }
    updateNavCounts();
    setupReveal();
    updateActiveNav();
  }

  function setupReveal() {
    if (revealObserver) { revealObserver.disconnect(); revealObserver = null; }
    const blocks = [...document.querySelectorAll('.tier-block')];
    if (!blocks.length) return;
    const skip = reducedMotion.matches || state.query.trim() || state.tier !== 'ALL';
    if (skip || !('IntersectionObserver' in window)) {
      blocks.forEach(block => block.classList.add('is-in'));
      return;
    }
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
    blocks.forEach(block => revealObserver.observe(block));
  }

  /* ---------- Scroll spy ---------- */
  let scrollTicking = false;
  function updateActiveNav() {
    const sections = [...document.querySelectorAll('.category')];
    if (!sections.length) { setActiveNav('__all'); return; }
    let active = '__all';
    const line = 150;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= line) active = section.dataset.category;
      else break;
    }
    setActiveNav(active);
  }
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => { scrollTicking = false; updateActiveNav(); });
  }

  /* ---------- Lightbox ---------- */
  const lightbox = $('#lightbox');
  let lbIndex = 0;
  let lbList = [];
  function lbHTML(site) {
    const tier = site.tier || 'B';
    $('#lb-img').src = `assets/${site.image}`;
    $('#lb-img').alt = site.image_alt || `${site.title} 网站首页截图`;
    $('#lb-title').textContent = site.title;
    $('#lb-desc').textContent = site.description;
    $('#lb-badges').innerHTML = `<span class="pill pill-tier"><b>${tier} · ${TIER_META[tier].label}</b></span><span class="pill"><b>${esc(site.category)}</b></span><span class="pill">No. ${SITE_NO.get(site.name) || '000'}</span>`;
    $('#lb-visit').href = site.url;
    $('#lb-repo').href = site.repo;
    $('#lb-pos').textContent = `${lbIndex + 1} / ${lbList.length}`;
    $('#lb-prev').disabled = lbIndex <= 0;
    $('#lb-next').disabled = lbIndex >= lbList.length - 1;
  }
  function openLightbox(name) {
    const site = SITE_BY_NAME.get(name);
    if (!site || !lightbox) return;
    lbList = visibleSites.length ? visibleSites : SITES;
    lbIndex = Math.max(0, lbList.findIndex(item => item.name === name));
    lbHTML(lbList[lbIndex] || site);
    if (!lightbox.open) {
      lightbox.showModal();
      document.body.classList.add('lb-open');
    }
  }
  function stepLightbox(delta) {
    const next = lbIndex + delta;
    if (next < 0 || next >= lbList.length) return;
    lbIndex = next;
    lbHTML(lbList[lbIndex]);
  }
  function closeLightbox() {
    if (lightbox && lightbox.open) lightbox.close();
  }
  function initLightbox() {
    if (!lightbox) return;
    $('#lb-close').addEventListener('click', closeLightbox);
    $('#lb-prev').addEventListener('click', () => stepLightbox(-1));
    $('#lb-next').addEventListener('click', () => stepLightbox(1));
    lightbox.addEventListener('close', () => document.body.classList.remove('lb-open'));
    lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', event => {
      if (!lightbox.open) return;
      if (event.key === 'ArrowLeft') { event.preventDefault(); stepLightbox(-1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); stepLightbox(1); }
    });
    document.addEventListener('click', event => {
      const trigger = event.target.closest('[data-preview]');
      if (!trigger) return;
      event.preventDefault();
      openLightbox(trigger.dataset.preview);
    });
  }

  /* ---------- Search & reset ---------- */
  function initSearch() {
    const input = $('#search');
    if (!input) return;
    let raf = 0;
    input.addEventListener('input', () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        state.query = input.value;
        renderDirectory();
      });
    });
    input.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        if (input.value) {
          input.value = '';
          state.query = '';
          renderDirectory();
        } else {
          input.blur();
        }
      }
    });
    document.addEventListener('keydown', event => {
      const tag = (event.target && event.target.tagName) || '';
      if (event.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(tag) && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        input.focus();
        input.select();
      }
    });
    const reset = $('#reset');
    if (reset) reset.addEventListener('click', () => {
      state.query = '';
      state.tier = 'ALL';
      input.value = '';
      const tierHost = $('#tier-filter');
      if (tierHost) tierHost.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tier === 'ALL')));
      renderDirectory();
      input.focus();
    });
  }

  /* ---------- Init ---------- */
  function init() {
    initTheme();
    renderCatNav();
    renderTierFilter();
    renderTierLegend();
    renderHeroAndFeatured();
    initSearch();
    initLightbox();
    renderDirectory();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
