import type {Capitulo} from '../types';

export const cap8: Capitulo = {
  id: 'cap8',
  numero: 'VIII',
  titulo: 'El salario mínimo y el Estado servil',
  segmentos: [
    {
      id: 'c8-00',
      narracion: 'Llegamos a la predicción más audaz de Belloc. Y merece leerse con el libro abierto.',
      visual: {k: 'capitulo', numero: 'VIII', titulo: 'El salario mínimo y el Estado servil', subtitulo: 'Una ley que obliga a pagar, otra que impide obligar a trabajar'},
    },
    {
      id: 'c8-01',
      narracion:
        'En la sección novena de El Estado servil, Belloc sostiene que el principio del salario mínimo implica, como su reverso, el principio del trabajo obligatorio. Y no lo da por supuesto: dice que hay que establecerlo razonando. Propone dos vías.',
      visual: {k: 'papel', autor: 'Hilaire Belloc', obra: 'The Servile State (Foulis, 1912)', localizador: 'sección IX, «The Servile State has begun»', original: 'the principle of a minimum wage involves as its converse the principle of compulsory labour.', traduccion: 'el principio del salario mínimo implica, como su reverso, el principio del trabajo obligatorio.', ref: 'B1-min'},
      claims: ['K-BE-06'],
    },
    {
      id: 'c8-02',
      narracion:
        'Primera vía: si un grupo de trabajadores pacta un salario y los tribunales obligan al empresario a pagarlo, por reciprocidad los tribunales tendrán que poder obligar al trabajador que rompe el pacto. Segunda vía: si la sociedad garantiza a la vez suficiencia y seguridad, tendrá que mantener a quienes el salario mínimo deja fuera del empleo normal, y acabará imponiéndoles trabajo; Belloc cita como síntomas el seguro obligatorio y las colonias de trabajo para los llamados inempleables. No es una confusión de definiciones: es un argumento acumulativo sobre instituciones y poder.',
      visual: {k: 'tabla', titulo: 'Las dos vías de Belloc', columnas: ['Vía', 'Mecanismo', 'Premisa adicional que necesita'], filas: [
        ['1. Contractual', 'Los tribunales que obligan a pagar obligarán a trabajar', 'Que la ejecución sea personal y forzosa'],
        ['2. Asistencial', 'Mantener a los excluidos → imponerles trabajo', 'Que no haya alternativas: formación, complementos, asistencia'],
      ]},
      claims: ['K-BE-06'],
    },
    {
      id: 'c8-03',
      narracion:
        'Contesto por niveles. Un suelo salarial obliga al empleador respecto del trabajo hecho. Pasar de ahí al deber de celebrar o mantener el contrato exige otra norma. Exigir el pago de lo trabajado, fijar consecuencias al incumplimiento y ordenar la ejecución personal forzosa son tres remedios distintos. Y existe al menos un ordenamiento que separa los tres.',
      visual: {k: 'distincion', titulo: 'Tres remedios distintos', izquierda: 'Remedio', derecha: '¿Dispone de la persona?', pares: [
        ['Pagar lo ya trabajado', 'No'],
        ['Consecuencias económicas del incumplimiento', 'No'],
        ['Ejecución personal forzosa', 'Sí: esto es lo servil'],
      ]},
      claims: ['K-AR-08'],
    },
    {
      id: 'c8-04',
      narracion:
        'En el Reino Unido, la Ley del Salario Mínimo de mil novecientos noventa y ocho obliga al empleador a remunerar a quien reúne los requisitos con al menos el salario mínimo. Y la Ley sindical de mil novecientos noventa y dos, en su sección doscientos treinta y seis, titulada «Ninguna obligación de trabajar», prohíbe a los tribunales obligar a un empleado a trabajar mediante órdenes de cumplimiento específico o interdictos. Las dos están en vigor a la vez.',
      visual: {k: 'documento', etiqueta: 'LEY · REINO UNIDO', titulo: 'TULRCA 1992, s. 236 «No compulsion to work» · NMWA 1998, s. 1', fecha: 'legislation.gov.uk · texto vigente consultado', texto: 's. 236: «No court shall, whether by way of (a) an order for specific performance […] or (b) an injunction […], compel an employee to do any work or attend at any place for the doing of any work.» · s. 1: «A person who qualifies for the national minimum wage shall be remunerated by his employer […] at a rate which is not less than the national minimum wage.»', fuente: 'legislation.gov.uk (s. 236: Inglaterra, Gales y Escocia; s. 1: «worker»; s. 236: «employee»)', ref: 'UK-LEYES'},
      claims: ['K-LE-01'],
    },
    {
      id: 'c8-05',
      narracion:
        'Si lo segundo fuera consecuencia lógica de lo primero, estas dos normas no podrían convivir. Conviven porque obligar a pagar el trabajo no es disponer de la persona que trabaja. Pero no vendo más de lo demostrado: el ejemplo refuta una necesidad lógica, no un riesgo político. No descarta sanciones sobre las prestaciones ni presiones materiales. Y una ley posterior no convierte al Belloc de mil novecientos doce en un ignorante: solo pone a prueba su predicción.',
      visual: {k: 'veredicto', titulo: 'Lo que prueba el contraejemplo', items: [
        {texto: 'Del salario mínimo no se sigue lógicamente el trabajo forzoso', estado: 'concedido'},
        {texto: 'La vía asistencial sigue siendo un riesgo que vigilar', estado: 'abierto'},
        {texto: 'Belloc ignoraba la ley: falso, es muy posterior', estado: 'rechazado'},
      ]},
      claims: ['K-AR-08', 'K-LE-01'],
    },
  ],
};

