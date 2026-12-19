import type {Capitulo} from '../types';

const BAE = 'Tratado y discurso sobre la moneda de vellón (1609), trad. castellana del propio Mariana; ed. BAE t. 31, Madrid, 1854';
const REY = 'Del rey y de la institución real (De rege, 1599), trad. castellana en BAE t. 31, Madrid, 1854';
const ENF = 'Discurso de las enfermedades de la Compañía; ed. BAE t. 31, Madrid, 1854';
const MOD = 'EN CASTELLANO ACTUAL';

export const cap6: Capitulo = {
  id: 'cap6',
  numero: 'VII',
  titulo: 'Precios, tasas y la huida de la plata',
  segmentos: [
    {
      id: 'c6-00',
      narracion: 'Mariana no se queda en el derecho. Describe también, con mucha precisión, lo que pasa en el mercado.',
      visual: {k: 'capitulo', numero: 'VII', titulo: 'Precios, tasas y la huida de la plata', subtitulo: 'Lo que pasa en el mercado'},
    },
    {
      id: 'c6-01',
      narracion:
        'Primer efecto: los precios. Si baja el dinero de su valor legal, escribe, suben todas las mercaderías sin remedio, en la misma proporción en que se rebajó la moneda. Lo había visto en Francia: cuando allí se rebajaban los sueldos, los reales castellanos subían de valor. Es la intuición que medio siglo antes había formulado Azpilcueta en Salamanca, y que hoy llamamos teoría cuantitativa del dinero.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: BAE, localizador: 'cap. IV', original: 'si baja el dinero del valor legal, suben todas las mercadurías sin remedio, á la misma proporción que abajaron la moneda, y todo se sale á una cuenta', traduccion: 'si el dinero baja de su valor legal, suben sin remedio todas las mercancías, en la misma proporción en que se rebajó la moneda, y todo viene a ser la misma cuenta', etiquetaTrad: MOD, ref: 'MA-T-IV'},
      claims: ['M-MA-08'],
    },
    {
      id: 'c6-02',
      narracion:
        'Y lo ilustra con una imagen que cualquiera entiende: ¿podría el príncipe conseguir que el paño basto se vendiera como terciopelo? No, por mucho que lo pretendiera. Lo mismo ocurre con la mala moneda. Un decreto puede cambiar el nombre de las cosas, pero no lo que valen para quien las compra.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: BAE, localizador: 'cap. IV', original: '¿podría el príncipe salir con que el sayal se vendiese por terciopelo, el veintedoceno por brocado? No por cierto, por mas que lo pretendiese', traduccion: '¿podría el príncipe conseguir que el paño basto se vendiera como terciopelo, o un tejido corriente como brocado? Desde luego que no, por más que lo pretendiera', etiquetaTrad: MOD, ref: 'MA-T-IV'},
      claims: ['M-MA-08'],
    },
    {
      id: 'c6-03',
      narracion:
        'Segundo efecto: la buena moneda desaparece. El vellón, cuando es mucho, destierra la plata y la hunde, porque el rey cobra sus rentas en plata y paga a sus acreedores en vellón, y todos prefieren gastar el vellón y guardar la plata. Es lo que siglos más tarde se llamará ley de Gresham: la mala moneda expulsa a la buena.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: BAE, localizador: 'cap. IX', original: 'el vellón cuando es mucho destierra la plata y la hunde', traduccion: 'el vellón, cuando es mucho, destierra la plata y la hace desaparecer', etiquetaTrad: MOD, ref: 'MA-T-IX'},
      claims: ['M-MA-09'],
    },
    {
      id: 'c6-04',
      narracion:
        'Tercer efecto: la tentación de fijar los precios por decreto. Mariana recuerda que cuando Alfonso décimo alteró la moneda y los precios se dispararon, puso tasa en todo lo que se vendía, remedio que empeoró la llaga y no se pudo mantener, porque nadie quería vender. Un economista austriaco lo firmaría: si el precio legal queda por debajo del que fija la estimación común, la mercancía desaparece del mercado.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: BAE, localizador: 'cap. X', original: 'puso tasa en todo lo que se vendía, remedio que empeoró la llaga y no se pudo llevar adelante, porque nadie quería vender y fué fuerza alzar la tasa', traduccion: 'fijó un precio máximo para todo lo que se vendía, remedio que empeoró la herida y no pudo mantenerse, porque nadie quería vender y hubo que levantar la tasa', etiquetaTrad: MOD, ref: 'MA-T-X', cotejo: ['puso tasa en todo lo que se vendía, remedio', 'que empeoró la llaga y no se pudo llevar adelante', 'que nadie quería vender y fué fuerza alzar la tasa']},
      claims: ['M-MA-10'],
    },
    {
      id: 'c6-05',
      narracion:
        'Pero aquí hay que ser honrado con el texto, porque Mariana no es un liberal de manual. En De rege defiende que la tasa del trigo, que se usaba en España en tiempos de escasez, no se aplique a los labradores pobres que trabajan tierras arrendadas, sino a los grandes propietarios. Y que no sea general ni para siempre, sino ajustada cada año y en cada ciudad según la abundancia de grano. No rechaza el control de precios: quiere hacerlo prudente y que no recaiga sobre el débil.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: REY, localizador: 'pasaje sobre la abundancia de granos (libro no identificado en el texto escaneado)', original: 'Seria empero preciso que esta ley no fuese general ni para todos los tiempos ni para todo el reino […] antes bien se la modificase cada año y en cada ciudad, acomodando la tasación á la mayor abundancia de granos', traduccion: 'Sería preciso, sin embargo, que esta ley no fuera general, ni para siempre, ni para todo el reino […], sino que se modificara cada año y en cada ciudad, ajustando la tasa a la abundancia de grano', etiquetaTrad: MOD, ref: 'MA-R-III', nota: 'Traducción castellana del siglo XIX del original latino.'},
      claims: ['M-MA-12'],
    },
  ],
};

