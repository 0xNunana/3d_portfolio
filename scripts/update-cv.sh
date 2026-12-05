#!/usr/bin/env bash
# Swap the CV served at /cv and /Paul_Yao_Kudaya-Academic-CV.pdf.
# Usage: scripts/update-cv.sh /path/to/new-cv.pdf
# The served file name never changes, so every link already shared keeps working.
set -euo pipefail

src=${1:?usage: scripts/update-cv.sh /path/to/new-cv.pdf}
root=$(cd "$(dirname "$0")/.." && pwd)
dest="$root/public/Paul_Yao_Kudaya-Academic-CV.pdf"

[[ -f $src ]] || { echo "No such file: $src" >&2; exit 1; }
head -c 5 "$src" | grep -q '%PDF-' || { echo "Not a PDF: $src" >&2; exit 1; }

if command -v pdftotext >/dev/null; then
  text=$(pdftotext "$src" -)
  if grep -q "0xnunana.vercel.app" <<<"$text"; then
    echo "Refusing: the CV still links the old domain 0xnunana.vercel.app" >&2; exit 1
  fi
  grep -q "paulyaokudaya.com" <<<"$text" || echo "Warning: the CV does not mention paulyaokudaya.com" >&2
fi

if command -v pdfinfo >/dev/null; then
  title=$(pdfinfo "$src" | sed -n 's/^Title: *//p')
  echo "PDF title metadata: ${title:-<none>}"
  # The title shows in the browser tab; it must not reveal which application a copy was made for.
  if grep -qiE "mbzuai|cispa|cristal|imprs|epfl|erasmus|serval" <<<"$title"; then
    echo "Refusing: the PDF title names a specific application ($title)" >&2; exit 1
  fi
fi

cp "$src" "$dest"
today=$(date +%F)
sed -i "s/^export const CV_UPDATED = \".*\";/export const CV_UPDATED = \"$today\";/" "$root/lib/data.ts"
grep -q "CV_UPDATED = \"$today\"" "$root/lib/data.ts" || { echo "Could not update CV_UPDATED in lib/data.ts" >&2; exit 1; }

echo "Swapped in $(basename "$src") (CV_UPDATED=$today)."
echo "Next: commit, then push to main to deploy."
