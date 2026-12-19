import type {Capitulo} from '../types';

const BAE = 'Tratado y discurso sobre la moneda de vellón (1609), trad. castellana del propio Mariana; ed. BAE t. 31, Madrid, 1854';
const MOD = 'EN CASTELLANO ACTUAL';

export const apertura: Capitulo = {
  id: 'apertura',
  numero: '0',
  titulo: 'Un folleto peligroso',
  segmentos: [
    {
      id: 'ap-01',
      narracion:
        'Madrid, mil seiscientos nueve. Un jesuita de setenta y tres años es procesado por un delito de lesa majestad. No ha conspirado contra nadie. Ha escrito un tratado sobre monedas de cobre.',
      visual: {k: 'moneda', leyenda: 'Recreación ilustrativa · moneda de vellón'},
      claims: ['M-BI-04'],
    },
    {
      id: 'ap-02',
      narracion:
        'En él compara al rey que rebaja la moneda con quien saca sangre a un cuerpo: hágalo de golpe o poco a poco, el cuerpo se debilita. Y concluye que el príncipe no puede sacar hacienda sin daño de sus vasallos, porque donde uno gana, otro pierde.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: BAE, localizador: 'cap. III', original: 'como á un cuerpo no le pueden sacar sangre, sea á pausas, sea como quisieren, sin que se enflaquezca ó reciba daño, asi el príncipe, por mas que se desvele, no puede sacar hacienda ni interés sin daño de sus vasallos', traduccion: 'como a un cuerpo no le pueden sacar sangre, sea a pausas o como quieran, sin que se debilite o reciba daño, así el príncipe, por más que se desvele, no puede sacar hacienda ni provecho sin daño de sus vasallos', etiquetaTrad: MOD, ref: 'MA-T-III'},
      claims: ['M-MA-05'],
    },
    {
      id: 'ap-03',
      narracion:
        'Ese hombre es Juan de Mariana. Cuatro siglos después, economistas de la escuela austriaca le citan como un precursor. ¿Lo era? ¿Defendía algo parecido al capitalismo, o le estamos leyendo con gafas modernas?',
      visual: {k: 'titulo'},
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
      visual: {k: 'capitulo', numero: 'I', titulo: 'Vida y obra', subtitulo: '1536 – 1624'},
    },
    {
      id: 'c1-01',
      narracion:
        'Juan de Mariana nace en mil quinientos treinta y seis en tierras de Toledo. Estudia en la Universidad de Alcalá y en mil quinientos cincuenta y cuatro entra en la recién fundada Compañía de Jesús. Su talento le lleva pronto fuera de España: enseña teología en el colegio jesuita de Roma, después en Sicilia y, con poco más de treinta años, en la Universidad de París. En total, trece años de docencia, entre mil quinientos sesenta y uno y mil quinientos setenta y cuatro.',
      visual: {k: 'linea', titulo: 'Formación y docencia', hitos: [
        {anio: '1536', texto: 'Nace en tierras de Toledo'},
        {anio: '1553', texto: 'Estudiante en Alcalá'},
        {anio: '1554', texto: 'Ingresa en la Compañía de Jesús'},
        {anio: '1561', texto: 'Profesor en Roma'},
        {anio: 'década de 1560', texto: 'Sicilia'},
        {anio: '1569-1574', texto: 'Universidad de París'},
      ]},
      claims: ['M-BI-01'],
    },
    {
      id: 'c1-02',
      narracion:
        'Su salud le obliga a volver y se instala en Toledo, donde vivirá medio siglo más. No es un retiro: los poderosos le consultan y él escribe sin descanso. Firma una monumental Historia de España, primero en latín y después en castellano, que durante siglos se leyó como un modelo de prosa. En mil quinientos noventa y nueve publica De rege, Sobre el rey y la institución real, dedicado al joven Felipe tercero.',
      visual: {k: 'autor', nombre: 'Juan de Mariana', fechas: '1536 – 1624', rasgos: ['Historia de España (latín y castellano)', 'De rege et regis institutione (1599)', 'De monetae mutatione (1609)', 'Discurso de las enfermedades de la Compañía'], motivo: 'retrato'},
      claims: ['M-BI-02'],
    },
    {
      id: 'c1-03',
      narracion:
        'En mil seiscientos nueve aparece en Colonia una colección de siete tratados suyos. Uno trata de la alteración de la moneda, y él mismo lo traduce al castellano. Le cuesta el proceso con el que empezaba este vídeo y una reclusión de meses: Rothbard habla de cuatro; otras biografías la alargan. El rey manda recoger los ejemplares y, más tarde, la Inquisición los expurga. Al año siguiente, tras el asesinato de Enrique cuarto de Francia, el Parlamento de París hace quemar De rege por su doctrina sobre el tiranicidio.',
      visual: {k: 'linea', titulo: 'La tormenta', hitos: [
        {anio: '1599', texto: 'De rege'},
        {anio: '1609', texto: 'Septem tractatus (Colonia): De monetae mutatione'},
        {anio: '1609', texto: 'Proceso por lesa majestad'},
        {anio: '1610', texto: 'De rege quemado en París'},
        {anio: '1624', texto: 'Muere en Toledo'},
      ]},
      claims: ['M-BI-03', 'M-BI-04'],
    },
    {
      id: 'c1-04',
      narracion:
        'Murió en Toledo en mil seiscientos veinticuatro, con cerca de noventa años. Dejó además un escrito durísimo sobre el gobierno de su propia orden, el Discurso de las enfermedades de la Compañía. En mil ochocientos cincuenta y cuatro, la Biblioteca de Autores Españoles reunió sus obras con un prólogo de Pi y Margall que se preguntaba quién era ese hombre que, sin más armas que la pluma, se atrevía a desafiar a la Inquisición y a los reyes. Esa es la edición que citaremos.',
      visual: {k: 'papel', autor: 'Francisco Pi y Margall', obra: 'Discurso preliminar a las Obras del padre Juan de Mariana, BAE t. 30, Madrid, 1854', localizador: 'primeras líneas', original: '¿Quién era Mariana? Quién era ese hombre, que sin mas armas que la pluma se atrevía á desafiar los dos mas formidables poderes de su siglo, la Inquisición y los reyes?', traduccion: '¿Quién era Mariana? ¿Quién era ese hombre que, sin más armas que la pluma, se atrevía a desafiar los dos poderes más formidables de su siglo, la Inquisición y los reyes?', etiquetaTrad: MOD, ref: 'PYM-1854'},
      claims: ['M-BI-05'],
    },
  ],
};

