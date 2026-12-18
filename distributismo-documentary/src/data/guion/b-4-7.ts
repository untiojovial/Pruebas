import type {Capitulo} from '../types';

export const cap4: Capitulo = {
  id: 'cap4',
  numero: 'IV',
  titulo: 'La ley natural y la familia que tiene que vender',
  segmentos: [
    {
      id: 'c4-00',
      narracion: 'Este es el duelo filosófico principal. Y conviene empezar por una palabra que se presta a equívocos: natural.',
      visual: {k: 'capitulo', numero: 'IV', titulo: 'La ley natural y la familia que tiene que vender', subtitulo: 'El patrimonio mínimo'},
    },
    {
      id: 'c4-01',
      narracion:
        'En La restauración de la propiedad, Belloc fija dos principios. El primero: restaurar una buena distribución de la propiedad en una sociedad proletaria solo puede lograrse mediante una inversión deliberada de las tendencias económicas naturales. El segundo: el esfuerzo fracasará si no lo acompaña una reglamentación que conserve la propiedad restaurada. Fijaos en el adjetivo deliberada, que la transcripción española que circula omite.',
      visual: {k: 'papel', autor: 'Hilaire Belloc', obra: 'An Essay on the Restoration of Property (1936), cap. II', localizador: 'cita tomada de M. D. Greaney (24-2-2010), que remite a la p. 37 de su edición · no cotejado con el volumen', original: 'any effort to restore the institution of property […] can only be successful through a deliberate reversal of natural economic tendencies. […] our effort will fail unless it be accompanied by regulation making for the preservation of private property, so much of it as shall have been restored.', traduccion: 'cualquier esfuerzo por restaurar la institución de la propiedad […] solo puede tener éxito mediante una inversión deliberada de las tendencias económicas naturales. […] nuestro esfuerzo fracasará si no va acompañado de una reglamentación que conserve la propiedad privada, en la medida en que haya sido restaurada.', ref: 'B5-II', nota: 'Fuente secundaria; la transcripción española aportada omite «deliberada».'},
      claims: ['K-BE-05'],
    },
    {
      id: 'c4-02',
      narracion:
        'Hay quien acusa aquí a Belloc de contradecirse: ¿cómo puede pedir que se invierta una tendencia que él mismo llama natural? Es un error barato. Tendencia económica natural significa una regularidad que surge dadas ciertas condiciones de crédito, herencia y tecnología. Ley natural significa el orden moral que conoce la razón práctica. Una regularidad espontánea puede requerir corrección moral, y Belloc lo dice abiertamente: deliberada.',
      visual: {k: 'distincion', titulo: 'Dos sentidos de «natural»', izquierda: 'Tendencia económica natural', derecha: 'Lex naturalis', pares: [
        ['Regularidad de hecho', 'Orden normativo de la razón práctica'],
        ['Depende de crédito, herencia, tecnología', 'Obliga en toda circunstancia'],
        ['Puede corregirse deliberadamente', 'Puede admitir varias técnicas para cumplirse'],
      ]},
      claims: ['K-AR-04'],
    },
    {
      id: 'c4-03',
      narracion:
        'La crítica seria es otra. Si la restauración exige corregir una tendencia y reglamentar su conservación, ambas condiciones son necesarias, pero nadie ha probado que basten ni que cada reglamento sea justo. Chesterton responde con la imagen del lago: la propiedad repartida no tiene ninguna tendencia económica a desaparecer, salvo cuando es tan pequeña que deja de actuar como propiedad. Concedo la diferencia entre transición y mantenimiento. Pero pregunto qué le pasa al lago cuando la tecnología eleva la inversión mínima o se reparten las herencias.',
      visual: {k: 'papel', autor: 'G. K. Chesterton', obra: 'The Outline of Sanity (1926)', localizador: 'I.1', original: 'there is no economic tendency whatever towards the disappearance of small property, until that property becomes so very small as to cease to act as property at all.', traduccion: 'no hay ninguna tendencia económica a la desaparición de la pequeña propiedad hasta que esa propiedad se vuelve tan pequeña que deja de actuar como propiedad.', ref: 'C1-I1b'},
      claims: ['K-CH-04'],
    },
    {
      id: 'c4-04',
      narracion:
        'Ahora, el centro de la disputa: el patrimonio familiar mínimo. Empiezo por el mejor argumento contrario. Una familia puede perder su vivienda por la imprudencia de uno de sus miembros, por fraude o por abuso, y los hijos tienen intereses propios. Formulado con rigor: si un bien es insustituible para cumplir un deber natural grave y su venta dejaría sin protección a quienes tienen derecho a ella, la autoridad puede tener razones para impedirla. Es un argumento serio. Lo que pesa es la insustituibilidad, el daño y la falta de alternativas.',
      visual: {k: 'debate', rotulo: 'La premisa del adversario, en su mejor forma', parrafos: ['Si un bien es insustituible para cumplir un deber natural grave', 'y su enajenación dejaría sin protección efectiva a quienes tienen derecho a ella,', 'la autoridad puede tener razones suficientes para impedir esa venta.']},
      claims: ['K-AR-05'],
    },
    {
      id: 'c4-05',
      narracion:
        'No todas las protecciones son iguales. No es lo mismo proteger frente al embargo, exigir el consentimiento de ambos cónyuges, controlar ventas que afectan a menores, proteger un valor que puede pasar a otro bien equivalente o prohibir para siempre vender un activo concreto. Llamar inalienabilidad a las cinco es esconder la discusión. Son modelos hipotéticos; no describo ninguna ley vigente.',
      visual: {k: 'tabla', titulo: 'Cinco protecciones distintas (modelos hipotéticos)', columnas: ['Medida', 'Alcance'], filas: [
        ['Inembargabilidad por ciertas deudas', 'Frente a acreedores'],
        ['Consentimiento de ambos cónyuges', 'Frente a la decisión de uno solo'],
        ['Control de ventas que afectan a menores', 'Frente al daño a los hijos'],
        ['Patrimonio protegido sustituible', 'El valor cambia de soporte'],
        ['Prohibición absoluta y perpetua', 'Inmoviliza un bien concreto'],
      ]},
      claims: ['K-AR-05'],
    },
    {
      id: 'c4-06',
      narracion:
        'Cuatro casos. Primero: un padre quiere vender la vivienda sin contar con nadie para malgastar el dinero. El argumento a favor de la protección es fuerte. Segundo: los dos cónyuges quieren vender una casa con escaleras para comprar otra accesible junto al hospital donde atienden a su hija, y reinvierten todo el precio. Si tu regla lo impide, dime cómo sirve ahora al deber natural que invocabas.',
      visual: {k: 'caso', titulo: 'Casos A y B · hipotéticos', lineas: ['A · Venta unilateral para malgastar: la tutela está justificada', 'B · Venta de ambos cónyuges para una casa accesible: la tutela absoluta daña a la hija']},
    },
    {
      id: 'c4-07',
      narracion:
        'Tercero: una pareja sin sucesores quiere vender una finca improductiva para comprar un taller rentable. Inmovilizar la finca destruye justo el patrimonio que se quería conservar. Cuarto: ante una venta forzosa a un comprador dominante, un derecho de tanteo para una cooperativa local o una financiación transitoria sí podrían salvar la explotación. Aquí la protección tiene sentido, si contamos quién la paga y qué ocurre si el retraso agrava la deuda.',
      visual: {k: 'caso', titulo: 'Casos C y D · hipotéticos', lineas: ['C · Finca improductiva → taller rentable: inmovilizarla empobrece', 'D · Venta forzosa a un comprador dominante: tanteo cooperativo o financiación puente pueden protegerla']},
    },
    {
      id: 'c4-08',
      narracion:
        'Santo Tomás da el marco exacto. El deber de criar y educar a los hijos es de ley natural y exige medios reales. Pero en la cuestión noventa y cinco de la Prima Secundae distingue dos maneras de derivar la ley humana de la natural: como conclusión, igual que no matar se sigue de no hacer daño; y como determinación, igual que el arquitecto concreta la forma común de casa en esta casa o en aquella. Un régimen de protección patrimonial es una determinación, no una conclusión.',
      visual: {k: 'cita', fuente: 'Summa Theologiae, I-II, q. 95, a. 2, co.', latin: 'a lege naturali dupliciter potest aliquid derivari, uno modo, sicut conclusiones ex principiis; alio modo, sicut determinationes quaedam aliquorum communium', traduccion: 'De la ley natural algo puede derivarse de dos modos: como las conclusiones de los principios, o como ciertas determinaciones de lo común.', ref: 'ST-I-II-95-2'},
      claims: ['K-TO-01'],
    },
    {
      id: 'c4-09',
      narracion:
        'Y añade la equidad. Ninguna ley general acierta en todos los casos: los legisladores atienden a lo que sucede la mayoría de las veces, y cuando cumplir la letra iría contra la justicia y el bien común, la virtud de la epiqueya manda seguir lo que pide la justicia. Afirmar que una excepción bien justificada viola la ley natural presupone lo que había que probar.',
      visual: {k: 'cita', fuente: 'Summa Theologiae, II-II, q. 120, a. 1, co.', latin: 'non fuit possibile aliquam regulam legis institui quae in nullo casu deficeret, sed legislatores attendunt ad id quod in pluribus accidit', traduccion: 'No fue posible establecer una regla legal que no fallara en ningún caso; los legisladores atienden a lo que sucede en la mayoría de los casos.', ref: 'ST-II-II-120-1'},
      claims: ['K-TO-02'],
    },
    {
      id: 'c4-10',
      narracion:
        'El defensor de Belloc puede replicar: mi mínimo protegido puede cambiar de soporte; solo exijo que no desaparezca. Entonces has corregido la versión absoluta, y tu propuesta es mucho más defendible. Queda por justificar el umbral, las excepciones y por qué esa tutela exigiría abandonar una economía de empresa que también puede incorporarla. Una familia puede tener el deber de conservar los medios con que cuida a sus hijos y cumplirlo precisamente vendiendo esta casa. Si conservar la piedra destruye el bien de la familia, dime a quién protege tu ley.',
      visual: {k: 'veredicto', titulo: 'Veredicto sobre el patrimonio mínimo', items: [
        {texto: 'Deber natural de procurar medios reales a la familia', estado: 'concedido'},
        {texto: 'Protección sustituible del valor: defendible y compatible con una economía de empresa', estado: 'concedido'},
        {texto: 'Prohibición absoluta de vender un bien concreto', estado: 'rechazado'},
        {texto: 'Umbral, excepciones y representación de la familia', estado: 'abierto'},
      ]},
      claims: ['K-AR-05'],
    },
  ],
};

