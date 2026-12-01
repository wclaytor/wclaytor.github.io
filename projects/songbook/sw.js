// Songbook PWA Service Worker

// The app version. Change it for every release: a changed sw.js is what makes installed
// copies offer the update. It must match the version shown in index.html (data-testid="app-version");
// `npm run check:version` checks this.
const VERSION = '1.00';

// Other apps on the same site share this origin's cache storage, and so can older copies of the
// Songbook in subfolders. Each cache name therefore includes this worker's folder, and the worker
// only ever deletes caches that start with its own prefix.
const SCOPE = self.registration.scope;
const CACHE_PREFIX = `songbook:${new URL(SCOPE).pathname}:`;
const CACHE = `${CACHE_PREFIX}${VERSION}`;

// Cache names used before 0.98, shared by every Songbook copy on the origin.
const LEGACY_CACHE = /^songbook-v\d+$/;

const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './manifest.webmanifest',
    './icons/icon.svg',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './icons/icon-maskable-512.png',
    './icons/apple-touch-icon.png',
    './vendor/alpinejs/3.17.5/cdn.min.js',
    './vendor/marked/15.0.12/marked.min.js',
    './dist/app.js'
];

// Install event - precache assets; wait for existing clients to close or SKIP_WAITING
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE).then((cache) =>
            // Bypass the HTTP cache, so a new version never precaches files from the old one.
            cache.addAll(ASSETS_TO_CACHE.map((url) => new Request(url, { cache: 'reload' })))
        )
    );
});

// Removes this app's own files from a legacy cache, and the cache itself once it is empty.
// Other Songbook copies (for example archived versions in subfolders) may share the same
// legacy cache name, so their entries are left in place.
async function cleanLegacyCache(name) {
    const own = new Set(ASSETS_TO_CACHE.map((url) => new URL(url, SCOPE).href));
    const cache = await caches.open(name);
    for (const request of await cache.keys()) {
        const url = new URL(request.url);
        url.search = '';
        if (own.has(url.href)) await cache.delete(request);
    }
    if ((await cache.keys()).length === 0) await caches.delete(name);
}

// Activate event - delete this app's old caches, then take control
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((names) => Promise.all(names.map((name) => {
                if (name.startsWith(CACHE_PREFIX) && name !== CACHE) return caches.delete(name);
                if (LEGACY_CACHE.test(name)) return cleanLegacyCache(name);
                return undefined;
            })))
            .then(() => self.clients.claim())
    );
});

// Let the page activate a waiting worker before all existing clients close
self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

// Fetch event
self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') {
        return;
    }

    // Navigations: network-first, revalidating past the 10-minute HTTP cache
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request.url, { cache: 'no-cache' })
                .then((response) => {
                    if (response.ok) {
                        const copy = response.clone();
                        caches.open(CACHE).then((cache) => cache.put(request, copy));
                    }
                    return response;
                })
                .catch(() =>
                    caches.open(CACHE).then((cache) =>
                        cache.match(request).then((cached) => cached || cache.match('./index.html'))
                    )
                )
        );
        return;
    }

    // Other assets: cache-first, from this app's own cache only
    event.respondWith(
        caches.open(CACHE).then((cache) => cache.match(request)).then((cached) => {
            if (cached) {
                return cached;
            }
            return fetch(request)
                .then((response) => {
                    const cacheable = response.ok && response.type === 'basic';
                    if (cacheable) {
                        const copy = response.clone();
                        caches.open(CACHE).then((cache) => cache.put(request, copy));
                    }
                    return response;
                })
                .catch(() => new Response('Offline', { status: 503 }));
        })
    );
});

// Background sync for future enhancements
self.addEventListener('sync', (event) => {
    if (event.tag === 'sync-collection') {
        // Future: sync collection when online
        console.log('Background sync triggered');
    }
});
