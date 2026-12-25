#!/bin/bash
# Yerel test: CI ile ayni tarayici testleri. Kullanim: bash tools/test-yerel.sh [port]
cd "$(dirname "$0")/.."
P=${1:-8811}
awk '/<script>/{f=1;next}/<\/script>/{f=0}f' index.html > "$TEMP/miyuki-app.js" && node --check "$TEMP/miyuki-app.js" && node --check sw.js && echo "GECTI: sozdizimi" || exit 1
python -m http.server $P --bind 127.0.0.1 >/dev/null 2>&1 & S=$!
sleep 2
PROF="$TEMP/miyuki-prof-$RANDOM"
"${BR:-/c/Program Files/Google/Chrome/Application/chrome.exe}" --lang=tr-TR --accept-lang=tr-TR,tr --headless=new --no-sandbox --disable-gpu --no-first-run --user-data-dir="$PROF" \
  --virtual-time-budget=9000000 --window-size=390,844 --dump-dom "http://127.0.0.1:$P/tests/index.html?full=1" > "$TEMP/miyuki-out.html" 2>/dev/null
kill $S 2>/dev/null; rm -rf "$PROF"
grep -o '<li class="no">[^<]*' "$TEMP/miyuki-out.html" | sed 's/<li class="no">//'
grep -o 'SONUÇ: [0-9][^<]*' "$TEMP/miyuki-out.html" || echo "SONUC YOK"
grep -q 'data-done="pass"' "$TEMP/miyuki-out.html"
