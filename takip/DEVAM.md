# DEVAM (yeni oturum buradan başlar)

- Çalışma klasörü: `C:\Users\1mrqz\Desktop\ozan\miyuki-ana` (temiz klon, 2026-12-20)
- Depo: https://github.com/1mrqzn1-lgtm/miyuki · aktif dal: `main` (main'e gönderim = CI testi + GitHub Pages yayını)
- Yedek: etiket `yedek-v56-20261220` (v56 canlı sürüm, commit 8d216ec)
- Son başarılı commit / son yayın: CANLI-YAYIN.md'ye bakın
- Eski yerel klasörler (miyuki-satis-duzelt, miyuki-sekil-koru, miyuki-duzeltme...) v49-v53 dönemine ait; v56 bunları kapsıyor, dokunulmadı.

## Tamamlanan
Bkz. MIYUKI-GOREVLER.md (01-09, 11-14, 34, sürüm bölümü).

## Kalan (öncelik sırası)
1. 08, 11-14 için otomatik test; 10 (çift küpe), 15-23 (stok/kayıt).
2. 24-31 katalog, PDF, PNG, ZIP.
3. 32-33 fotoğraf; 35-40 arayüz, erişilebilirlik, performans.
4. Bileklik uyum aracı (bilek çevresi, kilit, pay, tekrar).

## Bilinen engeller
- Gerçek iPhone, fiziksel boncuk numunesi, gerçek baskı: bu ortamda yapılamaz (TEST-RAPORU.md).

## Test komutu
`bash tools/test-yerel.sh` (Chrome, ~4 dk, CI ile aynı `tests/index.html?full=1`).