export const cap7: Capitulo = {
  id: 'cap7',
  numero: 'VIII',
  titulo: 'Los remedios: gastar menos',
  segmentos: [
    {
      id: 'c7-00',
      narracion: 'Si no se debe tocar la moneda, ¿de dónde saca el rey el dinero? Mariana dedica el último capítulo a responder.',
      visual: {k: 'capitulo', numero: 'VIII', titulo: 'Los remedios', subtitulo: 'Gastar menos y administrar mejor'},
    },
    {
      id: 'c7-01',
      narracion:
        'Su primera receta es recortar el gasto de la Corte, y en especial las mercedes, los premios y pensiones con que el rey compraba lealtades. No pide un rey mísero; recuerda que ningún reino tiene tantos premios públicos, encomiendas, pensiones y oficios, y que repartidos con orden bastarían. Y avisa de que las mercedes excesivas ni siquiera compran fidelidad, porque los hombres se mueven más por la esperanza que por el agradecimiento.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: BAE, localizador: 'cap. XIII', original: 'que el Rey, nuestro señor, se acortase en las mercedes; yo no soy de parecer que el rey se muestre miserable ni que deje de remunerar á sus vasallos y sus servicios', traduccion: 'que el rey, nuestro señor, se moderase en las mercedes; no soy de la opinión de que el rey se muestre mezquino ni deje de remunerar a sus vasallos y sus servicios', etiquetaTrad: MOD, ref: 'MA-T-XIII'},
      claims: ['M-MA-13'],
    },
    {
      id: 'c7-02',
      narracion:
        'La segunda, que la hacienda real se administre bien y fielmente. Escribe que, tal como iban las cosas, se tenía por cierto que de cada escudo recaudado no llegaba al rey ni medio, porque pasaba por muchas manos y en cada una se quedaba algo. Un economista de la escuela de la elección pública hablaría de costes de agencia y de captura burocrática.',
      visual: {k: 'calculo', titulo: 'El escudo que se pierde por el camino', filas: [
        {concepto: 'Recaudado al vasallo', valor: '1 escudo'},
        {concepto: 'Llega al rey, según Mariana', valor: '< ½ escudo', destacado: true},
        {concepto: 'Se queda «en cada parte»', valor: '> ½ escudo'},
      ], nota: '«se tiene por cierto que de un escudo no llega á poder del rey medio; como pasa por muchas manos, en cada parte deja algo» (Tratado, cap. XIII). Estimación de Mariana, no medición.'},
      claims: ['M-MA-13'],
    },
    {
      id: 'c7-03',
      narracion:
        'La tercera sorprenderá a quien le busque un libertario: gravar las mercaderías de lujo, brocados, sedas, especias y azúcares, que usan sobre todo los ricos, y los tapices y telas que vienen de fuera. Mariana prefiere un impuesto selectivo, visible y aprobado por las Cortes a un impuesto oculto en la moneda que pagan todos, y sobre todo los pobres.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: BAE, localizador: 'cap. XIII', original: 'La sexta traza seria cargar las mercadurías curiosas, como brocados, sedas, especias, azúcares y lo demás, y de que por la mayor parte usan los ricos', traduccion: 'El sexto remedio sería gravar las mercancías de lujo, como brocados, sedas, especias, azúcares y demás, que usan sobre todo los ricos', etiquetaTrad: MOD, ref: 'MA-T-XIII'},
      claims: ['M-MA-14'],
    },
    {
      id: 'c7-04',
      narracion:
        'Aquí la comparación con la escuela austriaca se tensa. Un austriaco aplaudiría el recorte del gasto y la crítica a la administración, pero vería con recelo un impuesto sobre el lujo y aranceles a los tejidos extranjeros. Para Mariana, el criterio no es la eficiencia del mercado, sino la justicia del tributo y la carga sobre el pobre.',
      visual: {k: 'distincion', titulo: 'Coincidencias y desacuerdos', izquierda: 'Un austriaco aplaudiría', derecha: 'Un austriaco recelaría', pares: [
        ['Recortar el gasto y las mercedes', 'Gravar el lujo'],
        ['Denunciar las pérdidas de la administración', 'Cargar los tejidos importados'],
        ['No tocar la moneda', 'Tasa del trigo «prudente»'],
      ]},
      claims: ['M-AR-01'],
    },
  ],
};

