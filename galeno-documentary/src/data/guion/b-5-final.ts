import type {Capitulo} from '../types';

const TAB = 'al-Tabari (m. 923), Ŷāmiʿ al-bayān, ed. A. M. Šākir, Muʾassasat al-Risāla; texto OpenITI';
const MUS = 'Basim F. Musallam, Sex and Society in Islam (Cambridge University Press, 1983)';
const M07 = 'K. L. Moore y T. V. N. Persaud, The Developing Human, 8.ª ed. (2007)';
const KUHN = 'Galeno, De semine, trad. latina de la ed. Kühn, Opera omnia t. IV, Leipzig, 1822';
const GL = 'Latín de la ed. Kühn con grafía normalizada (s larga, u/v). Cotejado sobre el OCR del escaneo de archive.org.';
const BROWNE = 'Edward G. Browne, Arabian Medicine (Cambridge, 1921)';

export const cap5: Capitulo = {
  id: 'cap5',
  numero: 'V',
  titulo: 'Lo que dicen los especialistas',
  segmentos: [
    {
      id: 'c5-00',
      narracion: '¿Es esto solo una impresión, o lo han señalado los historiadores?',
      visual: {k: 'capitulo', numero: 'V', titulo: 'Lo que dicen los especialistas', subtitulo: 'Musallam, Edis y la lectura del «milagro científico»'},
    },
    {
      id: 'c5-01',
      narracion:
        'El historiador Basim Musallam, en un libro publicado por Cambridge en mil novecientos ochenta y tres, lo dice sin rodeos. Lo que el hadiz afirma sobre la aportación de cada progenitor es paralelo a los escritos hipocráticos, y la visión del desarrollo fetal del Corán coincide en detalle con los escritos científicos de Galeno.',
      visual: {k: 'papel', autor: 'Basim F. Musallam', obra: MUS, localizador: 'capítulo «Conception theory in Muslim thought»', original: 'the statements about parental contribution to generation in the hadith paralleled the Hippocratic writings, and the view of foetal development in the Quran agreed in detail with Galen\'s scientific writings.', traduccion: 'las afirmaciones del hadiz sobre la aportación de los progenitores a la generación eran paralelas a los escritos hipocráticos, y la visión del desarrollo fetal del Corán coincidía en detalle con los escritos científicos de Galeno.', ref: 'MUSALLAM'},
      claims: ['GA-AC-01'],
    },
    {
      id: 'c5-02',
      narracion:
        'Y añade un dato muy revelador: los propios sabios medievales vieron esa coincidencia. La ciencia árabe usaba los mismos términos coránicos para nombrar las etapas de Galeno, como hace Avicena: nutfa para la primera, alaqa para la segunda, y mudga, sin formar y formada, para la tercera y la cuarta.',
      visual: {k: 'papel', autor: 'Basim F. Musallam', obra: MUS, localizador: 'capítulo «Conception theory in Muslim thought»', original: 'There is no doubt that medieval thought appreciated this agreement between the Quran and Galen, for Arabic science employed the same Quranic terms to describe the Galenic stages (as in Ibn Sina\'s account of Galen)', traduccion: 'No cabe duda de que el pensamiento medieval apreció esta coincidencia entre el Corán y Galeno, pues la ciencia árabe empleó los mismos términos coránicos para describir las etapas galénicas (como en la exposición de Galeno por Ibn Sina)', ref: 'MUSALLAM'},
      claims: ['GA-AC-02'],
    },
    {
      id: 'c5-03',
      narracion:
        'El físico Taner Edis, en An Illusion of Harmony, de dos mil siete, critica la lectura de Moore y Bucaille: consiste en proyectar detalles médicos modernos sobre afirmaciones muy vagas y generales. Y concluye que, como era de esperar, estos versículos encajan mejor con las creencias médicas antiguas que con las concepciones modernas.',
      visual: {k: 'papel', autor: 'Taner Edis', obra: 'An Illusion of Harmony: Science and Religion in Islam (Prometheus, 2007)', localizador: 'capítulo «Finding Science in the Quran»', original: 'Bucaille and Moore\'s procedure consists of reading modern medical details into some very vague and general statements in the Quran. […] So, unsurprisingly, these verses fit ancient medical beliefs better than modern conceptions.', traduccion: 'el procedimiento de Bucaille y Moore consiste en leer detalles médicos modernos en algunas afirmaciones muy vagas y generales del Corán. […] Así que, como era de esperar, estos versículos encajan mejor con las creencias médicas antiguas que con las concepciones modernas.', ref: 'EDIS'},
      claims: ['GA-AC-03'],
    },
    {
      id: 'c5-04',
      narracion:
        'Fijémonos en las palabras. Musallam dice que los textos coinciden; Edis, que encajan. Ninguno de los dos habla de plagio ni demuestra que alguien leyera a Galeno. Lo que establecen es otra cosa, y es importante: la embriología del Corán y del hadiz es la de la Antigüedad tardía, no la del microscopio.',
      visual: {k: 'veredicto', titulo: 'Lo que sostienen los especialistas citados', items: [
        {texto: 'Coincidencia detallada con Galeno (Corán) y con los hipocráticos (hadiz)', estado: 'concedido'},
        {texto: 'Los sabios medievales ya lo advirtieron', estado: 'concedido'},
        {texto: 'Descripción exacta de la embriología moderna', estado: 'rechazado'},
        {texto: 'Copia demostrada de un texto concreto', estado: 'abierto'},
      ]},
      claims: ['GA-AC-05'],
    },
  ],
};

