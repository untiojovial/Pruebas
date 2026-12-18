# Antes de Adam Smith
### Las raíces tomistas y escolásticas del capitalismo

*¿Tiene el capitalismo raíces católicas? De santo Tomás de Aquino al siglo XXI.*

Documental-ensayo (unos 41 min, 16:9) con versión vertical (unos 4 min, 9:16) y 11 fragmentos de 45-90 s, producido en código con Remotion, React y TypeScript. Toda la producción sale de **una única fuente de verdad**: el guion tipado de `src/data/guion/`. De él se generan el vídeo, el guion en Markdown, la narración, los subtítulos, el storyboard y las comprobaciones de fuentes.

> **Estado:** guion completo (capítulos 0-IX, XII-XIV y conclusión; el X no existe y el XI sigue bloqueado por falta de fuentes). Locución sintética con voz neuronal española (Piper `es_ES-davefx`, CC0). Citas de santo Tomás y del Magisterio cotejadas con el Corpus Thomisticum y vatican.va; Azpilcueta y Covarrubias se citan *apud* Grice-Hutchinson. Ver `research/fact_check.md`.

## Estructura

```
research/        investigación y verificación
  sources.json         77 fuentes con id, texto, traducción de trabajo y estado de cotejo
  claims.json          94 afirmaciones del guion, tipadas y vinculadas a fuentes
  fact_check.md        estado de verificación, correcciones al encargo, prioridades
  historical_research.md · philosophical_analysis.md · historiographical_debates.md
  magisterial_analysis.md · francisco_jose_delgado.md (capítulo bloqueado) · bibliography.bib
script/          generado por scripts/export_script.ts (no editar a mano)
  full_script.md · narration.txt · storyboard.json · chapters.json · subtitles.srt
src/
  data/guion/          EL GUION (narración + visual + claims de cada segmento)
  data/                storyboard (duraciones), vertical, fragmentos, genealogía
  components/          HistoricalTimeline, AuthorIntroduction, PrimarySourceQuote, LatinTranslation,
                       ManuscriptViewer, EconomicGraph, PhilosophicalDistinction, SyllogismAnimation,
                       ModalLogicDiagram, InstitutionalComparison, MagisterialDocument,
                       ChapterTransition, SourceFooter, BibliographyCredits, Genealogy, TradeMap…
  animations/          las 16 animaciones educativas obligatorias (+ Mariana)
  scenes/ compositions/ styles/
assets/licenses/assets.json   manifiesto de recursos: archivo frente a recreación, licencia, estado
audio/narration/     aquí va la locución real: un archivo por segmento (<id>.wav)
audio/music/         cama musical original generada por código
scripts/             validate_sources.py · validate_claims.py · validate_assets.py
                     measure_narration.py · generate_music.py · export_script.ts · render_video.sh
tests/storyboard.test.ts
output/              documentary.mp4 (máster 1080p, 234 MB: no se versiona, >100 MB)
                     documentary_720p.mp4 (versión web versionada), documentary_vertical.mp4,
                     fragmentos/*.mp4, apertura.mp4 (borrador antiguo), thumbnail.png,
                     subtitles.srt, transcript.md, references.md
```

## Uso

```bash
npm install
npm run studio                          # editor visual de Remotion
npx tsx scripts/export_script.ts        # regenerar guion, SRT y storyboard
npx tsx --test tests/storyboard.test.ts # pruebas
python3 scripts/validate_sources.py && python3 scripts/validate_claims.py && python3 scripts/validate_assets.py

scripts/render_full.sh                  # documental completo con voz (por capítulos, reanudable)
scripts/render_social.sh                # vertical + 11 fragmentos con voz y subtítulos
python3 scripts/tts_piper.py            # locución (Piper, voz española)
python3 scripts/cotejar_corpus_thomisticum.py   # cotejo automático del latín
scripts/render_video.sh apertura        # ~1 min 10 s de vídeo
scripts/render_video.sh borrador        # documental completo con sellos de verificación y subtítulos
scripts/render_video.sh vertical        # versión 9:16
scripts/render_video.sh fragmentos      # 11 fragmentos 9:16
scripts/render_video.sh final           # falla si queda alguna cita en pantalla sin cotejar
scripts/render_video.sh 4k              # final a 3840×2160
```

