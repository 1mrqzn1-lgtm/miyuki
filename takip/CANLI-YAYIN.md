# Canlı yayın kaydı

Adres: https://1mrqzn1-lgtm.github.io/miyuki/ · main'e gönderim -> "Test ve yayin" (testler geçmezse yayın yok, eski sürüm kalır).
Geri dönüş: hatalı commit için `git revert <commit>` + `git push origin main` (force push yok). Görev öncesi sürüm: etiket `yedek-v56-20261220`.
Veri: localStorage/IndexedDB biçimi değişmedi; geri dönüşte kullanıcı verisi korunur (yeni alanlar eski sürümde yok sayılır).

| Sürüm | Commit | CI | Canlı |
|---|---|---|---|
| v56 | 8d216ec | - | başlangıç, depoyla aynı |
| v57 a1 | 5a9fd9a | kaldı (zamanlama) | yayınlanmadı |
| v57 a2 | d71b6f7 | kaldı (zaman bütçesi) | yayınlanmadı |
| v57 a3 | 3ec58ad | geçti | yayında, canlı kabul yapıldı (TEST-RAPORU.md) |
| v57 a4 | 852c3e3 | kaldı (yarış hatası) | yayınlanmadı; a5 ile birlikte yeniden |
| v57 a5 | 4a35281 | geçti | yayında; canlı kabul: maliyet paneli (Papatya küpe 387,24 TL / 542,14 TL), kapasite/tepe metni |
| v58 | 499c57b | geçti | yayında; canlı sw miyuki-v58, APP_VER v58 doğrulandı |
| v59 | c3c448a | geçti (Edge yerel 704/704 da) | yayında; canlı sw miyuki-v59; Papatya küpe: 2. küpeden 1. küpeye geçince boş 1. sıra atlandı ("Sıra 2 / 36"); tuvalde ok tuşu "Sıra 1, boncuk 2: boş" okuyor |
| v60 | 459a497 | geçti | yayında; canlı sw miyuki-v60 |
| v61 | 7ac86a1 | geçti (yerel 826/826) | yayında; canlı sw miyuki-v61, dosya depoyla aynı; 93 desen, Yeni moda 36 kart |
| v62 | ccfb3a4 | geçti (yerel 980/980) | yayında; canlı sw miyuki-v62, dosya depoyla aynı; 143 desen |
| v63 | d5535a2 | geçti (yerel 980/980) | yayında; canlı sw miyuki-v63, dosya depoyla aynı; dört desen sağlamlaştırıldı |
| v64 | 76f56ee | geçti (yerel 980/980) | yayında; canlı sw miyuki-v64, dosya depoyla aynı; dört desenin askı ve bağlantıları güçlendirildi |
