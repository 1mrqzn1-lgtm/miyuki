# Test raporu

Komut: `bash tools/test-yerel.sh` (Windows, Chrome başsız, `tests/index.html?full=1`, boş geçici profil). CI: GitHub Actions Ubuntu Chrome, aynı sayfa.

| Tarih | Sürüm / commit | Ortam | Sonuç |
|---|---|---|---|
| 2026-12-20 | v56 (başlangıç) | yerel | 672 geçti, 0 kaldı |
| 2026-12-20 | v57 aşama 1 (5a9fd9a) | yerel | 685/685 |
| 2026-12-20 | 5a9fd9a | CI | KALDI: 1. deneme bitmedi, 2. denemede "Kaydedildi bildirimi" (sabit 400 ms) -> yayın yapılmadı |
| 2026-12-20 | aşama 2 (d71b6f7) | yerel | 693/693 |
| 2026-12-20 | d71b6f7 | CI | KALDI: zaman bütçesi doldu (2 deneme) -> yayın yapılmadı |
| 2026-12-20 | aşama 3 (3ec58ad) | yerel 698/698, CI | GEÇTİ, yayınlandı |
| 2026-12-20 | aşama 4 (852c3e3) | yerel 699/699 | CI KALDI: "Türkçe ayarlar: Henüz yok" yarış hatası (gerçek uygulama hatası, renderSafe sıra numarasıyla düzeltildi) |
| 2026-12-20 | aşama 5 ara | yerel | 699/700: "Hafıza dolu" testi sabit 300 ms bekliyordu; yazımın bitmesini bekleyecek şekilde düzeltildi |
| 2026-12-20 | aşama 5 | yerel | 700/700 |
| 2026-12-20 | v58 | yerel | 701/701 |
| 2026-12-20 | v58 (499c57b) | CI | GEÇTİ, yayınlandı |
| 2026-12-20 | v59 (c3c448a) | CI | GEÇTİ, yayınlandı |
| 2026-12-20 | v59 | yerel Edge (msedge başsız) | 704/704 |
| 2026-12-20 | v59 | yerel | 704/704 (iki sekme, ikinci küpe başlangıcı, klavyeyle çizim testleri dahil) |
| 2026-12-20 | v59 + 15/17 testleri | yerel | 706/706 |
| 2026-12-25 | v60 (yeni düzen, 6 yeni test) | yerel | 712/712 |

## Canlı kabul (https://1mrqzn1-lgtm.github.io/miyuki/, v57 / 3ec58ad)
- Ayarlar: "Sürüm v57 · yayın 20.12.2026" ve yenilikler görünüyor (Claude tarayıcı paneli).
- Gerçek Chrome: Service Worker v57 etkin, yalnız `miyuki-v57` önbelleği (v56 silindi), "çevrimdışı açılış hazır".
- Altın geometri bileklik -> 3D: "Çevre 12.5 cm · merkez çapı yaklaşık 40 mm"; 3D gerçek bant olarak sarılıyor.
- 320 px: ana sayfa ve stüdyoda sayfa taşması yok (araç çubukları kendi içinde kayıyor). 1366 px düzen düzgün.
- Not: Claude'un yerleşik tarayıcı panelinde Service Worker hiç kaydolmuyor (v56'da da) -> ortam sınırı.

## Yapılamayan / ayrıca yapılması gerekenler
- Gerçek iPhone Safari ve ana ekran uygulaması (WebKit simülasyonu gerçek cihaz sayılmaz), Android Chrome.
- Edge: tüm test paketi başsız Edge ile 704/704 geçti (Chromium tabanlı). Firefox ve WebKit bu bilgisayarda kurulu değil, denenmedi.
- Fiziksel boncuk numunesi: loom sıra boyu (E1), iç çap, boşluk geçişi.
- Gerçek A4 baskı (renkli/gri), satış ZIP'inin ikas'a yüklenmesi, HEIC fotoğraf, zayıf telefonda performans ölçümü (masaüstü ölçümü MIYUKI-GOREVLER.md madde 39).

## v59 (2026-12-20)
- İki sekme çakışması ayrı kopya; ikinci küpe ilk dolu sıradan; tasarımda klavyeyle çizim; yeni metinler 9 dilde.
