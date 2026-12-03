const PRECACHE = [
	"./",
	"assets/index-CQBq7C-i.js",
	"assets/index-DcXAG7jm.css",
	"icons/apple-touch-icon.png",
	"icons/icon-192.png",
	"icons/icon-512.png",
	"icons/icon-maskable-512.png",
	"icons/icon.svg",
	"manifest.webmanifest",
	"index.html"
];
const VERSION = "fd1296a205cf";
const SCOPE = self.registration.scope;
const PREFIX = `interview-prep-pwa:${new URL(SCOPE).pathname}:`;
const CACHE = `${PREFIX}${VERSION}`;
self.addEventListener("install", (event) => {
	event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE.map((p) => new Request(new URL(p, SCOPE).href, { cache: "reload" })))));
});
self.addEventListener("activate", (event) => {
	event.waitUntil((async () => {
		const keys = await caches.keys();
		await Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)));
		await self.clients.claim();
	})());
});
self.addEventListener("message", (event) => {
	if (event.data?.type === "SKIP_WAITING") void self.skipWaiting();
});
self.addEventListener("fetch", (event) => {
	const { request } = event;
	if (request.method !== "GET" || !request.url.startsWith(SCOPE)) return;
	if (request.mode === "navigate") {
		// Network first for the page so updates are noticed; fall back to the cached shell offline.
		event.respondWith((async () => {
			try {
				return await fetch(request);
			} catch {
				const cache = await caches.open(CACHE);
				return await cache.match(new URL("index.html", SCOPE).href) ?? await cache.match(SCOPE) ?? Response.error();
			}
		})());
		return;
	}
	// Static assets are content-hashed: cache first.
	event.respondWith((async () => {
		const cache = await caches.open(CACHE);
		const hit = await cache.match(request, { ignoreSearch: true });
		if (hit) return hit;
		const response = await fetch(request);
		if (response.ok && response.type === "basic") void cache.put(request, response.clone());
		return response;
	})());
});
// Makes this file a module for type-checking; stripped from the built worker.
