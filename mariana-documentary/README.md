# Juan de Mariana · Moneda, propiedad y límites del poder: ¿un germen del capitalismo?

Vídeo-ensayo de unos 24 minutos (16:9, 1080p, 30 fps), con la misma voz y el mismo motor que `../thomistic-capitalism-documentary` y `../distributismo-documentary`: Remotion, Piper y FFmpeg.

- **Guion**: `src/data/guion/` (fuente única) → `entrega/01_guion_locucion.md`, `entrega/04_escaleta_tecnica.md`, `entrega/02_fuentes.csv`, `script/subtitles.srt`.
- **Investigación**: `research/sources.json` (22 fuentes) y `research/claims.json` (41 afirmaciones). Análisis comparativo en `entrega/03_mariana_y_la_escuela_austriaca.md`.
- **Verificación**: `python3 scripts/verificar_citas.py` comprueba las 26 citas en pantalla contra la copia local de su fuente, con coincidencia aproximada para el OCR de 1854. Las copias se obtienen de archive.org (vista `stream`); no se versionan.

## Audio sin microcortes
1. `scripts/tts_piper.py`: Piper (voz `es_ES-davefx`, CC0) → ecualización y compresión suave → normalización **lineal** a −18 LUFS en dos pasadas → fundidos de 15/40 ms y colchón de silencio.
2. `scripts/audio_qa.py clips`: busca microcortes (huecos de 5-80 ms en mitad de la voz), chasquidos, saturación y bordes abruptos. El detector se ha probado con defectos insertados a propósito.
3. `scripts/montar_audio.py`: monta la voz **a la muestra exacta** sobre una única pista (sin uniones de AAC por capítulo), añade la música con atenuación bajo la voz y normaliza linealmente a −16 LUFS / −1,5 dBTP.
4. `scripts/render_mariana.sh`: capítulos sin audio (reanudables; se escriben en un temporal y se renombran al terminar) → unión → banda sonora.

## Reproducir
```bash
python3 scripts/tts_piper.py --voz davefx && python3 scripts/measure_narration.py
python3 scripts/audio_qa.py clips
scripts/render_mariana.sh            # → output/juan_de_mariana.mp4 y .srt
python3 scripts/audio_qa.py pista output/tmp/voz.wav
```