export const cap5: Capitulo = {
  id: 'cap5',
  numero: 'V',
  titulo: '¿La persona o la familia?',
  segmentos: [
    {
      id: 'c5-00',
      narracion: 'Primero, una pregunta para quien defiende el capitalismo. Si el precio de que una empresa sea competitiva es que ninguno de sus trabajadores pueda formar una familia, ¿a qué llamas éxito? Y ahora otra para el adversario: si un joven aún no ha fundado una familia, ¿deja por ello de ser sujeto de derechos económicos?',
      visual: {k: 'capitulo', numero: 'V', titulo: '¿La persona o la familia?', subtitulo: 'Un falso dilema'},
    },
    {
      id: 'c5-01',
      narracion:
        'La objeción mejorada no niega que existan individuos. Denuncia horarios, salarios, vivienda y crédito pensados como si cada persona fuera un consumidor sin hijos ni mayores a su cargo y disponible a cualquier hora. Si un tipo de capitalismo necesita que el cuidado sea invisible, merece una condena moral. Lo concedo sin reservas.',
      visual: {k: 'veredicto', titulo: 'Concesión', items: [{texto: 'Un orden que necesita invisibilizar el cuidado familiar merece condena moral', estado: 'concedido'}]},
      claims: ['K-AR-06'],
    },
    {
      id: 'c5-02',
      narracion:
        'Ahora, los textos. El Concilio dice que el hombre es el autor, el centro y el fin de toda la vida económico-social. El Compendio de doctrina social dice que la familia debe ser considerada protagonista esencial de la vida económica. Y Gaudium et spes, en el número setenta y uno, dice que la propiedad asegura una zona necesaria para la autonomía personal y familiar. Personal y familiar. Esa conjunción vale más que cinco minutos de retórica.',
      visual: {k: 'tabla', titulo: 'La Iglesia afirma las dos cosas', columnas: ['Texto', 'Literal'], filas: [
        ['Gaudium et spes 63', '«el hombre es el autor, el centro y el fin de toda la vida económico-social»'],
        ['Compendio DSI 248', 'la familia «debe ser considerada protagonista esencial de la vida económica»'],
        ['Compendio DSI 249', 'el derecho al fruto del trabajo atañe a la persona «también como miembro de una familia»'],
        ['Gaudium et spes 71', 'la propiedad asegura una zona «para la autonomía personal y familiar»'],
      ], nota: 'Traducción oficial española, vatican.va'},
      claims: ['K-MA-01'],
    },
    {
      id: 'c5-03',
      narracion:
        'Y Belloc no lo contradice. Recordad su frase: la propiedad da libertad económica al individuo o a la familia que la posee. Individuo o familia. Eso basta para no usarle como prueba de que el individuo carece de relevancia propia, aunque tampoco le convierte en un personalista. Santo Tomás añade el límite decisivo: el hombre no se ordena a la comunidad política según todo lo que es y tiene; todo lo que es, puede y tiene debe ordenarse a Dios.',
      visual: {k: 'cita', fuente: 'Summa Theologiae, I-II, q. 21, a. 4, ad 3', latin: 'homo non ordinatur ad communitatem politicam secundum se totum, et secundum omnia sua', traduccion: 'El hombre no se ordena a la comunidad política según todo su ser y según todas sus cosas.', ref: 'ST-I-II-21-4-ad3'},
      claims: ['K-TO-03', 'K-BE-01'],
    },
    {
      id: 'c5-04',
      narracion: 'Pongámoslo en forma de silogismo.',
      visual: {k: 'silogismo', titulo: 'Centralidad personal no es individualismo', premisas: [
        'Si reconocer a la persona como centro del orden económico fuera en sí individualista, una doctrina que lo afirmase sería individualista',
        'El Concilio afirma esa centralidad junto con la sociabilidad humana, la dignidad de la familia y el bien de todos',
      ], conclusion: 'Quien acepta esa enseñanza no puede identificar la centralidad de la persona, por sí sola, con el individualismo que condena', advertencia: 'No prueba que la economía actual respete a la persona: obliga a señalar qué reglas concretas subordinan la familia'},
      claims: ['K-AR-06'],
    },
    {
      id: 'c5-05',
      narracion:
        'Dos empresas privadas pagan el mismo sueldo. Una publica los turnos con antelación, respeta los descansos, admite representación laboral y permite atender urgencias familiares. La otra cambia los horarios la víspera y penaliza a quien cuida de sus padres. Ser privadas no las iguala: la segunda merece un reproche que la primera evita. Y en un taller familiar donde una hija adulta trabaja sin cobrar y no puede decidir su futuro, la etiqueta familiar no decide si se le ha hecho justicia.',
      visual: {k: 'distincion', titulo: 'La etiqueta no juzga · casos hipotéticos', izquierda: 'Empresa privada A', derecha: 'Empresa privada B', pares: [
        ['Turnos con antelación', 'Horarios cambiados la víspera'],
        ['Representación laboral', 'Represalias de hecho'],
        ['Permite atender urgencias familiares', 'Penaliza a quien cuida'],
      ]},
    },
  ],
};

