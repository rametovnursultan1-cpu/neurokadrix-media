#!/bin/sh
# shorts.sh <src.mp4> <outdir> — 3 vertical Shorts (1080x1920) cut from the long video: blurred fill + video band + title overlay (PNG via PIL; this ffmpeg has no drawtext)
set -e; export PATH=$HOME/ff7:$PATH; S=$1; O=$2; PY=$HOME/lemo-opuscar/.venv/bin/python
FONT=$HOME/lemo-opuscar/films/psy-common/fonts/RussoOne.ttf
mk() { # n start end "line1" "line2"
  $PY - "$FONT" "$4" "$5" /tmp/_short_ov.png <<'P'
import sys
from PIL import Image, ImageDraw, ImageFont
F, a, b, out = sys.argv[1:5]; im = Image.new('RGBA', (1080, 1920), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
def t(s, y, px, col):
    f = ImageFont.truetype(F, px); w = d.textlength(s, font=f); d.text(((1080 - w) / 2, y), s, font=f, fill=col, stroke_width=8, stroke_fill='black')
d.rounded_rectangle((60, 220, 1020, 470), 30, fill=(20, 33, 74, 230)); t(a, 250, 84, 'white'); t(b, 355, 84, '#FFC93C')
t('ПОЛНАЯ ВЕРСИЯ — НА КАНАЛЕ', 1500, 54, 'white'); t('PastSpark', 1580, 76, '#FFC93C'); im.save(out)
P
  ffmpeg -y -loglevel error -ss $2 -to $3 -i "$S" -i /tmp/_short_ov.png -filter_complex "[0:v]split[a][b];[a]scale=-2:1920,crop=1080:1920,boxblur=30:2,eq=brightness=-0.25[bg];[b]scale=1080:-2[fg];[bg][fg]overlay=0:(H-h)/2-20[m];[m][1:v]overlay=0:0,fps=24,format=yuv420p[v]" \
  -map "[v]" -map 0:a -c:v libx264 -preset medium -crf 21 -c:a aac -b:a 160k -movflags +faststart "$O/short_$1.mp4"
  ls -la "$O/short_$1.mp4"; }
mk 1 182.9 226.6 'СКОЛЬКО СЕКУНД' 'ДО АЙСБЕРГА?'
mk 2 390.9 427.4 'ТИТАНИК ТОНЕТ' 'ЗА 20 СЕКУНД'
mk 3 292.9 329.0 'ХВАТИЛО БЫ' 'ШЛЮПОК?'
