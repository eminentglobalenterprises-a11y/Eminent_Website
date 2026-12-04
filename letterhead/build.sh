#!/bin/sh
# Rebuilds Eminent-Letterhead-A4.pdf and .docx from index.html. Run after changing any detail in index.html.
# Needs Google Chrome and: python3 -m pip install python-docx
set -e
cd "$(dirname "$0")"
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
T=$(mktemp -d)
"$C" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD/Eminent-Letterhead-A4.pdf" "file://$PWD/index.html" 2>/dev/null
# Word file: a 300 dpi picture of the sheet (print styles forced on) placed behind the text
sed 's/@media print{/@media all{/' index.html > "$T/render.html"
"$C" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=3.125 --window-size=794,1123 --virtual-time-budget=8000 --screenshot="$T/bg.png" "file://$T/render.html" 2>/dev/null
python3 build_docx.py "$T/bg.png" Eminent-Letterhead-A4.docx
rm -rf "$T"
