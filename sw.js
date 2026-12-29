// Keeps a copy of the app for offline use. The newest version wins if it arrives within 2.5 seconds;
// on a slower connection the saved copy opens and the new one is ready for next time.
const CACHE = 'habit-minutes-1', FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
// Other sites on the same github.io address share this storage, so only clear our own caches.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('habit-minutes-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), base = new URL('./', self.location);
  if (e.request.method !== 'GET' || u.origin !== base.origin) return;
  const home = u.pathname === base.pathname || u.pathname === base.pathname + 'index.html';
  if (!home && !FILES.some(f => new URL(f, base).pathname === u.pathname)) return;
  const key = home ? base.href : u.href;
  const saved = () => caches.open(CACHE).then(c => c.match(key));
  const net = fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); return caches.open(CACHE).then(c => c.put(key, copy)).then(() => r, () => r); }
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  const slow = new Promise(done => setTimeout(done, 2500)).then(saved).then(r => r || net);
  e.respondWith(Promise.race([net, slow]).catch(() => saved().then(r => r || Response.error())));
});