export const cap6: Capitulo = {
  id: 'cap6',
  numero: 'VI',
  titulo: 'El tafsir temprano',
  segmentos: [
    {
      id: 'c6-00',
      narracion: 'Y ahora, la prueba que más pesa: cómo entendieron estos versículos los primeros comentaristas musulmanes, antes de cualquier ciencia moderna.',
      visual: {k: 'capitulo', numero: 'VI', titulo: 'El tafsir temprano', subtitulo: 'al-Tabari y las autoridades que recoge'},
    },
    {
      id: 'c6-01',
      narracion:
        'Al-Tabari, muerto en novecientos veintitrés, reunió en su gran comentario las interpretaciones de las primeras generaciones. Sobre la sura veintitrés, catorce, escribe: hicimos de la gota una alaqa, y esta es el trozo de sangre; e hicimos de esa sangre una mudga, que es el trozo de carne. No hay sanguijuelas ni embriones adheridos: hay una fase de sangre seguida de una de carne, exactamente como en Galeno.',
      visual: {k: 'papel', autor: 'al-Tabari', obra: TAB, localizador: 'comentario a Corán 23:14 (vol. 19, p. 16)', original: '«ثم خلقنا النطفة علقة» يقول: ثم صيرنا النطفة التي جعلناها في قرار مكين علقة، وهي القطعة من الدم، «فخلقنا العلقة مضغة» يقول: فجعلنا ذلك الدم مضغة، وهي القطعة من اللحم', traduccion: '«Luego hicimos de la gota una ʿalaqa»: es decir, luego convertimos la gota que habíamos puesto en un receptáculo seguro en una ʿalaqa, que es el trozo de sangre. «E hicimos de la ʿalaqa una muḍga»: es decir, convertimos esa sangre en una muḍga, que es el trozo de carne', ref: 'TAB-23-14'},
      claims: ['GA-TF-01'],
    },
    {
      id: 'c6-02',
      narracion:
        'El propio Keith Moore lo reconoció en mil novecientos ochenta y tres: la idea de que alaqa significa coágulo de sangre era la de los antiguos sabios, que se fiaban del aspecto externo de los abortos. Es decir, la lectura de la sanguijuela es una reinterpretación moderna; la lectura antigua es la que coincide con la medicina griega.',
      visual: {k: 'papel', autor: 'Keith L. Moore', obra: 'The Developing Human, 3.ª ed. con «Islamic Additions» (1983)', localizador: 'glosario de términos coránicos, «ʿAlaqah»', original: 'The concept of this term meaning blood clot was used by ancient scholars who depended on the outside appearance of the aborted conceptus.', traduccion: 'La idea de que este término significa coágulo de sangre la usaron los sabios antiguos, que se basaban en el aspecto externo del producto abortado.', ref: 'MOORE83'},
      claims: ['GA-TF-02'],
    },
    {
      id: 'c6-02b',
      narracion:
        'Lo mismo ocurre con la mudga. Moore la relacionaba con las somitas del embrión, que recuerdan, decía, las marcas de dientes de algo masticado. Para al-Tabari, la mudga es simplemente el trozo de carne que sigue al trozo de sangre. Una lectura nace del microscopio; la otra, del aspecto de un aborto.',
      visual: {k: 'papel', autor: 'Keith L. Moore', obra: 'The Developing Human, 3.ª ed. con «Islamic Additions» (1983)', localizador: 'cap. 1, historia de la embriología', original: 'The embryo is also said to resemble "a chewed piece of substance" like gum or wood. (The somites shown in Figure 5-10 somewhat resemble the teethmarks in a chewed substance.)', traduccion: 'También se dice que el embrión se parece a «una sustancia masticada», como goma o madera. (Las somitas de la figura 5-10 se parecen algo a las marcas de dientes de una sustancia masticada.)', ref: 'MOORE83'},
      claims: ['GA-TF-06'],
    },
    {
      id: 'c6-03',
      narracion:
        'Sobre el agua que sale de entre el sulb y los taraib, al-Tabari recoge muchas opiniones. Una, atribuida a Ikrima, es tajante: el sulb del hombre y los taraib de la mujer. La que al-Tabari da por correcta es que los taraib son el lugar del collar en el pecho de la mujer. Y en el versículo doce recoge a quienes entienden la gota como la que se extrae de la espalda del varón. Es decir: dos aguas, la del varón desde la espalda y la de la mujer desde el pecho. Es la fisiología de las dos semillas y del semen que baja por la médula.',
      visual: {k: 'papel', autor: 'al-Tabari', obra: TAB, localizador: 'comentario a Corán 86:7 (vol. 24, pp. 353-355)', original: 'عن عكرمة: «يخرج من بين الصلب والترائب» قال: صلب الرجل، وترائب المرأة […] والصواب من القول في ذلك عندنا، قول من قال: هو موضع القلادة من المرأة، حيث تقع عليه من صدرها', traduccion: 'De ʿIkrima: «sale de entre el ṣulb y los tarāʾib»: dijo: el ṣulb del hombre y los tarāʾib de la mujer […] Y lo correcto, a nuestro juicio, es la opinión de quien dijo: es el lugar del collar en la mujer, donde se apoya sobre su pecho', ref: 'TAB-86-7', cotejo: ['قال صلب الرجل وترائب المرأة', 'والصواب من القول في ذلك عندنا قول من قال هو موضع القلادة من المرأة حيث تقع عليه من صدرها']},
      claims: ['GA-TF-03', 'GA-TF-04'],
    },
    {
      id: 'c6-04',
      narracion:
        'Para ser justos, al-Tabari también recoge otras opiniones: que los taraib son las costillas, el espacio entre los hombros y el pecho, o incluso las manos, los pies y los ojos. La exégesis temprana no era unánime. Pero ninguna de sus lecturas anticipa la ciencia moderna, y las más repetidas encajan con la medicina antigua.',
      visual: {k: 'veredicto', titulo: 'Lo que muestra el tafsir temprano', items: [
        {texto: 'ʿAlaqa = trozo de sangre; muḍga = trozo de carne (al-Tabari)', estado: 'concedido'},
        {texto: 'Agua del varón desde la espalda y de la mujer desde el pecho (ʿIkrima; al-Tabari)', estado: 'concedido'},
        {texto: 'Unanimidad de los exegetas', estado: 'rechazado'},
        {texto: '«Sanguijuela» y somitas: lectura moderna, no antigua', estado: 'premisa'},
      ]},
      claims: ['GA-TF-05'],
    },
  ],
};

