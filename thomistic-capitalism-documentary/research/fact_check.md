# Verificación de datos · estado a 2026-12-18 (2.ª pasada, con red ampliada)

## Actualización

Con el entorno «Pruebas» (red ampliada) se cotejaron automáticamente:

- **11 textos latinos de la Summa** contra el Corpus Thomisticum (ed. Leonina): `scripts/cotejar_corpus_thomisticum.py`. Tres transcripciones del equipo tenían errores y se corrigieron con el texto real: q. 77 a. 4 («aliquid», no «aliquod»), q. 78 a. 1 («quaedam res sunt quarum usus est ipsarum rerum consumptio») y I-II q. 96 a. 2 («Lex autem humana…», «prohibentur lege humana»). **Confirmado: el pasaje de la societas es II-II q. 78 a. 2 ad 5.**
- Todo el latín que aparece en pantalla coincide literalmente con el Corpus Thomisticum.
- ***Centesimus annus* 42**: coincide letra por letra con la traducción oficial de vatican.va.
- ***Quadragesimo anno*, *Caritas in veritate*, *Evangelii gaudium*, *Fratelli tutti***: las paráfrasis del guion se cotejaron con frases literales de vatican.va. La ficha de *Caritas in veritate* atribuía la expresión inexistente «prepotencia del fuerte»; el texto real (n. 36) dice «el ámbito donde el más fuerte avasalle al más débil». Está corregido.
- **Azpilcueta y Covarrubias**: no se pudo descargar la edición antigua (archive.org sirve los archivos desde servidores con nombres variables, no admitidos por la red). En pantalla figuran como citas «apud Grice-Hutchinson (1952)», y el validador final solo acepta una fuente secundaria si la cita lo declara.

**Resultado:** `validate_claims.py --final` pasa. Quedan 0 citas en pantalla sin cotejar o sin declarar su fuente secundaria. Las demás fuentes en estado «pendiente» se usan como paráfrasis o bibliografía, no como citas literales en pantalla.

---

## Estado de la primera pasada (histórico)

## Resumen

| Concepto | Cifra |
|---|---|
| Fuentes registradas (`sources.json`) | 77 |
| · verificadas (cotejadas con edición identificada) | **0** |
| · pendientes de cotejo (texto canónico conocido) | 67 |
| · conocidas por fuente secundaria | 7 |
| · no verificadas (no se usan como cita) | 3 |
| Afirmaciones registradas (`claims.json`) | 94 |
| Citas que el montaje muestra en pantalla pendientes de cotejo | 13 |

**Consecuencia:** `python3 scripts/validate_claims.py --final` falla a propósito, y el render `final` y el `4k` quedan bloqueados. El render `borrador` sí funciona: muestra en cada cita un sello con su estado («Pendiente de cotejo», «Vía fuente secundaria»).

## Por qué ninguna fuente está «verificada»

Desde el entorno de producción no fue posible abrir corpusthomisticum.org, archive.org, plato.stanford.edu ni otros repositorios: la red del contenedor solo permite registros de paquetes y GitHub. Los textos latinos de la *Summa* que figuran en `sources.json` son los de la tradición textual canónica (Leonina), reproducidos por el equipo. **No** se han cotejado letra por letra. Marcarlos como verificados violaría el protocolo.

## Correcciones al encargo detectadas durante la investigación

1. **II-II q. 78 a. 2: respuesta quinta, no tercera.** El pasaje sobre quien confía su dinero a un mercader «per modum societatis» corresponde, según la numeración canónica, al *ad 5*. El *ad 3* trata otra cuestión. El guion usa *ad 5*. Debe confirmarse en el cotejo.
2. **«quandoque» en II-II q. 77 a. 1 ad 1.** Tomás dice que el justo precio *a veces* (*quandoque*) no está determinado con exactitud puntual. El guion conserva el matiz.
3. **II-II q. 77 a. 4 contiene un pasaje adverso.** El comercio, «considerado en sí mismo, tiene cierta torpeza». El encargo pide no ocultar las tensiones, así que el guion muestra este texto en pantalla (segmento c3-08).
4. **Lucro cesante.** Tomás *no* admite pactar el lucro cesante (q. 78 a. 2 ad 1). Su admisión es un desarrollo de la escolástica tardía. El guion lo distingue (c3-16).
5. **Fanfani no es un aliado de la tesis.** Sostuvo que el espíritu capitalista aparece en ámbitos católicos *contra* la ética católica. El guion lo presenta así (c7-03).
6. **Le Goff.** Contrapeso historiográfico: niega que la Edad Media fuera capitalista. Incluido.

## Citas que exigen cotejo antes del montaje final (prioridad)

| Prioridad | Fuente | Qué comprobar | Edición recomendada |
|---|---|---|---|
| 1 | ST II-II q. 66 a. 2 (co. y ad 1) | Texto completo | Leonina t. IX; Corpus Thomisticum |
| 1 | ST II-II q. 77 a. 1 ad 1; a. 3 ad 4; a. 4 | Texto y objeción 4 del a. 3 | Leonina t. IX |
| 1 | ST II-II q. 78 a. 1; a. 2 ad 1 y ad 5 | Numeración de las respuestas | Leonina t. IX |
| 1 | ST I-II q. 96 a. 2 | Texto | Leonina t. VII |
| 1 | *Centesimus annus* 42 | Letra exacta de la traducción española | vatican.va |
| 2 | Azpilcueta, *Cambios*, cap. 12 n. 51 | Ortografía de la princeps | Salamanca 1556 (BDH); ed. CSIC 1965 |
| 2 | Covarrubias, *Var. res.* II, 3, 4 | Texto latino y edición | Ed. princeps; *Opera omnia* |
| 2 | Molina, *De iustitia et iure*, tr. II, disp. 347-348 | Número de disputación | Ed. Cuenca 1597 / Maguncia 1602 |
| 2 | Mariana, *De monetae mutatione* | Capítulos sobre dominio y consentimiento | Colonia 1609; ed. Tecnos |
| 2 | Weber, *Vorbemerkung* y cap. 3 | Pasajes sobre capitalismo pre-Reforma | GARS I (1920); trad. Abellán |
| 3 | Schumpeter, *HEA* parte II cap. 2 | Frase sobre los «fundadores» | OUP 1954 |
| 3 | Lugo, *De iust. et iure*, disp. 26 s. 4 n. 40 | Frase atribuida y contexto | Lyon 1642 |

## Afirmaciones eliminadas o rebajadas

- **Lugo, «pretium iustum mathematicum, licet soli Deo notum»:** se dice en el guion que la frase se le *atribuye* y que no se mostrará como cita hasta cotejarla (c5-16).
- **Hayek, «el liberalismo económico fue diseñado por los jesuitas españoles»:** atribución oral transmitida por fuentes secundarias. No aparece en el guion; registrada como hipótesis (C-GEN-05).
- **Fabro y una condena del capitalismo:** no se ha localizado fuente primaria. El guion lo dice expresamente (c12-02).
- **Chesterton, «demasiados pocos capitalistas»:** se narra como paráfrasis de una idea («decía Chesterton»). Debe localizarse el texto exacto (probablemente *The Outline of Sanity*) antes de presentarlo como cita.
- **Padre F. J. Delgado:** capítulo bloqueado. Ver `francisco_jose_delgado.md`.

## Uso de fuentes generadas por IA

Ninguna. Las traducciones de trabajo son de la producción y están marcadas como tales (`traduccion_tipo: "trabajo"`). Deben sustituirse por traducciones académicas publicadas (BAC para la *Summa*), o revisarse por un latinista, antes del montaje final.
