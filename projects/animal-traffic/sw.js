/* Animal Traffic service worker. Generated at build time from vite-plugins/sw-template.js. */
const VERSION = "9816a8df7ccf";
const CACHE = 'animal-traffic-' + VERSION;
const PRECACHE = [
  "./",
  "./assets/accessories-r_1eK0LN.js",
  "./assets/app-RMvApw9t.js",
  "./assets/characters-CueQtcj_.js",
  "./assets/editor-CGaDwtKA.js",
  "./assets/fredoka-latin-400-normal-17JuUzdy.woff2",
  "./assets/fredoka-latin-400-normal-DbXSrOeS.woff",
  "./assets/fredoka-latin-500-normal-B0JifZgm.woff2",
  "./assets/fredoka-latin-500-normal-BL692wg7.woff",
  "./assets/fredoka-latin-600-normal-C4zohCW5.woff2",
  "./assets/fredoka-latin-600-normal-CcrEjrB4.woff",
  "./assets/fredoka-latin-700-normal-BOIZVyIN.woff2",
  "./assets/fredoka-latin-700-normal-C8FeHd3X.woff",
  "./assets/icon-CgTEYf8e.js",
  "./assets/index-B0fgabum.css",
  "./assets/index-BdBhMRQk.js",
  "./assets/showcase-wF7keVn3.js",
  "./assets/solver.worker-C-KLfJLB.js",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-192.png",
  "./icons/maskable-512.png",
  "./manifest.webmanifest",
  "./index.html"
];

// Only these navigations get the app shell. Anything else in scope (README.html, other pages
// that might share the folder) goes straight to the network and never loads the game.
const APP_PAGES = new Set(['', 'index.html']);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' })))),
  );
  // Wait for the page to ask before taking over, so it can show "New version available".
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('animal-traffic-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

function scopePath(url) {
  const scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return null;
  return url.pathname.slice(scope.pathname.length);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const path = scopePath(url);
  if (path === null) return;

  if (req.mode === 'navigate') {
    if (!APP_PAGES.has(path)) return; // e.g. README.html: let the browser fetch it normally
    event.respondWith(
      caches.open(CACHE).then((cache) =>
        cache.match('./index.html', { ignoreVary: true }).then((hit) => hit || fetch(req)),
      ),
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE).then((cache) =>
      cache.match(req, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(req)),
    ),
  );
});
