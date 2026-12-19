import type {Capitulo} from '../types';

const T2 = 'De iustitia et iure, t. II: De contractibus (1.ª ed. 1597); ed. Maguncia, 1659';
const T1 = 'De iustitia et iure, t. I (1.ª ed. 1593); ed. Maguncia, 1659';
const NL = 'Latín con grafía normalizada (s larga, u/v, ae). Cotejado sobre el OCR del escaneo de la ed. de 1659 en archive.org.';

export const apertura: Capitulo = {
  id: 'apertura',
  numero: '0',
  titulo: 'Seis contra dieciséis',
  segmentos: [
    {
      id: 'ap-01',
      narracion:
        'Portugal, finales del siglo dieciséis. Un año de escasez en el Alentejo, la región al sur del Tajo. La ley mantiene el precio del trigo en seis vinténs, el mismo del año anterior. Los labradores del país, obligados por la tasa, no quieren vender a ese precio. Los únicos que venden en el mercado son los forasteros, a quienes la ley no alcanza. Y venden a dieciséis.',
      visual: {k: 'anim', nombre: 'tasaTrigo'},
      claims: ['MO-TA-01'],
    },
    {
      id: 'ap-02',
      narracion:
        'Un profesor de teología de Évora explicó lo que pasaba. Cuanto más aprieta la tasa a los naturales, escribe, más sube, por la naturaleza misma de la cosa, el valor del trigo de los forasteros, porque ellos son los únicos vendedores. Y si no hubiera tasa, añade, no habría tal subida.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 364', original: 'quo plus incolae lege taxationis premuntur, viliori pretio vendere praecipiuntur, eo plus ex natura rei accrescat valor tritici exterorum, dum ipsi soli sunt venditores, nolentibus incolis vendere tam vili pretio, quam lege est ipsis taxatum. Quod si nulla esset taxa, certe nullum esset incrementum pretii', traduccion: 'cuanto más aprieta a los naturales la ley de la tasa y se les manda vender más barato, tanto más sube, por la naturaleza de la cosa, el valor del trigo de los forasteros, mientras ellos son los únicos vendedores, porque los naturales no quieren vender tan barato como la ley les tasa. Y si no hubiera tasa, ciertamente no habría tal subida de precio', ref: 'MOL2-364', nota: NL},
      claims: ['MO-TA-01'],
    },
    {
      id: 'ap-03',
      narracion:
        'Ese profesor era Luis de Molina, jesuita, teólogo y uno de los grandes juristas de su siglo. Murray Rothbard le llamó un sólido liberal económico. Jesús Huerta de Soto, de la misma escuela austriaca, le reprocha haber justificado una banca que presta el dinero de sus depositantes. ¿Fue Molina un precursor del capitalismo? ¿O le estamos leyendo con gafas modernas?',
      visual: {k: 'titulo'},
      claims: ['MO-AU-01', 'MO-BA-04'],
    },
  ],
};

