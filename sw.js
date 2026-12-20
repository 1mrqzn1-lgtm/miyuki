// Uygulama internetsiz de açılsın: önce ağ (zaman sınırlı), olmazsa ya da sunucu hata verirse önbellek.
// Karakter ayırma dosyaları (CDN, Google) ilk kullanımda önbelleğe girer. Sürüm adı index.html APP_VER ile aynı olmalı.
const C = 'miyuki-v57';
const CORE = ['./', 'index.html', 'sale-package.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'tr-prices.json', 'delica-db.json'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(CORE.map(path => new Request(path, {cache:'reload'}))))); });
// Eski sürümlerin önbelleği silinir: telefonda yer kaplamasın, internetsizken eski dosya açılmasın
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('miyuki-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const fromCache = async (req) => (await caches.open(C)).match(req, {ignoreSearch: req.mode === 'navigate'}) || (req.mode === 'navigate' ? (await caches.open(C)).match('index.html') : undefined);
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !/^https?:/.test(req.url)) return;
  const same = new URL(req.url).origin === self.location.origin;
  e.respondWith((async () => {
    const net = (same ? fetch(req, {cache:'no-cache'}) : fetch(req)).then(r => {
      if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(C).then(c => c.put(req, copy)).catch(() => {}); }
      return r;
    });
    // yavaş bağlantı: kendi dosyalarımızda 6 sn içinde yanıt yoksa önbellekteki sağlam kopya açılır
    const limit = same ? new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 6000)) : null;
    try {
      const r = await (limit ? Promise.race([net, limit]) : net);
      if (r.ok || r.type === 'opaque' || r.status === 304) return r;
      // sunucu hatası (ör. 500): sağlam önbellek kopyası varsa o kullanılır
      return (await fromCache(req)) || r;
    } catch (err) {
      const c = await fromCache(req);
      if (c) return c;
      try { return await net; } catch (e2) { return Response.error(); }
    }
  })());
});
