#!/bin/sh
# The launch clip: tools/clip.sh OUTDIR WxH. Films each scene, makes the music and the words, and puts them together (ffmpeg, xvfb-run, npm install).
set -e; O=$1; S=${2:-1080x1920}; H=$(dirname "$0"); mkdir -p "$O/words"; L="ama stairs yaks maya map dance ridge dawn pass end"
for s in $L; do [ -s "$O/$s.mp4" ] || echo "$s"; done | xargs -P4 -I{} sh -c "xvfb-run -a node $H/clip.mjs {} $O/{}.part.mp4 $S && mv $O/{}.part.mp4 $O/{}.mp4"
[ -s "$O/hill.wav" ] || node "$H/clip.mjs" sound "$O/hill.wav"; node "$H/clip.mjs" words "$O/words" "$S"
I=""; F=""; C=""; n=0; for s in $L; do I="$I -i $O/$s.mp4 -loop 1 -framerate 30 -t 5 -i $O/words/$s.png"; F="$F[$((n*2+1)):v]fade=in:st=0.12:d=0.3:alpha=1[w$n];[$((n*2)):v][w$n]overlay=shortest=1,setsar=1[v$n];"; C="$C[v$n]"; n=$((n+1)); done
ffmpeg -y -loglevel error $I -i "$O/hill.wav" -filter_complex "$F${C}concat=n=$n:v=1,fade=out:st=29.5:d=0.5,format=yuv420p[v];[$((n*2)):a]atrim=0:30,afade=out:st=28.4:d=1.6,loudnorm=I=-15:TP=-1.5,aformat=sample_rates=48000:channel_layouts=stereo[a]" -map '[v]' -map '[a]' -t 30 -c:v libx264 -preset slow -crf 19 -profile:v high -r 30 -c:a aac -b:a 160k -movflags +faststart "$O/clip-$S.mp4"; ls -la "$O/clip-$S.mp4"
