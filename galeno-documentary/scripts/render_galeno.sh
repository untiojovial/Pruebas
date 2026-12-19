#!/usr/bin/env bash
# Render del vídeo: capítulos SIN audio (reanudable) → créditos → unión de vídeo → banda sonora montada a la muestra.
set -euo pipefail
cd "$(dirname "$0")/.."
: "${REMOTION_CHROMIUM:=$(ls -d /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null | head -1 || true)}"
BR=(); [[ -n "${REMOTION_CHROMIUM}" ]] && BR=(--browser-executable="$REMOTION_CHROMIUM")
R=(--codec=h264 --crf=18 --muted --concurrency="${CONCURRENCIA:-4}" "${BR[@]}" --log=error)
P=output/partes; mkdir -p $P
npx tsx scripts/export_script.ts
python3 scripts/verificar_citas.py
IDS=$(npx tsx -e "import {CAPITULOS} from './src/data/storyboard'; console.log(CAPITULOS.map(c=>c.id).join(' '))")
n=0; : > $P/lista.txt
for id in $IDS; do
  out="$P/$(printf %02d $n)-$id.mp4"; n=$((n+1)); echo "file '$(basename "$out")'" >> $P/lista.txt
  [[ -f "$out" ]] && { echo "= $out"; continue; }
  echo "→ $out"; npx remotion render src/index.ts "Cap-$id" "$out.tmp.mp4" "${R[@]}" --props='{"borrador":false,"subtitulos":false,"musica":false,"creditos":false}' && mv "$out.tmp.mp4" "$out"
done
[[ -f $P/99-creditos.mp4 ]] || { npx remotion render src/index.ts Creditos $P/99-creditos.mp4.tmp.mp4 "${R[@]}" && mv $P/99-creditos.mp4.tmp.mp4 $P/99-creditos.mp4; }
echo "file '99-creditos.mp4'" >> $P/lista.txt
ffmpeg -nostdin -loglevel error -y -f concat -safe 0 -i $P/lista.txt -c copy -an $P/video.mp4
python3 scripts/montar_audio.py $P/video.mp4 output/galeno_en_el_coran.mp4 75
cp script/subtitles.srt output/galeno_en_el_coran.srt