export const cap1: Capitulo = {
  id: 'cap1',
  numero: 'I',
  titulo: 'Vida y obra',
  segmentos: [
    {
      id: 'c1-00',
      narracion: 'Primero, el hombre.',
      visual: {k: 'capitulo', numero: 'I', titulo: 'Vida y obra', subtitulo: '1535 – 1600'},
    },
    {
      id: 'c1-01',
      narracion:
        'Luis de Molina nace en Cuenca en septiembre de mil quinientos treinta y cinco, según cuenta él mismo en una carta de mil quinientos ochenta y dos. Estudia un año de leyes en Salamanca y pasa después a Alcalá. Allí, en agosto de mil quinientos cincuenta y tres, con dieciocho años, entra en la Compañía de Jesús, fundada hacía poco. La orden le envía a Portugal, a Coimbra, para el noviciado y los estudios de filosofía y teología.',
      visual: {k: 'linea', titulo: 'Formación', hitos: [
        {anio: '1535', texto: 'Nace en Cuenca (septiembre)'},
        {anio: 'h. 1552', texto: 'Un año de leyes en Salamanca; después, Alcalá'},
        {anio: '1553', texto: 'Ingresa en la Compañía de Jesús (10 de agosto)'},
        {anio: '1554-1558', texto: 'Filosofía en Coimbra'},
        {anio: '1558-1563', texto: 'Teología en Coimbra y Évora'},
      ]},
      claims: ['MO-BI-01'],
    },
    {
      id: 'c1-02',
      narracion:
        'En mil quinientos sesenta y ocho, Molina llega a la Universidad de Évora, fundada pocos años antes por el cardenal infante don Enrique. Allí comenta la Suma Teológica de santo Tomás hasta mil quinientos ochenta y tres, cuando la salud le aparta de las clases. Rothbard habla de veinte años de docencia en Évora; las fechas de su biógrafo moderno dan unos quince. Molina vivió en Portugal hasta mil quinientos noventa y uno, como él mismo recuerda, y se nota en su obra: sus ejemplos son el trigo del Alentejo, los cambios con Flandes y el comercio portugués con África y la India.',
      visual: {k: 'autor', nombre: 'Luis de Molina', fechas: '1535 – 1600', rasgos: ['Profesor en Évora (1568-1583)', 'Concordia liberi arbitrii (Lisboa, 1588)', 'Comentarios a la Suma, I parte (Cuenca, 1592)', 'De iustitia et iure (6 tomos, desde 1593)'], motivo: 'libro'},
      claims: ['MO-BI-02', 'MO-BI-03'],
    },
    {
      id: 'c1-03',
      narracion:
        'Su primer libro, la Concordia, se publica en Lisboa en mil quinientos ochenta y ocho. Intenta conciliar la libertad humana con la gracia y la presciencia de Dios, y desata una de las grandes polémicas teológicas de la época, frente a los dominicos encabezados por Domingo Báñez. Hubo comisiones, condenas de proposiciones y años de debates ante dos papas. En mil seiscientos siete, Paulo quinto cerró la disputa sin resolverla: prohibió a dominicos y jesuitas calificar de herética la doctrina contraria.',
      visual: {k: 'linea', titulo: 'La polémica «de auxiliis»', hitos: [
        {anio: '1588', texto: 'Concordia, Lisboa'},
        {anio: '1595', texto: '2.ª edición, Amberes'},
        {anio: '1598-1601', texto: 'Comisiones romanas censuran proposiciones'},
        {anio: '1602-1607', texto: 'Congregaciones ante Clemente VIII y Paulo V'},
        {anio: '1607', texto: 'Paulo V cierra sin definir'},
      ]},
      claims: ['MO-BI-04'],
    },
    {
      id: 'c1-04',
      narracion:
        'Mientras tanto, de vuelta en Cuenca, publica su gran obra jurídica: De iustitia et iure, De la justicia y el derecho, en seis tomos. Los tres primeros aparecen en mil quinientos noventa y tres, mil quinientos noventa y siete y mil seiscientos; el resto, después de su muerte. En mil seiscientos le llaman para enseñar teología moral en el Colegio Imperial de Madrid, pero muere allí el doce de octubre de ese año, sin llegar a empezar. Rothbard da como fecha mil seiscientos uno; las fuentes jesuitas, mil seiscientos.',
      visual: {k: 'linea', titulo: 'De iustitia et iure', hitos: [
        {anio: '1593', texto: 'Tomo I: la justicia y el dominio'},
        {anio: '1597', texto: 'Tomo II: los contratos'},
        {anio: '1600', texto: 'Tomo III'},
        {anio: '12 oct. 1600', texto: 'Muere en Madrid (Rothbard: 1601)'},
        {anio: 'después', texto: 'Tomos póstumos'},
      ]},
      claims: ['MO-BI-05', 'MO-BI-06'],
    },
    {
      id: 'c1-05',
      narracion:
        'El bibliógrafo jesuita Nathanael Sotwell cuenta que, a sus sesenta y cinco años y consumido por el estudio, nunca consintió que le dieran nada más allá de la comida y el vestido comunes. Y que, cuando al final le preguntaron qué hacer con sus libros acabados, respondió como si no fueran suyos: que la Compañía haga con ellos lo que quiera. Es el hombre que vamos a leer: un religioso pobre que escribió con enorme detalle sobre mercaderes, banqueros y precios.',
      visual: {k: 'papel', autor: 'Nathanael Sotwell', obra: 'Bibliotheca scriptorum Societatis Iesu, p. 568 ss.; noticia reproducida en la Concordia, ed. París, 1876', localizador: '«De vita scriptis auctoris»', original: 'nunquam est passus aliquid ultra communem victum, vestitumque sibi dari […] «Faciat, inquit, de illis Societas pro suo arbitratu.» Obiit vir religiosissimus, et doctissimus Pater Matriti […] die 12 octobris anno salutis 1600, aetatis 65.', traduccion: 'nunca consintió que se le diera nada más allá de la comida y el vestido comunes […] «Que la Compañía —dijo— haga con ellos lo que quiera.» Murió este padre religiosísimo y doctísimo en Madrid […] el 12 de octubre del año de salvación de 1600, a los 65 años.', ref: 'SOTW-1876'},
      claims: ['MO-BI-05', 'MO-BI-07'],
    },
  ],
};