export const cap6: Capitulo = {
  id: 'cap6',
  numero: 'VI',
  titulo: 'La venta de Bernabé y el dinero de Ananías',
  segmentos: [
    {
      id: 'c6-00',
      narracion: 'Se invoca a menudo a los primeros cristianos como modelo económico. Hay que leer los textos enteros.',
      visual: {k: 'capitulo', numero: 'VI', titulo: 'Bernabé y Ananías', subtitulo: 'Hechos 2, 4 y 5'},
    },
    {
      id: 'c6-01',
      narracion:
        'Los Hechos cuentan que nadie consideraba sus bienes como propios, que ninguno padecía necesidad y que quienes tenían tierras o casas las vendían y ponían el dinero a disposición de los apóstoles. Y dan un ejemplo: José, llamado Bernabé, vendió un campo y entregó el dinero. El gesto que Lucas celebra es una venta. ¿Cómo se deduce de él, sin otra premisa, que la autoridad civil deba prohibir la venta de cierto patrimonio?',
      visual: {k: 'documento', etiqueta: 'ESCRITURA', titulo: 'Hechos de los Apóstoles 4, 34-37', fecha: 'Biblia, vatican.va', texto: '«Ninguno padecía necesidad, porque todos los que poseían tierras o casas las vendían y ponían el dinero a disposición de los Apóstoles […]. Y así José, llamado por los Apóstoles Bernabé […], que poseía un campo, lo vendió, y puso el dinero a disposición de los Apóstoles.»', fuente: 'Traducción de la Conferencia Episcopal Argentina, vatican.va', ref: 'HCH-4'},
      claims: ['K-ES-01'],
    },
    {
      id: 'c6-02',
      narracion:
        'El distributista puede responder que no sabemos si aquel campo era el patrimonio imprescindible de su familia. Es verdad. Pero el texto tampoco prueba que toda protección patrimonial sea injusta. Simplemente no especifica la regla. Y en el capítulo quinto, Pedro le dice a Ananías: ¿acaso no eras dueño de quedarte con él? Y después de venderlo, ¿no podías guardarte el dinero? El pecado fue la mentira.',
      visual: {k: 'documento', etiqueta: 'ESCRITURA', titulo: 'Hechos de los Apóstoles 5, 4', fecha: 'Biblia, vatican.va', texto: '«¿Acaso no eras dueño de quedarte con él? Y después de venderlo, ¿no podías guardarte el dinero? […] No mentiste a los hombres sino a Dios.»', fuente: 'Traducción de la Conferencia Episcopal Argentina, vatican.va', ref: 'HCH-5'},
      claims: ['K-ES-01'],
    },
    {
      id: 'c6-03',
      narracion:
        'Benedicto dieciséis da la interpretación católica: a medida que la Iglesia se extendía, resultaba imposible mantener aquella forma radical de comunión material, pero el núcleo permaneció. En la comunidad de los creyentes no debe haber una pobreza que niegue a alguien lo necesario para una vida decorosa. Inspiración, sí; identidad institucional con el programa de Belloc, no.',
      visual: {k: 'documento', etiqueta: 'MAGISTERIO', titulo: 'Deus caritas est, 20', fecha: 'Benedicto XVI · 2005', texto: '«A medida que la Iglesia se extendía, resultaba imposible mantener esta forma radical de comunión material. Pero el núcleo central ha permanecido: en la comunidad de los creyentes no debe haber una forma de pobreza en la que se niegue a alguien los bienes necesarios para una vida decorosa.»', fuente: 'vatican.va', ref: 'DCE-20'},
      claims: ['K-MA-02'],
    },
    {
      id: 'c6-04',
      narracion:
        'Pero la pregunta se vuelve contra mí. ¿Qué me queda de los Hechos, aparte de que Ananías podía vender? Una obligación concreta: que nadie carezca de lo necesario, que el salario alcance, que el enfermo sea atendido. Si mi defensa de la empresa no produce nada de eso, mi lectura es selectiva.',
      visual: {k: 'veredicto', titulo: 'Lo que los Hechos exigen también al capitalista', items: [
        {texto: 'Que nadie carezca de lo necesario para una vida decorosa', estado: 'concedido'},
        {texto: 'Que la caridad se organice, no solo que se predique', estado: 'concedido'},
        {texto: 'Un estatuto civil obligatorio de la propiedad empresarial', estado: 'premisa'},
      ]},
    },
  ],
};

