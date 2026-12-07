#!/bin/sh
# hsheet.sh <film> <out.jpg> <cols> t1 t2 ...  — contact sheet of 16:9 stills for visual QA of long videos
F=$1; O=$2; C=$3; shift 3
LIB=${LEMO_OPUSCAR_HOME:-$HOME/lemo-opuscar}; cd "$LIB" && rm -rf films/$F/stills && PATH=$HOME/ff7:$PATH timeout 900 node core/render/still.mjs films/$F "$@" --size 1920x1080 2>&1 | grep -iE "error|pageerror" | head -5
python3 - "$F" "$O" "$C" <<'P'
import sys,glob,os
from PIL import Image, ImageDraw
F,O,C=sys.argv[1],sys.argv[2],int(sys.argv[3])
fs=sorted(glob.glob(f'films/{F}/stills/t_*.jpg'),key=lambda f:float(os.path.basename(f)[2:-4]))
w=2400//C; h=int(w*9/16); r=(len(fs)+C-1)//C
g=Image.new('RGB',(w*C,(h+18)*r),'white');d=ImageDraw.Draw(g)
for i,f in enumerate(fs):
  x,y=(i%C)*w,(i//C)*(h+18); g.paste(Image.open(f).resize((w,h)),(x,y)); d.text((x+4,y+h+3),os.path.basename(f),fill='black')
g.save(O,quality=85)
P
