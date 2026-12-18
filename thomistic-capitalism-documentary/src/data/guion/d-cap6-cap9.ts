import type {Capitulo} from '../types';

export const cap6: Capitulo = {
  id: 'cap6',
  numero: 'VI',
  titulo: 'De la escolástica a la economía moderna',
  estado: 'completo',
  segmentos: [
    {
      id: 'c6-00',
      narracion: '¿Cómo llegaron estas ideas, si es que llegaron, a la economía moderna?',
      visual: {k: 'capitulo', numero: 'VI', titulo: 'De la escolástica a la economía moderna', subtitulo: 'Genealogía y evidencia'},
    },
    {
      id: 'c6-01',
      narracion:
        'Antes de dibujar flechas hay que fijar una regla. Que dos autores digan cosas parecidas no prueba que uno influyera en el otro. Distinguiremos cuatro niveles: influencia directa documentada, influencia indirecta razonablemente documentada, simple semejanza conceptual e hipótesis historiográfica discutida. Sólo los dos primeros merecen una flecha.',
      visual: {k: 'tabla', titulo: 'Protocolo de evidencia', columnas: ['Nivel', 'Representación'], filas: [
        ['Influencia directa documentada', 'Flecha continua dorada'],
        ['Influencia indirecta documentada', 'Flecha discontinua'],
        ['Semejanza conceptual', 'Línea punteada, sin flecha'],
        ['Hipótesis discutida', 'Línea granate con interrogación'],
      ]},
      claims: ['C-GEN-00'],
    },
    {
      id: 'c6-02',
      narracion:
        'La vía mejor documentada es la del derecho natural. Hugo Grocio cita expresamente a Vitoria, a Covarrubias, a Molina y a Lessius. Samuel Pufendorf recoge y reelabora la teoría escolástica y grociana del precio. En Glasgow, Gershom Carmichael comentó a Pufendorf; su sucesor fue Francis Hutcheson, maestro de Adam Smith. Es una cadena indirecta, pero real.',
      visual: {k: 'genealogia'},
      claims: ['C-GEN-01', 'C-GEN-02'],
    },
    {
      id: 'c6-03',
      narracion:
        'Otros vínculos son más débiles. Cantillon, Turgot y Say comparten con los escolásticos la atención a la escasez, la utilidad y la estimación, pero no hay pruebas suficientes de que los leyeran. Böhm-Bawerk sí estudió la doctrina canónica del interés, aunque para criticarla. Y Hayek reconoció en sus escritos tardíos a los escolásticos españoles como precursores; no por casualidad dirigió en Londres a Marjorie Grice-Hutchinson.',
      visual: {k: 'tabla', titulo: 'Clasificación de la evidencia', columnas: ['Relación', 'Nivel'], filas: [
        ['Escolásticos → Grocio', 'Directa documentada'],
        ['Grocio → Pufendorf → Carmichael → Hutcheson → Smith', 'Indirecta documentada'],
        ['Escolásticos ~ Cantillon, Turgot, Say', 'Semejanza conceptual'],
        ['Canonistas → Böhm-Bawerk (crítica)', 'Directa documentada'],
        ['Escolásticos ~ Menger', 'Semejanza conceptual'],
        ['Grice-Hutchinson ↔ Hayek', 'Directa documentada (biográfica)'],
        ['"Los jesuitas españoles fundaron el liberalismo económico"', 'Hipótesis discutida'],
      ]},
      claims: ['C-GEN-03', 'C-GEN-04', 'C-GEN-05'],
    },
    {
      id: 'c6-04',
      narracion:
        'Schumpeter, en su Historia del análisis económico, afirmó que los escolásticos tardíos son, más que ningún otro grupo, los fundadores de la economía científica. Es un juicio de un historiador, no un dogma. Y conviene recordar lo que separa a los escolásticos de muchos economistas modernos: para aquellos, la economía era una parte de la justicia, y el hombre, un ser ordenado a Dios.',
      visual: {k: 'distincion', titulo: 'Continuidad y ruptura', izquierda: 'Escolástica tardía', derecha: 'Economía moderna', pares: [
        ['La economía es parte de la teología moral', 'La economía como ciencia autónoma'],
        ['El fin último del hombre ordena la acción', 'Preferencias dadas, sin jerarquía de fines'],
        ['Precio justo: estimación común sin fraude', 'Precio de equilibrio'],
      ]},
      claims: ['C-HIS-01', 'C-GEN-06'],
    },
  ],
};