export const cap2: Capitulo = {
  id: 'cap2',
  numero: 'II',
  titulo: 'El negocio del vellón',
  segmentos: [
    {
      id: 'c2-00',
      narracion: 'Para entender el escándalo hay que entender una moneda humilde: el vellón.',
      visual: {k: 'capitulo', numero: 'II', titulo: 'El negocio del vellón', subtitulo: 'Castilla, principios del siglo XVII'},
    },
    {
      id: 'c2-01',
      narracion:
        'En Castilla circulaban monedas de oro, de plata y de vellón, la calderilla de la vida diaria, hecha de cobre con un poco de plata. Mariana explica que la que ahora se labra ya no lleva plata ninguna, y hace la cuenta. De un marco de cobre se acuñan doscientos ochenta maravedís. Labrarlo cuesta un real, treinta y cuatro maravedís, y el cobre cuarenta y seis. Total, ochenta. En cada marco, la Corona gana doscientos: de siete partes, cinco.',
      visual: {k: 'calculo', titulo: 'La cuenta de Mariana (cap. IV)', filas: [
        {concepto: 'Valor legal de un marco de cobre acuñado', valor: '280 mrs'},
        {concepto: 'Coste del cobre', valor: '46 mrs'},
        {concepto: 'Coste de labrarlo (un real)', valor: '34 mrs'},
        {concepto: 'Ganancia por marco: 280 − 80', valor: '200 mrs', destacado: true},
        {concepto: '200 / 280 = «de siete partes las cinco»', valor: '≈ 71 %'},
      ], nota: 'Cifras del propio Mariana, Tratado… cap. IV (BAE t. 31). 1 real = 34 maravedís.'},
      claims: ['M-MA-07'],
    },
    {
      id: 'c2-02',
      narracion:
        'Ese margen enorme es el corazón del problema. El valor que el rey estampa en la moneda se separa de lo que vale el metal que contiene. Y, añade Mariana, con una ganancia así la gente la falsificará por todas partes, porque esos dos valores acaban siempre ajustándose: nadie quiere dar por la moneda más de lo que vale en sí.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: BAE, localizador: 'cap. IV', original: 'de todas partes la gente la falseará alentada con tan grande ganancia; porque estos valores forzosamente con tiempo se ajustan, y nadie quiere dar por la moneda mas del valor intrínseco que tiene', traduccion: 'de todas partes la gente la falsificará, animada por tan grande ganancia, porque estos valores forzosamente se ajustan con el tiempo y nadie quiere dar por la moneda más de su valor intrínseco', etiquetaTrad: MOD, ref: 'MA-T-IV'},
      claims: ['M-MA-07'],
    },    {
      id: 'c2-02b',
      narracion:
        'Mariana no ridiculiza a sus adversarios: expone sus razones antes de contestarlas. Los defensores del arbitrio decían que con esta moneda el rey socorrería sus necesidades, pagaría sus deudas y quitaría los juros que le consumían sin hacer agravio a ninguna persona, y citaban precedentes, de los romanos a varios reyes de Castilla. Todo el tratado es la respuesta a esa última frase: sin hacer agravio a nadie.',
      visual: {k: 'debate', rotulo: 'El argumento de los arbitristas, según lo expone Mariana (cap. VII)', parrafos: ['El rey socorrerá sus necesidades', 'Pagará sus deudas y quitará los juros que le consumen', '«sin hacer agravio á ninguna persona»']},
      claims: ['M-MA-18'],
    },

    {
      id: 'c2-03',
      narracion:
        'Rothbard resume la operación así: Felipe tercero se libró de su deuda pública rebajando la moneda de cobre y multiplicó la cantidad de vellón en circulación. Para Mariana no era un tecnicismo financiero. Era una cuestión de justicia.',
      visual: {k: 'anim', nombre: 'mariana'},
      claims: ['M-AU-01'],
    },
  ],
};

