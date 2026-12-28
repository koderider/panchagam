// Keeps the whole app on the phone, so that it opens with no internet. When online it fetches a newer version for the next start.
const CACHE = "panchangam-26f35e9a16", FILES = ["./", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest", "noto-sans-telugu-latin-400-normal.woff2", "noto-sans-telugu-latin-600-normal.woff2", "noto-sans-telugu-latin-700-normal.woff2", "noto-sans-telugu-telugu-400-normal.woff2", "noto-sans-telugu-telugu-600-normal.woff2", "noto-sans-telugu-telugu-700-normal.woff2", "ramabhadra-latin-400-normal.woff2", "ramabhadra-telugu-400-normal.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("panchangam-") && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const key = e.request.mode === "navigate" ? "./" : e.request;
  e.respondWith(caches.match(key, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
