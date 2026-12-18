#!/usr/bin/env bash
# Render del documental por capítulos (reanudable) + créditos + unión + mezcla musical con ducking.
#   scripts/render_full.sh            → output/documentary.mp4 (sin subtítulos quemados; SRT aparte)
#   SUBS=1 scripts/render_full.sh     → output/documentary_subtitulado.mp4
# Una parte se rehace si falta o si su locución/guion es más reciente que el vídeo.
set -euo pipefail
cd "$(dirname "$0")/.."
: "${REMOTION_CHROMIUM:=$(ls -d /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null | head -1 || true)}"
BR=(); [[ -n "${REMOTION_CHROMIUM}" ]] && BR=(--browser-executable="$REMOTION_CHROMIUM")
SUB="${SUBS:-0}"; SUF=""; [[ "$SUB" == 1 ]] && SUF="_subtitulado"
PARTES="output/partes$SUF"; mkdir -p "$PARTES"
python3 scripts/measure_narration.py
npx tsx scripts/export_script.ts
python3 scripts/validate_claims.py --final
SUBJS=$([[ "$SUB" == 1 ]] && echo true || echo false)
IDS=$(npx tsx -e "import {CAPITULOS} from './src/data/storyboard'; console.log(CAPITULOS.map(c=>c.id).join(' '))")
n=0; : > "$PARTES/lista.txt"
for id in $IDS; do
  out="$PARTES/$(printf %02d $n)-$id.mp4"; n=$((n+1))
  echo "file '$(basename "$out")'" >> "$PARTES/lista.txt"
  if [[ -f "$out" && -z "$(find audio/narration src/data/guion src/data/duraciones.json -newer "$out" -print -quit)" ]]; then echo "= $out (al día)"; continue; fi
  echo "→ $out"
  npx remotion render src/index.ts "Cap-$id" "$out" --codec=h264 --audio-codec=aac --crf=18 --enforce-audio-track --concurrency="${CONCURRENCIA:-4}" \
    --props="{\"borrador\":false,\"subtitulos\":$SUBJS,\"musica\":false,\"creditos\":false}" "${BR[@]}" --log=error
done
cred="$PARTES/99-creditos.mp4"
[[ -f "$cred" ]] || npx remotion render src/index.ts Creditos "$cred" --codec=h264 --audio-codec=aac --crf=18 --enforce-audio-track --concurrency="${CONCURRENCIA:-4}" "${BR[@]}" --log=error
echo "file '99-creditos.mp4'" >> "$PARTES/lista.txt"
# Igualar la duración del audio a la del vídeo en cada parte (evita deriva acumulada al concatenar)
mkdir -p "$PARTES/ajustadas"; : > "$PARTES/ajustadas/lista.txt"
while read -r _ f; do
  f=${f//\'/}; src="$PARTES/$f"; dst="$PARTES/ajustadas/$f"
  vd=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of default=nw=1:nk=1 "$src")
  ffmpeg -nostdin -loglevel error -y -i "$src" -c:v copy -af "apad,atrim=0:$vd" -c:a aac -b:a 192k -ar 48000 "$dst"
  echo "file '$f'" >> "$PARTES/ajustadas/lista.txt"
done < "$PARTES/lista.txt"
ffmpeg -nostdin -loglevel error -y -f concat -safe 0 -i "$PARTES/ajustadas/lista.txt" -c copy "$PARTES/union.mp4"
scripts/mezclar_musica.sh "$PARTES/union.mp4" "output/documentary$SUF.mp4"
