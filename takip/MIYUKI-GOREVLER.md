# Miyuki Studio görev listesi (denetim 01-40)

Durumlar: Bekliyor · İncelendi · Doğrulandı · Düzeltildi · Otomatik test geçti · Canlı test geçti · Fiziksel doğrulama gerekiyor · Geçerli değil · Engellendi.
"Otomatik test geçti" = `tests/index.html?full=1` yerelde ve GitHub Actions'ta geçti. Test adları denetim numarasıyla başlar ("01 ...", "11 ...").

| No | Konu | Durum | Yapılan değişiklik (index.html) |
|---|---|---|---|
| 01 | Bileklik 3D çevre ekseni | Canlı test geçti | `wrapAxis`, `beads3D` uzun kenardan sarar; "Sarım ekseni" seçimi; metin merkez çapı + iç çap uyarısı. Canlıda Altın geometri: 12.5 cm, ~40 mm. Fiziksel doğrulama gerekiyor (iç çap). |
| 02 | 6 yatay bileklik | Otomatik test geçti | Teknikten bağımsız eksen; kısa motif tekrar seçimi yerine "Bileklik uyumu" aracı (tekrar önerisi) |
| 03 | Form/stüdyo ölçüsü, tek sıra kayma | Otomatik test geçti | Tek `finSize`, form `finSize` kullanıyor, `motifSize` dolu desen ölçüsü |
| 04 | Kapasite / gerçek tepe | Otomatik test geçti | `calcData.pk`, ekran ve PDF metni |
| 05 | Boşluklar | Otomatik test geçti | `lineRuns`, asistan "2× · 1 boş · 2×" + uyarı |
| 06 | Biten sıraya yeni boncuk | Otomatik test geçti | `syncDone` (renk değişimi de) |
| 07 | Geri al / çevir | Otomatik test geçti | `snap/restore` bd,cur,sk,axis; `flip` işaretleri aynalar |
| 08 | Kopya | Otomatik test geçti | Kopyada "yeni üretim mi?" sorusu |
| 09 | Kalibrasyon | Otomatik test geçti | `beadMM`, `syncBead` (kart, stüdyo, 3D, PDF, PNG, hesap) |
| 10 | Çift küpe | Otomatik test geçti | PNG lejantı tek/çift + özet; üretimde "1./2. küpe" düğmesi, iki parçanın ilerlemesi ayrı (`swapPiece`, `grid.alt`). İkinci küpeye geçince ilk dolu ve bitmemiş sıradan başlar (v59). Aynalı ikinci küpe çıktısı YOK. |
| 11 | Fazla rezerv | Otomatik test geçti | `stRes` en çok kullanılabilir kadar |
| 12 | Silmede rezerv | Otomatik test geçti | Silmede `stock.res[id]` kaldırılır; çöpten dönüşte otomatik yeniden ayrılmaz (elle "Ayır", sınır denetimli) |
| 13 | Kayıt hatasında rezerv | Otomatik test geçti | stRes/stUnres/stockAdd geri alma |
| 14 | Kodsuz renk | Otomatik test geçti | Onay uyarısı, günlükte "kısmi" |
| 15 | Tek adetlik yakın renk | Otomatik test geçti | Stokla eşleştir önce yeterli stoklu en yakın rengi seçer, yoksa eksik bildirir. Renk farkı yan yana gösterimi yok. |
| 16 | Karşılaştırma önbelleği | Düzeltildi (otomatik test yok) | Anahtar: fotoğraf kimliği, stok, rezerv, kalibrasyon, proje |
| 17 | Aynı DB birleşimi | Otomatik test geçti | Karşılaştırmada ihtiyaç DB koduna göre toplanır (`needs()` zaten birleşikti) |
| 18 | İki sekme | Otomatik test geçti | Başka sekme aynı projeyi değiştirince `storage` olayı yakalanır; bu sekmedeki değişiklik ayrı kopya ("başka sekme") olarak kaydedilir, diğerinin kaydı ezilmez (v59). |
| 19 | Çöp/sürüm yazım sonucu | Düzeltildi | Kalıcı yazım bitmeden kurtarma kaydı silinmez, başarı bildirilmez (mevcut çöp testleri geçti; yazma hatası simülasyonu yok) |
| 20 | Yalnız stok + yerel gün | Otomatik test geçti | `localDay`, stok varsa da kopya |
| 21 | Yedek kapsamı | Otomatik test geçti | Yedekte kalibrasyon/kişisel fiyat/bileklik ayarları; içe aktarma özeti; boş stok için seçim |
| 22 | İndirme başarısı | Düzeltildi | "İndirme başlatıldı, kontrol edin" bildirimi; geri okuma doğrulaması yok |
| 23 | Aynı tarih farklı içerik | Otomatik test geçti | `projSig`; sürüm kaydında not |
| 24 | Fiyat kapsamı | Doğrulandı | Her renkte kaynak mağaza fiyatı ya da "tahmini" işareti, altta fiyat tarihi (2026-12-05) ve tahmin notu gösteriliyor. Fiyatsız kodlar grup ortancasıyla tahmin. Yeni fiyat toplanmadı (uydurulmadı). |
| 25 | Maliyet ondalığı, işçilik | Canlı test geçti | Gram 3 ondalık (<1 g); "Ürün maliyeti ve satış fiyatı": ip, kilit, ambalaj, diğer, işçilik, kâr; yedeğe girer |
| 26 | Renk doğruluğu | Fiziksel doğrulama gerekiyor | Fiziksel numune onayı ayrı kaydı yok |
| 27 | Kart / stüdyo rengi | Düzeltildi | Kart katalog yüklenince stüdyodaki katalog renkleriyle yeniden çizilir |
| 28 | Semboller | Doğrulandı (mevcut test) | 60 renk benzersiz sembol testi geçiyor; A4/gri baskı fiziksel kontrol gerekir |
| 29 | PDF | Doğrulandı (mevcut testler) | Satış PDF taslak/onay testleri geçiyor; gerçek baskı yapılmadı |
| 30 | Satış ZIP | İncelendi | Mevcut testler paketi üretiyor; ikas'a yükleme yapılmadı |
| 31 | PNG | Otomatik test geçti | Boş dosya denetimi, nesne URL serbest bırakma. Bölünmüş çıktı yok. |
| 32 | Fotoğraf yükleme | Otomatik test geçti | Hata mesajı, seçici sıfırlama, URL serbest bırakma, tasarım korunur. Gerçek HEIC denenmedi. |
| 33 | Karakter ayırma ağ | Düzeltildi | İnternetsizken uyarı zaten vardı; başarısız model yüklemesi artık saklanmıyor, yeniden denenebiliyor. İlk kullanım öncesi bildirim yok. |
| 34 | Çevrimdışı açılış | Canlı test geçti | sw.js zaman sınırı, 500'de önbellek, icon-512; gerçek Chrome'da v57 SW aktif, eski önbellek silindi |
| 35 | Dil / marka | Canlı test geçti (marka) | MİYUKİ sorunu `lang="en"`; v57-v59 yeni metinleri (fiyat paneli, bileklik uyumu, sekme, çift küpe, klavye) 9 dile çevrildi. Ana sayfa sözlüğü (NT) yalnız tr/en; diğer 7 dilde İngilizce görünür (açık iş) |
| 36 | Bilgisayarda PNG ipucu | Düzeltildi | İndirme sonrası "İndirilenler" ipucu; üst şerit daraltılmadı |
| 37 | Erişilebilirlik | Otomatik test geçti | Üretim boncuk düğmeleri sıra/kod/durum söylüyor; tasarım tuvaline Tab ile gelinir, oklar imleci taşır, Boşluk/Enter seçili rengi koyar, Delete siler, konum ekran okuyucuya söylenir (v59). Gerçek ekran okuyucuyla denenmedi. |
| 38 | Devam etme | Otomatik test geçti | Üretim sekmesi yarım son projeyi kaldığı sıradan açar |
| 39 | Performans | Doğrulandı (masaüstü) | 150×400 brick (60.000 boncuk) + 99 proje (toplam 100, ~0,7 MB): 100 proje kaydı 21 ms, okuma 8 ms, proje listesi 284 ms, açma 193 ms, tam çizim 85 ms, hesap 1 ms, tek boncuk boyama 0,13 ms, üretim ekranı 44 ms, 3D 21 ms, PNG çizimi 20 ms (Claude tarayıcı paneli, masaüstü). Zayıf telefonda ölçülmedi. |
| 40 | Bakım | Kısmen | Ölçü hesapları tek fonksiyonlarda toplandı; modüllere ayrılmadı |