export const cap7: Capitulo = {
  id: 'cap7',
  numero: 'VII',
  titulo: '¿Nació el capitalismo del protestantismo?',
  estado: 'completo',
  segmentos: [
    {
      id: 'c7-00',
      narracion: 'En 1905 un sociólogo alemán publicó un ensayo que marcaría el siglo.',
      visual: {k: 'capitulo', numero: 'VII', titulo: '¿Nació el capitalismo del protestantismo?', subtitulo: 'Weber y sus críticos'},
    },
    {
      id: 'c7-01',
      narracion:
        'Max Weber no sostuvo que antes de la Reforma no hubiera capitalismo. Él mismo escribió que empresas capitalistas habían existido en China, en la India, en Babilonia, en la Antigüedad y en la Edad Media. Lo que buscaba era el origen de un ethos: el espíritu del capitalismo moderno, la dedicación metódica al trabajo profesional y a la ganancia racional como deber. Y propuso que la ascética intramundana calvinista y puritana había favorecido ese espíritu.',
      visual: {k: 'autor', nombre: 'Max Weber', fechas: '1864 – 1920', rasgos: ['La ética protestante (1904-05; 1920)', 'Sociología de la religión'], motivo: 'retrato'},
      claims: ['C-WEB-01', 'C-WEB-02'],
    },
    {
      id: 'c7-02',
      narracion:
        'En el mismo libro Weber rechaza expresamente la tesis que se le suele atribuir: no pretende que el capitalismo como sistema económico sea una creación de la Reforma. Para discutir con Weber hay que distinguir lo que él distinguía.',
      visual: {k: 'tabla', titulo: 'Lo que Weber distinguía', columnas: ['Concepto', '¿Anterior a la Reforma?'], filas: [
        ['Prácticas capitalistas', 'Sí, según el propio Weber'],
        ['Instituciones comerciales y bancarias', 'Sí (Italia, Flandes, Hansa)'],
        ['Capitalismo moderno de empresa racional', 'Se consolida después'],
        ['"Espíritu" del capitalismo', 'Tesis de Weber: favorecido por el ascetismo protestante'],
      ]},
      claims: ['C-WEB-02'],
    },
    {
      id: 'c7-03',
      narracion:
        'Los críticos vinieron de todas partes. Sombart encontró elementos del espíritu capitalista en la moral escolástica y en las ciudades italianas. Raymond de Roover reconstruyó la contabilidad y las letras de cambio de los Medici. Braudel situó el gran capitalismo comercial en Génova, Venecia y Amberes. Pero no todos los críticos favorecen nuestra tesis: Amintore Fanfani sostuvo que el espíritu capitalista apareció en ambientes católicos, sí, pero contra la ética católica, no gracias a ella.',
      visual: {k: 'tabla', titulo: 'El debate historiográfico', columnas: ['Autor', 'Posición (resumen)'], filas: [
        ['Sombart', 'Escolástica y ciudades italianas favorecen la racionalidad económica'],
        ['Fanfani (1934)', 'Espíritu capitalista precoz, pero contrario a la ética católica'],
        ['Schumpeter', 'Escolásticos como fundadores del análisis económico'],
        ['De Roover', 'Banca y contabilidad medievales; justo precio ≈ precio de mercado'],
        ['Braudel', 'Capitalismo mediterráneo anterior a la Reforma'],
        ['Le Goff', 'La Edad Media no fue capitalista'],
        ['Novak (1993)', 'Una "ética católica" del capitalismo'],
        ['Stark (2005)', 'Origen católico-medieval: hipótesis muy discutida'],
      ]},
      claims: ['C-WEB-03', 'C-WEB-04', 'C-WEB-05'],
    },
    {
      id: 'c7-04',
      narracion:
        'Florencia, Génova y Venecia conocieron compañías mercantiles, contabilidad por partida doble, letras de cambio, seguros marítimos y redes bancarias europeas antes de Lutero. Las ferias de Champaña y después las de Castilla organizaron el crédito internacional. Y Jacques Le Goff nos recuerda el límite: todo ello existía dentro de una sociedad que no se pensaba a sí misma como capitalista.',
      visual: {k: 'linea', titulo: 'Instituciones anteriores a 1517', hitos: [
        {anio: 's. XII-XIII', texto: 'Ferias de Champaña'},
        {anio: 's. XIII', texto: 'Commenda y compañías italianas'},
        {anio: '1340', texto: 'Partida doble en Génova (registros)'},
        {anio: '1397', texto: 'Banco Medici'},
        {anio: '1494', texto: 'Pacioli, Summa de arithmetica'},
        {anio: '1517', texto: 'Tesis de Lutero'},
      ]},
      claims: ['C-WEB-06'],
    },
    {
      id: 'c7-05',
      narracion:
        'La conclusión debe ser proporcional a la evidencia. La existencia de antecedentes católicos anteriores a la Reforma impide reducir toda la genealogía del capitalismo al protestantismo. Pero no excluye que determinadas formas del capitalismo moderno hayan recibido influencias protestantes.',
      visual: {k: 'puntos', estilo: 'tesis', titulo: 'Conclusión del capítulo', puntos: ['El capitalismo no tiene un único origen religioso', 'Hay antecedentes católicos documentados', 'La influencia protestante en formas modernas sigue siendo plausible']},
      claims: ['C-WEB-07'],
    },
  ],
};

