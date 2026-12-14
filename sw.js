// Uygulama internetsiz de açılsın: önce ağ, olmazsa önbellek.
// Karakter ayırma dosyaları (CDN, Google) ilk kullanımda önbelleğe girer.
const C = 'miyuki-v56';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'sale-package.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'tr-prices.json', 'delica-db.json'].map(path => new Request(path, {cache:'reload'}))))); });
// Eski sürümlerin önbelleği silinir: telefonda yer kaplamasın, internetsizken eski dosya açılmasın
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('miyuki-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const sameOrigin = new URL(e.request.url).origin === self.location.origin;
  e.respondWith((sameOrigin ? fetch(e.request, {cache:'no-cache'}) : fetch(e.request)).then(r => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.open(C).then(c => c.match(e.request)).then(r => r || caches.match(e.request))));
});
