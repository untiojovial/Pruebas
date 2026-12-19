# Control de calidad · «¿Galeno en el Corán?»

## Vídeo
- `output/galeno_en_el_coran.mp4`: H.264 1920×1080, 30 fps, AAC 48 kHz; audio y vídeo de 1177,8 s (19:38), idénticos. No se versiona por tamaño.
- `output/galeno_en_el_coran_720p.mp4`: versión web.
- `output/galeno_en_el_coran.srt`: 343 bloques.

## Citas
- 29/29 citas en pantalla localizadas en su fuente:
  - textos árabes de OpenITI, coincidencia exacta tras quitar la vocalización;
  - latín de Kühn y francés de Littré sobre OCR, umbral 88/100;
  - bibliografía en inglés.
- 51 afirmaciones en `research/claims.json`, con su tipo (cita, hecho documentado, hipótesis, fuente secundaria, juicio del autor).
- En el texto árabe en pantalla se cambiaron los paréntesis de al-Tabari por «» para que el algoritmo bidireccional no los invierta. Solo es un cambio de puntuación.

## Audio
| Prueba | Resultado |
|---|---|
| 54 clips: microcortes, chasquidos, saturación, bordes | 0 · 0 · 0 · 0 |
| Voz montada, mezcla PCM y AAC decodificado | 0 microcortes · 0 chasquidos |
| Sonoridad / pico real | −16,2 LUFS (LRA 4,5 LU) / −3,6 dBFS |

## Inteligibilidad (Whisper small)
- WER medio 14.0 %, mediana 12.8 %. Es más alto que en Molina (8,8 %) por la densidad de nombres árabes (Ibn Qayyim, Hunayn, Gundishapur), que Whisper no reconoce, y por las cifras escritas en dígitos.
- «Galeno» se transcribe a veces como «Valeno» o «Aleno». Pruebas con variantes de grafía muestran que depende del contexto fonético (/g/ suave intervocálica), no de la síntesis. Se reformuló la frase de apertura del cap. IX, donde el nombre quedaba aislado.

## Limitaciones
- Voz sintética (Piper, `es_ES-davefx`, CC0).
- La ficha de Galeno usa un icono, no un retrato.
- Las traducciones del árabe, el latín y el francés son propias. El francés de Littré es a su vez una traducción del griego.
