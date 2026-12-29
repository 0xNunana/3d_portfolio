#!/usr/bin/env bash
# Render an HTML CV in cv/ to its public PDF and record the date. Needs Google Chrome or Chromium.
# Usage: scripts/build-cv.sh research|software
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd)
case "${1:-}" in
  research) source=research-engineering; pdf=Paul_Yao_Kudaya-Research-Engineering-CV; key=RESEARCH_CV_UPDATED ;;
  software) source=software-engineering; pdf=Paul_Yao_Kudaya-Software-Engineer-CV; key=SOFTWARE_CV_UPDATED ;;
  *) echo "Usage: $0 research|software" >&2; exit 1 ;;
esac
chrome=$(command -v google-chrome || command -v chromium) || { echo "Chrome or Chromium is required" >&2; exit 1; }
profile=$(mktemp -d); trap 'rm -rf "$profile"' EXIT
"$chrome" --headless --disable-gpu --user-data-dir="$profile" --no-pdf-header-footer \
  --print-to-pdf="$root/public/$pdf.pdf" "file://$root/cv/$source.html"
sed -i "s/^export const $key = \".*\";/export const $key = \"$(date +%F)\";/" "$root/lib/data.ts"
