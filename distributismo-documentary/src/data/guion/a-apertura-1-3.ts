import type {Capitulo} from '../types';

const CLARA0 = {propietarios: 'Inversores externos', direccion: 'Dirección contratada', trabajadores: 'Clara y 40 asalariados', resultados: 'Salarios + participación en resultados'};

export const apertura: Capitulo = {
  id: 'apertura',
  numero: '0',
  titulo: 'Clara y la máquina',
  segmentos: [
    {
      id: 'ap-01',
      narracion:
        'Clara sabe reparar esta máquina. Sabe por qué se ha parado, cuánto cuesta una hora sin producir y qué pieza hay que cambiar. Lo que no tiene son los seiscientos mil euros que cuesta instalarla.',
      visual: {k: 'caso', titulo: 'Una nave en Aragón · Caso hipotético', lineas: ['Clara: técnica de mantenimiento, dos hijos', 'Célula de visión artificial: 600.000 €', 'Ahorros de Clara: 30.000 €']},
    },
    {
      id: 'ap-02',
      narracion:
        'Una empresa le ofrece un salario digno, participación en resultados y libertad para invertir sus ahorros donde prefiera. Otra le propone entrar como socia, votar las decisiones y aportar una parte importante del dinero que guarda para su familia. Clara elige la primera. Quiero que alguien me explique qué principio de santo Tomás acaba de violar.',
      visual: {k: 'maquina', capas: CLARA0, titulo: 'Opción elegida por Clara'},
    },
    {
      id: 'ap-03',
      narracion:
        'Si has pensado que Chesterton la obligaría a comprar la máquina, te voy a complicar el argumento. Chesterton conocía una razón excelente para que Clara invirtiera fuera de su empresa. La dejó escrita: algunos distributistas, cuenta, creen que el obrero sería más independiente si su pequeño capital estuviera invertido en otra parte. Todos coinciden, añade, en que debe tener capital que invertir.',
      visual: {k: 'papel', autor: 'G. K. Chesterton', obra: 'The Outline of Sanity (1926)', localizador: 'II.2, «A Misunderstanding about Method»', original: 'Some Distributists dislike the idea of the workman having shares only where he has work; they think he would be more independent if his little capital were invested elsewhere; but they all agree that he ought to have the capital to invest.', traduccion: 'A algunos distributistas les desagrada que el obrero tenga acciones solo donde trabaja; creen que sería más independiente si su pequeño capital estuviera invertido en otra parte; pero todos coinciden en que debe tener capital que invertir.', ref: 'C1-II2', nota: 'Chesterton recoge una opinión; su preferencia personal es otra (véase cap. VII).'},
      claims: ['K-CH-01'],
    },
    {
      id: 'ap-04',
      narracion:
        'Por eso merece la pena discutir con él. Y queda una segunda pregunta abierta: si el gran enemigo de Belloc era la dependencia, ¿qué ocurre cuando el dueño de la tienda depende más de un solo cliente que Clara de su jefe?',
      visual: {k: 'titulo'},
    },
  ],
};

