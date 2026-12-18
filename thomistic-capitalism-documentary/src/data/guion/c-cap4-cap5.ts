import type {Capitulo} from '../types';

export const cap4: Capitulo = {
  id: 'cap4',
  numero: 'IV',
  titulo: 'Entre Aquino y Salamanca',
  estado: 'completo',
  segmentos: [
    {
      id: 'c4-00',
      narracion: 'Entre la Suma de teología y las aulas de Salamanca median casi tres siglos. Y no son siglos vacíos.',
      visual: {k: 'capitulo', numero: 'IV', titulo: 'Entre Aquino y Salamanca', subtitulo: 'Siglos XIII – XV'},
    },
    {
      id: 'c4-01',
      narracion:
        'No todos los protagonistas de esta transición son tomistas. Alberto Magno, maestro de Tomás, comentó la Ética de Aristóteles. Duns Escoto, franciscano, defendió que el mercader que transporta y conserva bienes presta un servicio a la república y merece una remuneración que cubra su trabajo, su diligencia y su riesgo. Gabriel Biel era nominalista. Agruparlos a todos bajo la etiqueta de tomismo sería un error.',
      visual: {k: 'tabla', titulo: 'Escuelas y órdenes', columnas: ['Autor', 'Orden / escuela', 'Aportación'], filas: [
        ['Alberto Magno', 'Dominico', 'Comentario a la Ética; necesidad y precio'],
        ['Pedro de Juan Olivi', 'Franciscano', 'Valor: virtuositas, raritas, complacibilitas'],
        ['Juan Duns Escoto', 'Franciscano (escotismo)', 'Servicio y riesgo del mercader'],
        ['Bernardino de Siena', 'Franciscano observante', 'Difunde y adapta a Olivi'],
        ['Antonino de Florencia', 'Dominico', 'Moral para una ciudad mercantil'],
        ['Conrado Summenhart', 'Clérigo secular, Tubinga', 'Tratado de contratos (1499)'],
        ['Gabriel Biel', 'Nominalista (via moderna)', 'Mercader, precio y contratos'],
      ]},
      claims: ['C-TRA-01', 'C-TRA-02'],
    },
    {
      id: 'c4-02',
      narracion:
        'La figura más original es Pedro de Juan Olivi, franciscano del sur de Francia, a finales del siglo trece. En su tratado sobre los contratos analiza el valor de los bienes a partir de tres factores: su capacidad de satisfacer necesidades, su escasez y la deseabilidad que despiertan en quienes los compran. Y habla del capital del mercader como algo que contiene una cierta razón seminal de ganancia.',
      visual: {k: 'anim', nombre: 'escasezUtilidad'},
      claims: ['C-TRA-03'],
    },
    {
      id: 'c4-03',
      narracion:
        'Un siglo y medio después, san Bernardino de Siena reprodujo en sus sermones buena parte del análisis de Olivi, sin citarlo, porque Olivi había sido condenado póstumamente. San Antonino de Florencia, arzobispo dominico de una ciudad de banqueros, aplicó la teología moral a los problemas concretos de la vida mercantil.',
      visual: {k: 'autor', nombre: 'Bernardino de Siena · Antonino de Florencia', fechas: 'siglo XV', rasgos: ['Sermones', 'Summa moralis'], motivo: 'libro'},
      claims: ['C-TRA-04'],
    },
    {
      id: 'c4-04',
      narracion:
        'Esta tradición resolvió un enigma que todavía desconcertaría a Adam Smith: ¿por qué el agua, indispensable para la vida, es casi gratuita, mientras un diamante, que no sirve para vivir, es carísimo? Porque el precio no mide la importancia de un bien en abstracto, sino la estimación de una cantidad concreta en circunstancias concretas. El agua abunda; el diamante escasea. Y el trigo, en tiempo de hambre, se encarece aunque siga siendo el mismo trigo.',
      visual: {k: 'anim', nombre: 'ofertaDemanda'},
      claims: ['C-TRA-05', 'C-ANA-04'],
    },
    {
      id: 'c4-05',
      narracion:
        'Y aquí debemos introducir una distinción fundamental. Ya san Agustín observaba que, según el orden de la naturaleza, un ratón vivo está por encima de un pan, porque tiene vida; y, sin embargo, todos preferimos tener pan en casa antes que ratones. El valor económico de intercambio no es la dignidad ontológica de una realidad, ni su valor moral.',
      visual: {k: 'anim', nombre: 'valorOntologico'},
      claims: ['C-TRA-06'],
    },
    {
      id: 'c4-06',
      narracion:
        'Por eso la valoración económica subjetiva no implica relativismo metafísico ni moral. Que un diamante cueste más que un vaso de agua no significa que el diamante sea más que el agua, ni que el bien y el mal dependan de las preferencias. Significa sólo que los precios responden a estimaciones humanas en circunstancias concretas.',
      visual: {k: 'distincion', titulo: 'Dos órdenes de valor', izquierda: 'Orden del ser y del bien', derecha: 'Orden de la estimación económica', pares: [
        ['Objetivo, jerárquico', 'Circunstancial, cambiante'],
        ['La persona vale por sí', 'El bien vale para alguien, aquí y ahora'],
        ['No se negocia', 'Se negocia en el mercado'],
      ]},
      claims: ['C-ARG-05'],
    },
  ],
};