## Ek bulgular
- E1 · Loom boncuk yönü: loom 1,6 × 1,3 mm (brick ile aynı) hesaplanıyor; kaynaklarda Delica loom için ~16 sıra/inç (sıra boyu ~1,6 mm) bilgisi var. Değiştirilmedi: tüm loom desen ölçüleri değişir. Fiziksel numune gerekiyor.
- E2 · CI tüm depoyu yayınlıyordu; artık yalnız uygulama + testler.
- E3 · CI zaman bütçesi yavaş makinede yetmiyordu (v57'nin ilk iki gönderimi bu yüzden yayınlanmadı; canlı v56'da güvenle kaldı). Bütçe 9.000.000, 3 deneme.
- E4 · Kaydet testindeki 400 ms sabit bekleme yavaş makinede kırılıyordu; koşul beklemesine çevrildi.
- E5 · Claude yerleşik tarayıcı panelinde Service Worker kaydı hiç çalışmıyor (v56 ile de aynı); uygulama hatası değil, gerçek Chrome'da çalışıyor.
- E6 · Yedek listesi dil değişince eski dilde kalabiliyordu (renderSafe yarışı); sıra numarasıyla düzeltildi.
- E7 · Aynı sürüm adıyla (v57) birden çok yayın yapılınca güncelleme kontrolü 'en güncel' diyebiliyordu; artık her yayında sürüm artırılıyor (v58).