export const cap1: Capitulo = {
  id: 'cap1',
  numero: 'I',
  titulo: 'La mejor objeción distributista',
  segmentos: [
    {
      id: 'c1-00',
      narracion: 'Antes de contestar a nadie, hay que dejarle hablar entero. Esta es la mejor versión del argumento contrario que sé construir.',
      visual: {k: 'capitulo', numero: 'I', titulo: 'La mejor objeción distributista', subtitulo: 'Hacerle justicia antes de contestar'},
    },
    {
      id: 'c1-01',
      narracion:
        'Podéis concederme la propiedad privada sobre el papel y organizar la sociedad de tal manera que mi hijo jamás pueda comprar un taller. Si unas pocas empresas deciden quién accede al crédito, quién puede distribuir mercancías y bajo qué condiciones se consigue trabajo, darme libertad contractual apenas altera mi posición. Puedo elegir a quién pedir permiso para vivir, pero sigo teniendo que pedirlo.',
      visual: {k: 'debate', rotulo: 'Argumento distributista reconstruido · no es una cita histórica', parrafos: ['«Podéis concederme la propiedad privada sobre el papel y organizar la sociedad de tal manera que mi hijo jamás pueda comprar un taller.»', '«Puedo elegir a quién pedir permiso para vivir, pero sigo teniendo que pedirlo.»']},
    },
    {
      id: 'c1-02',
      narracion:
        'Una familia debe sostener a sus miembros, educar a sus hijos, cuidar a sus mayores y transmitir algo a la generación siguiente. Son obligaciones anteriores al Estado. Si el régimen económico hace materialmente imposible cumplirlas con independencia, hay razones de justicia para cambiar el régimen, aunque cada compraventa aislada parezca voluntaria.',
      visual: {k: 'debate', rotulo: 'Argumento distributista reconstruido', parrafos: ['Sostener · educar · cuidar · transmitir', 'Obligaciones anteriores al Estado', 'Si el régimen las hace imposibles, hay razones de justicia para cambiarlo']},
    },
    {
      id: 'c1-03',
      narracion:
        'Belloc ofrece una respuesta institucional: corregir las fuerzas que concentran, proteger el patrimonio recuperado, favorecer al pequeño patrono y repartir el dominio de las empresas que necesitan gran escala. La ley ya interviene cuando garantiza contratos, sociedades y herencias. ¿Por qué sería neutral proteger al acreedor y arbitrario proteger a la familia? Quien rechace el distributismo tendrá que ofrecer una forma más convincente de impedir que la libertad económica de unos pocos se convierta en el gobierno privado de todos los demás.',
      visual: {k: 'debate', rotulo: 'Argumento distributista reconstruido', parrafos: ['¿Por qué sería neutral proteger al acreedor y arbitrario proteger a la familia?', '¿Cómo impedir que la libertad económica de unos pocos se convierta en el gobierno privado de todos los demás?']},
    },
    {
      id: 'c1-04',
      narracion:
        'Es un argumento serio, y tiene base textual. En un ensayo sobre la propiedad, Belloc escribe que cobrar un salario suficiente no es lo mismo que poseer, porque quien paga el salario controla a quien lo recibe. Y que todo el sentido de la propiedad es la libertad económica que concede al individuo o a la familia que la posee.',
      visual: {k: 'papel', autor: 'Hilaire Belloc', obra: '«Property» (reproducido en The Distributist Review)', localizador: 'texto íntegro en línea; fecha de composición sin confirmar', original: 'To be paid a sufficient wage is not the same thing as to own; for he who pays the wage controls him who receives it. The whole meaning of property is the economic freedom which it bestows upon the individual or family possessing it.', traduccion: 'Cobrar un salario suficiente no es lo mismo que poseer, porque quien paga el salario controla a quien lo recibe. Todo el sentido de la propiedad es la libertad económica que concede al individuo o a la familia que la posee.', ref: 'B2'},
      claims: ['K-BE-01'],
    },
    {
      id: 'c1-05',
      narracion:
        'Si mi tesis fuera que Belloc nunca formuló un programa económico, acabaría de quedar refutado. Tiene un diagnóstico, unos fines, instrumentos de transición e instituciones de conservación. Así que separemos cuatro afirmaciones distintas.',
      visual: {k: 'veredicto', titulo: 'Cuatro proposiciones independientes', items: [
        {texto: 'A. Belloc propone un sistema reconocible', estado: 'concedido'},
        {texto: 'B. Ampliar la propiedad es un fin compatible con la doctrina social', estado: 'concedido'},
        {texto: 'C. Sus instrumentos son superiores aquí y ahora', estado: 'comparacion'},
        {texto: 'D. Todo otro orden de empresa contradice el derecho natural', estado: 'premisa'},
      ]},
      claims: ['K-AR-01'],
    },
    {
      id: 'c1-06',
      narracion:
        'Concedo la A. Concedo la B. La C exige una comparación que todavía no hemos visto. Y la D necesita una premisa que no aparece en ningún texto. Si un defensor de Belloc nunca ha sostenido la D, la retiro de su boca y discutimos la C, que es lo interesante. Lo que sería deshonesto es exigir una prueba de necesidad universal a quien solo ha hecho una recomendación prudencial.',
      visual: {k: 'veredicto', titulo: 'Dónde está la discusión', items: [
        {texto: 'A y B: concedidas sin reservas', estado: 'concedido'},
        {texto: 'C: se decide comparando resultados, costes y alternativas', estado: 'comparacion'},
        {texto: 'D: premisa ausente; contraria al Magisterio (QA 64; CA 43)', estado: 'rechazado'},
      ]},
      claims: ['K-AR-01'],
    },
  ],
};