export const cap5: Capitulo = {
  id: 'cap5',
  numero: 'V',
  titulo: 'La Escuela de Salamanca',
  estado: 'completo',
  segmentos: [
    {
      id: 'c5-00',
      narracion: 'Siglo dieciséis. El mundo se ensancha y la teología moral tiene que responder a preguntas que nadie se había hecho.',
      visual: {k: 'capitulo', numero: 'V', titulo: 'La Escuela de Salamanca', subtitulo: 'Teología moral ante un mundo nuevo'},
    },
    {
      id: 'c5-01',
      narracion:
        'La plata de Potosí y de Zacatecas entra por Sevilla. Los precios suben en toda Castilla. Las ferias de Medina del Campo concentran pagos y letras de cambio. Los mercaderes firman contratos entre continentes, aseguran cargamentos y cambian monedas de distinto valor. Los confesores necesitan saber qué es justo y qué no.',
      visual: {k: 'mapa'},
      claims: ['C-SAL-02'],
    },
    {
      id: 'c5-02',
      narracion:
        'La llamada Escuela de Salamanca no es una escuela económica homogénea. Es una tradición de teólogos y juristas, dominicos primero y jesuitas después, que renovaron la teología comentando la Suma de santo Tomás en lugar de las Sentencias de Pedro Lombardo. Discrepaban entre sí, y algunos de los autores asociados a ella nunca enseñaron en Salamanca.',
      visual: {k: 'autor', nombre: 'Universidad de Salamanca', fechas: 'siglo XVI', rasgos: ['Comentarios a la Suma', 'Dominicos y jesuitas'], motivo: 'edificio'},
      claims: ['C-SAL-03'],
    },
    {
      id: 'c5-03',
      narracion:
        'Francisco de Vitoria inaugura la tradición. En su relección sobre los indios, de 1539, sostiene que los pueblos de América eran verdaderos dueños de sus bienes antes de la llegada de los españoles, y rechaza varios títulos de conquista. Propone un derecho natural de sociedad y comunicación entre los pueblos, que incluye el comercio. Pero ese mismo derecho podía invocarse para justificar la intervención armada si se impedía. Vitoria limita la conquista; no la impugna por completo.',
      visual: {k: 'autor', nombre: 'Francisco de Vitoria', fechas: 'c. 1483 – 1546', rasgos: ['Relectio de Indis (1539)', 'De potestate civili (1528)'], motivo: 'retrato'},
      claims: ['C-VIT-01', 'C-VIT-02'],
    },
    {
      id: 'c5-04',
      narracion:
        'Domingo de Soto, en su tratado De la justicia y el derecho, sistematiza la justicia conmutativa: la propiedad, los contratos, el precio. Cuando no hay tasa legal, el precio justo es el que fija la estimación común del mercado, sin fraude ni coacción. Y al estudiar los cambios observa que el dinero vale más donde escasea.',
      visual: {k: 'autor', nombre: 'Domingo de Soto', fechas: '1494 – 1560', rasgos: ['De iustitia et iure (1553-54)', 'Dominico'], motivo: 'retrato'},
      claims: ['C-SOT-01'],
    },
    {
      id: 'c5-05',
      narracion:
        'Martín de Azpilcueta, el doctor Navarro, publica en 1556 su Comentario resolutorio de cambios. Allí escribe que en las tierras donde hay gran falta de dinero, todas las demás cosas vendibles, y aun el trabajo de los hombres, se dan por menos dinero que donde hay abundancia de él. Lo comprueba comparando la Francia con poca plata y la España inundada por la de América.',
      visual: {k: 'cita', fuente: 'Azpilcueta, Comentario resolutorio de cambios (1556), cap. 12, n. 51 · apud Grice-Hutchinson (1952)', latin: 'en las tierras do ay gran falta de dinero, todas las otras cosas vendibles, y aun las manos y trabajos de los hombres se dan por menos dinero que donde ay abundancia del', traduccion: 'Castellano del siglo XVI: donde falta el dinero, las mercancías y el trabajo valen menos dinero que donde abunda.', ref: 'AZPILCUETA-CAMBIOS'},
      claims: ['C-AZP-01'],
    },
    {
      id: 'c5-06',
      narracion:
        'Si la cantidad de dinero aumenta mientras los bienes disponibles y las demás condiciones permanecen iguales, cada unidad de dinero compra menos. Es un antecedente de la teoría cuantitativa del dinero. No es idéntica a sus versiones modernas, que incorporan velocidad de circulación, expectativas y crédito, pero apunta al mismo mecanismo.',
      visual: {k: 'anim', nombre: 'abundanciaMonetaria'},
      claims: ['C-AZP-02'],
    },
    {
      id: 'c5-07',
      narracion:
        'Diego de Covarrubias, jurista y obispo de Segovia, formula la intuición con una claridad notable. Según la tradición historiográfica que arranca con Grice-Hutchinson, escribe que el valor de una cosa no depende de su naturaleza esencial, sino de la estimación de los hombres, aunque esa estimación sea insensata; y que en las Indias el trigo vale más que en España porque allí se estima más, aunque sea el mismo trigo.',
      visual: {k: 'cita', fuente: 'Covarrubias, Variarum resolutionum, lib. II, cap. 3, n. 4 · apud Grice-Hutchinson (1952)', traduccion: 'El valor de una cosa no depende de su naturaleza esencial, sino de la estimación de los hombres, aunque esa estimación sea insensata.', ref: 'COVARRUBIAS-VARIARUM'},
      claims: ['C-COV-01'],
    },
    {
      id: 'c5-08',
      narracion:
        'Atención al alcance de esta frase. Habla del valor de intercambio, no del valor moral ni de la dignidad de las cosas. Es un antecedente de la teoría subjetiva del valor que desarrollarán Menger y la escuela austriaca, pero no una formulación del marginalismo, que requiere el análisis de unidades sucesivas de un bien.',
      visual: {k: 'puntos', estilo: 'tesis', titulo: 'Covarrubias: lo que dice y lo que no', puntos: ['Sí: el valor de cambio depende de la estimación humana', 'No: el bien moral depende de la estimación', 'No todavía: utilidad marginal']},
      claims: ['C-COV-01', 'C-ARG-05'],
    },
    {
      id: 'c5-09',
      narracion:
        'Tomás de Mercado, dominico que conoció de cerca el comercio de Sevilla y de Nueva España, escribe en castellano para los propios mercaderes. En su Suma de tratos y contratos explica que los precios suben y bajan con la abundancia o falta de mercancías, de compradores, de vendedores y de dinero. Pero es también un crítico severo de los cambistas y de los abusos que observa.',
      visual: {k: 'anim', nombre: 'feria'},
      claims: ['C-MER-01'],
    },
    {
      id: 'c5-10',
      narracion:
        'Luis de Molina, jesuita, lleva el análisis más lejos. El precio justo natural, sostiene, no se deduce de los costes del vendedor ni del trabajo incorporado, sino de la estimación común, que varía con la abundancia, el número de compradores y vendedores, la cantidad de dinero y las circunstancias. Un precio puede ser justo aunque el comerciante pierda, e injusto aunque gane, si hay fraude o monopolio.',
      visual: {k: 'autor', nombre: 'Luis de Molina', fechas: '1535 – 1600', rasgos: ['De iustitia et iure (1593-1609)', 'Jesuita'], motivo: 'retrato'},
      claims: ['C-MOL-01'],
    },
    {
      id: 'c5-11',
      narracion:
        'Molina no es un marginalista del siglo diecinueve. No tiene curvas de oferta y demanda ni un concepto de utilidad marginal. Pero su rechazo de una teoría del valor-coste y su atención a la estimación común lo sitúan en una línea que historiadores como Schumpeter y Grice-Hutchinson han considerado decisiva.',
      visual: {k: 'puntos', titulo: 'Molina y los modernos', puntos: ['Estimación común, no coste de producción', 'Competencia y número de agentes', 'Sin utilidad marginal ni curvas: herramientas posteriores']},
      claims: ['C-MOL-01', 'C-HIS-01'],
    },
    {
      id: 'c5-12',
      narracion:
        'Juan de Mariana, jesuita de Talavera, publica en 1609 su tratado sobre la alteración de la moneda. El rey, argumenta, no es dueño de los bienes de sus súbditos. Rebajar el contenido de plata de la moneda, como se hacía con el vellón, equivale a un impuesto encubierto y, como todo tributo, requiere el consentimiento del reino. El libro le costó un proceso y meses de reclusión.',
      visual: {k: 'anim', nombre: 'mariana'},
      claims: ['C-MAR-01', 'C-MAR-02'],
    },
    {
      id: 'c5-13',
      narracion:
        'Es tentador leer a Mariana como un crítico de la política monetaria contemporánea. Hay semejanzas: la inflación como transferencia oculta de riqueza, la exigencia de límites al poder. Pero Mariana razona sobre monedas metálicas y sobre un rey que las acuña; los bancos centrales y el dinero fiduciario plantean preguntas distintas. Su argumento ilumina, no dicta.',
      visual: {k: 'distincion', titulo: 'Semejanzas y diferencias', izquierda: 'Mariana (1609)', derecha: 'Debate contemporáneo', pares: [
        ['Moneda metálica envilecida', 'Dinero fiduciario'],
        ['El rey acuña y se beneficia', 'Bancos centrales con mandato legal'],
        ['Tributo sin consentimiento', 'Inflación como impuesto implícito (debatido)'],
      ]},
      claims: ['C-MAR-03'],
    },
    {
      id: 'c5-14',
      narracion:
        'Francisco Suárez, jesuita granadino, desarrolla en De legibus una teoría de la ley y del poder: la autoridad política reside inmediatamente en la comunidad y se transfiere al gobernante. Suárez construye una metafísica propia que no coincide con el tomismo estricto, y su influencia sobre el pensamiento jurídico moderno es amplia.',
      visual: {k: 'autor', nombre: 'Francisco Suárez', fechas: '1548 – 1617', rasgos: ['De legibus (1612)', 'Jesuita'], motivo: 'retrato'},
      claims: ['C-SUA-01'],
    },
    {
      id: 'c5-15',
      narracion:
        'La tradición se extiende fuera de España. Leonardo Lessius, jesuita flamenco en Lovaina, observa la bolsa de Amberes y analiza seguros, cambios y títulos de compensación por la ganancia perdida y el riesgo asumido. No pertenece a la Universidad de Salamanca, pero sí a la escolástica tardía que la prolonga.',
      visual: {k: 'anim', nombre: 'riesgo'},
      claims: ['C-LES-01'],
    },
    {
      id: 'c5-16',
      narracion:
        'Y Juan de Lugo, cardenal jesuita, insiste en la complejidad de la formación de los precios y en los límites del conocimiento humano sobre el precio exacto. A Lugo se atribuye a menudo la frase de que el precio justo matemático sólo lo conoce Dios. No la mostraremos como cita hasta haber cotejado su texto y su contexto. Pero la idea que expresa, la dispersión del conocimiento económico, reaparecerá siglos más tarde.',
      visual: {k: 'puntos', titulo: 'Juan de Lugo (1583 – 1660)', puntos: ['Disputationes de iustitia et iure (1642)', 'Complejidad de la estimación', 'Cita atribuida: NO verificada · no se muestra']},
      claims: ['C-LUG-01'],
    },
  ],
};
