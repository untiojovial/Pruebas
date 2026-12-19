# Luis de Molina · Precio, dinero y banca: ¿un germen del capitalismo?

Vídeo-ensayo de unos 28 minutos (16:9, 1080p, 30 fps), con la misma voz y el mismo motor que `../mariana-documentary`: Remotion, Piper y FFmpeg.

- **Guion**: `src/data/guion/` (fuente única) → `entrega/01_guion_locucion.md`, `entrega/04_escaleta_tecnica.md`, `entrega/02_fuentes.csv`, `script/subtitles.srt`.
- **Investigación**: `research/sources.json` y `research/claims.json` (cada afirmación con su tipo: cita, hecho documentado, semejanza conceptual, hipótesis…). Análisis comparativo en `entrega/03_molina_y_la_escuela_austriaca.md`.
- **Verificación**: `python3 scripts/verificar_citas.py` comprueba cada cita en pantalla contra la copia local de su fuente. Para el latín de 1659 normaliza igual cita y OCR (s larga leída como *f*, u/v, i/j, *ae*) y exige una coincidencia aproximada ≥ 88/100. Las copias (archive.org, vista `stream`) no se versionan.
- **Animaciones nuevas**: `Latitud` (triple precio justo), `TasaTrigo` (Alentejo, 6 frente a 16 vinténs), `Deposito` (disp. 408; proporciones ilustrativas).

## Audio sin microcortes
Idéntico al de Mariana: Piper `es_ES-davefx` (CC0) → normalización lineal en dos pasadas → `adelay` de 80 ms antes del fundido de entrada → montaje a la muestra sobre una sola pista → música con atenuación bajo la voz → −16 LUFS / −1,5 dBTP. Control: `scripts/audio_qa.py`.

## Reproducir
```bash
python3 scripts/tts_piper.py --voz davefx && python3 scripts/measure_narration.py
python3 scripts/audio_qa.py clips
scripts/render_molina.sh             # → output/luis_de_molina.mp4 y .srt
```
