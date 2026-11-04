#!/usr/bin/env bash
# Downloads the hotlinked Freepik/Magnific stock photos into assets/img/stock/
# and rewrites the HTML pages to use the local copies.
# Run from the repository root:  bash scripts/localize-stock-images.sh
set -euo pipefail
mkdir -p assets/img/stock
grep -ohE 'https://img\.magnific\.com/free-photo/[^"?]+\?w=[0-9]+' ./*.html | sort -u | while read -r url; do
  file="assets/img/stock/$(basename "${url%%\?*}")"
  if [ ! -s "$file" ]; then
    echo "Downloading $file"
    curl -fsSL "$url" -o "$file"
  fi
  sed -i.bak "s#${url}#${file}#g" ./*.html
done
rm -f ./*.html.bak
echo "Done. Stock images are now served from assets/img/stock/."
