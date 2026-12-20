# CODEX-HANDOFF: Atelier Yasmin Miyuki Studio

Bağımsız inceleme için özet. Kişisel veri, anahtar veya parola içermez.

## Konum
- Depo: https://github.com/1mrqzn1-lgtm/miyuki (dal `main`). Canlı: https://1mrqzn1-lgtm.github.io/miyuki/
- Yayın: `main`'e her gönderimde `.github/workflows/yayin.yml` testleri çalıştırır; biri bile kalırsa yayın yapılmaz. Yayına yalnız uygulama dosyaları + `tests/*.html` girer (`_site`).
- Yedek etiketi: `yedek-v56-20261220` (görev öncesi canlı sürüm).

## Mimari (değişmedi: tek dosya)
- `index.html`: arayüz + bütün JS (~3.500 satır, sıkıştırılmış tek satırlık işlevler). `sw.js` önbellek, `sale-package.js` ikas paketi, `delica-db.json` 1.192 renk, `tr-prices.json` fiyatlar.
- Veri: `localStorage` (`miyuki-projects*`, `miyuki-stock`, `miyuki-calib`) + IndexedDB (tam kopya, günlük `snap-YYYY-MM-DD`, `trash`). Veri biçimi değişmedi; yeni alanlar isteğe bağlı (`axis`, calib içinde `fit*`, `pr*`). Taşıma gerekmedi; eski kayıtlar aynen açılıyor (mevcut migrate testleri geçiyor).

## v57'de eklenen ortak işlevler
- `beadMM(stitch,calib)`, `syncBead()`: kalibrasyon -> `BEAD` (tüm çizim ve hesaplar). `BEAD0` varsayılanlar.
- `finSize(g[,c])`: ızgara ölçüsü (yarım kayma yalnız gerçekten kaymış sıra/sütun varsa). `motifSize(g)`: dolu desen ölçüsü.
- `wrapAxis(g)`: bileklik/yüzük sarım ekseni (kayıtlı `g.axis` ya da uzun kenar). `beads3D` bunu kullanır.
- `lineRuns(g,a,rev)`: boşluklu sıra grupları. `syncDone()`: biten sıraya sonradan eklenen/değişen boncuk.
- `projSig`, `localDay`, `prCost`, `fitUI`, `resumeCand`, `verCheck`, `verUI`, `APP_VER` (sw.js `miyuki-vNN` ile aynı olmalı, test denetler).

## Testler
- Yerel: `bash tools/test-yerel.sh` (Windows Chrome başsız, `tests/index.html?full=1`, ~4 dk). CI ile aynı sayfa.
- Yeni testler denetim numarasıyla başlar ("01 ..."); veri testleri `full16` (yalnız `?full=1`, boş profil).
- Normal `tests/index.html` açılışı (full olmadan) kullanıcı verisine dokunmamalı: stok/proje yazan yeni testler bu yüzden `full16` içinde.

## Durum
- Madde bazında: `takip/MIYUKI-GOREVLER.md`. Test geçmişi: `takip/TEST-RAPORU.md`. Yayınlar: `takip/CANLI-YAYIN.md`.

## Açık işler (Codex için)
1. 10: ikinci küpe için ayrı üretim takibi / aynalama.
2. 18: iki sekme çakışması (proje bazında revizyon).
3. 24: fiyat tarih/kaynak gösterimi; 26: fiziksel numune onayı kaydı.
4. 33: karakter ayırma ağ bildirimi ve yeniden deneme.
5. 35: NT sözlüğü (3109+) ve NEWT7/NEWT8 metinlerinin 7 dile çevirisi (şimdilik İngilizce).
6. 36: ana sayfa boş üst şerit. 37: klavyeyle çizim. 39: 100 proje / büyük görsel performans ölçümü. 40: modüllere ayırma.
7. 15/16/17/19 için otomatik test yok (kod düzeltildi).
8. E1: loom boncuk yönü (1,6×1,3 mı 1,3×1,6 mı) fiziksel numuneyle karar.

## Fiziksel / gerçek cihaz gerekenler
- Gerçek iPhone Safari + ana ekran (WebKit simülasyonu sayılmaz), Android Chrome.
- Her teknikten numune: boy, iç çap, boşluk geçişi, başlangıç yönü.
- A4 renkli ve gri baskı, satış ZIP'inin ikas'a yüklenmesi, HEIC fotoğraf.