export const cap9: Capitulo = {
  id: 'cap9',
  numero: 'IX',
  titulo: 'El tendero, los errores y el impuesto diferencial',
  segmentos: [
    {
      id: 'c9-00',
      narracion: 'Bajemos de los principios a las tiendas, que es donde Chesterton y Belloc concretan sus propuestas.',
      visual: {k: 'capitulo', numero: 'IX', titulo: 'El tendero y el impuesto diferencial', subtitulo: 'Donde el programa se juega su credibilidad'},
    },
    {
      id: 'c9-01',
      narracion:
        'Chesterton escribe que hay muchos más errores en un gran comercio de los que nunca ocurren en una tienda pequeña, donde el cliente puede maldecir personalmente al tendero. Hagamos la cuenta con datos inventados. Una tienda familiar se equivoca en cinco entregas de quinientas. Un gran comercio, en cien de cincuenta mil. El grande acumula veinte veces más errores, pero su tasa de error es cinco veces menor: cero coma dos por ciento frente a uno por ciento.',
      visual: {k: 'calculo', titulo: 'El denominador que falta · cifras ficticias', filas: [
        {concepto: 'Tienda familiar: 5 errores / 500 entregas', valor: '1,0 %'},
        {concepto: 'Gran comercio: 100 errores / 50.000 entregas', valor: '0,2 %'},
        {concepto: 'Errores absolutos (100 ÷ 5)', valor: '× 20'},
        {concepto: 'Tasa de error (1,0 ÷ 0,2)', valor: '÷ 5', destacado: true},
      ], nota: 'Cifras inventadas con fines didácticos; no se atribuyen a Chesterton. Su frase: «There are far more blunders in a big shop than ever happen in a small shop» (The Outline of Sanity, II.1).'},
      claims: ['K-CH-05', 'K-CA-01'],
    },
    {
      id: 'c9-02',
      narracion:
        'La mejor respuesta chestertoniana es que un error que nadie repara importa más que uno que el tendero arregla en dos minutos. Tiene razón. Así que ampliemos el cuadro: tiempo de reparación, coste de reclamar, precio de la cesta, tiempo del comprador. La experiencia personal descubre daños que una hoja de cálculo ignora. Pero sin denominadores no se sabe quién trata mejor al cliente.',
      visual: {k: 'tabla', titulo: 'Qué hay que medir', columnas: ['Dimensión', 'Favorece a menudo a'], filas: [
        ['Tasa de error', 'Depende: hay que medirla'],
        ['Tiempo y calidad de la reparación', 'Tienda pequeña (argumento de Chesterton)'],
        ['Precio de la cesta', 'Depende de la escala'],
        ['Tiempo del comprador', 'Depende del barrio'],
      ]},
      claims: ['K-CA-01'],
    },
    {
      id: 'c9-03',
      narracion:
        'Ahora, Belloc y su impuesto diferencial. El principio, escribe, es facilitar que el pobre compre y que el rico venda. Y aplicado a las cadenas: que cada tienda pague progresivamente más a medida que crece el número de tiendas de la cadena, hasta que, a cierto límite, el impuesto haga imposible su crecimiento. Hay que reconocerle que prevé tasaciones, gradualidad y destino de lo recaudado. Nadie puede acusarle de olvidar la administración.',
      visual: {k: 'papel', autor: 'Hilaire Belloc', obra: '«The Differential Tax» (reproducido en The Distributist Review)', localizador: 'texto íntegro en línea', original: 'let each store in that chain be taxed progressively higher as the number of the stores in the chain increases until, at a certain limit, the tax makes the growth of chain stores impossible.', traduccion: 'que cada tienda de esa cadena tribute progresivamente más a medida que aumenta el número de tiendas de la cadena hasta que, a cierto límite, el impuesto haga imposible el crecimiento de las cadenas.', ref: 'B3'},
      claims: ['K-BE-07'],
    },
    {
      id: 'c9-04',
      narracion:
        'Conoced a Teresa. Tiene una tienda, se jubila y no tiene sucesor. Un vecino puede ofrecerle ciento sesenta mil euros. Una cadena valora el negocio hasta en doscientos mil. Supongamos un gravamen pedagógico de treinta mil euros sobre esa compra; no es la tarifa de Belloc. Lo máximo que la cadena puede pagar a Teresa baja a ciento setenta mil. La protección del pequeño comercio la paga, en parte, la pequeña comerciante que quiere vender.',
      visual: {k: 'calculo', titulo: 'Teresa vende · cifras ficticias', filas: [
        {concepto: 'Oferta del vecino', valor: '160.000 €'},
        {concepto: 'Valor máximo para la cadena', valor: '200.000 €'},
        {concepto: 'Gravamen pedagógico a la compra', valor: '− 30.000 €'},
        {concepto: 'Máximo que la cadena puede pagar a Teresa', valor: '170.000 €', destacado: true},
      ], nota: 'Cifras inventadas; el precio final depende de la negociación. La tarifa no es la de Belloc.'},
      claims: ['K-CA-02'],
    },
    {
      id: 'c9-05',
      narracion:
        'Segunda toma: una mutua apoya al vecino y este puede ofrecer ciento noventa mil. Teresa cobra más que en la primera simulación. Pero hay que contar el coste de ese apoyo, el riesgo público y qué pasa si se financia un proyecto inviable. Mejorar a una parte no es una ganancia social neta. Así que pregunto: ¿quién protege a Teresa de una política que cuenta su tienda como patrimonio familiar mientras está abierta y olvida que también es su pensión cuando cierra?',
      visual: {k: 'calculo', titulo: 'Segunda toma · cifras ficticias', filas: [
        {concepto: 'Vecino con apoyo de una mutua', valor: '190.000 €'},
        {concepto: 'Coste del apoyo y riesgo de impago', valor: 'a contabilizar'},
        {concepto: 'Teresa sin ninguna medida', valor: 'hasta 200.000 €', destacado: true},
      ], nota: 'Comparar siempre con el escenario sin medidas.'},
      claims: ['K-CA-02'],
    },
    {
      id: 'c9-06',
      narracion:
        'Un último contraste. Una cadena propiedad de miles de familias abre su sexta tienda. Cinco comercios formalmente independientes dependen en exclusiva de un mayorista con un solo dueño. Un impuesto que cuenta locales castiga al primero y no ve el poder del segundo. Belloc propone para las corporaciones financieras otro criterio, el número de miembros genuinos, y eso le honra. Pero el criterio debe ser el control, la exclusividad y las barreras de entrada.',
      visual: {k: 'distincion', titulo: 'Tamaño no es poder · casos hipotéticos', izquierda: 'Lo que cuenta el impuesto por locales', derecha: 'Lo que importa', pares: [
        ['6 tiendas de miles de familias: grava', 'Control disperso, poco poder'],
        ['5 tiendas «independientes» atadas a un mayorista: no grava', 'Exclusividad y dependencia real'],
      ]},
      claims: ['K-AR-09'],
    },
  ],
};