export const cap7: Capitulo = {
  id: 'cap7',
  numero: 'VII',
  titulo: 'Galeno dentro del comentario',
  segmentos: [
    {
      id: 'c7-00',
      narracion: 'Siglos después, un gran ulema hizo explícito lo que estaba implícito.',
      visual: {k: 'capitulo', numero: 'VII', titulo: 'Galeno dentro del comentario', subtitulo: 'Ibn Qayyim al-Ŷawziyya (m. 1350)'},
    },
    {
      id: 'c7-01',
      narracion:
        'Ibn Qayyim al-Yawziyya, teólogo hanbalí del siglo catorce, comentó el Corán con Hipócrates y Galeno en la mano. Musallam lo resume así: en su obra, las palabras de Hipócrates explican el Corán y al Profeta, y estos explican a Hipócrates, en un único discurso continuo.',
      visual: {k: 'papel', autor: 'Basim F. Musallam', obra: MUS, localizador: 'capítulo «Conception theory in Muslim thought», sobre la Tuḥfat al-mawdūd de Ibn Qayyim', original: 'Here, the words of Hippocrates explain the Quran and the Prophet, and the latter explain Hippocrates, in one continuous discourse.', traduccion: 'Aquí, las palabras de Hipócrates explican el Corán y al Profeta, y estos explican a Hipócrates, en un único discurso continuo.', ref: 'MUSALLAM'},
      claims: ['GA-RE-01'],
    },
    {
      id: 'c7-02',
      narracion:
        'Y en su comentario sobre los juramentos del Corán, tras citar el hadiz de Umm Sulaym, escribe: Galeno reprochó a Aristóteles que dijera que la mujer no tiene semen; establezcamos esta cuestión por la naturaleza, como ha quedado establecida por la ley revelada. Es exactamente la polémica que vimos en el libro segundo de Sobre la semilla.',
      visual: {k: 'papel', autor: 'Ibn Qayyim al-Ŷawziyya', obra: 'al-Tibyān fī aqsām al-Qurʾān, Dār al-Fikr; texto OpenITI', localizador: 'sección sobre la creación del ser humano (vol. 1, pp. 210-211)', original: 'وقد ذكر جالينوس التشنيع على أرسطاليس حيث قال إن المرأة لا مني لها فلنحرر هذه المسألة طبعا كما حررت شرعا', traduccion: 'Galeno mencionó su reproche a Aristóteles por decir que la mujer no tiene semen. Establezcamos, pues, esta cuestión por la naturaleza, como ha quedado establecida por la ley revelada', ref: 'IQ-TIB'},
      claims: ['GA-RE-02'],
    },
    {
      id: 'c7-03',
      narracion:
        'En su medicina del Profeta hace lo mismo con el hadiz de la fiebre: el más excelente de los médicos, Galeno, reconoció que el agua fría la alivia. Para estos sabios, Galeno no era un rival de la revelación, sino un testigo a favor.',
      visual: {k: 'papel', autor: 'Ibn Qayyim al-Ŷawziyya', obra: 'al-Ṭibb al-nabawī (parte de Zād al-maʿād), Dār al-Hilāl; texto OpenITI', localizador: 'sobre el hadiz de la fiebre (vol. 1, p. 22)', original: 'وقد اعترف فاضل الأطباء جالينوس: بأن الماء البارد ينفع فيها', traduccion: 'Y el más excelente de los médicos, Galeno, reconoció que el agua fría es provechosa en ella [la fiebre]', ref: 'IQ-TN'},
      claims: ['GA-RE-03'],
    },
    {
      id: 'c7-04',
      narracion:
        'Esto no prueba de dónde salieron el Corán y el hadiz: Ibn Qayyim escribe siete siglos después y lo hace para confirmar la revelación, no para cuestionarla. Incluso se aparta de los médicos cuando le conviene: la causa de que nazca varón o hembra, dice, es la voluntad de Dios, no una causa natural. Pero muestra algo que los apologistas modernos suelen omitir: para la tradición clásica, la coincidencia con la medicina griega era evidente, y se veía como una virtud.',
      visual: {k: 'veredicto', titulo: 'Ibn Qayyim: qué prueba y qué no', items: [
        {texto: 'Un comentarista clásico lee el Corán y el hadiz con Hipócrates y Galeno', estado: 'concedido'},
        {texto: 'La coincidencia se veía como confirmación de la revelación', estado: 'concedido'},
        {texto: 'Prueba del origen de los textos', estado: 'rechazado'},
        {texto: 'Recepción medieval, no fuente del s. VII', estado: 'premisa'},
      ]},
      claims: ['GA-RE-04'],
    },
  ],
};

