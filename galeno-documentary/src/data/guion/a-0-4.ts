import type {Capitulo} from '../types';

const TAB = 'al-Tabari, Ŷāmiʿ al-bayān (Tafsir), ed. A. M. Šākir, Muʾassasat al-Risāla; texto OpenITI';
const KUHN = 'Galeno, De semine (Περὶ σπέρματος), trad. latina de la ed. Kühn, Opera omnia t. IV, Leipzig, 1822';
const GL = 'Latín de la ed. Kühn con grafía normalizada (s larga, u/v). Cotejado sobre el OCR del escaneo de archive.org.';
const LIT = 'Corpus hipocrático, Sobre la generación — trad. francesa de É. Littré, Œuvres complètes d\'Hippocrate, t. VII, París, 1851';
const FR = 'TRADUCCIÓN PROPIA DESDE EL FRANCÉS DE LITTRÉ';

export const apertura: Capitulo = {
  id: 'apertura',
  numero: '0',
  titulo: 'Un versículo y dos lecturas',
  segmentos: [
    {
      id: 'ap-01',
      narracion:
        'Corán, sura veintitrés. Luego lo pusimos como una gota, nutfa, en un receptáculo seguro. Luego hicimos de la gota una alaqa, de la alaqa una mudga, de la mudga huesos, y revestimos los huesos de carne. Después lo hicimos surgir como otra criatura.',
      visual: {k: 'papel', autor: 'Corán 23:13-14', obra: 'texto citado como lema en ' + TAB, localizador: 'sura de los creyentes (al-Muʾminūn), vv. 13-14', original: 'ثم جعلناه نطفة في قرار مكين ثم خلقنا النطفة علقة فخلقنا العلقة مضغة فخلقنا المضغة عظاما فكسونا العظام لحما ثم أنشأناه خلقا آخر', traduccion: 'Luego lo pusimos como gota (nuṭfa) en un receptáculo seguro. Luego hicimos de la gota una ʿalaqa, e hicimos de la ʿalaqa una muḍga [un bocado masticado], e hicimos de la muḍga huesos, y revestimos los huesos de carne. Después lo hicimos surgir como otra criatura.', ref: 'TAB-23', nota: 'ʿAlaqa: «coágulo» o «trozo de sangre» en la exégesis clásica; «sanguijuela» o «lo que se adhiere» en lecturas modernas.'},
      claims: ['GA-IS-01'],
    },
    {
      id: 'ap-02',
      narracion:
        'En mil novecientos ochenta y tres, el embriólogo Keith Moore publicó una edición de su manual con añadidos islámicos. Allí leía la alaqa como un embrión de unas tres semanas con aspecto de sanguijuela. Maurice Bucaille había ido más lejos: la descripción coránica, decía, corresponde exactamente a lo que hoy sabemos.',
      visual: {k: 'papel', autor: 'Keith L. Moore', obra: 'The Developing Human, 3.ª ed. con «Islamic Additions» (1983)', localizador: 'glosario de términos coránicos', original: '\u2018ALAQAH (Leech or Blood Clot, or any thing suspended or attached to a surface): This term in Qur\u2019an refers to the pre-somite embryo (of about 15-22 ± 2 days) which looks like a leech.', traduccion: 'ʿALAQA (sanguijuela o coágulo, o cualquier cosa suspendida o adherida a una superficie): en el Corán, este término se refiere al embrión presomítico (de unos 15-22 ± 2 días), que parece una sanguijuela.', ref: 'MOORE83'},
      claims: ['GA-AC-04'],
    },
    {
      id: 'ap-03',
      narracion:
        'Hay otra lectura, mucho más antigua: que estos textos reflejan la medicina griega de su tiempo, la de Hipócrates, Aristóteles y, sobre todo, Galeno. Vamos a ponerlos frente a frente con sus textos originales, ver qué dicen los especialistas y cómo los leyeron los primeros comentaristas musulmanes, y repasar en qué se equivocaba Galeno. Una advertencia desde el principio: semejanza no es lo mismo que préstamo, y lo iremos distinguiendo.',
      visual: {k: 'titulo'},
      claims: ['GA-AC-03'],
    },
  ],
};