export const cap2: Capitulo = {
  id: 'cap2',
  numero: 'II',
  titulo: 'Un teólogo ante el mercado',
  segmentos: [
    {
      id: 'c2-00',
      narracion: 'Antes de leerle, conviene saber qué clase de libro estamos abriendo.',
      visual: {k: 'capitulo', numero: 'II', titulo: 'Un teólogo ante el mercado', subtitulo: 'La justicia de los contratos'},
    },
    {
      id: 'c2-01',
      narracion:
        'De iustitia et iure no es un tratado de economía. Es teología moral. Molina estudia la compraventa, el préstamo, el cambio o la sociedad como casos de justicia conmutativa, la que rige los intercambios entre particulares. Su pregunta no es qué resulta más eficiente, sino cuándo un contrato es justo, cuándo hay pecado y cuándo hay que restituir. Precisamente por eso necesita describir con exactitud cómo funcionan los mercados: no se puede juzgar un precio sin saber de qué depende.',
      visual: {k: 'distincion', titulo: 'Dos preguntas sobre el mismo contrato', izquierda: 'Molina: teología moral', derecha: 'Economía moderna', pares: [
        ['¿Es justo este precio?', '¿Cómo se forma este precio?'],
        ['¿Hay pecado? ¿Hay que restituir?', '¿Qué efectos tiene?'],
        ['Justicia conmutativa', 'Teoría de los precios'],
      ]},
      claims: ['MO-CT-01'],
    },
    {
      id: 'c2-02',
      narracion:
        'Joseph Schumpeter, nada sospechoso de escolástico, se lo tomó en serio. En su Historia del análisis económico eligió a tres jesuitas, Lessius, Molina y De Lugo, y escribió: estoy seguro de que deben figurar en cualquier historia de la economía. Y añadió: nuestro guía principal será Molina.',
      visual: {k: 'papel', autor: 'Joseph A. Schumpeter', obra: 'History of Economic Analysis (1954)', localizador: 'parte II, cap. 2, «The Scholastic Doctors and the Philosophers of Natural Law»', original: 'But I am positive that the latter three must be included in any history of economics […] Our chief guide will be Molina.', traduccion: 'Pero estoy seguro de que estos tres últimos [Lessius, Molina y De Lugo] deben figurar en cualquier historia de la economía […] Nuestro guía principal será Molina.', ref: 'SCHUMP-HEA'},
      claims: ['MO-CT-02'],
    },
    {
      id: 'c2-03',
      narracion:
        '¿Pertenece Molina a la Escuela de Salamanca? Rothbard dice que era salmantino de pies a cabeza, aunque solo estudió allí brevemente y nunca enseñó en esa universidad. Marjorie Grice-Hutchinson, pionera en el estudio de estos autores, acabó dudando, y así lo recoge Huerta de Soto: la inclusión de Molina en la Escuela le parecía ya más dudosa. Lo seguro es que Molina hereda los temas de los salmantinos, a quienes cita sin cesar, Vitoria, Soto, Azpilcueta, y los desarrolla con un detalle casuístico enorme.',
      visual: {k: 'veredicto', titulo: '¿Molina, «Escuela de Salamanca»?', items: [
        {texto: 'Hereda los temas y cita constantemente a Vitoria, Soto y Azpilcueta', estado: 'concedido'},
        {texto: 'Estudió y enseñó en Salamanca (solo un año de estudios)', estado: 'rechazado'},
        {texto: 'Rothbard: «a Salamancan through and through»', estado: 'comparacion'},
        {texto: 'Grice-Hutchinson, según Huerta de Soto: inclusión «más dudosa»', estado: 'abierto'},
      ]},
      claims: ['MO-CT-03'],
    },
  ],
};