export const cap2b: Capitulo = {
  id: 'cap2b',
  numero: 'III',
  titulo: 'Un escolástico, no un economista',
  segmentos: [
    {
      id: 'c2b-00',
      narracion: 'Antes de comparar a Mariana con economistas modernos, conviene situarlo en su propia tradición.',
      visual: {k: 'capitulo', numero: 'III', titulo: 'Un escolástico, no un economista', subtitulo: 'La herencia que Mariana recibe'},
    },
    {
      id: 'c2b-01',
      narracion:
        'Mariana es uno de los últimos escolásticos españoles. Es jesuita, pero no pertenece a la Escuela de Salamanca: se formó en Alcalá. Hereda, sin embargo, su manera de pensar. La economía no es para él una ciencia aparte, sino un capítulo de la justicia y del buen gobierno. Por eso su tratado sobre la moneda empieza preguntando de quién son los bienes, y no qué conviene a la hacienda real.',
      visual: {k: 'distincion', titulo: 'Dos maneras de pensar la moneda', izquierda: 'Escolástica (Mariana)', derecha: 'Economía moderna', pares: [
        ['Parte de la justicia y del buen gobierno', 'Ciencia autónoma de la acción o del intercambio'],
        ['Pregunta: ¿de quién son los bienes?', 'Pregunta: ¿qué efectos tiene?'],
        ['Fundamento: ley natural', 'Fundamento: teoría económica'],
      ]},
      claims: ['M-AU-01', 'M-AR-05'],
    },
    {
      id: 'c2b-02',
      narracion:
        'Y apoya su tesis en santo Tomás. Recuerda que el Aquinate aconseja en su tratado sobre el gobierno de los príncipes que no alteren fácilmente la moneda a su antojo. Es una tradición que viene de la Edad Media: en el siglo catorce, Nicolás Oresme ya había escrito un tratado contra la manipulación de la moneda, y medio siglo antes de Mariana, en Salamanca, Martín de Azpilcueta había mostrado que donde abunda el dinero suben los precios.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: 'Tratado y discurso sobre la moneda de vellón (1609), trad. castellana del propio Mariana; ed. BAE t. 31, Madrid, 1854', localizador: 'cap. V', original: 'aun santo Tomás, lib. ii De regim. princ., cap. 14, aconseja que los príncipes no fácilmente por su antojo alteren la moneda', traduccion: 'incluso santo Tomás, en De regimine principum, libro II, capítulo 14, aconseja que los príncipes no alteren fácilmente la moneda a su antojo', etiquetaTrad: 'EN CASTELLANO ACTUAL', ref: 'MA-T-V', nota: 'Los libros II-IV del De regimine principum se atribuyen hoy en su mayor parte a Tolomeo de Lucca, discípulo de santo Tomás.'},
      claims: ['M-MA-19', 'M-HI-01'],
    },
    {
      id: 'c2b-03',
      narracion:
        'Un detalle que el rigor obliga a añadir: los libros del De regimine principum que cita Mariana, del segundo en adelante, se atribuyen hoy en su mayor parte a Tolomeo de Lucca, discípulo de santo Tomás. Mariana los leía como obra del maestro, como era común en su tiempo. La doctrina, en cualquier caso, es tomista de escuela.',
      visual: {k: 'veredicto', titulo: 'La fuente tomista de Mariana', items: [
        {texto: 'Mariana cita De regimine principum, lib. II, cap. 14', estado: 'concedido'},
        {texto: 'Autoría de ese libro: Tolomeo de Lucca, según la crítica actual', estado: 'abierto'},
        {texto: 'Doctrina coherente con la tradición tomista', estado: 'concedido'},
      ]},
      claims: ['M-HI-02'],
    },
  ],
};