export const cap8: Capitulo = {
  id: 'cap8',
  numero: 'IX',
  titulo: 'El ciego que guía al que ve',
  segmentos: [
    {
      id: 'c8-00',
      narracion: 'Hay un texto de Mariana que no trata de economía y que, sin embargo, es el que más se cita al compararle con la escuela austriaca.',
      visual: {k: 'capitulo', numero: 'IX', titulo: 'El ciego que guía al que ve', subtitulo: 'Discurso de las enfermedades de la Compañía'},
    },
    {
      id: 'c8-01',
      narracion:
        'En el Discurso de las enfermedades de la Compañía critica que su orden se gobierne desde Roma con todo el poder concentrado en una cabeza. Y escribe: ¿cómo puede ir bien enderezado un gobierno de cosas particulares sin noticia de todo y de todos? Por fuerza se caerá en errores muchos y graves. Y más adelante, que el que manda, que es uno, prevalece contra toda la comunidad, que forzosamente sabe más; y que es gran desatino que el ciego quiera guiar al que ve.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: ENF, localizador: 'sobre el gobierno de la orden', original: '¿cómo puede ir bien enderezado el gobierno particular sin noticia de todo y de todos? Forzoso es se caiga en yerros muchos y graves […] Que es gran desatino que el ciego quiera guiar al que ve', traduccion: '¿cómo puede ir bien encaminado el gobierno de lo particular sin conocimiento de todo y de todos? Por fuerza se caerá en errores muchos y graves […] Es gran desatino que el ciego quiera guiar al que ve', etiquetaTrad: MOD, ref: 'MA-E'},
      claims: ['M-MA-15'],
    },
    {
      id: 'c8-02',
      narracion:
        'Ahora escuchad a Hayek en mil novecientos cuarenta y cinco: el conocimiento de las circunstancias que debemos utilizar nunca existe de forma concentrada o integrada, sino solo como fragmentos dispersos, incompletos y a menudo contradictorios, que poseen los distintos individuos. Es el argumento austriaco contra la planificación central.',
      visual: {k: 'papel', autor: 'Friedrich A. Hayek', obra: '«The Use of Knowledge in Society», American Economic Review 35(4), 1945', localizador: 'sección I', original: 'the knowledge of the circumstances of which we must make use never exists in concentrated or integrated form, but solely as the dispersed bits of incomplete and frequently contradictory knowledge which all the separate individuals possess', traduccion: 'el conocimiento de las circunstancias que debemos utilizar nunca existe en forma concentrada o integrada, sino solo como fragmentos dispersos de conocimiento incompleto y a menudo contradictorio que poseen los distintos individuos', ref: 'HAYEK-UKS'},
      claims: ['M-AU-06'],
    },
    {
      id: 'c8-03',
      narracion:
        'El parecido es real, pero cuidado con el salto. Mariana habla del gobierno de una orden religiosa de unos miles de jesuitas, no de los precios ni de una economía nacional, y su remedio es moderar y descentralizar la autoridad dentro de la orden. Lo que comparte con Hayek es una intuición epistemológica: quien está lejos de los hechos sabe menos que quienes los viven, y concentrar las decisiones en él multiplica los errores. Es una semejanza conceptual, no una teoría económica de Mariana.',
      visual: {k: 'veredicto', titulo: '¿Mariana anticipó a Hayek?', items: [
        {texto: 'Intuición común: el centro sabe menos que la periferia', estado: 'concedido'},
        {texto: 'Mariana formuló el problema del cálculo económico', estado: 'rechazado'},
        {texto: 'Semejanza conceptual, no influencia documentada', estado: 'concedido'},
      ]},
      claims: ['M-AR-02'],
    },
  ],
};

