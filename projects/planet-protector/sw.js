const VERSION='ccbbec84113b06ef', FILES=["assets/index-D_7fDWMb.js","assets/index-g0yAipgQ.css","assets/orbitron-latin-900-normal-BbJatbhp.woff","assets/orbitron-latin-900-normal-DrIi7unX.woff2","assets/rajdhani-latin-600-normal-CXCVEoA9.woff2","assets/rajdhani-latin-600-normal-Dx02qI2_.woff","assets/rajdhani-latin-700-normal-BPDUZo87.woff2","assets/rajdhani-latin-700-normal-e0Uj8ZlN.woff","harbor.webp","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","licenses.txt","manifest.webmanifest","maskable-512.png","sky.webp"];
// Generated constants VERSION and FILES precede this script in dist/sw.js.
const base = self.registration.scope
const prefix = 'planet-protector:' + new URL(base).pathname + ':'
const current = prefix + VERSION
const urls = FILES.map((file) => new URL(file, base).href)
const index = new URL('index.html', base).href
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(current)
      .then((cache) => cache.addAll(urls.map((url) => new Request(url, { cache: 'reload' })))),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(
        keys.filter((key) => key.startsWith(prefix) && key !== current).map((key) => caches.delete(key)),
      )
      await self.clients.claim()
    })(),
  )
})
self.addEventListener('message', (event) => {
  if (event.data === 'between-runs') event.waitUntil(self.skipWaiting())
})
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  const url = new URL(event.request.url)
  url.search = ''
  url.hash = ''
  // Never fall back to the game for README.html, missing pages or adjacent sites.
  const key = url.href === base ? index : url.href
  if (!urls.includes(key)) return
  event.respondWith(
    caches
      .open(current)
      .then((cache) => cache.match(key))
      .then((response) => response || fetch(event.request)),
  )
})