export const cap3: Capitulo = {
  id: 'cap3',
  numero: 'IV',
  titulo: 'El rey no es dueño',
  segmentos: [
    {
      id: 'c3-00',
      narracion: 'Todo el tratado descansa en una tesis de filosofía política. Y Mariana la pone en el primer capítulo.',
      visual: {k: 'capitulo', numero: 'IV', titulo: 'El rey no es dueño', subtitulo: 'Propiedad y consentimiento'},
    },
    {
      id: 'c3-01',
      narracion:
        'El primer capítulo pregunta si el rey es señor de los bienes particulares de sus vasallos. La respuesta es que no. El tirano, escribe, es el que todo lo atropella y todo lo tiene por suyo; el rey, en cambio, estrecha sus codicias dentro de los términos de la razón y de la justicia, y no tiene por suyos los bienes de sus súbditos.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: BAE, localizador: 'cap. I, «Si el rey es señor de los bienes particulares de sus vasallos»', original: 'El tirano es el que todo lo atropella y todo lo tiene por suyo; el rey estrecha sus codicias dentro de los términos de la razón y de la justicia, gobierna los particulares, y sus bienes no los tiene por suyos', traduccion: 'El tirano es el que todo lo atropella y todo lo tiene por suyo; el rey contiene sus codicias dentro de los límites de la razón y de la justicia, gobierna a los particulares y no tiene sus bienes por suyos', etiquetaTrad: MOD, ref: 'MA-T-I'},
      claims: ['M-MA-01'],
    },
    {
      id: 'c3-02',
      narracion:
        'De ahí se sigue el segundo capítulo: el rey no puede imponer tributos sin el consentimiento del pueblo. Es, dice, doctrina muy llana, saludable y cierta que no se pueden poner nuevos impuestos sin la voluntad de los que representan al pueblo, es decir, de las Cortes. Y en De rege recuerda que en España el rey no puede imponer tributos sin el consentimiento de los pueblos.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: BAE, localizador: 'cap. II', original: 'es doctrina muy llana, saludable y cierta que no se pueden poner nuevos pechos sin la voluntad de los que representan el pueblo', traduccion: 'es doctrina muy clara, saludable y cierta que no se pueden imponer nuevos tributos sin la voluntad de quienes representan al pueblo', etiquetaTrad: MOD, ref: 'MA-T-II'},
      claims: ['M-MA-02', 'M-MA-11'],
    },
    {
      id: 'c3-03',
      narracion:
        'Y ahora el paso decisivo. Si el príncipe no es señor, sino administrador de los bienes de los particulares, no puede tomarles parte de su hacienda por ningún camino, tampoco bajando la moneda, porque les dan por más lo que vale menos. Rebajar la moneda, imponer un tributo o crear un monopolio, dice Mariana, todo es uno: todo es quitar al pueblo sus bienes, por mucho que se disfrace.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: BAE, localizador: 'cap. III, «El rey no puede bajar la moneda de peso ó de ley sin la voluntad del pueblo»', original: 'si el príncipe no es señor, sino administrador de los bienes de particulares, ni por este camino ni por otro les podrá tomar parte de sus haciendas, como se hace todas las veces que se baja la moneda, pues les dan por mas lo que vale menos', traduccion: 'si el príncipe no es señor, sino administrador de los bienes de los particulares, ni por este camino ni por otro podrá tomarles parte de su hacienda, como se hace cada vez que se rebaja la moneda, pues les dan por más lo que vale menos', etiquetaTrad: MOD, ref: 'MA-T-III'},
      claims: ['M-MA-03'],
    },
    {
      id: 'c3-04',
      narracion:
        'Tres siglos después, Ludwig von Mises escribió algo que podría servir de comentario. La idea de la moneda sana, dice, se concibió como un instrumento para proteger las libertades civiles frente a las incursiones despóticas de los gobiernos, y pertenece a la misma clase que las constituciones y las declaraciones de derechos. Y añade que ese postulado surgió como respuesta a la práctica de los príncipes de rebajar la moneda.',
      visual: {k: 'papel', autor: 'Ludwig von Mises', obra: 'The Theory of Money and Credit (ed. inglesa de 1953)', localizador: 'parte IV, «The Principle of Sound Money»', original: 'it was devised as an instrument for the protection of civil liberties against despotic inroads on the part of governments. Ideologically it belongs in the same class with political constitutions and bills of rights. […] The postulate of sound money was first brought up as a response to the princely practice of debasing the coinage.', traduccion: 'se concibió como un instrumento para proteger las libertades civiles frente a las incursiones despóticas de los gobiernos. Ideológicamente pertenece a la misma clase que las constituciones políticas y las declaraciones de derechos. […] El postulado de la moneda sana surgió por primera vez como respuesta a la práctica principesca de rebajar la moneda.', ref: 'MISES-TMC'},
      claims: ['M-AU-02'],
    },
    {
      id: 'c3-05',
      narracion:
        'Hay que precisar el tipo de relación. Mises no cita a Mariana en ese libro. No es una influencia: es una convergencia. Dos pensadores, separados por tres siglos y por metafísicas muy distintas, llegan a la misma conclusión institucional: la moneda es una propiedad de quien la usa, y alterarla sin su consentimiento es una forma de despojo.',
      visual: {k: 'veredicto', titulo: 'Mariana y Mises: ¿qué tipo de relación?', items: [
        {texto: 'Misma conclusión: alterar la moneda despoja a sus usuarios', estado: 'concedido'},
        {texto: 'Influencia directa de Mariana en Mises', estado: 'rechazado'},
        {texto: 'Convergencia desde fundamentos distintos: ley natural frente a praxeología', estado: 'concedido'},
      ]},
      claims: ['M-AU-07'],
    },
  ],
};