export const cap2: Capitulo = {
  id: 'cap2',
  numero: 'II',
  titulo: '¿Qué llama capitalismo cada uno?',
  segmentos: [
    {
      id: 'c2-00',
      narracion: 'Media discusión desaparece cuando se definen los términos. La otra media empieza ahí.',
      visual: {k: 'capitulo', numero: 'II', titulo: '¿Qué llama capitalismo cada uno?', subtitulo: 'El jardín y la fábrica'},
    },
    {
      id: 'c2-01',
      narracion:
        'Chesterton lo dice con una precisión que muchos de sus lectores olvidan. Si capitalismo significa propiedad privada, él es capitalista. Si significa capital, todo el mundo lo es. Pero si significa esa situación concreta en la que el capital solo llega a la masa en forma de salario, entonces sí significa algo. Y propone otro nombre: proletarismo.',
      visual: {k: 'papel', autor: 'G. K. Chesterton', obra: 'The Outline of Sanity (1926)', localizador: 'I.1, «The Beginning of the Quarrel»', original: 'If capitalism means private property, I am capitalist. If capitalism means capital, everybody is capitalist. But if capitalism means this particular condition of capital, only paid out to the mass in the form of wages, then it does mean something.', traduccion: 'Si capitalismo significa propiedad privada, soy capitalista. Si capitalismo significa capital, todo el mundo es capitalista. Pero si capitalismo significa esta condición particular del capital, que solo llega a la masa en forma de salarios, entonces sí significa algo.', ref: 'C1-I1'},
      claims: ['K-CH-02'],
    },
    {
      id: 'c2-02',
      narracion:
        'Atención al condicional. Chesterton no defiende aquí el capitalismo contemporáneo: critica que la mayoría solo tenga salario porque no tiene capital. Y eso impone una prueba de honestidad a ambos. Si llamo capitalismo a cualquier economía con propiedad privada, gano por definición. Si el distributista llama distributismo a cualquier proyecto con más propietarios, hace lo mismo.',
      visual: {k: 'distincion', titulo: 'Ganar por definición no vale', izquierda: 'Trampa del capitalista', derecha: 'Trampa del distributista', pares: [
        ['«Capitalismo» = toda propiedad privada', '«Distributismo» = todo proyecto con más propietarios'],
        ['Cualquier mal sistemático es un «abuso»', 'Cualquier gran empresa es «proletarismo»'],
      ]},
      claims: ['K-AR-02'],
    },
    {
      id: 'c2-03',
      narracion:
        'El debate real empieza cuando dos personas que quieren más familias propietarias discrepan sobre quién puede invertir, quién manda, quién soporta las pérdidas, qué tamaño puede alcanzar la empresa y hasta dónde debe llegar la ley. Fijaos en la máquina de Clara. Va a quedarse quieta durante todo el vídeo. Lo que cambia son estas cuatro capas.',
      visual: {k: 'maquina', capas: CLARA0, titulo: 'La misma máquina, cuatro preguntas'},
    },
    {
      id: 'c2-04',
      narracion:
        'Chesterton tiene una razón más honda que la económica. La propiedad, escribe, es sencillamente el arte de la democracia: que cada hombre tenga algo que pueda moldear a su imagen. Por eso los grandes magnates son, para él, enemigos de la propiedad: enemigos de sus propios límites. Poseer una casa, tener una participación en bolsa y gobernar una empresa realizan bienes humanos distintos. Reducir este argumento al valor del jardín sería no haber entendido el libro.',
      visual: {k: 'papel', autor: 'G. K. Chesterton', obra: "What's Wrong with the World (1910)", localizador: 'parte I, cap. VI, «The Enemies of Property»', original: 'Property is merely the art of the democracy. It means that every man should have something that he can shape in his own image, as he is shaped in the image of heaven.', traduccion: 'La propiedad es sencillamente el arte de la democracia. Significa que cada hombre debe tener algo que pueda moldear a su propia imagen, como él está hecho a imagen del cielo.', ref: 'C2'},
      claims: ['K-CH-03'],
    },
    {
      id: 'c2-05',
      narracion:
        'Belloc, en cambio, define con la precisión de un jurista. El Estado servil es aquel en el que un número considerable de familias e individuos está obligado por el derecho positivo a trabajar en provecho de otros. Y lee la frase siguiente, que casi nadie cita: no es servil una sociedad en la que se trabaja, indirectamente, por miedo a la indigencia. La frontera, dice, está en la coacción jurídica.',
      visual: {k: 'papel', autor: 'Hilaire Belloc', obra: 'The Servile State (Foulis, 1912)', localizador: 'sección I, definiciones', original: 'That arrangement of society in which so considerable a number of the families and individuals are constrained by positive law to labour for the advantage of other families and individuals as to stamp the whole community with the mark of such labour we call The Servile State.', traduccion: 'Llamamos Estado servil a la organización de la sociedad en la que un número tan considerable de familias e individuos está obligado por el derecho positivo a trabajar en provecho de otras familias e individuos, que toda la comunidad queda marcada por ese trabajo.', ref: 'B1-def', nota: 'Excluye expresamente el trabajo motivado «indirectamente por miedo a la indigencia».'},
      claims: ['K-BE-02'],
    },
    {
      id: 'c2-06',
      narracion:
        'Retened esta definición. En una conferencia posterior, Belloc describe su sociedad como una de esclavos asalariados, en la que un hombre teme perder su empleo más que ninguna otra cosa. No es una contradicción: es una analogía polémica, no la categoría jurídica de mil novecientos doce. Y el argumento del Estado servil depende de la segunda.',
      visual: {k: 'papel', autor: 'Hilaire Belloc', obra: '«The Restoration of Property» (conferencia, reproducida en The Distributist Review)', localizador: 'texto en línea; fecha de composición sin confirmar', original: 'It is a state in which by far the greater part of men are attuned to being wage slaves, that is, a state of society in which a man is more afraid of losing his job than of anything else.', traduccion: 'Es un estado en el que la inmensa mayoría de los hombres se ha habituado a ser esclavos asalariados, es decir, una sociedad en la que un hombre teme perder su empleo más que ninguna otra cosa.', ref: 'B4'},
      claims: ['K-BE-03'],
    },
  ],
};