// La especificación de los capítulos VIII-X no llegó completa al equipo de producción.
// VIII y IX se redactan de forma provisional a partir de lo que exigen la conclusión
// y la animación obligatoria 16 (Centesimus annus 42). X queda sin redactar.
export const cap8: Capitulo = {
  id: 'cap8',
  numero: 'VIII',
  titulo: 'El Magisterio: de Rerum novarum a Centesimus annus',
  estado: 'provisional',
  segmentos: [
    {
      id: 'c8-00',
      narracion: 'Cuando la Iglesia habló oficialmente de economía moderna, lo hizo frente a dos amenazas.',
      visual: {k: 'capitulo', numero: 'VIII', titulo: 'El Magisterio', subtitulo: 'De Rerum novarum a Centesimus annus'},
    },
    {
      id: 'c8-01',
      narracion:
        'En 1891, León XIII defendió en Rerum novarum la propiedad privada frente al socialismo, pero también el salario justo, el derecho de los obreros a asociarse y el deber del Estado de proteger a los débiles. En 1931, Pío XI formuló en Quadragesimo anno el principio de subsidiariedad y advirtió que la libre concurrencia, útil dentro de ciertos límites, no puede ser el principio rector de la economía.',
      visual: {k: 'magisterio', documento: 'Rerum novarum · Quadragesimo anno', fecha: '1891 · 1931', fuente: 'vatican.va', texto: 'Propiedad privada · salario justo · asociación obrera · subsidiariedad · límites a la libre concurrencia (paráfrasis)', ref: 'QA'},
      claims: ['C-MAG-01', 'C-MAG-02'],
    },
    {
      id: 'c8-02',
      narracion:
        'En 1991, tras la caída del comunismo, Juan Pablo II se preguntó en Centesimus annus si el capitalismo era el modelo que debía proponerse. Su respuesta distingue dos sentidos de la palabra.',
      visual: {k: 'autor', nombre: 'Juan Pablo II', fechas: '1920 – 2005', rasgos: ['Laborem exercens (1981)', 'Centesimus annus (1991)'], motivo: 'retrato'},
      claims: ['C-MAG-03'],
    },
    {
      id: 'c8-03',
      narracion:
        'Si por capitalismo se entiende un sistema que reconoce el papel fundamental y positivo de la empresa, del mercado, de la propiedad privada y de la libre creatividad humana en la economía, la respuesta es ciertamente positiva, aunque quizá sería más apropiado hablar de economía de empresa, de mercado o simplemente de economía libre. Pero si se entiende un sistema en el que la libertad económica no está encuadrada en un sólido contexto jurídico que la ponga al servicio de la libertad humana integral, cuyo centro es ético y religioso, la respuesta es absolutamente negativa.',
      visual: {k: 'anim', nombre: 'centesimus42'},
      claims: ['C-MAG-03'],
    },
    {
      id: 'c8-04',
      narracion:
        'El Magisterio posterior mantiene las dos caras. Benedicto XVI pidió en Caritas in veritate que la lógica del don entrara en el mercado. Francisco criticó la economía de la exclusión y la confianza ciega en la autonomía de los mercados. Ninguno de estos documentos canoniza un sistema; todos juzgan las instituciones por su servicio a la persona.',
      visual: {k: 'magisterio', documento: 'Caritas in veritate · Evangelii gaudium · Fratelli tutti', fecha: '2009 · 2013 · 2020', fuente: 'vatican.va', texto: 'Lógica del don en el mercado · crítica de la economía de la exclusión · el mercado solo no lo resuelve todo (paráfrasis)', ref: 'EG-FT'},
      claims: ['C-MAG-04'],
    },
  ],
};