export const cap8: Capitulo = {
  id: 'cap8',
  numero: 'VIII',
  titulo: '¿Cómo pudo llegar?',
  segmentos: [
    {
      id: 'c8-00',
      narracion: 'Si hay influencia, tuvo que haber un camino. ¿Lo hubo?',
      visual: {k: 'capitulo', numero: 'VIII', titulo: '¿Cómo pudo llegar?', subtitulo: 'Siríaco, Gundishapur y médicos árabes'},
    },
    {
      id: 'c8-01',
      narracion:
        'Sí, al menos hasta las puertas de Arabia. En el siglo sexto, Sergio de Resaina, sacerdote y médico, tradujo a Hipócrates y a Galeno al siríaco; murió en Constantinopla hacia el quinientos treinta y seis. Y la escuela persa de Gundishapur, dice el historiador Edward Browne, estaba en su apogeo cuando nació Mahoma: allí confluían el saber griego y el oriental.',
      visual: {k: 'papel', autor: 'Edward G. Browne', obra: BROWNE, localizador: 'lección I', original: 'The school of Jundi-Shipur was, then, at the time of the Prophet Muhammad\'s birth, at the height of its glory. There converged Greek and Oriental learning […] Sergius of Ra\'su\'l-\'Ayn, who flourished a little before this time, was one of those who translated Hippocrates and Galen into Syriac.', traduccion: 'La escuela de Gundishapur estaba, pues, en el apogeo de su gloria cuando nació el profeta Mahoma. Allí confluían el saber griego y el oriental […] Sergio de Resaina, que floreció poco antes, fue uno de los que tradujeron a Hipócrates y a Galeno al siríaco.', ref: 'BROWNE'},
      claims: ['GA-TR-03'],
    },
    {
      id: 'c8-02',
      narracion:
        'Browne menciona además al primer médico árabe del que hablan los biógrafos medievales: al-Hariz ibn Kalada, algo mayor que Mahoma, que habría estudiado en Gundishapur. El propio Browne advierte que parte de su biografía puede ser auténtica o no. Y propone, como hipótesis, que las ideas médicas del Profeta procedían en parte, muy probablemente, de este al-Hariz.',
      visual: {k: 'papel', autor: 'Edward G. Browne', obra: BROWNE, localizador: 'lección I', original: 'al-Harith ibn Kalada, an elder contemporary of the Prophet Muhammad, who had completed his studies at the great Persian medical school of Jundi-Shapur […] Of the Prophet\'s own ideas about medicine and hygiene (partly derived, very likely, from the above-mentioned al-Harith)', traduccion: 'al-Hariz ibn Kalada, contemporáneo algo mayor del profeta Mahoma, que había completado sus estudios en la gran escuela persa de medicina de Gundishapur […] De las ideas del propio Profeta sobre medicina e higiene (derivadas en parte, muy probablemente, del citado al-Hariz)', ref: 'BROWNE', cotejo: ['an elder contemporary of the Prophet Muhammad, who had completed his studies at the great Persian medical school of Jundi-Shapur', 'Of the Prophet\'s own ideas about medicine and', 'partly derived, very likely, from the above']},
      claims: ['GA-TR-04'],
    },
    {
      id: 'c8-03',
      narracion:
        'Estas ideas circulaban por todo el Oriente Próximo. El manual de Moore, en su edición de dos mil siete, recuerda que los sabios del Talmud creían que los huesos y los tendones venían del padre, que siembra lo blanco, y la carne y la sangre de la madre, que siembra lo rojo; y añade, siguiendo al historiador Joseph Needham, que eso respondía a las enseñanzas de Aristóteles y de Galeno.',
      visual: {k: 'papel', autor: 'K. L. Moore y T. V. N. Persaud', obra: M07, localizador: 'cap. 1, historia de la embriología (resume a J. Needham, 1959)', original: 'Talmud scholars believed that the bones and tendons, the nails, the marrow in the head, and the white of the eye, were derived from the father, "who sows the white," but the skin, flesh, blood, hair from the mother, "who sows the red." These views were according to the teachings of both Aristotle and Galen', traduccion: 'Los sabios del Talmud creían que los huesos y los tendones, las uñas, la médula de la cabeza y el blanco del ojo procedían del padre, «que siembra lo blanco», y la piel, la carne, la sangre y el pelo de la madre, «que siembra lo rojo». Estas ideas seguían las enseñanzas de Aristóteles y de Galeno', ref: 'MOORE07'},
      claims: ['GA-TR-06'],
    },
    {
      id: 'c8-04',
      narracion:
        'Ahora, el límite. Las traducciones árabes de Galeno llegan en el siglo noveno, con Hunayn ibn Ishaq, muerto hacia ochocientos setenta y tres; es decir, después del Corán, aunque a la vez que se compilaban las grandes colecciones de hadiz. No hay ningún documento que muestre a Mahoma, o a sus compañeros, leyendo a Galeno. Lo que sí hay es un camino plausible: medicina griega en siríaco, escuelas como Gundishapur y médicos que viajaban.',
      visual: {k: 'veredicto', titulo: 'La vía de transmisión: nivel de evidencia', items: [
        {texto: 'Hipócrates y Galeno en siríaco antes del islam (Sergio, m. h. 536)', estado: 'concedido'},
        {texto: 'Gundishapur en su apogeo en el s. VI (Browne, O\'Leary)', estado: 'concedido'},
        {texto: 'Al-Hariz ibn Kalada, formado en Gundishapur: tradición biográfica tardía', estado: 'abierto'},
        {texto: 'Lectura directa de Galeno por Mahoma', estado: 'rechazado'},
      ]},
      claims: ['GA-TR-05'],
    },
    {
      id: 'c8-05',
      narracion:
        'Hay además una explicación alternativa que no conviene esconder. Parte de los paralelos pudo nacer de la simple observación. Los abortos eran frecuentes, y Aristóteles describe precisamente embriones abortados; Moore reconoce que la lectura del coágulo se basaba en su aspecto. Una fase de sangre, luego algo carnoso, luego miembros: cualquiera pudo verlo, sin libros. Pero otras coincidencias no se ven, se aprenden: que la mujer tiene semilla, que el semen baja por la espalda, que el sexo lo decide el agua que domina. Esas son teoría médica, y apuntan a la tradición hipocrática.',
      visual: {k: 'distincion', titulo: 'Dos orígenes posibles de los paralelos', izquierda: 'Observación de abortos', derecha: 'Teoría médica aprendida', pares: [
        ['Fase de sangre, luego carne', 'Semilla femenina'],
        ['Miembros visibles hacia el día 40', 'Semen que baja por la médula y la espalda'],
        ['Aspecto de «coágulo» o de «carne masticada»', 'El sexo lo decide la semilla que domina'],
      ]},
      claims: ['GA-TR-07'],
    },
  ],
};

