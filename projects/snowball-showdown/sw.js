const VERSION='bd34c317476a022e'
const FILES=["./assets/alps.webp","./assets/cabin.webp","./assets/globe.webp","./assets/icons.webp","./assets/index-DVlYvA5n.js","./assets/index-FuR2QEPJ.css","./assets/lilita-one-latin-400-normal-87r-Z-Re.woff2","./assets/lilita-one-latin-400-normal-DXkechA3.woff","./assets/logo.webp","./assets/nunito-latin-wght-normal-BzFMHfZw.woff2","./assets/players.webp","./assets/sleigh.glb","./assets/three-DSIDjVa-.js","./icons/maskable.png","./icons/snowman-180.png","./icons/snowman-192.png","./icons/snowman-512.png","./index.html","./manifest.webmanifest","./postcards/0.webp","./postcards/1.webp","./postcards/2.webp","./postcards/3.webp","./postcards/4.webp","./postcards/5.webp","./postcards/6.webp","./postcards/7.webp"]
const PACKS={"1":{"file":"./assets/world1-BSs8Rqi3.js","size":4162},"2":{"file":"./assets/world2-C3eeJQZC.js","size":3050},"3":{"file":"./assets/world3-BkpgP0Yr.js","size":3684},"4":{"file":"./assets/world4-CjQOp06k.js","size":3499},"5":{"file":"./assets/world5-Cf3BP6bv.js","size":3944},"6":{"file":"./assets/world6-BrVUo08h.js","size":4143},"7":{"file":"./assets/world7-B4h3kdUY.js","size":4442}}
// The build injects VERSION and the exact list of app files into this classic worker.
const root = new URL('./', self.location.href)
const prefix = 'snowball-showdown:' + root.pathname + ':'
const cacheName = prefix + VERSION
const optional = new Map(Object.entries(PACKS).map(([id, p]) => [new URL(p.file, root).href, Number(id)]))
function validAsset(url, response) {
  if (!response.ok) return false
  const type = response.headers.get('content-type') || ''
  // A host with a generic HTML fallback can report a missing script as HTTP 200.
  if (url.endsWith('.js')) return type.includes('javascript')
  if (url.endsWith('.css')) return type.includes('text/css')
  return url.endsWith('.html') || !type.includes('text/html')
}
async function installed(cache) {
  const ids = [0]
  for (const [url, id] of optional) if (await cache.match(url)) ids.push(id)
  return ids
}
// Refresh only previously saved worlds when a new build is installed.
async function previousPacks() {
  const ids = new Set()
  for (const name of await caches.keys()) {
    if (name === cacheName || !name.startsWith(prefix)) continue
    for (const req of await (await caches.open(name)).keys()) {
      const match = /\/assets\/world([1-7])-[\w-]+\.js$/.exec(req.url)
      if (match) ids.add(match[1])
    }
  }
  return [...ids].map((id) => PACKS[id].file)
}
const routes = new Set(FILES.map((path) => new URL(path, root).href))
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName)
      const assets = [...FILES, ...(await previousPacks())]
      let done = 0
      try {
        // Limit concurrent fetches on cellular connections. An incomplete cache never becomes active.
        for (let i = 0; i < assets.length; i += 5) {
          await Promise.all(
            assets.slice(i, i + 5).map(async (file) => {
              const request = new Request(new URL(file, root), { cache: 'reload' })
              const response = await fetch(request)
              if (!validAsset(file, response)) throw new Error('Failed to cache ' + file)
              await cache.put(request, response)
              done++
            }),
          )
          const clients = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' })
          for (const page of clients)
            if (page.url.startsWith(root.href))
              page.postMessage({ game: 'snowball', progress: Math.round((100 * done) / assets.length) })
        }
      } catch (error) {
        await caches.delete(cacheName)
        throw error
      }
    })(),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(
        keys.filter((key) => key.startsWith(prefix) && key !== cacheName).map((key) => caches.delete(key)),
      )
      await self.clients.claim()
    })(),
  )
})
self.addEventListener('message', (event) => {
  if (event.data === 'activate') {
    event.waitUntil(self.skipWaiting())
    return
  }
  const port = event.ports[0],
    id = event.data?.id
  if (!port || event.data?.game !== 'snowball') return
  event.waitUntil(
    (async () => {
      try {
        const cache = await caches.open(cacheName)
        if (id === 0) {
          port.postMessage({ saved: await installed(cache) })
          return
        }
        if (!Number.isInteger(id) || !PACKS[id]) throw new Error('Invalid arena')
        const { file, size } = PACKS[id],
          url = new URL(file, root).href
        if (!(await cache.match(url))) {
          const response = await fetch(url, { cache: 'reload' })
          if (!response.body || !validAsset(url, response)) throw new Error('Missing pack')
          const reader = response.body.getReader(),
            parts = []
          let loaded = 0
          while (true) {
            const { value, done } = await reader.read()
            if (done) break
            loaded += value.length
            parts.push(value)
            port.postMessage({ progress: Math.min(99, Math.round((loaded * 100) / size)) })
          }
          if (loaded !== size) throw new Error('Incomplete arena')
          await cache.put(
            url,
            new Response(new Blob(parts), { headers: { 'Content-Type': 'text/javascript' } }),
          )
        }
        port.postMessage({ saved: await installed(cache) })
      } catch {
        port.postMessage({ error: true })
      }
    })(),
  )
})
self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return
  const path = url.pathname.slice(root.pathname.length)
  // Leave documentation and arbitrary navigations to the host, including query strings.
  if (path.toLowerCase() === 'readme.html') return
  const key = new URL(path || 'index.html', root).href
  if (optional.has(key)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(cacheName)
        const hit = await cache.match(key)
        if (hit) return hit
        const response = await fetch(request)
        if (validAsset(key, response)) {
          await cache.put(key, response.clone()).catch(() => {})
        }
        return response
      })(),
    )
    return
  }
  if (!routes.has(key)) return
  event.respondWith(caches.open(cacheName).then(async (cache) => (await cache.match(key)) || fetch(request)))
})