export const cap1: Capitulo = {
  id: 'cap1',
  numero: 'I',
  titulo: 'Galeno de Pérgamo',
  segmentos: [
    {
      id: 'c1-00',
      narracion: 'Primero, el médico.',
      visual: {k: 'capitulo', numero: 'I', titulo: 'Galeno de Pérgamo', subtitulo: 'h. 130 – h. 200'},
    },
    {
      id: 'c1-01',
      narracion:
        'Claudio Galeno nació en Pérgamo, en Asia Menor; su traductor inglés, Arthur Brock, da el año ciento treinta y uno. Estudió las grandes escuelas filosóficas y, desde los diecisiete años, medicina, en Pérgamo, Esmirna y Alejandría. Fue cirujano de gladiadores y, en Roma, ganó tanta fama como anatomista que acabó atendiendo al emperador Marco Aurelio.',
      visual: {k: 'autor', nombre: 'Galeno de Pérgamo', fechas: 'h. 130 – h. 200', rasgos: ['Sobre las facultades naturales', 'Sobre la semilla (De semine)', 'Sobre la formación del feto', 'Médico de Marco Aurelio'], motivo: 'libro'},
      claims: ['GA-GA-01'],
    },
    {
      id: 'c1-02',
      narracion:
        'Escribió muchísimo, y para nuestro tema importa sobre todo su tratado Sobre la semilla. Su autoridad fue inmensa. Según el historiador De Lacy O\'Leary, una selección de sus tratados se convirtió en el currículo oficial de medicina, y ese currículo se reprodujo en Emesa, en Siria, y en Gundishapur, en Persia, con versiones en siríaco para los estudiantes.',
      visual: {k: 'papel', autor: 'De Lacy O\'Leary', obra: 'How Greek Science Passed to the Arabs (1949)', localizador: 'cap. III, «The Legacy of Greece»', original: 'a selection of his treatises formed the official curriculum for medical study. This curriculum was reproduced at Emesa and Jundi-Shapur and Syriac versions were prepared for the use of Syriac-speaking students.', traduccion: 'una selección de sus tratados formó el currículo oficial de los estudios de medicina. Este currículo se reprodujo en Emesa y en Gundishapur, y se prepararon versiones siríacas para uso de los estudiantes de lengua siríaca.', ref: 'OLEARY'},
      claims: ['GA-TR-01'],
    },
    {
      id: 'c1-03',
      narracion:
        'Galeno no partía de cero. Heredaba seis siglos de embriología griega, y no siempre estaba de acuerdo con ella. Para entender los paralelos hay que distinguir tres voces: los tratados hipocráticos, Aristóteles y el propio Galeno. Y fijar las fechas: Galeno llega al siríaco en el siglo sexto, al árabe en el noveno; el Corán es del séptimo, y las grandes colecciones de hadiz, del noveno.',
      visual: {k: 'linea', titulo: 'Fechas que importan', hitos: [
        {anio: 's. V-IV a. C.', texto: 'Tratados hipocráticos sobre la generación'},
        {anio: 's. IV a. C.', texto: 'Platón, Timeo; Aristóteles, Historia de los animales'},
        {anio: 's. II', texto: 'Galeno, Sobre la semilla'},
        {anio: 'm. 536', texto: 'Sergio de Resaina: Hipócrates y Galeno en siríaco'},
        {anio: 's. VII', texto: 'Corán'},
        {anio: 's. IX', texto: 'Hunayn: Galeno en árabe · al-Bujari (m. 870), Muslim (m. 875)'},
        {anio: 'm. 923', texto: 'al-Tabari, comentario del Corán'},
      ]},
      claims: ['GA-TR-02', 'GA-TR-05'],
    },
  ],
};

