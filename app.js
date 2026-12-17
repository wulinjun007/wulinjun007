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
    if (meta) meta.setAttribute('content', next === 'dark' ? '#09090a' : '#f5f5f7');
    const btn = $('#theme-toggle');
    if (btn) btn.setAttribute('aria-label', next === 'dark' ? '切换到浅色外观' : '切换到深色外观');
    window.dispatchEvent(new CustomEvent('themechange', { detail: next }));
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


  /* ---------- Ambient background (warm terrain mesh + orb + ripple) ---------- */
  function initAmbient() {
    const canvas = $('#ambientCanvas');
    const dustCanvas = $('#dustCanvas');
    const orb = $('#mouseOrb');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    const dustCtx = dustCanvas ? dustCanvas.getContext('2d', { alpha: true }) : null;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isDark = () => document.documentElement.dataset.theme === 'dark';
    const COLS = 46, ROWS = 27;
    const bokeh = Array.from({ length: 9 }, () => ({
      x: Math.random(), y: Math.random(), r: 46 + Math.random() * 90,
      vx: (Math.random() - 0.5) * 0.006, vy: -0.002 - Math.random() * 0.004,
      phase: Math.random() * Math.PI * 2, speed: 0.18 + Math.random() * 0.22
    }));
    const dustOrbs = Array.from({ length: 5 }, () => ({
      x: Math.random(), y: Math.random(), r: 170 + Math.random() * 190,
      vx: (Math.random() - 0.5) * 0.004, vy: -0.0015 - Math.random() * 0.003,
      phase: Math.random() * Math.PI * 2, speed: 0.16 + Math.random() * 0.2
    }));
    const dustParticles = Array.from({ length: 70 }, (_, i) => ({
      x: Math.random(), y: Math.random(), r: 0.7 + Math.random() * 1.5,
      vx: (Math.random() - 0.5) * 0.006, vy: -0.003 - Math.random() * 0.007,
      phase: Math.random() * Math.PI * 2, speed: 0.35 + Math.random() * 0.85
    }));
    const particles = Array.from({ length: 74 }, (_, i) => ({
      x: Math.random(), y: Math.random(), r: 0.55 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.004, vy: -0.002 - Math.random() * 0.006,
      phase: Math.random() * Math.PI * 2, speed: 0.4 + Math.random() * 0.9
    }));
    let W = 0, H = 0, dpr = 1;
    let px = 0, py = 0, tx = 0, ty = 0;
    let orbX = 0, orbY = 0, orbTX = 0, orbTY = 0, orbVisible = false;
    let raf = 0;
    let lastFrame = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (dustCanvas && dustCtx) {
        dustCanvas.width = Math.max(1, Math.round(W * dpr));
        dustCanvas.height = Math.max(1, Math.round(H * dpr));
        dustCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      if (reduced.matches) { draw(0); drawDust(0); }
    }

    function draw(ms) {
      if (!ctx || !W || !H || !isDark()) return;
      const t = ms * 0.001;
      ctx.clearRect(0, 0, W, H);
      const cx = W * 0.5 + px * 26;
      const rows = [];
      for (let j = 0; j <= ROWS; j++) {
        const d = j / ROWS;
        const persp = Math.pow(d, 1.42);
        const yBase = H * (0.10 + 0.94 * persp);
        const spanX = W * (0.40 + 0.92 * persp);
        const amp = H * 0.05 * (0.35 + persp * 1.15);
        const row = [];
        for (let i = 0; i <= COLS; i++) {
          const u = i / COLS - 0.5;
          const wave = Math.sin(u * 6.4 + t * 0.24 + py * 0.9) * Math.cos(d * 5.0 - t * 0.17 + u * 1.7);
          const ripple = Math.sin(u * 10.5 - d * 4.2 + t * 0.34) * 0.42;
          const x = cx + u * spanX + Math.sin(d * 4.6 + t * 0.19 + u * 2.2) * W * 0.012 * persp;
          const y = yBase + (wave + ripple) * amp - H * 0.055 * persp + py * 14 * persp + Math.cos(t * 0.11 + j * 0.35) * 4;
          row.push([x, y]);
        }
        rows.push(row);
      }
      // Soft drifting golden bokeh orbs (background depth layer)
      for (const o of bokeh) {
        const bx = (((o.x + t * o.vx) % 1) + 1) % 1 * W;
        const by = (((o.y + t * o.vy) % 1) + 1) % 1 * H;
        const pulse = 0.55 + 0.45 * Math.sin(t * o.speed + o.phase);
        const g = ctx.createRadialGradient(bx, by, 0, bx, by, o.r);
        g.addColorStop(0, `rgba(206, 170, 118, ${(0.075 * pulse).toFixed(3)})`);
        g.addColorStop(1, 'rgba(206, 170, 118, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(bx, by, o.r, 0, Math.PI * 2); ctx.fill();
      }
      // Depth-faded horizontal terrain lines
      for (let j = 0; j <= ROWS; j++) {
        const d = j / ROWS;
        const alpha = 0.045 + 0.17 * Math.pow(d, 1.28);
        ctx.beginPath();
        const row = rows[j];
        ctx.moveTo(row[0][0], row[0][1]);
        for (let i = 1; i <= COLS; i++) ctx.lineTo(row[i][0], row[i][1]);
        ctx.strokeStyle = `rgba(214, 186, 148, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.55 + d * 0.55;
        ctx.stroke();
      }
      // Vertical contour lines
      ctx.beginPath();
      for (let i = 0; i <= COLS; i++) {
        ctx.moveTo(rows[0][i][0], rows[0][i][1]);
        for (let j = 1; j <= ROWS; j++) ctx.lineTo(rows[j][i][0], rows[j][i][1]);
      }
      ctx.strokeStyle = 'rgba(214, 186, 148, 0.075)';
      ctx.lineWidth = 0.6;
      ctx.stroke();
      // Sparse glowing grid nodes in foreground
      for (let j = 4; j <= ROWS; j += 3) {
        const d = j / ROWS;
        for (let i = 0; i <= COLS; i += 4) {
          const p = rows[j][i];
          const a = 0.1 + 0.24 * d;
          ctx.beginPath();
          ctx.arc(p[0], p[1], 0.7 + d * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(230, 203, 164, ${a.toFixed(3)})`;
          ctx.fill();
        }
      }
      // Floating gold dust
      for (const p of particles) {
        const x = (((p.x + t * p.vx) % 1) + 1) % 1 * W;
        const y = (((p.y + t * p.vy) % 1) + 1) % 1 * H;
        const twinkle = 0.5 + 0.5 * Math.sin(t * p.speed + p.phase);
        const a = 0.2 + twinkle * 0.34;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 198, 159, ${a.toFixed(3)})`;
        ctx.fill();
      }
    }

    function drawDust(ms) {
      if (!dustCtx || !W || !H || !isDark()) return;
      const t = ms * 0.001;
      dustCtx.clearRect(0, 0, W, H);
      // Large soft gold bokeh drifting across the whole interface (visible through / over cards)
      for (const o of dustOrbs) {
        const bx = (((o.x + t * o.vx) % 1) + 1) % 1 * W;
        const by = (((o.y + t * o.vy) % 1) + 1) % 1 * H;
        const pulse = 0.55 + 0.45 * Math.sin(t * o.speed + o.phase);
        const g = dustCtx.createRadialGradient(bx, by, 0, bx, by, o.r);
        g.addColorStop(0, `rgba(214, 178, 126, ${(0.075 * pulse).toFixed(3)})`);
        g.addColorStop(0.55, `rgba(201, 168, 124, ${(0.03 * pulse).toFixed(3)})`);
        g.addColorStop(1, 'rgba(201, 168, 124, 0)');
        dustCtx.fillStyle = g;
        dustCtx.beginPath(); dustCtx.arc(bx, by, o.r, 0, Math.PI * 2); dustCtx.fill();
      }
      for (const p of dustParticles) {
        const x = (((p.x + t * p.vx) % 1) + 1) % 1 * W;
        const y = (((p.y + t * p.vy) % 1) + 1) % 1 * H;
        const twinkle = 0.5 + 0.5 * Math.sin(t * p.speed + p.phase);
        const a = 0.14 + twinkle * 0.34;
        dustCtx.beginPath();
        dustCtx.arc(x, y, p.r, 0, Math.PI * 2);
        dustCtx.fillStyle = `rgba(240, 214, 174, ${a.toFixed(3)})`;
        dustCtx.fill();
      }
    }

    function loop(ms) {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      if (!isDark()) {
        if (orb) orb.style.opacity = '0';
        if (dustCtx) dustCtx.clearRect(0, 0, W, H);
        return;
      }
      // ~45fps is enough for a slow ambient mesh and saves battery
      if (ms - lastFrame < 22) return;
      lastFrame = ms;
      px += (tx - px) * 0.05;
      py += (ty - py) * 0.05;
      if (orb) {
        orbX += (orbTX - orbX) * 0.08;
        orbY += (orbTY - orbY) * 0.08;
        orb.style.transform = `translate3d(${(orbX - 230).toFixed(1)}px, ${(orbY - 230).toFixed(1)}px, 0)`;
      }
      draw(ms);
      drawDust(ms);
    }

    function startMotion() {
      if (reduced.matches) {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        resize();
        return;
      }
      if (!raf) raf = requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', event => {
      if (!isDark() || reduced.matches) return;
      tx = (event.clientX / Math.max(1, W) - 0.5) * 2;
      ty = (event.clientY / Math.max(1, H) - 0.5) * 2;
      orbTX = event.clientX; orbTY = event.clientY;
      if (orb && !orbVisible) { orbVisible = true; orb.style.opacity = '1'; }
    }, { passive: true });
    document.addEventListener('pointerleave', () => {
      if (orb) orb.style.opacity = '0';
      orbVisible = false;
    });
    document.addEventListener('pointerdown', event => {
      if (!isDark() || reduced.matches) return;
      if (event.target.closest('input, textarea, select')) return;
      const ripple = document.createElement('div');
      ripple.className = 'click-ripple';
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 850);
    }, { passive: true });
    window.addEventListener('themechange', () => {
      if (reduced.matches) { draw(0); drawDust(0); }
    });
    reduced.addEventListener?.('change', startMotion);
    resize();
    startMotion();
  }

  /* ---------- Init ---------- */
  function init() {
    initTheme();
    initAmbient();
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