export const cap10: Capitulo = {
  id: 'cap10',
  numero: 'X',
  titulo: 'Dos fincas, un tractor y el poder de decisión',
  segmentos: [
    {
      id: 'c10-00',
      narracion: 'Volvamos al lago de Chesterton, a sus dos fincas de treinta y de cuarenta acres.',
      visual: {k: 'capitulo', numero: 'X', titulo: 'Dos fincas, un tractor', subtitulo: 'La gran unidad y el poder de decisión'},
    },
    {
      id: 'c10-01',
      narracion:
        'Chesterton tiene razón en algo: diez acres de diferencia no obligan a nadie a vender. Ahora introduzcamos una máquina hipotética que cuesta doce mil euros al año y ahorra doscientos euros por acre. Por separado, las fincas ahorran seis mil y ocho mil: ninguna la amortiza. Juntas ahorran catorce mil, y les quedan dos mil de excedente antes de los costes de coordinarse.',
      visual: {k: 'calculo', titulo: 'Dos fincas y una máquina · supuestos ficticios', filas: [
        {concepto: 'Coste fijo anual de la máquina', valor: '12.000 €'},
        {concepto: 'Finca de 30 acres × 200 €', valor: '6.000 €'},
        {concepto: 'Finca de 40 acres × 200 €', valor: '8.000 €'},
        {concepto: 'Juntas: 14.000 − 12.000', valor: '+ 2.000 €', destacado: true},
      ], nota: 'Supuestos: igual productividad, capacidad para 70 acres, ventanas de trabajo compatibles.'},
      claims: ['K-CA-03'],
    },
    {
      id: 'c10-02',
      narracion:
        'Comparemos ahora fusionar las fincas con crear una cooperativa de maquinaria. Si coordinar la cooperativa cuesta quinientos euros y fusionar cuesta mil quinientos, gana la cooperativa: quedan mil quinientos frente a quinientos. Si la coordinación de la cooperativa sube a dos mil quinientos, gana la fusión. El resultado exacto es este: hay una presión económica a compartir escala aunque las dos fincas sean viables. Chesterton se equivoca si niega toda presión. Acierta si niega que esa presión obligue siempre a vender.',
      visual: {k: 'tabla', titulo: 'Fusión frente a cooperativa · supuestos ficticios', columnas: ['Escenario', 'Coste de coordinación', 'Excedente neto', 'Gana'], filas: [
        ['Cooperativa barata', '500 €', '1.500 €', 'Cooperativa'],
        ['Fusión', '1.500 €', '500 €', '—'],
        ['Cooperativa cara', '2.500 €', '− 500 €', 'Fusión'],
      ], nota: 'Falta contar la autonomía perdida, que no se mide en euros.'},
      claims: ['K-CA-03'],
    },
    {
      id: 'c10-03',
      narracion:
        'Y aquí Chesterton se adelanta a la objeción. En la medida en que la máquina no pueda repartirse, escribe, querría que se repartiera su propiedad: es decir, su dirección y sus beneficios. Fijaos: habla de dirección y de beneficios reales, no solo de títulos. Ese es el argumento distributista más fuerte sobre la maquinaria, y lo hago mío.',
      visual: {k: 'papel', autor: 'G. K. Chesterton', obra: 'The Outline of Sanity (1926)', localizador: 'IV.1, «The Wheel of Fate»', original: 'In so far as the machine cannot be shared, I would have the ownership of it shared; that is, the direction of it shared and the profits of it shared.', traduccion: 'En la medida en que la máquina no pueda compartirse, querría que se compartiera su propiedad; es decir, que se compartieran su dirección y sus beneficios.', ref: 'C1-IV1'},
      claims: ['K-CH-06'],
    },
    {
      id: 'c10-04',
      narracion:
        'Porque titularidad y poder no son lo mismo. Una empresa con cien mil pequeños accionistas puede ejercer poder de monopolio. Cien comercios independientes pueden depender del mismo distribuidor. Y cincuenta familias pueden quedar encerradas en un gremio que veta la entrada al hijo de un inmigrante. No acuso a Belloc de defender un gremio cerrado; concedo que hacen falta instituciones que conserven la distribución. Pero con reglas de admisión y libertad para crear otra asociación. Repartir cien escrituras dejando en una sola mano el crédito y las condiciones puede repartir los títulos y conservar intacto al amo.',
      visual: {k: 'maquina', capas: {propietarios: '100.000 pequeños accionistas', direccion: 'Un solo grupo de control', trabajadores: 'Sin representación', resultados: 'Dividendo disperso'}, destacar: 'direccion', titulo: 'Capa 2 · ¿quién manda de verdad?'},
      claims: ['K-AR-09'],
    },
    {
      id: 'c10-05',
      narracion:
        'Lo mismo vale para el pequeño patrono. En la propuesta que se atribuye a Belloc, el pequeño patrono tiene subordinados a quienes conoce personalmente. El conocimiento personal tiene valor propio: capta necesidades que una dirección lejana ignora. Pero cambiemos el caso. El pequeño patrono conoce a todos, es el único empleador del pueblo y toma represalias contra quien se organiza. La gran empresa tiene representación laboral, protocolos de seguridad y un procedimiento de reclamación independiente. La cercanía a veces protege y a veces asfixia. Por sí sola no garantiza justicia.',
      visual: {k: 'distincion', titulo: 'La cercanía no decide · casos hipotéticos', izquierda: 'Pequeño patrono', derecha: 'Gran empresa', pares: [
        ['Conoce a cada trabajador', 'Dirección lejana'],
        ['Único empleador del pueblo; represalias', 'Representación y reclamación independiente'],
      ]},
      claims: ['K-AR-10'],
    },
  ],
};