export const cap9: Capitulo = {
  id: 'cap9',
  numero: 'IX',
  titulo: 'La recuperación contemporánea',
  estado: 'provisional',
  segmentos: [
    {
      id: 'c9-00',
      narracion: 'En la segunda mitad del siglo veinte, varios autores católicos volvieron a esta tradición.',
      visual: {k: 'capitulo', numero: 'IX', titulo: 'La recuperación contemporánea', subtitulo: 'Grice-Hutchinson, Novak, Chafuen, Rhonheimer'},
    },
    {
      id: 'c9-01',
      narracion:
        'Marjorie Grice-Hutchinson tradujo y presentó en 1952 los textos monetarios de los salmantinos. Michael Novak propuso en 1982 la idea de un capitalismo democrático, con tres sistemas interdependientes: una economía de mercado, una democracia política y un orden moral y cultural. Alejandro Chafuen reunió en Fe y libertad el pensamiento económico de los escolásticos tardíos. Martin Rhonheimer, sacerdote y filósofo, ha defendido la compatibilidad entre la doctrina social y una economía de mercado competitiva.',
      visual: {k: 'tabla', titulo: 'Autores de la recuperación', columnas: ['Autor', 'Obra de referencia'], filas: [
        ['Marjorie Grice-Hutchinson', 'The School of Salamanca (1952)'],
        ['Michael Novak', 'The Spirit of Democratic Capitalism (1982)'],
        ['Alejandro Chafuen', 'Christians for Freedom (1986) / Faith and Liberty (2003)'],
        ['Martin Rhonheimer', 'Ensayos sobre doctrina social y economía de mercado'],
      ], nota: 'Capítulo provisional: la especificación de los capítulos VIII-X no llegó completa'},
      claims: ['C-REC-01', 'C-REC-02'],
    },
    {
      id: 'c9-02',
      narracion:
        'Sus lecturas no son idénticas ni están exentas de crítica. Se les ha reprochado proyectar categorías modernas sobre los escolásticos o subestimar la crítica del Magisterio a ciertas formas de capitalismo. Son participantes en un debate, no autoridades que lo cierren.',
      visual: {k: 'puntos', titulo: 'Críticas habituales', puntos: ['Anacronismo: leer a los escolásticos como economistas modernos', 'Lectura selectiva del Magisterio', 'Confundir compatibilidad con identidad']},
      claims: ['C-REC-03'],
    },
  ],
};
