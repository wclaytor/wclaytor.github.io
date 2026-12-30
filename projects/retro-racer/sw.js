const prefix = 'retro-racer/' + self.registration.scope + '/'
const version = prefix + '284cecdb484999'
const files = ["./CREDITS.txt","./README.html","./assets/index-BBUJK3t-.css","./assets/index-D2UYcp58.js","./assets/oxanium-latin-600-normal-DNQhW0y0.woff","./assets/oxanium-latin-600-normal-DW9ldEDP.woff2","./assets/rajdhani-latin-700-normal-BPDUZo87.woff2","./assets/rajdhani-latin-700-normal-e0Uj8ZlN.woff","./assets/synth.worker-iKGRgf9J.js","./icon-192.png","./icon-512.png","./ident.mp3","./index.html","./manifest.webmanifest","./mark.svg","./maskable-512.png"]
const paths = new Set(files.map((file) => new URL(file, self.registration.scope).pathname))
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(version)
      .then((cache) => cache.addAll(files.map((path) => new Request(path, { cache: 'reload' }))))
  )
})
self.addEventListener('message', (event) => {
  if (event.data === 'activate') self.skipWaiting()
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith(prefix) && key !== version) await caches.delete(key)
      }
      await self.clients.claim()
    })()
  )
})
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  const url = new URL(event.request.url)
  if (url.origin !== location.origin) return
  if (url.pathname === new URL(self.registration.scope).pathname) url.pathname += 'index.html'
  if (!paths.has(url.pathname)) return
  event.respondWith(
    caches.open(version).then(async (cache) => (await cache.match(url.pathname)) || fetch(event.request))
  )
})
