// Offline cache for the Kiahk tasbeha deck.
// index.html is the shell; fonts.css and deck-1..4.js carry the type and the slide data.
const CACHE = 'kiahk-deck-v5';
const CORE = ['./', 'index.html', 'fonts.css', 'deck-1.js', 'deck-2.js', 'deck-3.js', 'deck-4.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => Promise.all(CORE.map((url) => cache.add(url).catch(() => undefined)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (event) => {
  const url = event.data && event.data.cache;
  if (url && new URL(url).origin === self.location.origin) event.waitUntil(caches.open(CACHE).then((cache) => cache.add(url)).catch(() => undefined));
});
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const nav = req.mode === 'navigate';
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (nav) {
      try {
        const res = await fetch(req);
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      } catch (e) {
        const hit = (await cache.match('./', { ignoreSearch: true })) || (await cache.match(req, { ignoreSearch: true }));
        if (hit) return hit;
        return new Response('offline', { status: 503 });
      }
    }
    const hit = await cache.match(req, { ignoreSearch: true });
    const update = fetch(req).then((res) => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => undefined);
    if (hit) { event.waitUntil(update); return hit; }
    const res = await update;
    if (res) return res;
    return new Response('offline', { status: 503 });
  })());
});
