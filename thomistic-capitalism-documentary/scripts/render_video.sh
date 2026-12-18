#!/usr/bin/env bash
# Render de la producción. Uso:
#   scripts/render_video.sh borrador     # documental 1080p con subtítulos y sellos de verificación
#   scripts/render_video.sh final        # exige cotejo completo (validate_claims --final), sin subtítulos quemados
#   scripts/render_video.sh 4k           # final a 3840x2160 (escala 2)
#   scripts/render_video.sh apertura     # sólo la apertura
#   scripts/render_video.sh vertical     # versión 9:16
#   scripts/render_video.sh fragmentos   # los fragmentos 9:16
#   scripts/render_video.sh miniatura    # output/thumbnail.png
set -euo pipefail
cd "$(dirname "$0")/.."
: "${REMOTION_CHROMIUM:=$(ls -d /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null | head -1 || true)}"
BR=()
[[ -n "${REMOTION_CHROMIUM}" ]] && BR=(--browser-executable="$REMOTION_CHROMIUM")
COMUN=(--codec=h264 --audio-codec=aac --crf=18 --concurrency="${CONCURRENCIA:-50%}" "${BR[@]}")

[[ -f audio/music/ambiente.wav ]] || python3 scripts/generate_music.py
python3 scripts/measure_narration.py
npx tsx scripts/export_script.ts
python3 scripts/validate_sources.py
python3 scripts/validate_assets.py

case "${1:-borrador}" in
  borrador)   python3 scripts/validate_claims.py; npx remotion render src/index.ts Documental output/documentary_borrador.mp4 "${COMUN[@]}" ;;
  final)      python3 scripts/validate_claims.py --final; npx remotion render src/index.ts DocumentalFinal output/documentary.mp4 "${COMUN[@]}" ;;
  4k)         python3 scripts/validate_claims.py --final; npx remotion render src/index.ts DocumentalFinal output/documentary_4k.mp4 "${COMUN[@]}" --scale=2 ;;
  apertura)   npx remotion render src/index.ts Cap-apertura output/apertura.mp4 "${COMUN[@]}" ;;
  vertical)   npx remotion render src/index.ts Vertical output/documentary_vertical.mp4 "${COMUN[@]}" ;;
  fragmentos) for id in $(node -e "import('./src/data/fragmentos.ts').then(m=>console.log(m.FRAGMENTOS.map(f=>f.id).join(' ')))" 2>/dev/null || npx tsx -e "import {FRAGMENTOS} from './src/data/fragmentos'; console.log(FRAGMENTOS.map(f=>f.id).join(' '))"); do
                mkdir -p output/fragmentos; npx remotion render src/index.ts "Frag-$id" "output/fragmentos/$id.mp4" "${COMUN[@]}"; done ;;
  miniatura)  npx remotion still src/index.ts Miniatura output/thumbnail.png --frame=200 "${BR[@]}" --scale=0.6667 ;;
  *) echo "modo desconocido: $1"; exit 1 ;;
esac