export const cap2: Capitulo = {
  id: 'cap2',
  numero: 'II',
  titulo: 'La embriología griega',
  segmentos: [
    {
      id: 'c2-00',
      narracion: 'Empecemos por lo que decían los griegos.',
      visual: {k: 'capitulo', numero: 'II', titulo: 'La embriología griega', subtitulo: 'Hipócrates, Platón, Aristóteles, Galeno'},
    },
    {
      id: 'c2-01',
      narracion:
        'El tratado hipocrático Sobre la generación sostiene que el esperma procede de todo el humor del cuerpo. Su parte más activa y grasa, dice, va a la médula dorsal, y desde allí, pasando junto a los riñones, llega a los genitales. Platón, en el Timeo, une igualmente el conducto del semen con la médula espinal. Retened esta idea: el semen viene de la espalda.',
      visual: {k: 'papel', autor: 'Corpus hipocrático', obra: LIT, localizador: 'cap. 1', original: 'De cette façon, dans l\'homme, se sépare, de l\'humide devenu écumeux, la partie la plus active et la plus grasse, qui va dans la moelle dorsale […] Le sperme, une fois arrivé dans cette moelle, passe le long des reins', traduccion: 'De este modo, en el hombre, del humor que se ha vuelto espumoso se separa la parte más activa y más grasa, que va a la médula dorsal […] El esperma, una vez llegado a esta médula, pasa a lo largo de los riñones', etiquetaTrad: FR, ref: 'HIP-GEN1'},
      claims: ['GA-GR-01', 'GA-GR-02'],
    },
    {
      id: 'c2-01b',
      narracion:
        'Platón lo dice con su lenguaje mítico en el Timeo: los dioses unieron el conducto de los líquidos con el principio vivo de la médula espinal, que el varón desea emitir en el seno fértil de la mujer, como en un campo donde la semilla germina.',
      visual: {k: 'papel', autor: 'Platón', obra: 'Timeo, trad. inglesa de B. Jowett (Project Gutenberg)', localizador: '91a-b', original: 'The outlet for liquids they connected with the living principle of the spinal marrow, which the man has the desire to emit into the fruitful womb of the woman; this is like a fertile field in which the seed is quickened and matured', traduccion: 'Unieron el conducto de los líquidos con el principio vivo de la médula espinal, que el varón desea emitir en el seno fecundo de la mujer; este es como un campo fértil en el que la semilla cobra vida y madura', ref: 'PLAT-TIM'},
      claims: ['GA-GR-02'],
    },
    {
      id: 'c2-02',
      narracion:
        'El mismo tratado afirma que la mujer también tiene semilla. Hombre y mujer tienen ambos semilla fuerte y semilla débil. Si predomina la fuerte, nace un varón; si la débil, una niña: la que se impone en cantidad, dice, prevalece en el producto. Y el hijo se parece más a aquel de los dos padres que aporta más semilla desde cada parte del cuerpo.',
      visual: {k: 'papel', autor: 'Corpus hipocrático', obra: LIT, localizador: 'caps. 6-8', original: 'si la semence plus forte vient des deux côtés, le produit est mâle; si la semence plus faible, le produit est femelle. Celle des deux qui l\'emporte en quantité prédomine aussi dans le produit', traduccion: 'si la semilla más fuerte viene de ambos lados, el producto es varón; si la más débil, el producto es hembra. Aquella de las dos que se impone en cantidad predomina también en el producto', etiquetaTrad: FR, ref: 'HIP-GEN6'},
      claims: ['GA-GR-03'],
    },
    {
      id: 'c2-03',
      narracion:
        'Aristóteles pensaba otra cosa: la mujer no aporta semen, sino sangre menstrual, que el semen del varón activa y da forma. Pero dejó una observación que importa para los cuarenta días. Un embrión varón abortado hacia el día cuarenta, escribe, ya muestra todos sus miembros; antes era una sustancia carnosa sin partes distintas. Los hipocráticos daban treinta días para el varón y cuarenta y dos para la niña.',
      visual: {k: 'papel', autor: 'Aristóteles', obra: 'Historia de los animales, trad. inglesa de D\'Arcy W. Thompson (Oxford, 1910)', localizador: 'libro VII, cap. 3 (583b)', original: 'it having hitherto consisted of a fleshlike substance without distinction of parts […] In the case of a male embryo aborted at the fortieth day […] all the limbs are plain to see', traduccion: 'hasta entonces consistía en una sustancia carnosa sin distinción de partes […] En el caso de un embrión varón abortado hacia el día cuarenta […] todos los miembros se ven con claridad', ref: 'ARIST-HA7'},
      claims: ['GA-GR-04', 'GA-GR-05'],
    },
    {
      id: 'c2-04',
      narracion:
        'Y ahora Galeno. En Sobre la semilla divide toda la formación del feto en cuatro tiempos. En el primero domina el aspecto de semilla. En el segundo, el feto está lleno de sangre, y el corazón, el cerebro y el hígado aún no tienen forma definida. En el tercero se ven con claridad esos tres órganos principales y se esbozan los demás. En el cuarto, todas las partes de los miembros están articuladas.',
      visual: {k: 'papel', autor: 'Galeno', obra: KUHN, localizador: 'libro I, cap. 9 (Kühn IV, pp. 542-543)', original: 'universam foetuum fabricam quatuor temporibus distinguamus […] Postquam vero expletus quidem sanguine fuerit foetus, cor vero et cerebrum ac hepar adhuc indistincta sunt et informia […] hoc secundum tempus erit […] quando tria […] principia manifeste videre licet […] Quartum denique et postremum tempus hoc est, quum jam omnia in artubus sunt plene articulata', traduccion: 'distingamos toda la formación de los fetos en cuatro tiempos […] Cuando el feto ya se ha llenado de sangre, pero el corazón, el cerebro y el hígado aún están indistintos y sin forma […], ese será el segundo tiempo […] [el tercero,] cuando pueden verse con claridad los tres principios […] El cuarto y último tiempo es cuando todas las partes de los miembros están ya plenamente articuladas', ref: 'GAL-SEM1-9', nota: GL, cotejo: ['universam foetuum fabricam quatuor temporibus distinguamus', 'Postquam vero expletus quidem sanguine fuerit foetus', 'cor vero et cerebrum ac hepar adhuc', 'hoc secundum tempus erit', 'principia manifeste videre li', 'Quartum denique et postremum tempus hoc est, quum jam omnia in artubus sunt plene articulata']},
      claims: ['GA-GR-06'],
    },
    {
      id: 'c2-05',
      narracion:
        'Dos detalles más de Galeno. En el capítulo siguiente describe cómo la naturaleza, una vez formados los huesos, siembra la carne sobre todos ellos y a su alrededor; y en el siguiente explica que todo lo carnoso nace de la sangre. Y en el libro segundo toma partido contra Aristóteles: es mucho mejor, escribe, creer lo que se ve, que existe la semilla femenina; las mujeres, como los varones, tienen emisiones durante el sueño.',
      visual: {k: 'papel', autor: 'Galeno', obra: KUHN, localizador: 'libro I, cap. 10 (Kühn IV, p. 550); libro II (Kühn IV, pp. 601-602)', original: 'Simul itaque superseuit et circumseuit omnibus ossibus carnes […] multo sane melius erat, ex apparentibus credere, quod muliebre semen existat […] et effusiones seminis per somnum similiter ut mares patiuntur […] quod ipsum apparens vel maxime redarguit Aristotelem', traduccion: 'Así, a la vez, sembró la carne sobre todos los huesos y alrededor de ellos […] mucho mejor era creer, por lo que se ve, que existe la semilla femenina […] y [las mujeres] sufren emisiones de semilla durante el sueño, igual que los varones […] lo cual, siendo manifiesto, refuta sobre todo a Aristóteles', ref: 'GAL-SEM', nota: GL, cotejo: ['Simul itaque superseuit et circumseuit omnibus ossibus carnes', 'multo sane melius erat, ex apparentibus credere, quod muliebre semen exi', 'effusiones seminis per somnum', 'similiter ut mares pa', 'quod ipsum apparens vel maxime redarguit Ari']},
      claims: ['GA-GR-07', 'GA-GR-08'],
    },
  ],
};