export const cap4: Capitulo = {
  id: 'cap4',
  numero: 'V',
  titulo: 'Los dos valores de la moneda',
  segmentos: [
    {
      id: 'c4-00',
      narracion: 'El capítulo cuarto contiene el núcleo técnico del tratado.',
      visual: {k: 'capitulo', numero: 'V', titulo: 'Los dos valores de la moneda', subtitulo: 'Intrínseco y legal'},
    },
    {
      id: 'c4-01',
      narracion:
        'Dos valores tiene la moneda, escribe. Uno intrínseco y natural, según la calidad del metal y su peso, más el trabajo de acuñarla. Otro legal y extrínseco, el que el príncipe le pone por ley. Lo que siempre han procurado las repúblicas bien ordenadas es que esos dos valores vayan ajustados.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: BAE, localizador: 'cap. IV, «De los valores que tiene la moneda»', original: 'Dos valores tiene la moneda, el uno intrínseco natural, que será según la calidad del metal y según el peso que tiene […]; el segundo valor se puede llamar legal y extrínseco, que es el que el príncipe le pone por su ley', traduccion: 'La moneda tiene dos valores: uno intrínseco y natural, según la calidad del metal y su peso […]; el segundo puede llamarse legal y extrínseco, y es el que el príncipe le pone por su ley', etiquetaTrad: MOD, ref: 'MA-T-IV'},
      claims: ['M-MA-04'],
    },
    {
      id: 'c4-02',
      narracion:
        'Hay un matiz que conviene no esconder. Mariana no exige que el rey acuñe gratis: acepta que al valor del metal se añada el coste de acuñar y aun un poquito de ganancia por el señoreaje. Lo que rechaza es separar los dos valores. Y lanza una advertencia asombrosa: si eso fuera lícito, que hagan la moneda de cuero o de cartones.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: BAE, localizador: 'cap. IV', original: 'si es lícito apartar estos valores, lábrenla de cuero, lábrenla de cartones ó de plomo, como en ocasiones se hizo […] no seria muy injusto que por el señoraje quedase algún poquito de ganancia al príncipe', traduccion: 'si es lícito separar estos valores, que la hagan de cuero, de cartón o de plomo, como a veces se hizo […] no sería muy injusto que por el señoreaje le quedase al príncipe alguna pequeña ganancia', etiquetaTrad: MOD, ref: 'MA-T-IV'},
      claims: ['M-MA-04'],
    },    {
      id: 'c4-02b',
      narracion:
        'Mariana amplía el argumento a los pesos y las medidas. El peso, la medida y el dinero, escribe, son el fundamento sobre el que descansa toda la contratación y los nervios que la traban. Por eso critica que, por causa del impuesto de los millones, se alterara el azumbre, la medida del vino y del aceite: otra forma de cobrar sin decirlo, que siembra confusión en todo el comercio.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: 'Tratado y discurso sobre la moneda de vellón (1609), trad. castellana del propio Mariana; ed. BAE t. 31, Madrid, 1854', localizador: 'cap. V, «El fundamento de la contratación es la moneda, pesos y medidas»', original: 'el peso, medida y dinero son el fundamento sobre que estriba toda la contratación y los nervios con que ella toda se traba', traduccion: 'el peso, la medida y el dinero son el fundamento sobre el que descansa toda la contratación y los nervios con que toda ella se traba', etiquetaTrad: 'EN CASTELLANO ACTUAL', ref: 'MA-T-V'},
      claims: ['M-MA-20'],
    },

    {
      id: 'c4-03',
      narracion:
        'Moneda de cartón. Dicho en mil seiscientos nueve, suena a profecía del dinero fiduciario, cuyo valor ya no depende de ningún metal. Friedrich Hayek, en La desnacionalización del dinero, de mil novecientos setenta y seis, escribe que la historia es en gran medida una historia de inflación, y casi siempre de inflaciones provocadas por los gobiernos y en beneficio de los gobiernos. Y recuerda que, desde Roma hasta el siglo diecisiete, la historia de la moneda es la de una rebaja casi ininterrumpida de su contenido metálico.',
      visual: {k: 'papel', autor: 'Friedrich A. Hayek', obra: 'Denationalisation of Money (IEA, 1976; 2.ª ed. 1978)', localizador: 'sección «History is largely inflation engineered by government»', original: 'I do not think it an exaggeration to say that history is largely a history of inflation, and usually of inflations engineered by governments and for the gain of governments', traduccion: 'No creo exagerar si digo que la historia es en gran medida una historia de inflación, y normalmente de inflaciones provocadas por los gobiernos y en beneficio de los gobiernos', ref: 'HAYEK-DM'},
      claims: ['M-AU-03'],
    },
    {
      id: 'c4-04',
      narracion:
        'Pero las soluciones divergen, y la diferencia es instructiva. Mariana quiere que el rey respete el valor del metal y que cualquier alteración pase por las Cortes: un límite constitucional dentro de la moneda real. Hayek propone quitar a los Estados el monopolio de emitir dinero y dejar que monedas privadas compitan. Uno pone al poder bajo la ley y el consentimiento; el otro lo pone bajo la competencia.',
      visual: {k: 'distincion', titulo: 'Mismo diagnóstico, remedios distintos', izquierda: 'Mariana (1609)', derecha: 'Hayek (1976)', pares: [
        ['Moneda del rey, valor ajustado al metal', 'Fin del monopolio estatal de emisión'],
        ['Alterarla exige el consentimiento de las Cortes', 'Monedas privadas en competencia'],
        ['Fundamento: ley natural y propiedad', 'Fundamento: conocimiento disperso y competencia'],
      ]},
      claims: ['M-AU-04'],
    },
  ],
};

