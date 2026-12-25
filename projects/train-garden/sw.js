const revision='4001859da6553cd6', sizes={"THIRD-PARTY-NOTICES.txt":19319,"apple-touch-icon.png":37085,"assets/Engine-HzH-t7Dk.js":182162,"assets/Kit-D4it6ZPR.js":1824,"assets/alpine-CccFvB-W.js":4310,"assets/cinzel-latin-600-normal-CH_LB4su.woff":17504,"assets/cinzel-latin-600-normal-Dd5YO2UX.woff2":15204,"assets/city-CxSRTmZz.js":7744,"assets/cormorant-garamond-latin-600-normal-2CBVLo0M.woff":31304,"assets/cormorant-garamond-latin-600-normal-Co1r35X9.woff2":23396,"assets/craft-Dsf0-RNO.js":1444,"assets/dm-sans-latin-ext-wght-normal-BOFOeGcA.woff2":18228,"assets/dm-sans-latin-wght-normal-Xz1IZZA0.woff2":36932,"assets/festival-BPC_ye_g.js":2882,"assets/gathering-D6oAJl0c.js":1105,"assets/gingerbread-B33uY5FD.js":2860,"assets/index-B8E9GuI0.css":15040,"assets/index-BNqi5fts.js":307957,"assets/sweets-C6JIuurh.js":744,"assets/webgl-BfQvPT7_.js":352377,"assets/workshop-2AG6x54O.js":5018,"engine.svg":1277,"gallery/0.webp":72490,"gallery/1.webp":61660,"gallery/2.webp":85384,"gallery/3.webp":71076,"gallery/4.webp":73518,"gallery/5.webp":86276,"icon-192.png":40856,"icon-512.png":182214,"icon-maskable-512.png":177341,"icon.svg":3766,"index.html":1982,"manifest.webmanifest":664,"worlds/0.json":530,"worlds/1.json":549,"worlds/2.json":549,"worlds/3.json":539,"worlds/4.json":564,"worlds/5.json":562}, chunks=["assets/workshop-2AG6x54O.js","assets/alpine-CccFvB-W.js","assets/gingerbread-B33uY5FD.js","assets/festival-BPC_ye_g.js","assets/city-CxSRTmZz.js"]
// The Vite plugin prefixes this worker with the build revision and asset sizes.
const scope = self.registration.scope
const prefix = 'winterlight:' + scope + ':'
const current = prefix + revision
const asset = path => new URL(path, scope).href
const worldFile = id => 'worlds/' + id + '.json'
const optional = path => /^worlds\/[1-5]\.json$/.test(path)
const files = Object.keys(sizes)
const worldAssets = id => id ? [chunks[id - 1], worldFile(id)] : [worldFile(0)]

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(current)
    // Keep the previous build running until its replacement, including every
    // previously downloaded world, is available. Never mutate the old cache.
    const stored = new Set()
    for (const key of await caches.keys()) {
      if (!key.startsWith(prefix) || key === current) continue
      const previous = await caches.open(key)
      for (const request of await previous.keys()) stored.add(request.url)
    }
    const paths = files.filter(path => !optional(path) && !chunks.includes(path))
    for (let id = 1; id <= chunks.length; id++) {
      if (stored.has(asset(worldFile(id)))) paths.push(...worldAssets(id))
    }
    await cache.addAll(paths.map(path => new Request(asset(path), { cache: 'reload' })))
    // Builds that register the worker with ?updates=page choose when to apply
    // an update themselves. Earlier builds only did so when the user pressed
    // "Update and reload", so take over from them at once; they reload when
    // their controller changes.
    if (!new URL(self.location.href).searchParams.has('updates')) await self.skipWaiting()
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== current) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})

async function status(cache) {
  const urls = new Set((await cache.keys()).map(r => r.url))
  return {
    bytes: files.reduce((n, f) => n + (urls.has(asset(f)) ? sizes[f] : 0), 0),
    worlds: [0, 1, 2, 3, 4, 5].filter(id => worldAssets(id).every(path => urls.has(asset(path)))),
  }
}

async function changed(cache) {
  const state = await status(cache)
  for (const client of await self.clients.matchAll()) client.postMessage({ winterlight: state })
}

async function saveWorld(cache, path, port) {
  const id = Number(path.match(/\d+/)[0])
  const paths = worldAssets(id)
  const total = paths.reduce((n, file) => n + sizes[file], 0)
  let received = 0
  const responses = await Promise.all(paths.map(async file => {
    const response = await fetch(asset(file), { cache: 'reload' })
    if (!response.ok) throw new Error('World unavailable')
    if (port && response.body) {
      const reader = response.clone().body.getReader()
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        received += value.length
        port.postMessage({ progress: Math.min(.99, received / total) })
      }
    }
    // Reject a static host's HTML fallback before saving either file.
    if (file === path) {
      if ((await response.clone().json()).world !== id) throw new Error('Invalid world')
    } else if (!/javascript/i.test(response.headers.get('content-type'))) {
      throw new Error('Invalid world script')
    }
    return response
  }))
  try {
    // The JSON file is the entry point. Publish it only once the script is ready.
    for (const [index, file] of paths.entries()) await cache.put(asset(file), responses[index].clone())
    await changed(cache)
  } catch (error) {
    if (port) throw error // Quota errors should never stop online play.
  }
  return responses[paths.indexOf(path)]
}

self.addEventListener('message', event => {
  const { action, world } = event.data ?? {}
  if (action === 'activate') {
    event.waitUntil(self.skipWaiting())
    return
  }
  const port = event.ports[0]
  if (!port) return
  event.waitUntil((async () => {
    const cache = await caches.open(current)
    const path = worldFile(world)
    if (optional(path) && sizes[path]) {
      if (action === 'remove') {
        for (const file of worldAssets(Number(world))) await cache.delete(asset(file))
        await changed(cache)
      } else if (action === 'download') {
        await saveWorld(cache, path, port)
      }
    }
    port.postMessage(await status(cache))
  })().catch(() => port.postMessage({ error: 'Could not update this world. Check your connection and available storage.' })))
})

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return
  const url = new URL(request.url)
  url.search = ''
  const path = url.href.slice(scope.length) || 'index.html'
  if (!Object.hasOwn(sizes, path)) return
  event.respondWith((async () => {
    const cache = await caches.open(current)
    const hit = await cache.match(asset(path))
    if (hit) return hit
    if (optional(path)) return saveWorld(cache, path).catch(() => new Response('', { status: 503 }))
    return fetch(request)
  })())
})