export const cap3: Capitulo = {
  id: 'cap3',
  numero: 'III',
  titulo: 'Un precio con margen',
  segmentos: [
    {
      id: 'c3-00',
      narracion: 'Empecemos por el centro de su doctrina: el precio justo.',
      visual: {k: 'capitulo', numero: 'III', titulo: 'Un precio con margen', subtitulo: 'Precio legal y precio natural'},
    },
    {
      id: 'c3-01',
      narracion:
        'Molina distingue dos precios. Uno es el legal, el que fija la autoridad pública por ley o decreto: tanto la medida de trigo, tanto la libra de carne. El otro es el natural. Se llama natural, explica, porque surge de las cosas mismas, apartada cualquier ley humana; pero depende de muchas circunstancias que lo hacen variar, y del afecto y la estimación de los hombres.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 347', original: 'sed naturale dicitur, quoniam ex ipsismet rebus, seclusa quacunque humana lege ac decreto consurgit, dependenter tamen a multis circumstantiis, quibus variatur, atque ab hominum affectu, ac aestimatione', traduccion: 'se llama natural porque surge de las cosas mismas, apartada cualquier ley o decreto humano, aunque depende de muchas circunstancias que lo hacen variar, y del afecto y la estimación de los hombres', ref: 'MOL2-347', nota: NL, cotejo: ['sed naturale dicitur, quoniam ex ipsismet rebus', 'seclusa quacunque humana lege ac decreto consurgit', 'a multis circumstantiis, quibus variatur', 'ab hominum affectu, ac aestimatione']},
      claims: ['MO-PR-01'],
    },
    {
      id: 'c3-02',
      narracion:
        'Y aquí viene lo decisivo: el precio natural no es un punto. Tiene una anchura, una latitud. Por eso los doctores distinguen tres precios justos: el riguroso, el medio y el pío. Si el precio medio de algo es cien, dice Molina, el riguroso será, por ejemplo, ciento cinco, y el pío, noventa y cinco. Mientras no se salga de esa latitud, no se viola la justicia conmutativa.',
      visual: {k: 'anim', nombre: 'latitud'},
      claims: ['MO-PR-02'],
    },
    {
      id: 'c3-03',
      narracion:
        'De ahí saca consecuencias prácticas. Sin violar la justicia, se puede vender la misma cosa más cara a uno que a otro, dentro del margen. Y la ley, cuando tasa un precio, no lo crea de la nada: el precio legal es posterior al natural, y la ley se limita a fijar un precio concreto dentro de la latitud del justo natural. Para Molina, el precio justo no es una cifra que un sabio pueda calcular, sino un intervalo que se forma en el trato entre personas.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 347', original: 'merito distingui a doctoribus triplex rerum pretium iustum. Supremum videlicet, seu rigorosum, medium, seu moderatum, et pium […] Legitimum pretium ex natura rei posterius est naturali […] determinat certum pretium intra latitudinem iusti naturalis', traduccion: 'con razón distinguen los doctores un triple precio justo de las cosas: el supremo o riguroso, el medio o moderado, y el pío […] El precio legal es, por la naturaleza de la cosa, posterior al natural […] [la ley] determina un precio cierto dentro de la latitud del justo natural', ref: 'MOL2-347', nota: NL, cotejo: ['rerum pretium iustum. Supremum', 'seu rigorosum, medium, seu moderatum', 'Legitimum pretium ex natura rei posterius est', 'determinat certum pretium intra latitudinem iusti naturalis']},
      claims: ['MO-PR-02', 'MO-PR-03'],
    },
  ],
};

