# Miyuki Studio görev listesi (denetim 01-40)

Durumlar: Bekliyor · İncelendi · Doğrulandı · Düzeltildi · Otomatik test geçti · Canlı test geçti · Fiziksel doğrulama gerekiyor · Geçerli değil · Engellendi.
Satır numaraları v56 index.html'e göredir. Testler: `tests/index.html?full=1` (yerelde `bash tools/test-yerel.sh`).

| No | Konu | Durum | Kod / değişiklik | Test |
|---|---|---|---|---|
| 01 | Bileklik 3D çevre ekseni | Otomatik test geçti | `beads3D` artık `wrapAxis` (uzun kenar ya da kayıtlı `grid.axis`) ile sarıyor; 3D kutusunda "Sarım ekseni" seçimi; metin "merkez çapı" + iç çap uyarısı | "01 Yatay peyote bileklik" 124,8 mm / 39,7 mm; "01 Sarım ekseni elle dikey" |
| 02 | Yatay 6 bileklik | Otomatik test geçti | Teknikten bağımsız, kart ölçüsünden eksen (`wrapAxis`) | "02 Dikey loom ekseni dikey kalır" |
| 03 | Form/stüdyo ölçü farkı, tek sıra kayma | Otomatik test geçti | Tek `finSize` (kayma yalnız rows>1 brick / cols>1 peyote), `jtHint` finSize kullanıyor, `motifSize` dolu desen ölçüsü bilgi satırında | "03" üç test |
| 04 | Kapasite / gerçek tepe | Otomatik test geçti | `calcData.pk`, metin "sıra kapasitesi" + "en kalabalık sırada" (ekran ve PDF) | "04" |
| 05 | Boşluklar birleşiyordu | Otomatik test geçti | `lineRuns` boşlukları koruyor; asistan "2× · 1 boş · 2×" ve uyarı | "05" |
| 06 | Biten sıraya yeni boncuk | Otomatik test geçti | `syncDone`: değişen/eklenen hücre biten sırayı tek tek işaretlere çevirir | "06" (4/5 örneği sentetik desende 4/6) |
| 07 | Geri al bd/cur/sk | Otomatik test geçti | `snap/restore` bd, cur, sk, axis taşıyor; `flip` işaretleri aynalıyor | "07" |
| 08 | Kopya ilerlemeyle | Düzeltildi | Kopyalarken "yeni üretim mi?" sorusu; Tamam = sıfır ilerleme | Otomatik test yok (sonraki adım) |
| 09 | Kalibrasyon her yerde | Otomatik test geçti | `beadMM`, `syncBead`: kalibrasyon BEAD'e uygulanıyor (kart, stüdyo, 3D, PDF, PNG, hesap) | "09" |
| 10 | Çift küpe | Bekliyor | | |
| 11 | Fazla rezerv | Düzeltildi | `stRes` kullanılabilir kadar ayırıyor, eksik bildiriliyor | Otomatik test sonraki adım |
| 12 | Silinen projenin rezervi | Düzeltildi | Silmede `stock.res[id]` kaldırılıyor (geri yüklemede yeniden ayırma elle) | Otomatik test sonraki adım |
| 13 | Kayıt hatasında rezerv | Düzeltildi | `stRes`, `stUnres`, `stockAdd` kayıt başarısızsa geri alıyor | Otomatik test sonraki adım |
| 14 | Kodsuz renk düşümü | Düzeltildi | Onayda uyarı, günlükte "kısmi" notu | Otomatik test sonraki adım |
| 15-23 | Stok/kayıt diğer | Bekliyor | | |
| 24-31 | Katalog, satış, dosya | Bekliyor | | |
| 32-33 | Fotoğraf | Bekliyor | | |
| 34 | Çevrimdışı açılış | Düzeltildi | sw.js: 6 sn zaman sınırı, 500 yanıtında önbellek, icon-512 önbellekte, navigasyonda index yedeği | "Sürüm: ... 512 simge önbellekte" |
| 35-40 | Dil, arayüz, erişilebilirlik, performans, bakım | Bekliyor | | |

## Ek bulgular
- E1 · Loom boncuk yönü: kod loom'u brick gibi 1,6 mm genişlik × 1,3 mm boy sayıyor. Kaynaklardaki "Delica loom ~16 sıra/inç" bilgisi loom'da sıra boyunun 1,6 mm (kareleme ile aynı) olabileceğini gösteriyor. Değiştirilmedi: ölçüler bütün loom desenlerinde değişeceği için fiziksel numune ölçümü gerekiyor. Durum: Fiziksel doğrulama gerekiyor.
- E2 · Yayın: CI tüm depoyu yayınlıyordu; artık yalnız uygulama dosyaları ve testler yayınlanıyor.