export const cap9: Capitulo = {
  id: 'cap9',
  numero: 'IX',
  titulo: 'En qué se equivocaba Galeno',
  segmentos: [
    {
      id: 'c9-00',
      narracion: 'Y queda la otra mitad de la pregunta: ¿acertaba el médico de Pérgamo?',
      visual: {k: 'capitulo', numero: 'IX', titulo: 'En qué se equivocaba Galeno', subtitulo: 'Y la tradición que lo sigue'},
    },
    {
      id: 'c9-01',
      narracion:
        'En lo esencial, no. Primero: no existe semilla femenina. Lo que aporta la mujer es un óvulo, que Karl Ernst von Baer describió en mil ochocientos veintisiete. Y el sexo no lo decide qué agua domina, ni cuál se adelanta: lo decide en la fecundación el tipo de espermatozoide, con cromosoma X o Y, que fecunda el ovocito.',
      visual: {k: 'papel', autor: 'K. L. Moore y T. V. N. Persaud', obra: M07, localizador: 'cap. 1 (historia) y desarrollo del aparato genital', original: 'von Baer described the oocyte in the ovarian follicle of a dog in 1827 […] the chromosomal or genetic sex of an embryo is determined at fertilization by the kind of sperm that fertilizes the secondary oocyte', traduccion: 'von Baer describió el ovocito en el folículo ovárico de una perra en 1827 […] el sexo cromosómico o genético de un embrión se determina en la fecundación por el tipo de espermatozoide que fecunda el ovocito secundario', ref: 'MOORE07'},
      claims: ['GA-ER-01', 'GA-ER-02'],
    },
    {
      id: 'c9-02',
      narracion:
        'Segundo: el semen no baja del cerebro por la médula espinal, ni sale de la espalda. Los espermatozoides se producen en los túbulos seminíferos de los testículos. Tercero: el embrión no es primero un coágulo de sangre que luego se hace carne. Todos sus tejidos proceden de tres capas germinales, ectodermo, mesodermo y endodermo.',
      visual: {k: 'papel', autor: 'K. L. Moore y T. V. N. Persaud', obra: M07, localizador: 'gametogénesis y tercera semana', original: 'Spermatogonia, which have been dormant in the seminiferous tubules of the testes since the fetal period, begin to increase in number at puberty. […] The three germ layers of the gastrula (ectoderm, mesoderm, and endoderm) subsequently differentiate into the tissues and organs of the embryo.', traduccion: 'Las espermatogonias, latentes en los túbulos seminíferos de los testículos desde el periodo fetal, empiezan a multiplicarse en la pubertad. […] Las tres capas germinales de la gástrula (ectodermo, mesodermo y endodermo) se diferencian después en los tejidos y órganos del embrión.', ref: 'MOORE07'},
      claims: ['GA-ER-03', 'GA-ER-04'],
    },
    {
      id: 'c9-03',
      narracion:
        'Cuarto: Galeno pensaba que el hígado es el principio de las venas, como el corazón lo es de la aorta y el cerebro de la médula espinal. Hoy sabemos que el aparato circulatorio es el primero que funciona: el corazón empieza a latir hacia el día veintidós. Quinto: los plazos. Los rasgos de varón y de mujer no empiezan a desarrollarse hasta la séptima semana, en ambos sexos por igual; no a los treinta días para el varón y a los cuarenta y dos para la niña.',
      visual: {k: 'papel', autor: 'Galeno', obra: KUHN, localizador: 'libro I, cap. 8', original: 'Spinalem namque medullam cerebrum velut truncum quendam producit, cor vero maximam arteriam, quam aortam Aristoteles appellat, hepar vero venam cavam', traduccion: 'Pues el cerebro produce la médula espinal como si fuera un tronco; el corazón, la arteria mayor, que Aristóteles llama aorta; y el hígado, la vena cava', ref: 'GAL-SEM1-8', nota: GL, cotejo: ['velut truncum quendam producit', 'maximam arteriam, quam aortam Aristoteles appel', 'hepar vero ve']},
      claims: ['GA-ER-05', 'GA-ER-06'],
    },
    {
      id: 'c9-04',
      narracion:
        'Sexto, y aquí hay que ser preciso, porque es el argumento favorito de los apologistas: huesos y después carne. En el embrión, los esbozos de los huesos de los miembros aparecen en la quinta semana, a la vez que las masas musculares; se convierten en cartílago en la sexta, y la osificación empieza hacia la octava. No hay una secuencia limpia de huesos primero y carne después. Es la imagen de Galeno, no la del embrión.',
      visual: {k: 'tabla', titulo: 'Galeno y la tradición frente a la embriología actual', columnas: ['Galeno y la tradición', 'Embriología actual (Moore y Persaud, 2007)'], filas: [
        ['La mujer tiene semilla', 'Óvulo (von Baer, 1827)'],
        ['El sexo lo decide la semilla que domina', 'Lo decide el espermatozoide, X o Y'],
        ['El semen viene por la médula espinal', 'Se produce en los testículos'],
        ['Fase de sangre, luego carne', 'Tres capas germinales'],
        ['El hígado, principio de las venas', 'El corazón late hacia el día 22'],
        ['Varón a los 30-40 días, mujer a los 42-90', 'Rasgos sexuales desde la 7.ª semana en ambos'],
        ['Huesos y después carne', 'Esbozos óseos y masas musculares a la vez, en la 5.ª semana'],
      ], nota: 'Moore y Persaud, The Developing Human, 8.ª ed. (2007): pasajes registrados en research/claims.json.'},
      claims: ['GA-ER-07'],
    },
  ],
};

