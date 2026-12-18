# Investigación histórica

Dossier de apoyo a los capítulos II-VI. Cada epígrafe indica sus fuentes (ids de `sources.json`) y lo que falta por comprobar. El estado de cotejo de cada fuente figura en `fact_check.md`.

## 1. Aristóteles (ARIST-POL-II-5, ARIST-POL-I-8-10, ARIST-EN-V)

- **Política II, 5 (1263a-b).** Crítica de la comunidad de bienes de Platón con tres argumentos: menor cuidado, más disputas y pérdida de la liberalidad. Fórmula: propiedad privada y uso, en cierto modo, común.
- **Política I, 8-10 (1256a-1258b).** Adquisición natural (oikonomía) frente a crematística sin límite. El *tokos* (interés) es la forma de adquisición «más contraria a la naturaleza» (1258b).
- **Ética a Nicómaco V, 2-5.** Justicia distributiva (proporción geométrica) y correctiva (aritmética), y reciprocidad proporcional en el intercambio. La *chreia* (necesidad) mantiene unido el intercambio, y el *nomisma* es su medida convencional (1133a).
- **Recepción tomista.** Sententia libri Ethicorum (lib. V, lect. 9, sobre la *indigentia* como medida) y Sententia libri Politicorum. *Pendiente:* añadir ambas a `sources.json`.

## 2. Tomás de Aquino (ST-*)

| Pasaje | Tesis | Uso en el guion |
|---|---|---|
| II-II q. 58 a. 1 | Definición de la justicia | c3-01 |
| II-II q. 61 | Conmutativa frente a distributiva | c2-02 |
| II-II q. 66 a. 2 co. | Potestas procurandi et dispensandi, tres razones, uso común | c3-02 a c3-05 |
| II-II q. 66 a. 2 ad 1 | La propiedad se añade al derecho natural por la razón | c3-06 |
| II-II q. 66 a. 7 | Necesidad extrema | c3-07 |
| II-II q. 77 a. 1 ad 1 | Justo precio como estimación | c3-11 |
| II-II q. 77 a. 3 ad 4 | Mercader de trigo | c3-12, c3-13 |
| II-II q. 77 a. 4 | «Cierta torpeza» del comercio; lucro como *stipendium laboris* | c3-08 a c3-10 |
| II-II q. 78 a. 1 | Usura en el mutuo | c3-14 |
| II-II q. 78 a. 2 ad 1 | Daño emergente sí; lucro cesante no | c3-16 |
| II-II q. 78 a. 2 ad 5 | Sociedad: dominio y riesgo del propietario | c3-15 |
| I-II q. 96 a. 2 | La ley humana no prohíbe todos los vicios | c3-18 |
| I-II q. 105 a. 1 | Régimen mixto | (paráfrasis, no montado) |

**Nota de método.** Las analogías modernas (incentivos, costes de coordinación, deuda/capital) figuran en `claims.json` como `analogia_conceptual`, nunca como doctrina de Tomás.

## 3. Transición, siglos XIII-XV

- **Olivi** (franciscano; *Tractatus de contractibus*, c. 1293-95). Valor según *virtuositas*, *raritas* y *complacibilitas*; el capital como *capitale* con *seminalis ratio lucri*. Edición: S. Piron (2012).
- **Escoto** (*Ord.* IV d. 15 q. 2). El mercader sirve a la república; justifica su remuneración por trabajo, diligencia y riesgo. Su énfasis en costes lo separa de la estimación común.
- **Bernardino de Siena y Antonino de Florencia.** Recepción de Olivi (Bernardino lo reutiliza sin nombrarlo); moral mercantil. Referencia: de Roover (1967).
- **Summenhart y Biel** (Tubinga, finales del s. XV). Contratos y rentas. Biel es nominalista.
- **Pendiente:** Alberto Magno (comentario a la Ética, sobre el *labor et expensae* del productor) y Enrique de Gante. Hay que localizar pasajes antes de citarlos.

## 4. Escuela de Salamanca y escolástica tardía

**Contexto económico.** Llegada de plata americana por Sevilla (Casa de Contratación, 1503) y «revolución de los precios» (referencia clásica: E. J. Hamilton, *American Treasure and the Price Revolution in Spain*, 1934). Ferias de Medina del Campo. Letras de cambio. Galeón de Manila (desde 1565).

| Autor | Orden | Obra clave | Aportación | Matiz obligatorio |
|---|---|---|---|---|
| Vitoria | OP | *De Indis* (1539) | Dominio de los indios; *ius communicationis* | Su teoría también podía legitimar la intervención |
| Soto | OP | *De iustitia et iure* (1553-54) | Precio por estimación común; cambios | Cercano a Tomás, con desarrollo propio |
| Azpilcueta | Canónigo regular (agustino) | *Comentario resolutorio de cambios* (1556) | Abundancia de dinero y precios | Antecedente de la teoría cuantitativa, no formulación idéntica |
| Covarrubias | Clérigo secular, jurista | *Variarum resolutionum* | Valor según la estimación humana | Valor de cambio, no valor moral |
| Mercado | OP | *Suma de tratos y contratos* (1569/1571) | Precios, abundancia y falta, cambios | Crítico severo de los abusos |
| Molina | SJ | *De iustitia et iure* (1593-1609) | Precio justo natural sin teoría del coste | No es marginalista |
| Mariana | SJ | *De monetae mutatione* (1609) | Alterar la moneda es un tributo que exige consentimiento | No condena toda la política monetaria moderna |
| Suárez | SJ | *De legibus* (1612) | Poder en la comunidad | Metafísica propia (no tomismo estricto) |
| Lessius | SJ (Lovaina) | *De iustitia et iure* (1605) | Seguros, cambios, lucro cesante | No es de Salamanca |
| Lugo | SJ (Roma) | *Disputationes* (1642) | Límites del conocimiento del precio | Cita atribuida no verificada |

## 5. Transmisión (capítulo VI)

Véase la tabla de evidencia en el guion (c6-03) y `src/data/genealogia.ts`, donde cada arista lleva su nivel de evidencia y su claim. La vía mejor documentada es la del derecho natural: Grocio → Pufendorf → Carmichael → Hutcheson → Smith. Bibliografía: I. Hont y M. Ignatieff (eds.), *Wealth and Virtue* (1983); J. Moore y M. Silverthorne sobre Carmichael. *Pendiente:* añadir ambas a `sources.json`.
