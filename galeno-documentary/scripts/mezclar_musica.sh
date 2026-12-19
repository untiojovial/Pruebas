#!/usr/bin/env bash
# Mezcla la cama musical bajo la voz con ducking (sidechain) y normaliza a -16 LUFS.
# Uso: scripts/mezclar_musica.sh entrada.mp4 salida.mp4 [volumen_musica=0.20]
set -euo pipefail
IN="$1"; OUT="$2"; VOL="${3:-0.20}"
cd "$(dirname "$0")/.."
[[ -f audio/music/ambiente.wav ]] || python3 scripts/generate_music.py
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
ffmpeg -nostdin -loglevel error -y -i "$IN" -stream_loop -1 -i audio/music/ambiente.wav -filter_complex \
 "[1:a]atrim=0:${DUR},afade=t=in:d=3,afade=t=out:st=$(python3 -c "print(max(0,$DUR-5))"):d=5,volume=${VOL}[m];\
  [0:a]aresample=48000,asplit=2[v][sc];\
  [m][sc]sidechaincompress=threshold=0.015:ratio=10:attack=15:release=700:makeup=1[md];\
  [v][md]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$OUT"
echo "✓ $OUT"