En un contenedor sin descarga de Chrome, se usa el Chromium preinstalado (variable `REMOTION_CHROMIUM`, que `render_video.sh` detecta sola). Rendimiento medido aquí: con 4 hilos, el documental completo (41 min) tarda unos 80 min.

## Sincronía voz-imagen

1. Grabe la locución por segmentos: `audio/narration/c3-02.wav`, etc. Los ids están en `script/narration.txt`.
2. Ejecute `python3 scripts/measure_narration.py`. Mide cada archivo y escribe `src/data/duraciones.json`.
3. Cada escena pasa a durar exactamente lo que su voz, más 1,1 s de respiración. Las animaciones están programadas en fracciones de la duración de la escena, así que se reajustan solas. Los subtítulos y `subtitles.srt` se recalculan.

Sin locución, la duración se estima a 2,45 palabras/s, el ritmo de una lectura académica pausada.

**Voz.** `scripts/tts_piper.py` genera la locución con Piper, un motor neuronal que funciona en local, usando voces nativas de España: `davefx` (hombre, CC0, la usada), `sharvard-m` y `sharvard-f` (CC BY 3.0, con atribución). `scripts/pronunciacion.json` corrige la pronunciación de nombres extranjeros y del latín. Cadena de audio: ecualización, compresión, sala discreta y −18 LUFS. La mezcla final (`scripts/mezclar_musica.sh`) baja la música bajo la voz mediante *sidechain* y normaliza a −16 LUFS. Para cambiar de voz: `python3 scripts/tts_piper.py --voz sharvard-f --force`. **No se clona ninguna voz real.** Para una versión de emisión, un locutor humano sigue siendo preferible.

Render completo por capítulos, reanudable: `scripts/render_full.sh` → `output/documentary.mp4` (con `SUBS=1`, versión con subtítulos quemados).

## Protocolo de rigor implementado en código

- Cada cita en pantalla lleva su `ref` a `sources.json`. En modo borrador, `SourceFooter` muestra un sello con su estado: verificada, pendiente, secundaria o no verificada.
- `validate_claims.py --final` impide el render final si se muestra una fuente no cotejada.
- Una prueba impide que una fuente `no-verificada` aparezca como cita, y que el montaje mencione al P. Delgado mientras su expediente esté bloqueado.
- La genealogía (`src/data/genealogia.ts`) asigna a cada arista un nivel de evidencia. Las semejanzas se dibujan sin flecha.
- Las reconstrucciones visuales llevan siempre el rótulo «Recreación ilustrativa». Los gráficos de oferta y demanda llevan «Herramienta moderna de interpretación · no escolástica».
- Los marcadores de retrato son siluetas neutras, rotuladas para sustituirse por imágenes de archivo con licencia (`assets/licenses/assets.json`). No hay retratos inventados.

## Capítulos

| Nº | Título | Estado |
|---|---|---|
| 0 | Apertura | completo |
| I | ¿Qué es realmente el capitalismo? | completo |
| II | Aristóteles y los fundamentos pretomistas | completo |
| III | Santo Tomás de Aquino: los fundamentos | completo |
| IV | Entre Aquino y Salamanca | completo |
| V | La Escuela de Salamanca | completo |
| VI | De la escolástica a la economía moderna | completo |
| VII | ¿Nació el capitalismo del protestantismo? | completo |
| VIII | El Magisterio: de Rerum novarum a Centesimus annus | completo |
| IX | La recuperación contemporánea | completo |
| XI | El padre Francisco José Delgado | **bloqueado**: sin fuentes primarias consultadas |
| XII | La refutación filosófica del anticapitalismo necesario | completo |
| XIII | Capitalismo frente a distributismo | completo |
| XIV | ¿Qué capitalismo puede defender un católico? | completo |
| — | Conclusión y créditos bibliográficos | completo |

## Licencias

Código: del autor del repositorio. Tipografías: Cormorant Garamond, EB Garamond e Inter (SIL Open Font License, vía `@fontsource`). Música: composición original generada por `scripts/generate_music.py`. Imágenes de archivo: pendientes; ver el manifiesto.
