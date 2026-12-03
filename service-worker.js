const CACHE = 'mentalist-ac11302baecc9f99';
const FILES = ["assets/index-9VE5XRCo.js","assets/deep-dive-DLA6ToXf.js","assets/interview-CkXJmJTq.js","assets/interview-review-DvRG8pzy.js","assets/practice-backup-Do2Xe827.js","assets/practice-history-DWbnnMQq.js","assets/progress-BN_Gkbzv.js","assets/technique-data-Uh0DI7P4.js","assets/techniques-Dr6lppdP.js","assets/barlow-condensed-latin-300-normal-C2BQdy7F.woff","assets/barlow-condensed-latin-300-normal-Cnd1AN-G.woff2","assets/deep-dive-Bz-B4qcR.css","assets/index-BnbAcSKS.css","assets/instrument-sans-latin-ext-wght-normal-B5bTHO_g.woff2","assets/instrument-sans-latin-wght-normal-BbzFLZTg.woff2","assets/interview-CM36DRMR.css","assets/techniques-ChC60yJ3.css","index.html","manifest.webmanifest","app-icon.svg","icon-192.png","icon-512.png","icon-maskable.png"];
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
