#!/usr/bin/env bash
# Versión vertical 9:16 y fragmentos, con voz, subtítulos quemados y música con ducking.
set -euo pipefail
cd "$(dirname "$0")/.."
: "${REMOTION_CHROMIUM:=$(ls -d /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null | head -1 || true)}"
BR=(); [[ -n "${REMOTION_CHROMIUM}" ]] && BR=(--browser-executable="$REMOTION_CHROMIUM")
R=(--codec=h264 --audio-codec=aac --crf=20 --enforce-audio-track --concurrency="${CONCURRENCIA:-4}" "${BR[@]}" --log=error)
mkdir -p output/tmp output/fragmentos
npx remotion render src/index.ts Vertical output/tmp/vertical.mp4 "${R[@]}"
scripts/mezclar_musica.sh output/tmp/vertical.mp4 output/documentary_vertical.mp4 0.22
for id in $(npx tsx -e "import {FRAGMENTOS} from './src/data/fragmentos'; console.log(FRAGMENTOS.map(f=>f.id).join(' '))"); do
  npx remotion render src/index.ts "Frag-$id" "output/tmp/$id.mp4" "${R[@]}"
  scripts/mezclar_musica.sh "output/tmp/$id.mp4" "output/fragmentos/$id.mp4" 0.22
done
rm -rf output/tmp