export const cap9: Capitulo = {
  id: 'cap9',
  numero: 'X',
  titulo: 'El tirano y los límites del poder',
  segmentos: [
    {
      id: 'c9-00',
      narracion: 'No se puede hablar de Mariana sin hablar de su doctrina más incendiaria.',
      visual: {k: 'capitulo', numero: 'X', titulo: 'El tirano y los límites del poder', subtitulo: 'De rege'},
    },
    {
      id: 'c9-01',
      narracion:
        'En De rege, Mariana se pregunta qué hacer si el rey se convierte en tirano: si desprecia las leyes, sustituye la razón por su capricho y grava a los pueblos con nuevos y mayores tributos. La tradición escolástica admitía resistir al tirano. Rothbard, en su historia del pensamiento económico, subraya lo que Mariana añade: incluye entre los signos de la tiranía imponer tributos sin el consentimiento del pueblo, y admite en casos extremos que un particular pueda darle muerte.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: REY, localizador: 'libro I', original: '¿y si se convierte el rey en tirano, si menospreciando las leyes sustituye á la razón su antojo? […] ¿Cómo se ha de evitar que no grave los pueblos con nuevos y mayores tributos', traduccion: '¿Y si el rey se convierte en tirano, si despreciando las leyes sustituye la razón por su capricho? […] ¿Cómo evitar que grave a los pueblos con nuevos y mayores tributos?', etiquetaTrad: MOD, ref: 'MA-R-I', nota: 'Traducción castellana del siglo XIX del original latino.'},
      claims: ['M-MA-16', 'M-AU-01'],
    },
    {
      id: 'c9-02',
      narracion:
        'Esa doctrina le costó cara a él y a su orden. Tras el asesinato de Enrique cuarto, el general de los jesuitas prohibió enseñar que fuera lícito matar a los tiranos. No hace falta compartirla para ver su núcleo, que reaparece en el pensamiento liberal posterior: el poder político es una delegación de la comunidad, y quien lo usa para expoliar a sus administrados pierde su legitimidad. Rothbard llega a decir que Mariana, más que Suárez, puede considerarse un antecesor de la teoría lockeana del consentimiento.',
      visual: {k: 'papel', autor: 'Murray N. Rothbard', obra: 'An Austrian Perspective on the History of Economic Thought, vol. I (1995)', localizador: 'cap. 4.7, «The learned extremist: Juan de Mariana»', original: 'It should already be clear that it was Mariana, rather than Suarez, who might be called the forebear of John Locke\'s theory of popular consent and the continuing superiority of the people to the government.', traduccion: 'Debería estar ya claro que fue Mariana, más que Suárez, quien podría ser llamado el precursor de la teoría de John Locke del consentimiento popular y de la superioridad permanente del pueblo sobre el gobierno.', ref: 'ROTH-1995'},
      claims: ['M-AU-01'],
    },
  ],
};