export const cap11: Capitulo = {
  id: 'cap11',
  numero: 'XI',
  titulo: 'Clara vuelve a elegir',
  segmentos: [
    {
      id: 'c11-00',
      narracion: 'Volvamos a Clara. Ahora tiene treinta mil euros ahorrados.',
      visual: {k: 'capitulo', numero: 'XI', titulo: 'Clara vuelve a elegir', subtitulo: '¿Quién soporta la pérdida?'},
    },
    {
      id: 'c11-01',
      narracion:
        'Comparemos dos decisiones: poner veinticuatro mil euros en su propia empresa, o solo tres mil y el resto fuera. Si la participación cae un setenta y cinco por ciento, Clara pierde dieciocho mil euros en el primer caso y dos mil doscientos cincuenta en el segundo. Y esa caída puede coincidir con la pérdida de su empleo. Es una prueba de tensión hipotética, no una recomendación de inversión.',
      visual: {k: 'calculo', titulo: 'Prueba de tensión hipotética', filas: [
        {concepto: 'Ahorro de Clara', valor: '30.000 €'},
        {concepto: 'Opción 1: 24.000 € en su empresa × 75 % de caída', valor: '− 18.000 €', destacado: true},
        {concepto: 'Opción 2: 3.000 € en su empresa × 75 % de caída', valor: '− 2.250 €'},
        {concepto: '¿Coincide con perder el empleo?', valor: 'posible'},
      ], nota: 'Cálculo ilustrativo; no es una recomendación de inversión ni una probabilidad.'},
      claims: ['K-CA-04'],
    },
    {
      id: 'c11-02',
      narracion:
        'La mejor réplica: una cooperativa puede permitir aportaciones pequeñas, reservas colectivas y financiación externa, y tener voz puede reducir el riesgo de despido. Es cierto; la literatura sobre participación de los trabajadores, como Blasi, Kruse y Markowitz en dos mil ocho, distingue entre gestionar ese riesgo y declararlo prohibitivo. Mi cálculo critica concentrar por obligación el riesgo familiar, no la buena cooperativa.',
      visual: {k: 'veredicto', titulo: 'Lo que prueba el cálculo', items: [
        {texto: 'Obligar a concentrar el ahorro familiar en el propio empleo es arriesgado', estado: 'concedido'},
        {texto: 'Una cooperativa bien diseñada puede gestionar ese riesgo', estado: 'concedido'},
        {texto: 'Toda participación laboral es peligrosa', estado: 'rechazado'},
      ]},
      claims: ['K-CA-04'],
    },
    {
      id: 'c11-03',
      narracion:
        'Y ahora cambio un solo dato. La empresa de Clara se convierte en el único empleador accesible de la comarca. Ya no puede marcharse. La OCDE, en sus Perspectivas del empleo de dos mil veintidós, explica cómo el poder de un solo empleador puede reducir salarios y oportunidades cuando cambiar de trabajo es difícil. En ese caso, tener voz en las decisiones vale mucho más, y mi defensa de la empresa privada me obliga: negociación colectiva, participación, entrada de competidores, transporte, una cooperativa alternativa, control de prácticas excluyentes. Aunque reducir esa dependencia cueste dinero a los propietarios.',
      visual: {k: 'maquina', capas: {propietarios: 'Inversores externos', direccion: 'Dirección + representación laboral', trabajadores: 'Clara: sin otra salida en la comarca', resultados: 'Salario justo + voz'}, destacar: 'trabajadores', titulo: 'Capa 3 · ¿puede marcharse?'},
      claims: ['K-DA-03'],
    },
  ],
};

