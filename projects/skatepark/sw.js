// Vite injects the final asset list and content digest at the end of the build.
const prefix = 'skatepark:' + self.registration.scope + ':'
const current = prefix + '99d39914123b13d7f0a0f88a'
const assets = ["art/figure.bin","art/graffiti.webp","assets/air-banks-DUeOGvDZ.mp3","assets/air-bay-BgAI3UDb.mp3","assets/air-bridge-Zx-zfcLd.mp3","assets/air-emb-DQSBRANB.mp3","assets/air-love-D-7YEC0S.mp3","assets/air-macba-9HbP4km1.mp3","assets/air-sunset-B8X7GHiV.mp3","assets/air-surf-BeK2DI33.mp3","assets/anton-latin-400-normal-Byf51wtH.woff2","assets/barlow-condensed-latin-700-normal-v1xN8_Wq.woff2","assets/barlow-condensed-latin-800-normal-BKzMuPgK.woff2","assets/hits-CSHpZL6X.flac","assets/index-BhjhiUb1.js","assets/index-Ccu7D2JR.css","assets/loops-DvMZp85I.mp3","assets/street-D4U11Mz6.mp3","assets/three-CdthOmxd.js","icon-192.png","icon-512.png","icon-maskable.png","index.html","manifest.webmanifest","third-party.txt"]
const urls = new Set(assets.map(path => new URL(path, self.registration.scope).href))

self.addEventListener('install', event => {
  // Keep the previous worker active until the new build is complete and all
  // sessions using the old code have closed.
  event.waitUntil(caches.open(current).then(cache => cache.addAll(
    [...urls].map(url => new Request(url, { cache: 'reload' }))
  )))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== current) await caches.delete(name)
    }
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  url.search = ''
  url.hash = ''
  if (url.href === self.registration.scope) url.pathname += 'index.html'
  if (!urls.has(url.href)) return
  event.respondWith(caches.match(url.href, { cacheName: current })
    .then(response => response || fetch(request)))
})

// The page asks a waiting worker to take over once no run is in progress.
self.addEventListener('message', event => {
  if (event.data?.type === 'skip-waiting') self.skipWaiting()
})
