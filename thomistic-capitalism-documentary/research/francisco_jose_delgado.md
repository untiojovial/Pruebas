# Capítulo XI · El padre Francisco José Delgado — expediente de investigación

**Estado: BLOQUEADO. No se ha consultado ninguna fuente primaria. El capítulo no se monta.**

Fecha: 2026-12-18

## 1. Por qué este capítulo no tiene contenido

El encargo exige, para cada cita audiovisual, el título de la intervención, la fecha, el enlace original, el minuto y segundo, la transcripción literal y el contexto anterior y posterior. Exige también verificar cualquier controversia con fuentes fiables y documentos oficiales.

Nada de eso ha podido hacerse desde el entorno de producción. La red del contenedor no permite acceder a YouTube, a redes sociales, a prensa digital, a boletines diocesanos ni a archivos académicos. El 2026-12-18 fallaron incluso los intentos de acceso a corpusthomisticum.org, archive.org y plato.stanford.edu.

En consecuencia, y conforme al protocolo del proyecto («Si no encuentras fuentes suficientes para alguna afirmación, reconoce expresamente la limitación»):

- **No** se atribuye al padre Delgado ninguna concepción del capitalismo, de la economía de mercado, del tomismo, del distributismo ni de la doctrina social.
- **No** se afirma la existencia ni la naturaleza de ninguna controversia, sanción o medida eclesiástica.
- **No** se reproduce, se resume ni se imita su voz o sus palabras.
- El montaje principal no menciona su nombre. Una prueba automática (`tests/storyboard.test.ts`) lo impide mientras este expediente siga bloqueado.

## 2. Protocolo para completar la investigación

### 2.1 Fuentes que deben localizarse

| Tipo | Qué buscar | Dónde |
|---|---|---|
| Vídeos | Conferencias, debates y directos sobre capitalismo, liberalismo y distributismo | Canal o canales oficiales del autor; canales de las entidades organizadoras |
| Artículos | Textos firmados | Blog personal, medios católicos, revistas |
| Libros | Publicaciones con ISBN | BNE, Dialnet, catálogo de la editorial |
| Entrevistas | Prensa y podcasts | Hemerotecas; anotar medio, fecha y URL |
| Redes | Publicaciones propias | Capturas archivadas (Wayback Machine o archive.today) con fecha |
| Documentos oficiales | Cualquier decreto o comunicado que le afecte | Boletín oficial de su diócesis de incardinación; comunicados de la curia; nunca solo prensa |

### 2.2 Ficha obligatoria por cita audiovisual

```yaml
id: FJD-V-001
titulo_intervencion: ""
fecha: AAAA-MM-DD
enlace_original: ""
enlace_archivado: ""
minuto_segundo_inicio: "hh:mm:ss"
minuto_segundo_fin: "hh:mm:ss"
transcripcion_literal: ""          # sin corregir muletillas; marcar [inaudible]
contexto_anterior: ""              # ~30 s antes, resumido
contexto_posterior: ""             # ~30 s después, resumido
tema: capitalismo | mercado | tomismo | distributismo | DSI | otro
autores_y_documentos_citados: []
verificado_por: ""
fecha_verificacion: AAAA-MM-DD
```

Cada ficha se añade a `sources.json` con id `FJD-…`. Cada afirmación que se derive de ella va a `claims.json`, con tipo `cita_textual` o `interpretacion_academica`.

### 2.3 Preguntas de investigación (sin respuesta presupuesta)

1. ¿Cómo define el capitalismo? ¿Distingue, como *Centesimus annus* 42, entre sentidos aceptables e inaceptables?
2. ¿Qué posición mantiene sobre la economía de mercado?
3. ¿Qué lectura hace de santo Tomás (II-II qq. 66, 77, 78) y de la escolástica tardía?
4. ¿Ha criticado el distributismo? Si lo ha hecho, ¿con qué argumentos y contra qué autores?
5. ¿Cómo interpreta la doctrina social de la Iglesia? ¿Qué documentos cita?
6. ¿Qué autores usa: Novak, Chafuen, Rhonheimer, Huerta de Soto, la Escuela Austriaca u otros?
7. ¿En qué se diferencia de Novak (capitalismo democrático), de Chafuen (lectura de la escolástica tardía) y de Rhonheimer (compatibilidad entre doctrina social y mercado competitivo)?

### 2.4 Controversias: reglas de verificación

- Distinguir con precisión entre suspensión, expulsión de una asociación, pérdida de un cargo, sanción canónica, excomunión y pérdida del estado clerical. Son figuras distintas, con autoridades y procedimientos distintos.
- Solo se considera acreditada una medida canónica si consta en un documento de la autoridad competente (decreto, comunicado oficial) o en una fuente periodística que lo reproduzca y lo enlace.
- **No** se presupone que una eventual medida tenga relación con sus ideas económicas. La causa solo se recoge si el documento oficial la expresa.
- No se atribuyen intenciones, ni a él ni a la autoridad eclesiástica.

### 2.5 Integración en el documental

Cuando el expediente esté completo, el capítulo XI presentará al padre Delgado como participante en el debate español contemporáneo. Su lugar en la genealogía será el de un intérprete actual, junto a otros, y no el de una autoridad que zanje la cuestión. El guion deberá:

- situarlo después del capítulo IX (recuperación contemporánea) y antes del XII (refutación filosófica);
- contrastar sus posiciones con al menos un crítico distributista y con un autor del Magisterio;
- mostrar sus citas solo mediante fragmentos de vídeo con licencia o bajo derecho de cita, con referencia en pantalla (título, fecha, minuto).