export const cap12: Capitulo = {
  id: 'cap12',
  numero: 'XII',
  titulo: 'Qué capitalismo defiendo',
  segmentos: [
    {
      id: 'c12-00',
      narracion: 'Los textos del Magisterio deben aparecer enteros, también los que incomodan.',
      visual: {k: 'capitulo', numero: 'XII', titulo: 'Qué capitalismo defiendo', subtitulo: 'El Magisterio entero y cinco compromisos'},
    },
    {
      id: 'c12-01',
      narracion:
        'Pío once, en Quadragesimo anno, dice que quienes sostienen que el contrato de trabajo es de por sí injusto y debe sustituirse por el de sociedad afirman una inexactitud. Y en el número siguiente estima más conforme con las condiciones actuales que, en la medida de lo posible, el contrato de trabajo se suavice con elementos del contrato de sociedad. Las dos cosas. Nadie puede quedarse solo con una.',
      visual: {k: 'documento', etiqueta: 'MAGISTERIO', titulo: 'Quadragesimo anno, 64-65', fecha: 'Pío XI · 1931', texto: '64: «quienes sostienen que el contrato de arriendo y alquiler de trabajo es de por sí injusto […] afirman indudablemente una inexactitud». 65: «estaría más conforme con las actuales condiciones […] que, en la medida de lo posible, el contrato de trabajo se suavizara algo mediante el contrato de sociedad».', fuente: 'vatican.va', ref: 'QA-64-65'},
      claims: ['K-MA-03'],
    },
    {
      id: 'c12-02',
      narracion:
        'Juan veintitrés, en Mater et magistra, recoge una norma de Pío doce que resume casi todo este vídeo: proteger y fomentar la pequeña y mediana propiedad en la agricultura, el artesanado, el comercio y la industria; que las cooperativas den a esas formas de propiedad las ventajas de la gran empresa; y que en las grandes empresas el contrato de trabajo se suavice con elementos del contrato de sociedad. Tres formas a la vez. La pregunta ya no es acciones o familias, sino qué clase de participación favorece de verdad a estas familias.',
      visual: {k: 'documento', etiqueta: 'MAGISTERIO', titulo: 'Mater et magistra, 84 (citando a Pío XII, 1944)', fecha: 'Juan XXIII · 1961', texto: '«La pequeña y la mediana propiedad en la agricultura, en el artesanado, en el comercio y en la industria deben protegerse y fomentarse; las uniones cooperativas han de asegurar a estas formas de propiedad las ventajas de la gran empresa; y por lo que a las grandes empresas se refiere, ha de lograrse que el contrato de trabajo se suavice con algunos elementos del contrato de sociedad.»', fuente: 'vatican.va', ref: 'MM-84'},
      claims: ['K-MA-04'],
    },
    {
      id: 'c12-03',
      narracion:
        'Pero el número anterior de la misma encíclica me incomoda, y lo leo: si las estructuras productivas ponen en peligro la dignidad del trabajador, ese orden es injusto aunque la riqueza sea alta y se reparta con equidad. El Catecismo rechaza en la práctica del capitalismo el individualismo y la primacía absoluta del mercado sobre el trabajo humano. Y Juan Pablo segundo, que aprueba una economía de empresa responsable, añade: la Iglesia no tiene modelos para proponer.',
      visual: {k: 'tabla', titulo: 'Los textos que obligan a ambos bandos', columnas: ['Texto', 'Literal'], filas: [
        ['Mater et magistra 83', 'el orden que pone en peligro la dignidad del trabajador «es injusto, aun en el caso de que […] la riqueza producida en él alcance un alto nivel»'],
        ['Catecismo 2425', 'rechaza «el individualismo y la primacía absoluta de la ley de mercado sobre el trabajo humano»'],
        ['Centesimus annus 43', '«La Iglesia no tiene modelos para proponer»'],
      ], nota: 'Traducción oficial española, vatican.va'},
      claims: ['K-MA-05'],
    },
    {
      id: 'c12-04',
      narracion:
        'Así que me atrevo a elegir. A igualdad de fines, prefiero la pluralidad de formas de empresa, con reglas exigentes de justicia y acceso real al capital, antes que una presunción general contra el crecimiento. Pensad en una empresa de maquinaria que necesita inversión a largo plazo y diez trabajadores excelentes que no quieren arriesgar sus casas: el inversor externo pone el dinero y asume la pérdida. Y pensad en una red de artesanos que conoce a sus clientes y compra en común: ahí defiendo la cooperativa frente al inversor dominante.',
      visual: {k: 'distincion', titulo: 'Dos casos, dos respuestas · hipotéticos', izquierda: 'Gana la inversión externa', derecha: 'Gana la cooperativa', pares: [
        ['Inversión alta a largo plazo', 'Aportaciones pequeñas y asumibles'],
        ['Trabajadores sin patrimonio que no quieren arriesgar su casa', 'Artesanos que conocen al cliente'],
        ['El inversor asume la pérdida', 'El inversor dominante amenaza la calidad'],
      ]},
      claims: ['K-AR-11'],
    },
    {
      id: 'c12-05',
      narracion:
        'Y cinco compromisos que me cuestan algo. Ningún dividendo con salarios sin pagar o seguridad aplazada. Representación laboral efectiva aunque la dirección pierda margen. Combatir los acuerdos de exclusión aunque beneficien a mi empresa. Acceso real al patrimonio, sin que el sueldo justo dependa de aceptar acciones ilíquidas. Y juzgar la jornada, la vivienda y la inseguridad por su efecto en la familia. Si estas condiciones no cambian ninguna decisión empresarial, el adjetivo católico está vacío.',
      visual: {k: 'puntos', estilo: 'tesis', titulo: 'Cinco compromisos con coste', puntos: ['Ningún dividendo con salarios o seguridad pendientes', 'Representación laboral efectiva y protección frente a represalias', 'Contra la exclusión, aunque beneficie a mi empresa', 'Acceso al patrimonio sin pagar el salario en acciones ilíquidas', 'Jornada, vivienda e inseguridad juzgadas por su efecto en la familia']},
      claims: ['K-AR-11'],
    },
    {
      id: 'c12-06',
      narracion:
        'Si un distributista acepta los cinco, reconozco la convergencia. La diferencia residual es la carga de la prueba. Cuando una empresa puede crecer sin cerrar el acceso a otros, sin dominar a sus trabajadores y sin destruir la vida familiar, yo exigiría a quien quiere impedir su crecimiento que identifique el daño. Al empresario le exigiría transparencia para que esa prueba sea posible. Y donde ya tenga poder para imponer condiciones, exigiría garantías antes de dejarle crecer.',
      visual: {k: 'veredicto', titulo: 'La diferencia residual: la carga de la prueba', items: [
        {texto: 'Crecer sin cerrar el acceso ni dominar: prueba el que quiere impedirlo', estado: 'comparacion'},
        {texto: 'Transparencia del empresario para que la prueba sea posible', estado: 'concedido'},
        {texto: 'Si ya hay poder de imponer condiciones: garantías antes de crecer', estado: 'concedido'},
      ]},
      claims: ['K-AR-11'],
    },
  ],
};