export const cap10: Capitulo = {
  id: 'cap10',
  numero: 'XI',
  titulo: '¿Protocapitalismo?',
  segmentos: [
    {
      id: 'c10-00',
      narracion: 'Llegamos a la pregunta del título. ¿Fue Mariana un germen del capitalismo?',
      visual: {k: 'capitulo', numero: 'XI', titulo: '¿Protocapitalismo?', subtitulo: 'Lo que Mariana defendía y lo que no'},
    },
    {
      id: 'c10-01',
      narracion:
        'Pongamos sobre la mesa lo que sí defendía: la propiedad de los particulares frente al rey; ningún tributo sin consentimiento; una moneda estable cuyo valor legal no se separe del real; la crítica de los monopolios estatales como impuestos encubiertos; la constatación de que fijar precios por debajo del mercado vacía las tiendas; la austeridad del gasto público; y la sospecha ante el poder concentrado que decide sin conocer.',
      visual: {k: 'puntos', estilo: 'tesis', titulo: 'Lo que Mariana defendía', puntos: ['Propiedad de los particulares frente al rey', 'Ningún tributo sin consentimiento', 'Moneda estable: valor legal = valor real', 'Monopolios del Estado = impuestos encubiertos', 'Las tasas por debajo del mercado vacían las tiendas', 'Austeridad del gasto de la Corte', 'Recelo del poder que decide sin conocer']},
      claims: ['M-AR-03'],
    },
    {
      id: 'c10-02',
      narracion:
        'Y ahora lo que no aparece en su obra: ninguna teoría del capital ni de la acumulación; ninguna defensa del beneficio empresarial como motor de la sociedad; ningún elogio del libre comercio; ninguna idea de que la búsqueda del interés propio produzca por sí sola el bien común. Al contrario: acepta tasas prudentes del trigo, grava el lujo, carga los tejidos importados y escribe como moralista, con el horizonte de la ley natural y del bien común.',
      visual: {k: 'puntos', titulo: 'Lo que no está en Mariana', puntos: ['Teoría del capital o de la acumulación', 'Elogio del beneficio empresarial', 'Defensa del libre comercio', 'Interés propio → bien común', 'Además: tasa prudente del trigo, impuesto al lujo, cargas a importaciones']},
      claims: ['M-AR-03'],
    },
    {
      id: 'c10-03',
      narracion:
        'Con el mismo protocolo que en otros vídeos de esta serie, clasifiquemos las relaciones. La de Mariana con la escuela austriaca es una semejanza conceptual en la moneda y en la crítica de la inflación, y una recepción documentada en Rothbard y Huerta de Soto. No hay influencia directa demostrada en Menger, Mises o Hayek: Mises no le cita en su Teoría del dinero y del crédito, ni Hayek en La desnacionalización del dinero. Con Locke y la tradición del consentimiento, la conexión es una tesis historiográfica, la de Rothbard, que merece discusión.',
      visual: {k: 'tabla', titulo: 'Protocolo de evidencia', columnas: ['Relación', 'Nivel'], filas: [
        ['Mariana ~ Mises: moneda sana y libertades', 'Semejanza conceptual'],
        ['Mariana ~ Hayek: inflación del gobierno; conocimiento disperso', 'Semejanza conceptual'],
        ['Mariana → Rothbard, Huerta de Soto', 'Recepción documentada (s. XX)'],
        ['Mariana → Locke: consentimiento', 'Hipótesis historiográfica (Rothbard)'],
        ['Mariana → Menger, Mises o Hayek', 'No documentada'],
      ]},
      claims: ['M-AU-07'],
    },    {
      id: 'c10-03b',
      narracion:
        '¿Y hoy? Sería tramposo ponerle a Mariana un carné de economista contemporáneo. Pero su criterio se puede aplicar. Hoy no hay un rey que acuñe calderilla, sino bancos centrales que actúan con un mandato legal y, en muchos países, con independencia del gobierno. Mariana preguntaría si ese poder responde ante quienes usan el dinero. Un austriaco como Hayek desconfiaría de cualquier monopolio de emisión; un economista convencional diría que la independencia y las metas de inflación son precisamente el límite que Mariana pedía. El texto de mil seiscientos nueve no zanja ese debate moderno, pero sí fija su pregunta.',
      visual: {k: 'distincion', titulo: 'La pregunta de Mariana hoy', izquierda: 'Lectura austriaca', derecha: 'Lectura convencional', pares: [
        ['El monopolio de emisión invita a abusar', 'La independencia del banco central limita al gobierno'],
        ['Competencia de monedas (Hayek)', 'Mandatos y metas de inflación'],
        ['Mariana: consentimiento y valor estable', 'Mariana: ley y rendición de cuentas'],
      ]},
      claims: ['M-AR-07'],
    },

    {
      id: 'c10-04',
      narracion:
        'Mi veredicto. Llamar a Mariana protocapitalista es un anacronismo: no defendía un sistema económico, sino un orden político justo. Pero es legítimo verlo como un germen de algo que las economías de mercado necesitan para funcionar: un poder sometido a la ley, una propiedad que el gobernante no puede confiscar a su arbitrio, impuestos consentidos y una moneda que no se envilece. No sembró el capitalismo. Sembró algunas de las instituciones sin las cuales el capitalismo degenera en el expolio que él denunció.',
      visual: {k: 'veredicto', titulo: 'Veredicto', items: [
        {texto: '«Protocapitalista»: anacronismo', estado: 'rechazado'},
        {texto: 'Germen institucional: Estado limitado, propiedad segura, moneda sana', estado: 'concedido'},
        {texto: 'Precursor de la escuela austriaca en teoría monetaria: convergencia, no genealogía', estado: 'concedido'},
      ]},
      claims: ['M-AR-04'],
    },
  ],
};

