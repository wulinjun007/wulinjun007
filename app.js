(() => {
  const items = window.SITES || [];
  const categories = ['全部', ...new Set(items.map(x => x.category))];
  const $ = s => document.querySelector(s);
  const grid = $('#grid'), filters = $('#filters'), search = $('#search');
  let selected = '全部';
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  function link(href, text, cls) { const a = el('a', cls, text); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }
  function card(site) {
    const article = el('article', 'card');
    const imageLink = link(site.url, '', 'image-link'); imageLink.setAttribute('aria-label', `打开 ${site.title} 网站`);
    const img = document.createElement('img'); img.src = `assets/${site.image}`; img.alt = site.image_alt || `${site.title} 网站首页截图`; img.loading = 'lazy'; img.width = 800; img.height = 500; imageLink.append(img);
    const content = el('div', 'card-content'); content.append(el('span', 'card-category', site.category));
    const heading = el('h3'); heading.append(link(site.url, site.title)); content.append(heading, el('p', 'description', site.description));
    const links = el('div', 'card-links'); links.append(link(site.url, '访问网站 ↗'), link(site.repo, '查看仓库 ↗')); content.append(links); article.append(imageLink, content); return article;
  }
  function render() {
    const query = search.value.trim().toLowerCase();
    const shown = items.filter(x => (selected === '全部' || x.category === selected) && [x.title, x.description, x.category, x.name].join(' ').toLowerCase().includes(query));
    grid.replaceChildren(...shown.map(card)); $('#empty').hidden = shown.length !== 0; $('#result-count').textContent = `显示 ${shown.length} 个网站`;
    filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.textContent === selected)));
  }
  categories.forEach(cat => {const b = el('button', '', cat); b.type='button'; b.addEventListener('click',()=>{selected=cat;render()}); filters.append(b)});
  search.addEventListener('input', render); $('#reset').addEventListener('click',()=>{selected='全部';search.value='';render()});
  $('#total').textContent = `${items.length} 个网站`; $('#hero-count').textContent = `${items.length} 个网站`;
  const mosaic = $('#hero-mosaic'); items.slice(0,4).forEach(site => {let img=document.createElement('img');img.src=`assets/${site.image}`;img.alt='';mosaic.append(img)});
  render();
})();
