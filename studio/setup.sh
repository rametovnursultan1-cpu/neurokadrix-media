#!/bin/sh
# One-time setup per session: animation library + deps + our film templates.
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
export LEMO_OPUSCAR_HOME=${LEMO_OPUSCAR_HOME:-$HOME/lemo-opuscar}
[ -d "$LEMO_OPUSCAR_HOME/core" ] || git clone --depth 1 https://github.com/lemomo-ai/lemo-opuscar "$LEMO_OPUSCAR_HOME"
sh "$LEMO_OPUSCAR_HOME/plugin/skills/lemo-opuscar/scripts/setup.sh" deps music
pip install -q --break-system-packages imageio-ffmpeg soundfile scipy numpy pillow >/dev/null 2>&1 || true
FF=$(python3 -c "import imageio_ffmpeg,os,glob;print(glob.glob(os.path.dirname(imageio_ffmpeg.__file__)+'/binaries/ffmpeg-*')[0])")
mkdir -p "$HOME/ff7" && ln -sf "$FF" "$HOME/ff7/ffmpeg"
# 22.12: imageio_ffmpeg binary in the image can be a shim to system ffmpeg 6.1 (mux.sh needs 7+) -> fetch the real static build from the wheel
if ! "$HOME/ff7/ffmpeg" -version 2>/dev/null | head -1 | grep -qE "version n?([7-9]|[1-9][0-9])"; then D=$(mktemp -d); pip download -q imageio-ffmpeg --no-deps -d "$D" && (cd "$D" && python3 -m zipfile -e imageio_ffmpeg-*.whl x) && mkdir -p "$HOME/ffbin" && cp "$D"/x/imageio_ffmpeg/binaries/ffmpeg-* "$HOME/ffbin/ffmpeg" && chmod +x "$HOME/ffbin/ffmpeg" && ln -sf "$HOME/ffbin/ffmpeg" "$HOME/ff7/ffmpeg"; rm -rf "$D"; fi
command -v ffprobe >/dev/null && ln -sf "$(command -v ffprobe)" "$HOME/ff7/ffprobe" || echo "! ffprobe missing: apt-get install -y ffmpeg"
mkdir -p "$LEMO_OPUSCAR_HOME/films" && cp -r "$HERE"/films/* "$LEMO_OPUSCAR_HOME/films/"
echo "READY LIB=$LEMO_OPUSCAR_HOME FF=$HOME/ff7"