export const cierre: Capitulo = {
  id: 'cierre',
  numero: 'Fin',
  titulo: 'Cierre',
  segmentos: [
    {
      id: 'cf-01',
      narracion:
        'En su prólogo, Mariana explica por qué escribió a pesar del riesgo. Todo el reino, dice, clama y gime bajo la carga, viejos y mozos, ricos y pobres, y unos callan por miedo, otros por ambición y otros con la boca tapada con dones. Él quiso que se supiera que en el reino aún había quien volviera por la verdad.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: BAE, localizador: 'Prólogo al lector', original: 'ya que unos están impedidos de miedo, otros en hierros de sus pretensiones y ambición, y algunos con dones tapada la boca y trabada la lengua) que no falta en el reino y por los rincones quien vuelva por la verdad', traduccion: '(ya que unos están impedidos por el miedo, otros presos de sus pretensiones y ambición, y algunos tienen la boca tapada y la lengua trabada con regalos) que no falta en el reino, y por los rincones, quien vuelva por la verdad', etiquetaTrad: MOD, ref: 'MA-T-P'},
      claims: ['M-MA-17'],
    },
    {
      id: 'cf-02',
      narracion:
        'Cuatrocientos años después, la moneda ya no es de plata ni de cobre, y los reyes han dejado paso a bancos centrales con mandatos legales. Sus argumentos no se trasladan tal cual. Pero su pregunta sigue en pie: quién decide el valor del dinero que guardamos, y con qué permiso. Mariana respondió que nadie podía hacerlo sin el consentimiento de quienes lo usan. Esa respuesta le llevó a prisión. Y es la razón por la que todavía le leemos.',
      visual: {k: 'titulo'},
      claims: ['M-AR-04'],
    },
  ],
};
