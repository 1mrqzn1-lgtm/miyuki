# Değişiklikler

## v61 (2026-12-25)
- "Yeni moda" koleksiyonu: 36 özgün desen (16 küpe, 2 kolye ucu, 14 bileklik, 1 anahtarlık, 3 ayraç). Mevcut 57 desen değişmedi; toplam 93.
- Kaynak: `tools/desen` (motor.js + kupe/bileklik/diger.js -> uret.js -> ekle.py, resimler ciz.py). index.html'deki DZ6 bloğunu elle düzenlemeyin, yeniden üretin.
- Dayanak: moda eğilimleri araştırması. "En çok satan" iddiası doğrulanamadı. Desenler fiziksel olarak örülmedi.
- Kartlar: yeni desenlerde dik ve büyük resim, bileklikler telefonda tam genişlik; kapalı liste çizilmiyor.

## v57 (2026-12-20)
- Ölçü: tek hesap (`finSize`, `beadMM`, `motifSize`, `wrapAxis`, `syncBead`). Kalibrasyon bütün ekranlara uygulanıyor.
- 3D: bileklik/yüzük uzun kenardan sarılıyor, eksen seçilebilir, merkez çapı metni.
- Malzeme: sıra kapasitesi ve en kalabalık sıra ayrı.
- Üretim: boşluklu gruplar, biten sıraya eklenen boncuk, geri al/çevir işaretleri, kopyada yeni üretim.
- Stok: rezerv sınırı, silmede rezerv bırakma, kayıt hatasında geri alma, kodsuz renk uyarısı.
- Ayarlar: sürüm, yayın tarihi, yenilikler, güncelleme kontrolü, çevrimdışı durumu.
- sw.js: zaman sınırı, sunucu hatasında önbellek, 512 simge.
- CI: yalnız uygulama dosyaları yayınlanıyor.
- Bileklik uyum aracı (bilek, pay, kilit -> eksik/fazla sıra ve tekrar önerisi), üretime kaldığı yerden devam, fotoğraf hata bildirimi, marka yazımı, boncuk düğmesi etiketleri.
- PNG tek/çift ve özet; yedekte kalibrasyon ve özet sorusu; yerel günlük kopya; karşılaştırma önbelleği anahtarı; çöp/sürüm kaydında yazım doğrulaması; proje imzası; kart katalog renkleri.
- Ürün maliyeti ve satış fiyatı; küçük gram ondalığı; yedek listesi dil yarışı.

## v58 (2026-12-20)
- Çift küpede iki parçanın üretimi ayrı; karakter ayırma yeniden deneme; sürüm her yayında artırılır.

## v59
- Aynı proje iki sekmede açıkken diğer sekmenin kaydı ezilmez; bu sekmedeki değişiklik "başka sekme" kopyası olur.
- İkinci küpeye geçince boş/biten sıralar atlanır.
- Tasarım tuvalinde klavyeyle çizim (oklar, Boşluk/Enter, Delete) ve ekran okuyucu konumu.
- Fiyat paneli, bileklik uyumu, sekme ve çift küpe metinleri İspanyolca, Portekizce, Fransızca, Almanca, İtalyanca, Rusça, Arapça.

## v60 (2026-12-25)
- Yeni düzen: Malzeme panelinde dört özet kutucuğu (boncuk, ölçü, maliyet, stok) ve Renkler / Fiyat / Stok / Ölçü ayarı alt sekmeleri. Hesaplama kodu değişmedi.
- Ayarlar: telefonda Genel / Sürüm / Yedekler / Silinenler sekmeleri, bilgisayarda yan yana kartlar.
- Stok sayfasında özet kutucukları, üretimde ilerleme çubuğu. Yeni metinler 9 dilde.
- Çift kimlik düzeltildi: Ayarlar sürüm kartı artık `appVerCard`.