export const cap3: Capitulo = {
  id: 'cap3',
  numero: 'III',
  titulo: 'Los textos islámicos',
  segmentos: [
    {
      id: 'c3-00',
      narracion: 'Ahora, los textos islámicos. Los leemos en árabe, en ediciones de referencia.',
      visual: {k: 'capitulo', numero: 'III', titulo: 'Los textos islámicos', subtitulo: 'Corán y hadiz'},
    },
    {
      id: 'c3-01',
      narracion:
        'Además de la secuencia de la sura veintitrés, el Corán dice en la sura ochenta y seis: que mire el ser humano de qué fue creado. Fue creado de un agua que brota, que sale de entre el sulb, la espalda o el espinazo, y los taraib, una palabra rara cuyo sentido discutían ya los primeros comentaristas.',
      visual: {k: 'papel', autor: 'Corán 86:5-7', obra: 'texto citado como lema en ' + TAB, localizador: 'sura del astro nocturno (al-Ṭāriq), vv. 5-7', original: 'فلينظر الإنسان مم خلق خلق من ماء دافق يخرج من بين الصلب والترائب', traduccion: 'Que mire, pues, el ser humano de qué fue creado: fue creado de un agua que brota, que sale de entre el ṣulb [espalda, espinazo] y los tarāʾib.', ref: 'TAB-86'},
      claims: ['GA-IS-02'],
    },
    {
      id: 'c3-02',
      narracion:
        'En el hadiz aparecen los plazos. Según al-Bujari, el Profeta dijo: cada uno de vosotros es reunido en el vientre de su madre cuarenta días; luego es una alaqa otro tanto, luego una mudga otro tanto; luego Dios envía un ángel que escribe su destino, y se le insufla el espíritu.',
      visual: {k: 'papel', autor: 'al-Bujari, Ṣaḥīḥ', obra: 'ed. M. Z. al-Nāṣir, Dār Ṭawq al-Naŷāt (numeración de ʿAbd al-Bāqī); texto OpenITI', localizador: 'Kitāb badʾ al-jalq, nº 3208 (de ʿAbd Allāh ibn Masʿūd)', original: 'إن أحدكم يجمع خلقه في بطن أمه أربعين يوما، ثم يكون علقة مثل ذلك، ثم يكون مضغة مثل ذلك، ثم يبعث الله ملكا', traduccion: 'Cada uno de vosotros es reunido en su creación en el vientre de su madre cuarenta días; luego es una ʿalaqa otro tanto, luego una muḍga otro tanto; luego Dios envía un ángel', ref: 'BUJ-3208'},
      claims: ['GA-IS-03'],
    },
    {
      id: 'c3-03',
      narracion:
        'También en al-Bujari, el parecido de los hijos. Cuando el hombre se une a la mujer y su agua se adelanta, el parecido es para él; si se adelanta el agua de ella, el parecido es para ella.',
      visual: {k: 'papel', autor: 'al-Bujari, Ṣaḥīḥ', obra: 'ed. M. Z. al-Nāṣir, Dār Ṭawq al-Naŷāt; texto OpenITI', localizador: 'Kitāb aḥādīṯ al-anbiyāʾ, nº 3329 (pregunta de ʿAbd Allāh ibn Salām)', original: 'وأما الشبه في الولد: فإن الرجل إذا غشي المرأة فسبقها ماؤه كان الشبه له، وإذا سبق ماؤها كان الشبه لها', traduccion: 'En cuanto al parecido del hijo: cuando el hombre cubre a la mujer y su agua se le adelanta, el parecido es para él; y si se adelanta el agua de ella, el parecido es para ella', ref: 'BUJ-3329'},
      claims: ['GA-IS-04'],
    },
    {
      id: 'c3-04',
      narracion:
        'Y en Muslim, dos hadices más. En uno, Umm Sulaym pregunta si la mujer tiene sueños como el hombre, y el Profeta responde: ¿de dónde vendría, si no, el parecido? El agua del hombre es espesa y blanca; la de la mujer, fina y amarilla. En el otro, ante un judío que le pregunta por el hijo: cuando se juntan las dos aguas, si la del hombre domina a la de la mujer, sale varón; si domina la de la mujer, sale hembra.',
      visual: {k: 'papel', autor: 'Muslim, Ṣaḥīḥ', obra: 'ed. M. F. ʿAbd al-Bāqī, Dār Iḥyāʾ al-Turāṯ al-ʿArabī; texto OpenITI', localizador: 'Kitāb al-ḥayḍ, nº 315 (de Ṯawbān); véase también nº 311 (Umm Sulaym)', original: 'ماء الرجل أبيض وماء المرأة أصفر فإذا اجتمعا فعلا مني الرجل مني المرأة أذكرا بإذن الله وإذا علا مني المرأة مني الرجل آنثا بإذن الله', traduccion: 'El agua del hombre es blanca y el agua de la mujer amarilla. Cuando se juntan, si el semen del hombre domina al de la mujer, engendran varón, con el permiso de Dios; y si el semen de la mujer domina al del hombre, engendran hembra, con el permiso de Dios', ref: 'MUS-315'},
      claims: ['GA-IS-05', 'GA-IS-06'],
    },
  ],
};