export const cap10: Capitulo = {
  id: 'cap10',
  numero: 'X',
  titulo: 'Veredicto',
  segmentos: [
    {
      id: 'c10-00',
      narracion: 'Recapitulemos, separando lo que está probado de lo que no.',
      visual: {k: 'capitulo', numero: 'X', titulo: 'Veredicto', subtitulo: 'Qué se puede afirmar y qué no'},
    },
    {
      id: 'c10-01',
      narracion:
        'Está probado que la embriología del Corán y del hadiz coincide en contenido con la medicina griega: con Galeno en las etapas y con los hipocráticos en las dos semillas, el predominio y el parecido. Está probado que los primeros comentaristas la entendieron en esos términos, sangre y carne, espalda y pecho, y que la tradición clásica vio en Galeno un aliado. Y está probado que esa embriología es errónea.',
      visual: {k: 'tabla', titulo: 'Nivel de evidencia', columnas: ['Afirmación', 'Nivel'], filas: [
        ['Coincidencia de contenido con la medicina griega', 'Probada (textos; Musallam, Edis)'],
        ['El tafsir temprano lee en clave de medicina antigua', 'Probada (al-Tabari)'],
        ['La tradición clásica lee el Corán con Galeno', 'Probada (Ibn Qayyim, Avicena según Musallam)'],
        ['Esa embriología es errónea', 'Probada (embriología actual)'],
        ['Hubo vías de transmisión antes del islam', 'Documentada (siríaco, Gundishapur)'],
        ['Mahoma o sus fuentes conocían esa medicina', 'Hipótesis plausible (Browne)'],
        ['Copia directa de los libros de Galeno', 'No demostrada'],
      ], nota: 'Criterio de todo el vídeo: semejanza ≠ préstamo; préstamo plausible ≠ préstamo demostrado.'},
      claims: ['GA-VE-01'],
    },
    {
      id: 'c10-02',
      narracion:
        'Lo que no está probado es que el Corán copiara a Galeno. La explicación más sencilla es otra: el Corán y el hadiz hablan con la medicina de su mundo, una medicina griega que llevaba siglos circulando en siríaco por todo el Oriente Próximo. Por eso coinciden con ella, y por eso se equivocan donde ella se equivocaba. Y eso basta para desmontar el argumento del milagro científico: un texto que repite los errores de su época no anticipa la ciencia moderna.',
      visual: {k: 'veredicto', titulo: 'Conclusión', items: [
        {texto: 'Embriología de la Antigüedad tardía, de raíz griega', estado: 'concedido'},
        {texto: 'Repite errores de Galeno y de los hipocráticos', estado: 'concedido'},
        {texto: '«Milagro científico» en la embriología', estado: 'rechazado'},
        {texto: 'Copia directa de Galeno', estado: 'abierto'},
      ]},
      claims: ['GA-VE-02'],
    },
  ],
};