export const cap7: Capitulo = {
  id: 'cap7',
  numero: 'VII',
  titulo: 'Santo Tomás ante el comerciante y el inversor',
  segmentos: [
    {
      id: 'c7-00',
      narracion: 'Vamos ahora a santo Tomás, y en forma de disputa: cada artículo responde a una pregunta.',
      visual: {k: 'capitulo', numero: 'VII', titulo: 'Santo Tomás ante el comerciante y el inversor', subtitulo: 'Cuatro preguntas'},
    },
    {
      id: 'c7-01',
      narracion:
        '¿Para qué es buena la propiedad privada? Tomás da tres razones: cada uno cuida mejor lo suyo, los asuntos se ordenan mejor y hay más paz. Un distributista puede usarlas con fuerza contra el propietario ausente y la gestión irresponsable, y tiene razón al hacerlo. Pero una dirección profesional identificable, sujeta a control y que puede ser destituida, también realiza parte de esos bienes. Saber cuál lo hace mejor exige estudiar incentivos, conocimiento y rendición de cuentas.',
      visual: {k: 'anim', nombre: 'tresRazones'},
      claims: ['K-TO-04'],
    },
    {
      id: 'c7-02',
      narracion:
        'Y en la cuestión cincuenta y siete añade algo que ningún bando debe olvidar: este campo, considerado en sí mismo, no tiene por qué ser de uno más que de otro; pero considerado en cuanto a la oportunidad de cultivarlo y su uso pacífico, tiene cierta conmensuración para ser de uno y no de otro. La razón natural justifica la apropiación. No revela un tamaño de empresa.',
      visual: {k: 'cita', fuente: 'Summa Theologiae, II-II, q. 57, a. 3, co.', latin: 'si enim consideretur iste ager absolute, non habet unde magis sit huius quam illius, sed si consideretur quantum ad opportunitatem colendi et ad pacificum usum agri', traduccion: 'Pues si se considera este campo en absoluto, no tiene por qué ser de este más que de aquel; pero si se considera en cuanto a la oportunidad de cultivarlo y al uso pacífico del campo…', ref: 'ST-II-II-57-3'},
      claims: ['K-TO-05'],
    },
    {
      id: 'c7-03',
      narracion:
        '¿Puede ser honesto ganar dinero comerciando? Tomás desconfía del comercio que busca ganancia sin término, pero admite el beneficio moderado ordenado al sustento de la casa, al socorro del necesitado y a la utilidad pública, buscado como estipendio del trabajo. El intermediario que transporta y abastece cumple una función. Ni la ganancia es explotación por definición, ni todo precio aceptado es justo.',
      visual: {k: 'cita', fuente: 'Summa Theologiae, II-II, q. 77, a. 4, co.', latin: 'lucrum expetit non quasi finem, sed quasi stipendium laboris', traduccion: 'Busca la ganancia no como fin, sino como estipendio de su trabajo.', ref: 'ST-II-II-77-4'},
      claims: ['K-TO-06'],
    },
    {
      id: 'c7-04',
      narracion:
        '¿Puede participar en el beneficio quien no trabaja en la fábrica? Esta es la pieza clave. En el préstamo, la propiedad del dinero pasa al prestatario. Pero quien confía su dinero a un mercader o a un artesano a modo de sociedad conserva el dominio, el mercader negocia con él a riesgo del dueño, y por eso puede pedir lícitamente una parte del beneficio.',
      visual: {k: 'cita', fuente: 'Summa Theologiae, II-II, q. 78, a. 2, ad 5', latin: 'ille qui committit pecuniam suam vel mercatori vel artifici per modum societatis cuiusdam, non transfert dominium pecuniae suae in illum, sed remanet eius, ita quod cum periculo ipsius mercator de ea negotiatur', traduccion: 'Quien confía su dinero a un mercader o a un artesano a modo de cierta sociedad no le transfiere su dominio, sino que sigue siendo suyo, de modo que el mercader negocia con él a riesgo del propietario.', ref: 'ST-II-II-78-2-ad5'},
      claims: ['K-TO-07'],
    },
    {
      id: 'c7-05',
      narracion:
        'Si existe al menos una aportación lícita de capital a riesgo con participación en el beneficio, cae la máxima de que cobrar parte de un beneficio sin trabajar en el oficio sea siempre usura o parasitismo. No vendo más de lo demostrado: el accionista moderno es titular de acciones, no dueño de cada máquina, y el riesgo no santifica una operación injusta. El distributista dirá: también admitimos acciones. Exacto. Entonces explícame qué vuelve ilegítima la inversión externa a partir de cierto tamaño, o reconoce que tu reparo es prudencial y se refiere al poder. Ahí sí podemos discutir.',
      visual: {k: 'maquina', capas: {propietarios: 'Aportantes externos a riesgo', direccion: 'Gerencia sujeta a control', trabajadores: 'Asalariados con salario justo', resultados: 'Beneficio para quien arriesga'}, destacar: 'propietarios', titulo: 'Capa 1 · ¿quién pone el capital?'},
      claims: ['K-AR-07'],
    },
    {
      id: 'c7-06',
      narracion:
        'Queda la objeción metafísica: el capitalismo tendría una esencia moral invariable. Su versión seria dice que una institución puede empujar hacia la acumulación sin término aunque sus directivos sean buenas personas. Es verdad. Pero el tamaño, la concentración del voto y la sumisión al rendimiento financiero admiten grados. Si alguien define capitalismo como soberanía absoluta del capital, condeno esa soberanía; ahora que me pruebe que toda empresa con salarios y beneficio la necesita. Y si yo llamo abuso a todo mal sistemático, que me exija probar que mis correcciones funcionan. Nadie puede blindarse con el diccionario.',
      visual: {k: 'distincion', titulo: 'Nadie gana con el diccionario', izquierda: 'Varía en grado', derecha: 'Exige prueba', pares: [
        ['Tamaño de la empresa', '¿Toda empresa con salarios exige soberanía del capital?'],
        ['Concentración del voto', '¿Son realizables y duraderas las correcciones?'],
        ['Sumisión al rendimiento financiero', '¿Qué rasgos son definitorios y cuáles contingentes?'],
      ]},
      claims: ['K-AR-02'],
    },
  ],
};
