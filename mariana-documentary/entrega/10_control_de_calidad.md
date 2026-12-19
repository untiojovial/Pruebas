# Control de calidad · «Juan de Mariana»

Mediciones hechas sobre los archivos finales (`output/juan_de_mariana.mp4`, `output/tmp/voz.wav`, `output/tmp/final.wav`).

## Vídeo y formato
| Comprobación | Resultado |
|---|---|
| Duración | 24 min 05 s (1.444,9 s); audio y vídeo idénticos |
| Vídeo | H.264, 1920×1080, 30 fps constantes |
| Audio | AAC, 48 kHz, estéreo, 192 kb/s |
| Sonoridad integrada | −16,2 LUFS |
| Pico | −3,6 dBFS (true peak tras AAC); −1,5 dBTP en la mezcla PCM |
| Rango de sonoridad (LRA) | 4,1 LU: nivel de voz muy estable |
| Subtítulos | `output/juan_de_mariana.srt`, 421 bloques, calculados sobre la duración real de cada frase |

## Voz: inteligibilidad y microcortes
| Comprobación | Resultado |
|---|---|
| Microcortes (huecos de 5-80 ms en mitad de la voz) | **0** en los 61 clips, en la voz montada, en la mezcla y en el AAC final decodificado |
| Chasquidos / muestras saturadas | 0 / 0 |
| Bordes abruptos al inicio o final de clip | 0 |
| Prueba del detector | Detecta un hueco de 20 ms y un chasquido insertados a propósito |
| Voz sobre música durante el habla | mediana +24,1 dB; percentil 5, +13,0 dB |
| Whisper (small), discrepancia por segmento | mediana 5,9 %, media 7,9 % (la mayoría son números en cifra y nombres propios) |

**Incidencia corregida.** La primera versión de la cadena de voz aplicaba el fundido de entrada de 15 ms *antes* del colchón de silencio, y debilitaba la primera sílaba de cada clip («Entecemos» por «Empecemos», «Maiana» por «Mariana»). Se invirtió el orden (primero el silencio, después el fundido), se regeneraron los 61 clips y se volvió a renderizar el vídeo completo. Antes de la corrección, la discrepancia media era del 9,0 %.

**Cómo se evitan los microcortes de unión.** El vídeo se renderiza por capítulos sin audio. La voz se monta en una única pista a la muestra exacta de su fotograma (`scripts/montar_audio.py`), así que no hay uniones de AAC entre capítulos.

## Fuentes
- Citas en pantalla: **26 verificadas** (`scripts/verificar_citas.py`): 18 por coincidencia aproximada sobre el OCR de la BAE de 1854 (puntuación ≥ 90/100; una de ellas, en tres fragmentos por la mezcla de columnas del escaneo) y 8 exactas sobre Mises, Hayek, Rothbard y Huerta de Soto.
- Texto castellano de Mariana: ortografía de la edición de 1854, con versión en castellano actual debajo.
- Pendiente de cotejo (solo se mencionan, no se citan en pantalla): Oresme, Cantillon, Azpilcueta y la atribución del *De regimine principum* a Tolomeo de Lucca.
- Biografía: Rothbard (1995) y Pi y Margall (1854). Las fuentes discrepan sobre la duración de la reclusión, y el vídeo lo dice.