export const cierre: Capitulo = {
  id: 'cierre',
  numero: 'Fin',
  titulo: 'Cierre',
  segmentos: [
    {
      id: 'ci-01',
      narracion:
        'Hay una ironía en toda esta historia. Los sabios musulmanes que mejor conocían la medicina no necesitaban esconder el parecido con Galeno: Avicena nombraba sus etapas con palabras del Corán, e Ibn Qayyim lo celebraba como una confirmación. Fue en el siglo veinte, cuando Galeno ya estaba refutado, cuando hizo falta leer en el Corán sanguijuelas y somitas para salvar su embriología.',
      visual: {k: 'puntos', titulo: 'En cinco tesis', estilo: 'tesis', puntos: [
        'El Corán y el hadiz coinciden con la embriología griega',
        'El tafsir temprano los lee como medicina antigua: sangre, carne, espalda y pecho',
        'La tradición clásica celebró esa coincidencia con Galeno',
        'Esa embriología es errónea',
        'La influencia es plausible; la copia directa, no demostrada',
      ]},
      claims: ['GA-VE-03'],
    },
    {
      id: 'ci-02',
      narracion:
        'Quizá la pregunta honrada no sea si el Corán copió a Galeno, sino por qué, durante mil años, a nadie le pareció un problema que se parecieran.',
      visual: {k: 'gancho', pregunta: '¿Por qué, durante mil años, a nadie le pareció un problema que se parecieran?'},
    },
  ],
};