export const cap4: Capitulo = {
  id: 'cap4',
  numero: 'IV',
  titulo: 'El valor está en el uso',
  segmentos: [
    {
      id: 'c4-00',
      narracion: '¿De qué depende entonces ese precio natural? Molina responde en la disputa trescientos cuarenta y ocho.',
      visual: {k: 'capitulo', numero: 'IV', titulo: 'El valor está en el uso', subtitulo: 'Utilidad y estimación'},
    },
    {
      id: 'c4-01',
      narracion:
        'Primero, de los usos humanos, no de la dignidad de las cosas. Los ratones, dice, son por su naturaleza más nobles que el trigo; y, sin embargo, no valen nada entre los hombres, porque no les sirven para nada. Del mismo modo, una casa suele venderse justamente más cara que un caballo, y aun que un esclavo, aunque el caballo y el esclavo sean de una naturaleza mucho más excelente. Esa última comparación no es retórica: Molina escribe en un mundo con esclavitud, y volveremos sobre ello.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 348', original: 'quamvis mures nobiliores secundum suam naturam sint, quam frumenta, nullius tamen pretii sint inter homines, eo quod inutiles ad humanos usus sint. Inde etiam provenit, quod domus iuste maiori pretio vendi soleat, quam equus, imo et quam mancipium, esto equus, et mancipium, longe excellentioris sint naturae', traduccion: 'aunque los ratones sean, según su naturaleza, más nobles que el trigo, no tienen ningún precio entre los hombres, porque son inútiles para los usos humanos. De ahí viene también que una casa suela venderse justamente a mayor precio que un caballo, e incluso que un esclavo, aunque el caballo y el esclavo sean de una naturaleza mucho más excelente', ref: 'MOL2-348', nota: NL},
      claims: ['MO-VA-01'],
    },
    {
      id: 'c4-02',
      narracion:
        'Segundo, y más importante, de la estimación. La cuantía del precio, escribe, depende sobre todo de la estimación con que los hombres quieren apreciar más o menos una cosa para su uso. Por eso una gema que solo sirve de adorno vale más que una gran cantidad de trigo, de vino o de paño, cuyo uso es más útil. En Japón, añade, piezas viejas de hierro y de barro que aquí no se estiman alcanzan precios enormes por su antigüedad. Todo eso, concluye, lo hace solo la estimación.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 348', original: 'pretii quantitatem pendere plurimum ex aestimatione, qua homines plus, vel minus aestimare volunt rem aliquam ad eius usum […] Haec vero omnia, et multa alia eis similia, efficit sola aestimatio', traduccion: 'la cuantía del precio depende sobre todo de la estimación con que los hombres quieren apreciar más o menos una cosa para su uso […] Todo esto, y muchas otras cosas semejantes, lo produce solo la estimación', ref: 'MOL2-348', nota: NL, cotejo: ['pretii quantitatem pendere plurimum ex aestimatione', 'qua homines plus, vel minus aestimare volunt rem aliquam ad eius', 'efficit sola aestimatio, qua homines variis']},
      claims: ['MO-VA-02'],
    },
    {
      id: 'c4-03',
      narracion:
        'Pero no se trata del capricho de cada uno. El precio justo depende de la estimación común de los hombres en cada región. Y la regla práctica es esta: el precio al que una cosa suele venderse en un lugar, sin fraude, sin monopolios y sin otras astucias, es la medida del precio justo, mientras no cambien las circunstancias.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 348', original: 'Iustum itaque pretium rerum multum pendet a communi hominum aestimatione, in unaquaque regione: quare quoniam absque fraude, monopoliis, atque aliis versutiis, communiter res aliqua vendi consuevit pretio aliquo in aliqua regione, aut loco, id habendum est, pro mensura, et regula iudicandi pretium iustum', traduccion: 'Así pues, el precio justo de las cosas depende mucho de la estimación común de los hombres en cada región; por eso, el precio al que, sin fraude, monopolios ni otras astucias, suele venderse comúnmente una cosa en una región o lugar ha de tenerse por medida y regla para juzgar su precio justo', ref: 'MOL2-348', nota: NL, cotejo: ['Iustum itaque pretium rerum multum pendet a communi', 'aestimatione, in unaquaque regione: quare quoniam absque fraude', 'communiter res aliqua vendi consuevit pretio', 'id habendum est, pro mensura']},
      claims: ['MO-VA-03'],
    },
    {
      id: 'c4-04',
      narracion:
        'Tres siglos después, la escuela austriaca hizo de la valoración subjetiva el punto de partida de la economía. Ludwig von Mises escribe que la valoración subjetiva, eje de toda actividad económica, solo ordena los bienes según su importancia; no la mide.',
      visual: {k: 'papel', autor: 'Ludwig von Mises', obra: 'The Theory of Money and Credit (ed. inglesa de 1953)', localizador: 'parte I, cap. 2, «On the Measurement of Value»', original: 'subjective valuation, which is the pivot of all economic activity, only arranges commodities in order of their significance; it does not measure this significance', traduccion: 'la valoración subjetiva, que es el eje de toda actividad económica, solo ordena los bienes según su importancia; no mide esa importancia', ref: 'MISES-TMC'},
      claims: ['MO-AU-02'],
    },
    {
      id: 'c4-05',
      narracion:
        'La semejanza es real, pero no hay que exagerarla. Molina no tiene una teoría de la utilidad marginal, y su estimación es sobre todo común, social, no la escala de preferencias de cada individuo. Además, el juicio final sigue siendo moral: el precio corriente es justo porque se forma sin fraude ni monopolio. Es una convergencia notable, no una anticipación de Menger.',
      visual: {k: 'veredicto', titulo: 'Molina y la valoración subjetiva', items: [
        {texto: 'El valor depende del uso y de la estimación, no de la naturaleza de la cosa', estado: 'concedido'},
        {texto: 'Estimación común (social) frente a valoración individual', estado: 'comparacion'},
        {texto: 'Teoría de la utilidad marginal', estado: 'rechazado'},
        {texto: 'Influencia directa en Menger o Mises: no documentada', estado: 'abierto'},
      ]},
      claims: ['MO-AU-03'],
    },
  ],
};

