# DEVAM (yeni oturum buradan başlar)

- Çalışma klasörü: `C:\Users\1mrqz\Desktop\ozan\miyuki-ana` (temiz klon, 2026-12-20)
- Depo: https://github.com/1mrqzn1-lgtm/miyuki · aktif dal: `main` (main'e gönderim = CI testi + GitHub Pages yayını)
- Yedek: etiket `yedek-v56-20261220` (v56 canlı sürüm, commit 8d216ec)
- Son başarılı commit / son yayın: CANLI-YAYIN.md'ye bakın
- Eski yerel klasörler (miyuki-satis-duzelt, miyuki-sekil-koru, miyuki-duzeltme...) v49-v53 dönemine ait; v56 bunları kapsıyor, dokunulmadı.

## Durum (2026-12-20 sonu)
- Son yayın: v65 (2026-12-25, eski 57 desen ölçüldü, 8 tanesi sağlamlaştırıldı, toplam 143 desen). Commit ve CI: CANLI-YAYIN.md.
- Tamamlanan: MIYUKI-GOREVLER.md'de "Otomatik test geçti / Canlı test geçti / Doğrulandı" olan maddeler.
- Devam eden: yok (yarım iş bırakılmadı).

## Kalan (öncelik sırası)
Bkz. CODEX-HANDOFF.md "Açık işler". Sıradaki önerilen adım: NT sözlüğünün 7 dile çevirisi (35), sonra aynalı ikinci küpe çıktısı (10).

## Bilinen engeller
- Gerçek iPhone, fiziksel boncuk numunesi, gerçek baskı: bu ortamda yapılamaz (TEST-RAPORU.md).

## Test komutu
`bash tools/test-yerel.sh` (Chrome, ~4 dk, CI ile aynı `tests/index.html?full=1`).
