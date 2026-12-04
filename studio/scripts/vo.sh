#!/bin/sh
# vo.sh <mp3-url> <out.wav> [tempo]  — download a Higgsfield TTS line, trim silence, speed up, 48 kHz mono
set -e
T=${3:-1.07}; curl -sf -o /tmp/_vo.mp3 "$1"
$HOME/ff7/ffmpeg -loglevel error -y -i /tmp/_vo.mp3 -af "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo=$T" -ar 48000 -ac 1 "$2"
$HOME/ff7/ffmpeg -i "$2" 2>&1 | grep -o "Duration: [0-9:.]*"