export const cap4: Capitulo = {
  id: 'cap4',
  numero: 'IV',
  titulo: 'Frente a frente',
  segmentos: [
    {
      id: 'c4-00',
      narracion: 'Pongamos ahora los dos grupos de textos uno junto a otro.',
      visual: {k: 'capitulo', numero: 'IV', titulo: 'Frente a frente', subtitulo: 'Siete paralelos'},
    },
    {
      id: 'c4-01',
      narracion:
        'Primero, las etapas: gota, alaqa, mudga, huesos y carne, frente a los cuatro tiempos de Galeno: semilla, feto lleno de sangre, esbozo carnoso y miembros articulados. Segundo, una fase de sangre en ambos. Tercero, la carne que reviste los huesos, en el Corán y en Galeno. Cuarto, los cuarenta días del hadiz y de Aristóteles. Quinto, la semilla de la mujer, en el hadiz de Umm Sulaym, en los hipocráticos y en Galeno. Sexto, el sexo decidido por el agua que domina, en Muslim y en Sobre la generación. Séptimo, el agua que sale de la espalda, en el Corán y en la fisiología hipocrática y platónica.',
      visual: {k: 'tabla', titulo: 'Siete paralelos', columnas: ['Tema', 'Corán y hadiz', 'Medicina griega'], filas: [
        ['Etapas', 'gota → ʿalaqa → muḍga → huesos → carne (23:14)', 'Galeno: semilla → lleno de sangre → esbozo → articulado'],
        ['Fase de sangre', 'ʿalaqa (al-Tabari: «trozo de sangre»)', 'Galeno: «expletus sanguine»'],
        ['Carne sobre los huesos', '«revestimos los huesos de carne»', 'Galeno: «sembró la carne sobre todos los huesos»'],
        ['Cuarenta días', 'Ibn Masʿud (al-Bujari 3208)', 'Aristóteles: varón articulado hacia el día 40'],
        ['Semilla femenina', 'Umm Sulaym (Muslim 311)', 'Hipocráticos; Galeno contra Aristóteles'],
        ['Sexo por predominio', 'Ṯawbān (Muslim 315)', 'Sobre la generación, 6'],
        ['Agua de la espalda', 'Corán 86:7', 'Hipocráticos y Platón: semen por la médula'],
      ], nota: 'Paralelos de contenido. La relación histórica se discute en los caps. V-VIII.'},
      claims: ['GA-PA-01'],
    },
    {
      id: 'c4-02',
      narracion:
        'Pero miremos el cuadro con honradez. Los paralelos más estrechos con el hadiz no son de Galeno, sino de los tratados hipocráticos, seis siglos anteriores. Las etapas no coinciden una a una: Galeno cuenta cuatro tiempos y habla de los huesos y la carne en otro capítulo. Y los cuarenta días de Aristóteles se refieren a cuándo el embrión está articulado, no a tres fases iguales. Lo que el cuadro muestra es un parentesco, no una copia.',
      visual: {k: 'veredicto', titulo: 'Qué muestra el cuadro', items: [
        {texto: 'Coincidencias de contenido numerosas y específicas', estado: 'concedido'},
        {texto: 'Paralelos del hadiz: sobre todo hipocráticos, no galénicos', estado: 'comparacion'},
        {texto: 'Correspondencia exacta etapa por etapa', estado: 'rechazado'},
        {texto: 'Copia literal de un texto griego', estado: 'rechazado'},
      ]},
      claims: ['GA-PA-02'],
    },
  ],
};
