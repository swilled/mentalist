const CACHE = 'mentalist-549927231b1503bf';
const FILES = ["assets/index-8gNLTozx.js","assets/deep-dive-D3c4fzDj.js","assets/interview-BKJ6--ux.js","assets/interview-review-DLk-_HrB.js","assets/practice-backup-B4f7y4s8.js","assets/practice-history-C7ZshVgZ.js","assets/progress-C08Rayi8.js","assets/barlow-condensed-latin-300-normal-C2BQdy7F.woff","assets/barlow-condensed-latin-300-normal-Cnd1AN-G.woff2","assets/deep-dive-Cizq8DC8.css","assets/index-xCYcnfp7.css","assets/instrument-sans-latin-ext-wght-normal-B5bTHO_g.woff2","assets/instrument-sans-latin-wght-normal-BbzFLZTg.woff2","assets/interview-oeSVnKni.css","index.html","manifest.webmanifest","app-icon.svg","icon-192.png","icon-512.png","icon-maskable.png"];
const scope = new URL(self.registration.scope)
const shell = new URL('index.html', scope).href
const cachePrefix = `${scope.pathname}:`
const cacheName = cachePrefix + CACHE
const assets = new Set(FILES.map(file => new URL(file, scope).href))

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([...assets])))
})

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(`${cachePrefix}mentalist-`) && key !== cacheName)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()))
})

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return
  const key = request.mode === 'navigate' ? shell : url.href
  if (request.mode !== 'navigate' && !assets.has(key)) return
  event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(key)) ?? fetch(request)))
})
