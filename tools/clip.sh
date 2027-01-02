#!/bin/sh
# The launch clip: tools/clip.sh OUTDIR WxH. Films each scene, makes the music, the words and the voice, and puts them together (ffmpeg, xvfb-run, npm install).
set -e; O=$1; S=${2:-1080x1920}; H=$(dirname "$0"); mkdir -p "$O/words"; L="ama stairs yaks maya map dance ridge dawn pass rara blue high end"
for s in $L; do [ -s "$O/$s.mp4" ] || echo "$s"; done | xargs -P4 -I{} sh -c "xvfb-run -a node $H/clip.mjs {} $O/{}.part.mp4 $S && mv $O/{}.part.mp4 $O/{}.mp4"
[ -s "$O/hill.wav" ] || node "$H/clip.mjs" sound "$O/hill.wav"; node "$H/clip.mjs" words "$O/words" "$S"
# the voice needs Kokoro, as in tools/voice/record.py: PY=python-with-kokoro MODELS=folder
if [ ! -s "$O/voice/come.wav" ]; then node "$H/clip.mjs" lines "$O/lines.json"; "${PY:-python3}" "$H/voice/record.py" --lines "$O/lines.json" "$O/voice" "${MODELS:?folder with kokoro-v1.0.onnx and voices-v1.0.bin}"; fi
node "$H/clip.mjs" join "$O" "$S"; ls -la "$O/clip-$S.mp4"
