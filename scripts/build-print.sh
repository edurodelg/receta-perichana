#!/usr/bin/env bash
# Genera receta-perichana-{en,es}.{pdf,png} (A4 y PNG para la galería del móvil)
# a partir de print.html con Chromium headless. Sin dependencias de npm.
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME:-$(command -v chromium || command -v chromium-browser || command -v google-chrome)}"
FLAGS=(--headless=new --no-sandbox --disable-gpu --hide-scrollbars --run-all-compositor-stages-before-draw --virtual-time-budget=4000)

for lang in en es; do
  SRC="file://$PWD/print.html?lang=$lang"
  "$CHROME" "${FLAGS[@]}" --no-pdf-header-footer --print-to-pdf="receta-perichana-$lang.pdf" "$SRC" 2>/dev/null
  "$CHROME" "${FLAGS[@]}" --window-size=794,1123 --force-device-scale-factor=2 --screenshot="receta-perichana-$lang.png" "$SRC" 2>/dev/null
done

rm -f receta-perichana.pdf receta-perichana.png
ls -la receta-perichana-*.pdf receta-perichana-*.png