export const cap5: Capitulo = {
  id: 'cap5',
  numero: 'V',
  titulo: 'Escasez, compradores y dinero',
  segmentos: [
    {
      id: 'c5-00',
      narracion: 'Si el precio depende de la estimación, cambia cuando cambian las circunstancias. Molina las enumera una a una.',
      visual: {k: 'capitulo', numero: 'V', titulo: 'Escasez, compradores y dinero', subtitulo: 'Lo que mueve el precio justo'},
    },
    {
      id: 'c5-01',
      narracion:
        'La escasez, por mala cosecha o por otra causa, hace subir el precio justo; la abundancia lo hace bajar. Muchos compradores que concurren a la vez, y con más avidez, lo suben; la falta de compradores lo baja. Y una necesidad mayor de algo, con la misma cantidad disponible, también lo encarece: los caballos valen más cuando amenaza la guerra que en tiempo de paz.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 348', original: 'rerum penuria, propter sterilitatem aut aliud simile, accrescere facit pretium iustum: abundantia vero facit illud decrescere. Multitudo emptorum concurrentium plus uno tempore, quam alio […] facit pretium accrescere […] ut equi plus valent bello imminente', traduccion: 'la escasez de las cosas, por esterilidad u otra causa semejante, hace subir el precio justo; la abundancia, en cambio, lo hace bajar. La multitud de compradores que concurren más en un tiempo que en otro […] hace subir el precio […] como los caballos valen más cuando amenaza la guerra', ref: 'MOL2-348', nota: NL, cotejo: ['rerum penuria, propter sterilitatem aut aliud simile accrescere facit pretium', 'abundantia vero facit illud decrescere', 'Multitudo emptorum concurrentium plus uno tempore', 'ut equi plus valent bello imminente']},
      claims: ['MO-PR-04'],
    },
    {
      id: 'c5-02',
      narracion:
        'Cuenta también el dinero: donde falta, bajan los precios de las demás cosas; donde abunda, suben, siempre que lo demás permanezca igual. Molina usa expresamente esa cláusula, caeteris paribus. Y cuenta el modo de vender: vender al por menor y por partes, como hacen los regatones, encarece el precio, porque las cosas se venden más baratas cuando se venden muchas de una vez.',
      visual: {k: 'puntos', titulo: 'Lo que mueve el precio justo (disp. 348)', puntos: [
        'Escasez o abundancia de la cosa',
        'Número y avidez de los compradores',
        'Necesidad del uso: caballos en vísperas de guerra',
        'Cantidad de dinero en el lugar, «caeteris paribus»',
        'Modo de vender: al por menor, más caro',
      ]},
      claims: ['MO-PR-04', 'MO-PR-05'],
    },
    {
      id: 'c5-03',
      narracion:
        'Pero hay algo que no cuenta: la necesidad particular de un comprador. Que alguien necesite mucho una cosa no aumenta su precio común. Si contara, dice Molina, sería lícito vender más caro al pobre que al rico, o a quien está en necesidad extrema. Y lo apoya en santo Tomás.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 348 (cita a santo Tomás, II-II, q. 77, a. 1)', original: 'Alioquin fas esset vendere carius pauperi, quam diviti, et constituto in extrema necessitate', traduccion: 'De lo contrario, sería lícito vender más caro al pobre que al rico, y a quien está en necesidad extrema', ref: 'MOL2-348', nota: NL, cotejo: ['Alioquin fas esset, vendere carius pauperi', 'constituto in extrema necessitate']},
      claims: ['MO-PR-06'],
    },
    {
      id: 'c5-04',
      narracion:
        'Aquí la comparación con la escuela austriaca es inevitable. Friedrich Hayek explicó en mil novecientos cuarenta y cinco que el sistema de precios es un mecanismo para comunicar información dispersa: una escasez se transmite a miles de personas que no conocen su causa. Y añadió que cumple peor esa función cuanto más rígidos se vuelven los precios.',
      visual: {k: 'papel', autor: 'Friedrich A. Hayek', obra: '«The Use of Knowledge in Society», American Economic Review 35(4), 1945', localizador: 'sección VI', original: 'We must look at the price system as such a mechanism for communicating information if we want to understand its real function—a function which, of course, it fulfills less perfectly as prices grow more rigid.', traduccion: 'Debemos ver el sistema de precios como un mecanismo para comunicar información si queremos entender su verdadera función, una función que, desde luego, cumple peor a medida que los precios se vuelven más rígidos.', ref: 'HAYEK-UKS'},
      claims: ['MO-AU-04'],
    },
    {
      id: 'c5-05',
      narracion:
        'Molina no habla de información, sino de estimación y de justicia. Pero su lista de circunstancias describe lo mismo que Hayek: el precio corriente resume datos que nadie conoce por entero, la cosecha, la guerra, la llegada de compradores, la cantidad de dinero. De nuevo, una convergencia desde fundamentos distintos, no una influencia.',
      visual: {k: 'anim', nombre: 'feria'},
      claims: ['MO-AU-04'],
    },
  ],
};

