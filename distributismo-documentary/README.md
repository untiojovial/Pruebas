# ¿Quién es el dueño del taller?
### Chesterton y Belloc contra el capitalismo · Propiedad, salario y libertad ante santo Tomás de Aquino

Vídeo-ensayo de unos 38 minutos (16:9, 1080p, 30 fps) que critica desde dentro el distributismo de G. K. Chesterton y Hilaire Belloc y defiende un capitalismo de empresa sometido a exigencias católicas concretas. Incluye un corte vertical autónomo de la «respuesta directa» (1080×1920, ~2 min).

Mismo motor que `../thomistic-capitalism-documentary`: Remotion, React y TypeScript; voz local con Piper; mezcla con FFmpeg. El guion tipado de `src/data/guion/` es la fuente única de la que salen el vídeo, la locución, los subtítulos, la escaleta y el registro de fuentes.

## Entregables (carpeta `entrega/` y `output/`)

| Nº | Archivo | Contenido |
|---|---|---|
| 01 | `entrega/01_guion_locucion.md` | Texto oral por capítulos, con duración medida sobre la voz real |
| 02 | `entrega/02_fuentes.csv` | Id, autor, obra, edición consultada, localizador, URL, original, traducción, grado de comprobación, uso y minuto |
| 03 | `entrega/03_mapa_argumental.md` | Cada objeción: formulación fuerte, concesión, premisa, prueba, contrarréplica, respuesta y límite |
| 04 | `entrega/04_escaleta_tecnica.md` | Tiempo, narración, imagen, fuente y transición por segmento |
| 05 | `entrega/05_datos_y_calculos/` | `calculos.py` reproducible y `tabla.csv`; supuestos ficticios marcados |
| 06 | este proyecto | Código, scripts, fuentes descargadas (`research/fuentes/`) |
| 07 | `output/07_video_principal.mp4` y `.srt` | Vídeo principal |
| 08 | `output/08_respuesta_vertical.mp4` y `.srt` | Corte vertical |
| 09 | `entrega/09_publicacion.md` | Títulos, descripción, capítulos, bibliografía y comentario fijado (nada publicado) |
| 10 | `entrega/10_control_de_calidad.md` | Comprobaciones técnicas y límites documentales |

## Reproducir

```bash
# dependencias: comparte node_modules con ../thomistic-capitalism-documentary (enlace simbólico)
pip install piper-tts                         # voz
python3 scripts/tts_piper.py --voz davefx     # locución (descarga el modelo es_ES de Hugging Face)
python3 scripts/measure_narration.py          # duraciones reales → src/data/duraciones.json
npx tsx scripts/export_script.ts              # storyboard, guion, escaleta, fuentes.csv, SRT
python3 scripts/verificar_citas.py            # cada cita en pantalla contra su fuente descargada
scripts/render_full.sh                        # capítulos → unión → música con ducking → output/documentary.mp4
scripts/render_vertical.sh                    # corte vertical
python3 entrega/05_datos_y_calculos/calculos.py
```

Para cambiar una cita, se edita su segmento en `src/data/guion/`, se vuelve a ejecutar `verificar_citas.py` y `render_full.sh` rehace solo el capítulo afectado.

## Rigor

- **Papel marfil** para lo que dicen Chesterton y Belloc (original inglés y traducción propia). **Hoja granate** para el argumento distributista reconstruido y para las respuestas del narrador. Las frases del guion nunca aparecen entrecomilladas bajo el nombre de un autor.
- `verificar_citas.py` comprueba literalmente las 24 citas en pantalla. Al hacerlo detectó una omisión mía en q. 57 a. 3 («si **enim** consideretur»), ya corregida.
- Clara, Teresa, las fincas y sus cifras son casos hipotéticos rotulados como tales. Solo los datos del BCE y del Banco de España son reales, y van con su ámbito y su límite.
- Lo no verificado se dice: el cap. III de *La restauración de la propiedad* procede de la transcripción aportada; el cap. II se cita a través de Greaney; las cifras de la OCDE no se muestran (la web respondió 403).

## Licencias

Textos citados: dominio público, o breves citas con fuente (Magisterio: © Libreria Editrice Vaticana; leyes británicas: Open Government Licence). Voz: Piper `es_ES-davefx-medium` (CC0). Música: composición original generada por código. Tipografías: SIL OFL.