export const cap5: Capitulo = {
  id: 'cap5',
  numero: 'VI',
  titulo: 'El impuesto disfrazado',
  segmentos: [
    {
      id: 'c5-00',
      narracion: 'Si la rebaja de la moneda es un impuesto, Mariana tiene que explicar por qué se disfraza.',
      visual: {k: 'capitulo', numero: 'VI', titulo: 'El impuesto disfrazado', subtitulo: 'Moneda, monopolios y tributos'},
    },
    {
      id: 'c5-01',
      narracion:
        'Su ejemplo es luminoso. En Castilla se intentaba poner un impuesto sobre la harina y el reino se resistía. Pero si el rey se apoderara de todo el trigo, como ya hacía con la sal, podría venderlo más caro y sacar el mismo dinero, o más, sin llamarlo impuesto. Por eso, concluye, lo mismo es poner estancos que poner tributos, y unos y otros necesitan los mismos requisitos.',
      visual: {k: 'papel', autor: 'Juan de Mariana', obra: BAE, localizador: 'cap. II', original: 'solo pretendo probar que lo mismo es decir poner estanques que pechos y que son menester los mismos requisitos', traduccion: 'solo pretendo probar que lo mismo es poner estancos (monopolios) que tributos, y que hacen falta los mismos requisitos', etiquetaTrad: MOD, ref: 'MA-T-II'},
      claims: ['M-MA-06'],
    },
    {
      id: 'c5-02',
      narracion:
        'Tres instrumentos distintos, un mismo efecto: el tributo directo, el monopolio legal y la moneda envilecida. Los tres transfieren riqueza del vasallo a la Corona. La diferencia está en lo visible. El tributo se ve, y por eso exige Cortes. El monopolio y la moneda pasan inadvertidos, y por eso tientan más al gobernante.',
      visual: {k: 'tabla', titulo: 'Tres caminos hacia el mismo bolsillo', columnas: ['Instrumento', 'Cómo extrae riqueza', 'Visibilidad'], filas: [
        ['Tributo («pecho»)', 'Cobro directo', 'Alta: exige Cortes'],
        ['Monopolio («estanco»)', 'Precio por encima del mercado', 'Media'],
        ['Moneda envilecida', 'Se da por más lo que vale menos', 'Baja: «invenciones aparentes y doradas»'],
      ], nota: 'Síntesis de los caps. II-III del Tratado (BAE t. 31)'},
      claims: ['M-MA-03', 'M-MA-06'],
    },    {
      id: 'c5-02b',
      narracion:
        'Mariana señala también quién paga. El rey cobra sus rentas en plata y paga en vellón los juros, los criados y los ministros, de modo que se queda con la plata. Pierden los que reciben un ingreso fijo en la moneda envilecida: rentistas, asalariados, acreedores del rey. Es la idea, que Richard Cantillon desarrollará en el siglo dieciocho y que la escuela austriaca hará central, de que el nuevo dinero no reparte sus efectos por igual: beneficia a quien lo recibe primero y perjudica a quien lo recibe el último. Mariana no formula esa teoría; describe un caso concreto de ella.',
      visual: {k: 'tabla', titulo: '¿Quién gana y quién pierde con el vellón?', columnas: ['Agente', 'Efecto'], filas: [
        ['La Corona: cobra en plata y paga en vellón', 'Gana'],
        ['Titulares de juros y acreedores', 'Pierden'],
        ['Criados, ministros y asalariados', 'Pierden'],
        ['Quien recibe el vellón al final, con los precios ya subidos', 'Pierde'],
      ], nota: 'Mariana, cap. IX (BAE t. 31). La relación con Cantillon y la escuela austriaca es una semejanza conceptual.'},
      claims: ['M-MA-09', 'M-AR-06'],
    },

    {
      id: 'c5-03',
      narracion:
        'Jesús Huerta de Soto, catedrático español de tradición austriaca, sostiene en Dinero, crédito bancario y ciclos económicos que Mariana fue el primer español en analizar correctamente este proceso inflacionario de expropiación. Y le atribuye otra intuición: la relación estrecha entre militarismo e inflación. Mariana lo observa en la historia de Francia y de Castilla: las guerras vacían el tesoro, y el tesoro vacío tienta a tocar la moneda.',
      visual: {k: 'papel', autor: 'Jesús Huerta de Soto', obra: 'Money, Bank Credit, and Economic Cycles (2.ª ed. inglesa, 2009; orig. 1998)', localizador: 'dos pasajes sobre Mariana (trad. de Melinda A. Stroup)', original: 'The first Spaniard to correctly analyze this inflationary process of expropriation was the scholastic Father Juan de Mariana […] the first to point out the close connection between militarism and inflation was, again, Father Juan de Mariana', traduccion: 'El primer español en analizar correctamente este proceso inflacionario de expropiación fue el escolástico padre Juan de Mariana […] el primero en señalar la estrecha relación entre militarismo e inflación fue, de nuevo, el padre Juan de Mariana', ref: 'HDS-MBCEC'},
      claims: ['M-AU-05'],
    },
    {
      id: 'c5-04',
      narracion:
        'La afirmación de que fue el primero es discutible: Nicolás Oresme ya había escrito en el siglo catorce un tratado contra la manipulación de la moneda. Pero la idea central se sostiene en el texto. Para Mariana, la inflación provocada por el gobernante no es un fenómeno natural: es una decisión política que traslada riqueza sin pedir permiso.',
      visual: {k: 'veredicto', titulo: 'Valoración', items: [
        {texto: 'Mariana analiza la rebaja de la moneda como expropiación', estado: 'concedido'},
        {texto: '«El primero»: discutible (Oresme, s. XIV)', estado: 'abierto'},
        {texto: 'La inflación del gobernante es una decisión, no un fenómeno natural', estado: 'concedido'},
      ]},
      claims: ['M-HI-01'],
    },
  ],
};