export const cap3: Capitulo = {
  id: 'cap3',
  numero: 'III',
  titulo: 'Locke, la propiedad inglesa y los datos',
  segmentos: [
    {
      id: 'c3-00',
      narracion: 'Hay una genealogía muy repetida: Locke inventa el capitalismo y el dinero bendice la concentración. Merece leerse despacio.',
      visual: {k: 'capitulo', numero: 'III', titulo: 'Locke, la propiedad inglesa y los datos', subtitulo: 'Origen, justificación y persistencia'},
    },
    {
      id: 'c3-01',
      narracion:
        'En el parágrafo cincuenta del Segundo tratado, Locke sostiene que los hombres, al dar valor al oro y a la plata por un consentimiento tácito y voluntario, han aceptado una posesión desproporcionada y desigual de la tierra. La pregunta católica es legítima: ¿hasta dónde llega el consentimiento de quien nace siglos después sin bienes productivos? Puedo rechazar que el consentimiento al dinero santifique cualquier reparto.',
      visual: {k: 'papel', autor: 'John Locke', obra: 'Second Treatise of Government (1690)', localizador: 'cap. V, § 50', original: 'it is plain, that men have agreed to a disproportionate and unequal possession of the earth, they having, by a tacit and voluntary consent, found out, a way how a man may fairly possess more land than he himself can use the product of', traduccion: 'es claro que los hombres han consentido una posesión desproporcionada y desigual de la tierra, al haber encontrado, por un consentimiento tácito y voluntario, un modo en que un hombre puede poseer legítimamente más tierra de la que puede aprovechar', ref: 'L1-50'},
      claims: ['K-LO-01'],
    },
    {
      id: 'c3-02',
      narracion:
        'Pero hay cuatro afirmaciones que no se siguen unas de otras. Que Locke justifica posesiones desiguales se discute leyendo el texto. Que sus ideas influyeron en ciertas instituciones exige historia. Que esas instituciones concentraron la riqueza exige mecanismos y datos. Y que toda economía de empresa necesite aceptar la justificación de Locke exige una conexión conceptual que nadie ha mostrado.',
      visual: {k: 'veredicto', titulo: 'Cuatro afirmaciones distintas', items: [
        {texto: 'Locke justifica posesiones desiguales → leer el texto', estado: 'concedido'},
        {texto: 'Influyó en instituciones concretas → historia de la recepción', estado: 'comparacion'},
        {texto: 'Esas instituciones concentraron → mecanismos y evidencia', estado: 'comparacion'},
        {texto: 'Toda empresa presupone a Locke → conexión no demostrada', estado: 'premisa'},
      ]},
      claims: ['K-AR-03'],
    },
    {
      id: 'c3-03',
      narracion:
        'Y es el propio Belloc quien complica la genealogía simple. En El Estado servil, el gran despojo de la propiedad inglesa empieza con la disolución de los monasterios y la concentración de tierras bajo los Tudor, más de un siglo antes del Segundo tratado. Locke pudo racionalizar después, pero no explica el origen. Así que pregunto: si dos familias juntan sus ahorros, abren una empresa y contratan a una tercera persona en condiciones justas, ¿qué premisa de Locke necesito aceptar para que ese acuerdo sea lícito?',
      visual: {k: 'linea', titulo: 'La cronología que propone Belloc', hitos: [
        {anio: '1536-1540', texto: 'Disolución de los monasterios'},
        {anio: 's. XVI-XVII', texto: 'Concentración de la tierra'},
        {anio: '1690', texto: 'Locke, Segundo tratado'},
        {anio: '1912', texto: 'Belloc, The Servile State'},
      ]},
      claims: ['K-BE-04', 'K-AR-03'],
    },
    {
      id: 'c3-04',
      narracion:
        'La réplica es justa: un contrato lícito no justifica una estructura entera. La licitud del contrato desmonta la incompatibilidad intrínseca; el juicio sobre la estructura sigue abierto. Y ahí hay que mirar datos, distinguiendo nivel, tendencia y causa. Según el Banco Central Europeo, el cinco por ciento de hogares más ricos de la zona euro poseía más del cuarenta y tres por ciento de la riqueza neta en dos mil veintitrés, tras un ligero descenso desde dos mil dieciséis.',
      visual: {k: 'dato', cifra: '> 43 %', titulo: 'Riqueza neta en manos del 5 % de hogares más ricos', ambito: 'Zona euro · 2.º trimestre de 2023 · ligero descenso desde 2016', fuente: 'BCE, nota de prensa de 8-1-2024 (cuentas distributivas, experimentales)', nota: 'Mide patrimonio de los hogares, no control de empresas; incluye revalorización de viviendas', ref: 'D-BCE'},
      claims: ['K-DA-01'],
    },
    {
      id: 'c3-05',
      narracion:
        'Y un dato incómodo para quien confía en que el patrimonio empresarial se difunda solo. Según el Banco de España, en dos mil veinticuatro solo el nueve coma uno por ciento de los hogares tenía activos en negocios del propio trabajo por cuenta propia, uno coma ocho puntos menos que en dos mil veintidós. No significa que el resto no tenga ahorros ni acciones. Significa que la pregunta de Chesterton sigue viva.',
      visual: {k: 'dato', cifra: '9,1 %', titulo: 'Hogares con negocio por trabajo por cuenta propia', ambito: 'España · Encuesta Financiera de las Familias 2024 · −1,8 pp frente a 2022', fuente: 'Banco de España, Documento Ocasional 2610, apdo. 4.1.3', nota: 'No mide ahorro ni acciones; no comparable con la serie del BCE', ref: 'D-BDE'},
      claims: ['K-DA-02'],
    },
  ],
};
