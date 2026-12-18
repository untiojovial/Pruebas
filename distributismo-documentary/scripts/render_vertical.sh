#!/usr/bin/env bash
# Corte vertical autónomo de la respuesta directa (1080×1920), con voz, subtítulos y música con ducking.
set -euo pipefail
cd "$(dirname "$0")/.."
: "${REMOTION_CHROMIUM:=$(ls -d /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null | head -1 || true)}"
BR=(); [[ -n "${REMOTION_CHROMIUM}" ]] && BR=(--browser-executable="$REMOTION_CHROMIUM")
mkdir -p output/tmp
npx remotion render src/index.ts RespuestaVertical output/tmp/vertical.mp4 --codec=h264 --audio-codec=aac --crf=20 --enforce-audio-track --concurrency="${CONCURRENCIA:-4}" "${BR[@]}" --log=error
scripts/mezclar_musica.sh output/tmp/vertical.mp4 output/08_respuesta_vertical.mp4 0.22
cp script/subtitles_vertical.srt output/08_respuesta_vertical.srt
