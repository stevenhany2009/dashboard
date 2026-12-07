// Offline cache for the Kiahk tasbeha deck. Fonts, art and text all live inside index.html.
const CACHE = 'kiahk-deck-v4';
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
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    const update = fetch(req).then((res) => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => undefined);
    if (hit) { event.waitUntil(update); return hit; }
    const res = await update;
    if (res) return res;
    if (req.mode === 'navigate') { const any = await cache.match('./') || (await cache.keys()).length && await cache.match((await cache.keys()).find((k) => /\\.html?$|\\/$/.test(new URL(k.url).pathname))); if (any) return any; }
    return new Response('offline', { status: 503 });
  })());
});
