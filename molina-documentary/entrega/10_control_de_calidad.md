# Control de calidad · «Luis de Molina»

## Vídeo
- `output/luis_de_molina.mp4`: H.264 1920×1080, 30 fps, AAC 48 kHz; 1702,8 s (28:23) de audio y de vídeo, idénticos.
- `output/luis_de_molina_720p.mp4`: versión web (H.264 1280×720, AAC 128 kbit/s).
- `output/luis_de_molina.srt`: subtítulos (500 bloques), generados del mismo guion.

## Citas
- 31/31 citas en pantalla localizadas en su fuente (`scripts/verificar_citas.py`). Latín de 1659 sobre OCR, con normalización de s larga, u/v, i/j y *ae*; umbral 88/100.
- Fragmentos de cotejo (`cotejo`) donde el OCR mezcla columnas o notas marginales.
- 57 afirmaciones en `research/claims.json`, cada una con su tipo (cita, hecho documentado, semejanza conceptual, hipótesis, juicio del autor).

## Audio
| Prueba | Resultado |
|---|---|
| 70 clips de voz: microcortes, chasquidos, saturación, bordes abruptos | 0 · 0 · 0 · 0 |
| Pista de voz montada a la muestra | 0 microcortes · 0 chasquidos |
| Mezcla PCM y AAC decodificado del mp4 | 0 microcortes · 0 chasquidos |
| Sonoridad integrada | −16,2 LUFS (LRA 3,9 LU) |
| Pico real tras AAC | −3,3 dBFS |

## Inteligibilidad (Whisper small, transcripción automática de cada clip)
- WER medio 8.8 %, mediana 6.2 % (Mariana: 7,9 % / 5,9 %). La mayor parte de la diferencia son cifras que Whisper escribe en dígitos.
- Se regeneraron dos clips tras la primera pasada: c11-05 («El propio Huerta de Soto…», el apellido sonaba débil al principio) y c1-02 (pausa tras «mil quinientos sesenta y ocho»).
- Nombres propios y latinismos con pronunciación forzada en `scripts/pronunciacion.json` (*De iustitia et iure*, *caeteris paribus*, Sotwell, Lessius, Mair, Banking/Currency School).

## Limitaciones conocidas
- Voz sintética (Piper, `es_ES-davefx`, CC0), no una voz humana ni clonada.
- La ficha de autor usa un icono, no un retrato: no se ha encontrado un retrato de época con licencia verificable.
- El esquema del depósito bancario (cap. XI) es ilustrativo y lo indica en pantalla: Molina no da ningún coeficiente.
