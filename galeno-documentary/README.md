# ¿Galeno en el Corán? Embriología, hadiz y medicina griega

Vídeo-ensayo de unos 20 minutos (16:9, 1080p, 30 fps), con el mismo motor y la misma voz que `../molina-documentary`: Remotion, Piper y FFmpeg.

- **Guion**: `src/data/guion/` → `entrega/01_guion_locucion.md`, `entrega/04_escaleta_tecnica.md`, `entrega/02_fuentes.csv`, `script/subtitles.srt`.
- **Fuentes**:
  - textos árabes del corpus OpenITI: al-Tabari, al-Bujari, Muslim e Ibn Qayyim;
  - Galeno en la edición de Kühn, Hipócrates en la de Littré, Aristóteles en la traducción de Thompson y Platón en la de Jowett;
  - bibliografía académica: Musallam, Edis, Moore, Browne, O'Leary y Wright.
  
  Las copias locales (`research/fuentes/`) no se versionan.
- **Verificación**: `scripts/verificar_citas.py` normaliza el árabe (quita la vocalización y las marcas de OpenITI) y el latín del OCR, y exige coincidencia.
- **Tipografía árabe**: Amiri (SIL OFL 1.1), en `public/fonts/`.
- **Niveles de evidencia**: `entrega/03_paralelos_y_nivel_de_evidencia.md`.

## Reproducir
```bash
python3 scripts/tts_piper.py --voz davefx && python3 scripts/measure_narration.py
python3 scripts/audio_qa.py clips
scripts/render_galeno.sh     # → output/galeno_en_el_coran.mp4 y .srt
```
