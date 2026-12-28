/* kiesje: keeps the app working without internet.
   The newest version comes first; the saved copy is used when the network is slow or gone.
   Every app on the same github.io address shares its caches, so this only touches its own. */
const CACHE = 'kiesje-1.7';
const FILES = ['./', 'style.css', 'figures.js', 'titles.js', 'english.js', 'app.js', 'manifest.webmanifest',
  'fonts/google-sans-400.woff', 'fonts/google-sans-500.woff', 'fonts/google-sans-600.woff', 'fonts/google-sans-700.woff',
  'icons/icon-192.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('kiesje-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), key = request.mode === 'navigate' ? './' : request;
    const saved = await cache.match(key, { ignoreSearch: true });
    const fresh = fetch(request).then((res) => { if (res.ok) e.waitUntil(cache.put(key, res.clone())); return res; });
    if (!saved) return fresh;
    fresh.catch(() => {}); // the saved copy may win the race
    return Promise.race([fresh.then((res) => (res.ok ? res : saved)).catch(() => saved), new Promise((ok) => setTimeout(() => ok(saved), 2500))]);
  })());
});
