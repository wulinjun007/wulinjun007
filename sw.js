/* 网站图集 — lightweight runtime cache for faster repeat visits.
   Network-first for HTML / data, cache-first for versioned static assets. */
const VERSION = 'gallery-v20261227d';

const PRECACHE = [
  './style.css?v=20261227d',
  './app.js?v=20261227d',
  './docs.css?v=20261227d',
  './assets/favicon.svg',
  './assets/fonts/InterVariable.woff2?v=20261227d',
  './assets/fonts/Berkeley-Mono-Variable.woff2?v=20261227d',
  './assets/siyang-suo-hmi-hero.webp',
  './assets/game-ux-lab.webp',
  './assets/design-spec-atlas.webp',
  './assets/agent-workbench-atlas.webp',
  './assets/life-fears.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await Promise.all(PRECACHE.map(async (url) => {
      try {
        const response = await fetch(url);
        if (response.ok) await cache.put(url, response);
      } catch (error) {
        /* A missing optional asset must not block installation. */
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function trimCache(cache, maxEntries = 190) {
  const keys = await cache.keys();
  if (keys.length <= maxEntries) return;
  await Promise.all(keys.slice(0, keys.length - maxEntries).map((key) => cache.delete(key)));
}

async function networkFirst(request, cache) {
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  } catch (error) {
    const fallback = await cache.match(request, { ignoreSearch: true });
    if (fallback) return fallback;
    throw error;
  }
}

async function cacheFirst(request, cache) {
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response && response.ok) {
    cache.put(request, response.clone()).catch(() => {});
    trimCache(cache).catch(() => {});
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const path = url.pathname;
  const isHtml = request.mode === 'navigate' || path.endsWith('/') || path.endsWith('/index.html') || path.endsWith('.html');
  const isData = path.endsWith('/sites.js') || path.endsWith('/site-data.json');
  const isDocsText = path.endsWith('.md') || path.endsWith('.txt');

  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    if (isHtml || isData || isDocsText) return networkFirst(request, cache);
    return cacheFirst(request, cache);
  })());
});
