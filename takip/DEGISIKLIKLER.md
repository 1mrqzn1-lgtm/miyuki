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

## v62 (2026-12-25)
- 50 yeni özgün desen (t37-t86): 14 mitoloji, 17 Türk motifi, 8 ayçiçeği, 10 özgün anime tarzı, 1 renk geçişi. Toplam 143 desen.
- Yeni koleksiyonlar: Mitoloji, Ayçiçeği, Anime tarzı. Türk motifleri Anadolu koleksiyonunda. En yeni paket listede önce geliyor (trend:2).
- Kaynak: tools/desen/hepsi2.js; ekle.py artık iki paketi birlikte yazar. Önceki 36 desen birebir aynı.
- Bilinen karakterler çizilmedi. Desenler fiziksel olarak örülmedi; satış verisi doğrulanmadı.

## v63 (2026-12-25)
- İnce yerler kalınlaştırıldı: Biber Oyası (3 boncuk sap), Medusa Bakışı (yılanların arkası dolu), Ay Büyücüsü (kalın asa ve askı), Minik Ejderha (kalın kuyruk ve askı bağı). Kimlikler aynı; kayıtlı projeler kendi hücrelerini korur.
- Yeni denetim: tools/desen/saglam.js (1 ya da 2 boncuk kopunca ayrılan parçayı ölçer; fiziksel dayanım testi değildir).

## v64 (2026-12-25)
- Askı ve bağlantı yerleri güçlendirildi: Dokuz Kuyruklu Tilki, Gök Kurt, Kurbağa Prens, Tezhip Şemsesi. Kimlikler aynı; kayıtlı projeler kendi hücrelerini korur.

## v65 (2026-12-25)
- Eski 57 desen saglam.js ile ölçüldü. Kalınlaştırılanlar: Papatya, Altın-siyah püskül, Mini ayçiçeği, Lavanta, Yaprak, Minik Çam, Yalıçapkını. Kimlik ve boyutlar aynı; kayıtlı projeler kendi hücrelerini korur.
- Hızlı "İsimli bileklik" şablonunda harfler birbirine bağlı değildi; arka plan beyaz boncukla doldu. Boş tuvalde elle seçilen "yazı" şekli değişmedi.
- "Mevcut altı desen v48 ile aynı" testinde yalnız Papatya'nın özeti bilerek yenilendi.