export const cierre: Capitulo = {
  id: 'cierre',
  numero: 'Fin',
  titulo: 'Respuesta directa y salida del taller',
  segmentos: [
    {
      id: 'cf-01',
      narracion:
        'Te concedo que Belloc tiene un programa socioeconómico. En su segundo capítulo encuentro la necesidad de corregir tendencias y de proteger la propiedad recuperada. ¿Dónde encuentras tú que la ley natural exige que una familia no pueda vender un patrimonio concreto? Proteger a mis hijos puede obligarme a conservar la casa, y también a venderla para comprar otra donde pueda vivir mi hija. Si me dices que lo protegido es un mínimo que puede cambiar de forma, tu argumento mejora muchísimo, y cabe perfectamente dentro de una economía de empresa.',
      visual: {k: 'debate', rotulo: 'Respuesta directa del narrador', parrafos: ['Te concedo el programa.', '¿Dónde está la premisa que prohíbe vender?', 'Un mínimo sustituible: mucho mejor, y compatible con la empresa.']},
    },
    {
      id: 'cf-02',
      narracion:
        'En la propuesta que se le atribuye hay un patrono con subordinados, una empresa grande con muchos propietarios e instituciones que conserven esa distribución. Muy bien. Dime qué parte de eso me impide defender sociedades por acciones, trabajo asalariado justo y acceso de las familias al capital. Si me dices que el pequeño accionista no manda nada, de acuerdo: hablemos de votos, de crédito y de quién impone las condiciones. Encontrar la propuesta no es defenderla.',
      visual: {k: 'debate', rotulo: 'Respuesta directa · transcripción aportada por el interlocutor (cap. III, sin cotejar)', parrafos: ['a) pequeño productor, «del que trata con pocos subordinados, a quienes conoce personalmente»', 'b) división de la propiedad de «empresas necesariamente grandes»', 'c) instituciones que mantengan esa división']},
      claims: ['K-BE-08'],
    },
    {
      id: 'cf-03',
      narracion:
        'Fin del turno. Clara sale de la nave. ¿Puede reclamar un impago, rechazar condiciones indignas, entrar como socia si quiere, invertir fuera, cambiar de empresa y cuidar de sus hijos? Si la única respuesta es que firmó voluntariamente, mi defensa es insuficiente. Si la única respuesta del distributista es que figura como propietaria en un registro, aplico exactamente el mismo criterio.',
      visual: {k: 'maquina', capas: {propietarios: '¿Puede entrar como socia?', direccion: '¿Puede decir que no?', trabajadores: '¿Puede marcharse?', resultados: '¿Puede cuidar de sus hijos?'}, destacar: 'resultados', titulo: 'Capa 4 · la prueba final'},
    },
    {
      id: 'cf-04',
      narracion:
        'De Chesterton me quedo con una pregunta que todo capitalista debería temer: ¿cuánta gente puede permitirse de verdad ser independiente en la economía que defiendes? A Belloc le devuelvo otra: cuando hayas repartido los títulos de propiedad, ¿quién tendrá el poder de decir que no?',
      visual: {k: 'puntos', estilo: 'tesis', titulo: 'Dos preguntas', puntos: ['A Chesterton le debo: ¿cuánta gente puede permitirse ser independiente?', 'A Belloc le devuelvo: ¿quién tendrá el poder de decir que no?']},
    },
    {
      id: 'cf-05',
      narracion:
        'Defiendo empresas que puedan crecer, trabajadores que puedan marcharse, familias que puedan adquirir patrimonio y asociaciones capaces de plantar cara al poderoso. Si para conservar un negocio hay que sacrificar la dignidad de quien trabaja en él, que cambie el negocio. Y si para conservar un determinado reparto de negocios hay que impedir que una familia mejore su vida, que cambie el reparto. Una escritura puede dar libertad. Una nómina también. La prueba llega el día en que tienes que decir que no y volver a casa con tus hijos.',
      visual: {k: 'titulo'},
    },
  ],
};
