#!/bin/sh
# build.sh <film> <outname> [key] [jazz|synth]  — vertical reel 1080x1920: render + mix (psymix) + mux at -14 LUFS
set -e
LIB=${LEMO_OPUSCAR_HOME:-$HOME/lemo-opuscar}; cd "$LIB"; export PATH=$HOME/ff7:$PATH
node core/render/events.mjs films/$1 >/dev/null
timeout 2400 node core/render/video.mjs films/$1 --fps 24 --size 1080x1920 --workers 4 --out films/$1/out/video.mp4 2>&1 | tail -1
.venv/bin/python films/psy-common/psymix.py films/$1 ${3:-0} ${4:-synth}
sh core/render/mux.sh films/$1/out/video.mp4 films/$1/out/mix.wav films/$1/$2.mp4 24 2>&1 | grep -E "I:|Peak"
