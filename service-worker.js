const CACHE = 'mentalist-095cfb00be152018';
const FILES = ["assets/index-B-3J9qgr.js","assets/deep-dive-DIFCjzqE.js","assets/interview-Bil1vyh7.js","assets/interview-review-kP2gL4yq.js","assets/practice-backup-DF1_2YXg.js","assets/practice-history-BOUJrSZW.js","assets/progress-BN_Gkbzv.js","assets/barlow-condensed-latin-300-normal-C2BQdy7F.woff","assets/barlow-condensed-latin-300-normal-Cnd1AN-G.woff2","assets/deep-dive-DAT8e5i6.css","assets/index-CkE8eZwZ.css","assets/instrument-sans-latin-ext-wght-normal-B5bTHO_g.woff2","assets/instrument-sans-latin-wght-normal-BbzFLZTg.woff2","assets/interview-BxQxE1rv.css","index.html","manifest.webmanifest","app-icon.svg","icon-192.png","icon-512.png","icon-maskable.png"];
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
