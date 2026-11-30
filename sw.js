const RELEASE = 'source-v1';
const PREFIX = 'biochimix-pwa-';
const PAGE_CACHE = `${PREFIX}${RELEASE}-pages`;
const ASSET_CACHE = `${PREFIX}${RELEASE}-assets`;
const DATA_CACHE = `${PREFIX}${RELEASE}-data`;
const OFFLINE_PAGE = '/hors-connexion.html';
const BLOG_ARTICLE = '/blog/rappel-actif-methodes-revision-examens/';
const PAGES = new Set([
  '/', '/acides-amines.html', '/glycolyse.html', '/stereochimie-r-s.html', '/representations-moleculaires.html',
  '/mon-compte.html', '/a-propos.html', '/blog.html', '/contact.html',
  '/mentions-legales.html', '/message-envoye.html', BLOG_ARTICLE, OFFLINE_PAGE,
]);
const ASSETS = [
  '/favicon.svg', '/assets/app.css?v=pwa', '/assets/theme.js?v=layout', '/assets/pwa.js',
  '/assets/app.js?v=aa-tabs', '/assets/app.js?v=bilingual', '/assets/lib.js',
  '/assets/progress.js', '/assets/glycolysis.js', '/assets/glycolysis-data.js', '/assets/glycolysis-diagrams.js', '/assets/glycolysis.css',
  '/assets/language.js?v=pwa', '/assets/translations.js?v=pwa',
  '/assets/translations-exercises.js', '/assets/translations-library.js', '/assets/translations-blog.js',
  '/assets/community.js?v=pwa', '/assets/review-data.mjs', '/assets/blog.js',
  '/assets/social.svg', '/assets/biochimix-logo.svg', '/assets/icon-192.png', '/assets/icon-512.png', '/assets/apple-touch-icon.png',
  '/images/blog/rappel-actif-memoriser-examens.webp',
];
const FONT_ORIGINS = new Set(['https://fonts.googleapis.com', 'https://fonts.gstatic.com']);

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    await Promise.all([
      precache(PAGE_CACHE, PAGES),
      precache(ASSET_CACHE, ASSETS),
      precache(DATA_CACHE, ['/manifest.json']),
    ]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const current = new Set([PAGE_CACHE, ASSET_CACHE, DATA_CACHE]);
    const previous = (await caches.keys()).filter((name) => name.startsWith(PREFIX) && !current.has(name));
    await Promise.all(previous.map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function precache(name, paths) {
  const cache = await caches.open(name);
  await cache.addAll([...new Set(paths)].map((path) => new Request(path, { cache: 'reload' })));
}

function pageKey(pathname) {
  if (pathname === '/' || pathname === '/index.html' || pathname === '/index') return '/';
  const path = pathname.replace(/\/$/, '');
  if (PAGES.has(`${path}/`)) return `${path}/`;
  const file = path.endsWith('.html') ? path : `${path}.html`;
  return PAGES.has(file) ? file : null;
}

async function networkFirst(request, name, key, mime, fallback) {
  const cache = await caches.open(name);
  let response;
  try {
    response = await fetch(request, { cache: 'no-cache' });
  } catch {
    response = undefined;
  }
  if (response && response.status < 500) {
    if (key && response.ok && (response.headers.get('content-type') || '').includes(mime)) {
      await cache.put(key, response.clone()).catch(() => {});
    }
    return response;
  }
  const cached = (key && await cache.match(key)) || (fallback && await cache.match(fallback));
  if (cached && request.mode === 'navigate') {
    const url = new URL(request.url);
    if (key && !key.endsWith('/') && url.pathname.endsWith('/')) {
      url.pathname = url.pathname.slice(0, -1);
      return Response.redirect(url.href);
    }
    if (cached.redirected) {
      return new Response(cached.body, { status: cached.status, statusText: cached.statusText, headers: cached.headers });
    }
  }
  return cached || response || Response.error();
}

async function cacheFirst(request) {
  const cache = await caches.open(ASSET_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok || response.type === 'opaque') await cache.put(request, response.clone()).catch(() => {});
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin === self.location.origin) {
    if (url.pathname === '/__forms.html' || url.pathname === '/__forms') return;
    if (request.mode === 'navigate' && !url.pathname.startsWith('/api/')) {
      event.respondWith(networkFirst(request, PAGE_CACHE, pageKey(url.pathname), 'text/html', OFFLINE_PAGE));
    } else if (!url.search && ['/manifest.json', '/api/communaute'].includes(url.pathname)) {
      event.respondWith(networkFirst(request, DATA_CACHE, url.pathname, 'json'));
    } else if (url.pathname.startsWith('/assets/') && url.pathname.endsWith('.json')) {
      event.respondWith(networkFirst(request, DATA_CACHE, request, 'json'));
    } else if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/images/blog/') || url.pathname === '/favicon.svg') {
      event.respondWith(cacheFirst(request));
    }
  } else if (FONT_ORIGINS.has(url.origin) && ['font', 'style'].includes(request.destination)) {
    event.respondWith(cacheFirst(request));
  }
});
