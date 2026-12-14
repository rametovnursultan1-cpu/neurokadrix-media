#!/bin/sh
# finish.sh <lemo film dir> <outdir>  — loudnorm the mix to -14 LUFS (2-pass) and 2-pass x264 encode under 100 MB → <outdir>/pompeii2.mp4
set -e
F=$1; O=$2; export PATH=$HOME/ff7:$PATH; cd "$F/out"
J=$(ffmpeg -hide_banner -nostats -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
g() { echo "$J" | grep "\"$1\"" | sed 's/.*: "\(.*\)".*/\1/'; }
ffmpeg -y -loglevel error -i mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=192000,alimiter=limit=0.8:attack=10:release=200:level=disabled:latency=1,aresample=48000" -c:a pcm_s16le norm.wav
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 video.mp4)
VB=$(awk -v d="$D" 'BEGIN{printf "%d", 95*8192/d - 165}')
echo "duration $D video kbps $VB"
ffmpeg -y -loglevel error -i video.mp4 -c:v libx264 -preset medium -b:v ${VB}k -pass 1 -passlogfile x264pass -an -f null /dev/null
ffmpeg -y -loglevel error -i video.mp4 -i norm.wav -map 0:v -map 1:a -c:v libx264 -preset medium -b:v ${VB}k -pass 2 -passlogfile x264pass -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart -shortest "$O/pompeii2.mp4"
ls -la "$O/pompeii2.mp4"
ffmpeg -hide_banner -nostats -i "$O/pompeii2.mp4" -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):"
