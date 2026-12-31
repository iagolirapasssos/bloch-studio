// Guarda o livro para ler sem internet. Os outros idiomas entram na cópia quando são abertos.
const NAME = 'bloch-__VERSION__';
const ASSETS = __ASSETS__;
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('bloch-') && k !== NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  const page = u.pathname.endsWith('.html') || u.pathname.endsWith('/');
  const store = (r) => { if (r.ok) { const copy = r.clone(); caches.open(NAME).then((c) => c.put(e.request, copy)); } return r; };
  if (page) e.respondWith(fetch(e.request).then(store).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || (await caches.match(u.pathname.endsWith('/') ? `${u.href}index.html` : u.href)) || caches.match('./index.html')));
  else e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then(store)));
});