export const cap6: Capitulo = {
  id: 'cap6',
  numero: 'VI',
  titulo: 'Contra el precio de coste',
  segmentos: [
    {
      id: 'c6-00',
      narracion: 'De todo ello se sigue una de sus tesis más audaces.',
      visual: {k: 'capitulo', numero: 'VI', titulo: 'Contra el precio de coste', subtitulo: 'El mercader y su riesgo'},
    },
    {
      id: 'c6-01',
      narracion:
        'Una regla atribuida a Duns Escoto, y seguida por John Mair, decía que el precio justo está en manos de los mercaderes: deben sumar sus gastos de compra, transporte y almacenaje, más una recompensa justa por su trabajo y sus riesgos. Molina la declara falsa. Los precios, escribe, no se miden por la ganancia o la pérdida de los mercaderes, sino por la estimación común en el lugar donde se venden.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 348', original: 'falsam esse illam Scoti regulam […] rerum pretia non ex lucro mercatorum, ac damno metienda sunt, sed ex communi earum aestimatione in loco ubi venduntur', traduccion: 'es falsa aquella regla de Escoto […] los precios de las cosas no se han de medir por la ganancia o la pérdida de los mercaderes, sino por su estimación común en el lugar donde se venden', ref: 'MOL2-348', nota: NL, cotejo: ['falsam esse illam Scoti regu', 'pretia non ex lucro mer', 'ac damno metienda sunt, sed ex communi', 'aestimatione in loco ubi venduntur']},
      claims: ['MO-CO-01'],
    },
    {
      id: 'c6-02',
      narracion:
        'La consecuencia es dura para el comerciante, pero coherente. Si su barco se hunde o se le quema el almacén, no puede compensarlo vendiendo más caro lo que le queda. Y si tiene suerte o es hábil, puede ganar mucho sin injusticia. Las mercancías, dice, se pierden, se abaratan o se encarecen para sus dueños, no para la república. Y cuando alguien trae una mercancía nueva, su precio lo fija el juicio de los prudentes, sea la autoridad o los propios compradores y vendedores; y no hay que condenarlo porque la ganancia sea grande, si la cosa es rara o nueva y tiene muchos compradores.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 348', original: 'Merces quippe eis, quorum sunt, pereunt, aut vilescunt, vel accrescunt in pretio: non vero Reipublicae […] Neque idcirco pretium tanquam iniustum est damnandum, quod lucrum multum sit, si res sui raritate ac novitate pretiosa habeatur', traduccion: 'Las mercancías se pierden, se abaratan o se encarecen para sus dueños, no para la república […] Y no ha de condenarse el precio como injusto porque la ganancia sea mucha, si la cosa se tiene por preciosa por su rareza y novedad', ref: 'MOL2-348', nota: NL, cotejo: ['eis, quorum sunt, pereunt, aut vilescunt', 'scunt in pretio: non vero Reipublicae', 'Neque idcirco pretium tanquam iniustum est', 'quod lucrum multum sit']},
      claims: ['MO-CO-02', 'MO-CO-03'],
    },
    {
      id: 'c6-03',
      narracion:
        'Para la teoría austriaca, los costes no determinan los precios: es la valoración de los consumidores la que da valor a los bienes, y el beneficio o la pérdida del empresario premian o castigan su acierto al prever el mercado. Molina no formula esa teoría. Pero rechaza el precio de coste y deja la ganancia y la pérdida en manos de quien asume el riesgo. Es una semejanza conceptual, y bastante precisa.',
      visual: {k: 'tabla', titulo: 'Dos reglas para el precio justo', columnas: ['', 'Regla de Escoto', 'Molina'], filas: [
        ['Qué fija el precio', 'Costes del mercader + recompensa por trabajo y riesgo', 'Estimación común en el lugar de venta'],
        ['Si el barco se hunde', 'La pérdida se puede repercutir en el precio', 'La pérdida es del mercader'],
        ['Si la ganancia es grande', 'Limitada a costes + recompensa', 'Lícita si la cosa es rara o nueva'],
        ['Paralelo moderno', 'Teorías del valor-coste', 'Escuela austriaca (semejanza conceptual)'],
      ], nota: 'Molina, De iustitia et iure, t. II, disp. 348.'},
      claims: ['MO-CO-01', 'MO-AU-05'],
    },
  ],
};
