import type {Capitulo} from '../types';

export const cap3: Capitulo = {
  id: 'cap3',
  numero: 'III',
  titulo: 'Santo Tomás de Aquino: los fundamentos',
  estado: 'completo',
  segmentos: [
    {
      id: 'c3-00',
      narracion: 'París, hacia 1271. Un fraile dominico redacta la segunda parte de la segunda parte de la Suma de teología.',
      visual: {k: 'capitulo', numero: 'III', titulo: 'Santo Tomás de Aquino', subtitulo: 'Los fundamentos'},
    },
    {
      id: 'c3-01',
      narracion:
        'Tomás no escribe un tratado de economía. Escribe un tratado sobre la virtud de la justicia y los pecados que se le oponen. Es allí, al hablar del hurto, del fraude y de la usura, donde aparecen sus tesis sobre la propiedad, el comercio y el precio. Lo económico está dentro de lo moral.',
      visual: {k: 'cita', fuente: 'Summa Theologiae, II-II, q. 58, a. 1', latin: 'iustitia est habitus secundum quem aliquis constanti et perpetua voluntate ius suum unicuique tribuit', traduccion: 'La justicia es el hábito por el que alguien, con voluntad constante y perpetua, da a cada uno su derecho.', ref: 'ST-II-II-58-1'},
      claims: ['C-TOM-00'],
    },
    // 6.1 Propiedad
    {
      id: 'c3-02',
      narracion:
        'Cuestión sesenta y seis, artículo segundo: ¿es lícito que alguien posea algo como propio? Tomás responde con una distinción decisiva. Acerca de las cosas exteriores competen al hombre dos cosas. La primera es la potestad de gestionarlas y administrarlas, potestas procurandi et dispensandi. Y en cuanto a esto, dice, es lícito que el hombre posea cosas propias.',
      visual: {k: 'cita', fuente: 'Summa Theologiae, II-II, q. 66, a. 2, co.', latin: 'circa rem exteriorem duo competunt homini. Quorum unum est potestas procurandi et dispensandi. Et quantum ad hoc licitum est quod homo propria possideat.', traduccion: 'Acerca de las cosas exteriores competen al hombre dos cosas. Una es la potestad de gestionarlas y administrarlas; y en cuanto a esto es lícito que el hombre posea cosas propias.', ref: 'ST-II-II-66-2'},
      claims: ['C-TOM-01'],
    },
    {
      id: 'c3-03',
      narracion:
        'Y añade que no sólo es lícito, sino necesario para la vida humana, por tres razones. Primera: cada uno es más solícito con lo que le pertenece sólo a él, porque quien huye del trabajo deja a otro lo que es común. Segunda: los asuntos humanos se tratan con más orden si a cada uno incumbe el cuidado de algo concreto. Tercera: así se conserva mejor la paz, porque entre quienes poseen algo en común y sin dividir surgen más disputas.',
      visual: {k: 'anim', nombre: 'tresRazones'},
      claims: ['C-TOM-02'],
    },
    {
      id: 'c3-04',
      narracion:
        'Un economista actual reconocería aquí incentivos, costes de coordinación y conflictos sobre recursos escasos. Pero hay que decirlo con claridad: son analogías interpretativas. Tomás no habla de incentivos ni de derechos de propiedad en sentido moderno. Habla de solicitud, de orden y de paz, es decir, de la condición moral y social del hombre caído.',
      visual: {k: 'tabla', titulo: 'Analogías interpretativas, no términos de Tomás', columnas: ['Tomás de Aquino', 'Lectura moderna (analogía)'], filas: [
        ['sollicitior: mayor diligencia', 'Incentivos · responsabilidad'],
        ['ordinatius: mayor orden', 'Costes de coordinación · gestión descentralizada'],
        ['pacificus status: mayor paz', 'Conflictos sobre recursos · derechos de propiedad'],
      ]},
      claims: ['C-ANA-01'],
    },
    {
      id: 'c3-05',
      narracion:
        'Ahora bien, el artículo no termina ahí. Lo otro que compete al hombre es el uso de las cosas. Y en cuanto al uso, no debe tenerlas como propias, sino como comunes, de modo que las comunique fácilmente a otros en sus necesidades. La administración es privada; el destino, común.',
      visual: {k: 'cita', fuente: 'Summa Theologiae, II-II, q. 66, a. 2, co.', latin: 'Aliud vero quod competit homini circa res exteriores est usus ipsarum. Et quantum ad hoc non debet homo habere res exteriores ut proprias, sed ut communes.', traduccion: 'Lo otro que compete al hombre acerca de las cosas exteriores es su uso; y en cuanto a esto no debe tenerlas como propias, sino como comunes.', ref: 'ST-II-II-66-2'},
      claims: ['C-TOM-03'],
    },
    {
      id: 'c3-06',
      narracion:
        'En la respuesta a la primera objeción precisa el estatuto de la propiedad: la división de las posesiones no procede del derecho natural, sino de un acuerdo humano propio del derecho positivo. Por eso la propiedad no es contraria al derecho natural, sino que se le añade por obra de la razón humana. No es un absoluto: es una determinación racional al servicio de fines que la trascienden.',
      visual: {k: 'cita', fuente: 'Summa Theologiae, II-II, q. 66, a. 2, ad 1', latin: 'proprietas possessionum non est contra ius naturale, sed iuri naturali superadditur per adinventionem rationis humanae.', traduccion: 'La propiedad de las posesiones no es contraria al derecho natural, sino que se añade al derecho natural por obra de la razón humana.', ref: 'ST-II-II-66-2-ad1'},
      claims: ['C-TOM-04'],
    },
    {
      id: 'c3-07',
      narracion:
        'El artículo séptimo lo confirma. Los bienes que algunos tienen en sobreabundancia se deben, por derecho natural, al sustento de los pobres. Y en necesidad urgente y evidente, cuando amenaza un peligro a la persona y no hay otro remedio, tomar lo ajeno no tiene propiamente razón de hurto. El destino universal de los bienes no es un añadido posterior: está en el corazón del argumento tomista.',
      visual: {k: 'cita', fuente: 'Summa Theologiae, II-II, q. 66, a. 7, co.', latin: 'res quas aliqui superabundanter habent, ex naturali iure debentur pauperum sustentationi.', traduccion: 'Los bienes que algunos tienen en sobreabundancia se deben, por derecho natural, al sustento de los pobres.', ref: 'ST-II-II-66-7'},
      claims: ['C-TOM-05'],
    },
    // 6.2 Comercio
    {
      id: 'c3-08',
      narracion:
        'Cuestión setenta y siete, artículo cuarto: el comercio. Aquí Tomás es más severo de lo que a veces se cuenta. El comercio, considerado en sí mismo, dice, tiene cierta torpeza, porque no implica por su propia razón un fin honesto o necesario. Quien quiera citar a Tomás como apologista sin reservas del comercio debe leer también esta frase.',
      visual: {k: 'cita', fuente: 'Summa Theologiae, II-II, q. 77, a. 4, co.', latin: 'negotiatio secundum se considerata quandam turpitudinem habet', traduccion: 'El comercio, considerado en sí mismo, tiene cierta torpeza.', ref: 'ST-II-II-77-4'},
      claims: ['C-TOM-06'],
    },
    {
      id: 'c3-09',
      narracion:
        'Pero continúa. La ganancia, aunque no implique por sí algo honesto, tampoco implica nada vicioso ni contrario a la virtud. Por eso nada impide ordenarla a un fin necesario u honesto: el sustento de la familia, la ayuda a los necesitados, la utilidad pública, que no falten a la patria las cosas necesarias. Entonces se busca la ganancia no como fin, sino como estipendio del trabajo.',
      visual: {k: 'cita', fuente: 'Summa Theologiae, II-II, q. 77, a. 4, co.', latin: 'lucrum expetit non quasi finem, sed quasi stipendium laboris', traduccion: 'Busca la ganancia no como fin, sino como estipendio de su trabajo.', ref: 'ST-II-II-77-4'},
      claims: ['C-TOM-07'],
    },
    {
      id: 'c3-10',
      narracion:
        'La conclusión es precisa. El beneficio no es intrínsecamente inmoral; es moralmente indiferente y recibe su calificación del fin al que se ordena. Puede ser un medio, puede ser la remuneración proporcionada de un servicio, y se vuelve desordenado cuando se absolutiza como fin último.',
      visual: {k: 'anim', nombre: 'beneficio'},
      claims: ['C-TOM-07', 'C-ARG-02'],
    },
    // 6.3 Justo precio
    {
      id: 'c3-11',
      narracion:
        'El justo precio. En el artículo primero de la misma cuestión, Tomás establece que vender más caro de lo que vale una cosa, o comprarla más barata, es injusto, porque rompe la igualdad del intercambio. Ocultar un defecto de la mercancía es fraude. Pero añade una precisión decisiva: el justo precio a veces no está determinado con exactitud puntual, sino que consiste en una cierta estimación.',
      visual: {k: 'cita', fuente: 'Summa Theologiae, II-II, q. 77, a. 1, ad 1', latin: 'iustum pretium rerum quandoque non est punctaliter determinatum, sed magis in quadam aestimatione consistit', traduccion: 'El justo precio de las cosas a veces no está determinado con exactitud puntual, sino que consiste más bien en una cierta estimación.', ref: 'ST-II-II-77-1-ad1'},
      claims: ['C-TOM-08'],
    },
    {
      id: 'c3-12',
      narracion:
        'El ejemplo más famoso está en el artículo tercero. Un mercader lleva trigo a una ciudad donde hay carestía y sabe que pronto llegarán otros con más trigo, de modo que el precio bajará. ¿Debe decirlo? Tomás responde que, si vende al precio que encuentra, no obra contra la justicia aunque calle lo que va a suceder. Si lo revelara o rebajara el precio, sería de una virtud más abundante, pero no está obligado por deuda de justicia.',
      visual: {k: 'anim', nombre: 'trigo'},
      claims: ['C-TOM-09'],
    },
    {
      id: 'c3-13',
      narracion:
        'Tres lecciones. Primera: el precio justo es el que corre en el lugar y el momento, no un valor fijado de antemano. Segunda: los defectos de la cosa deben revelarse, pero las expectativas sobre el futuro no forman parte de la cosa. Tercera: la justicia estricta marca un mínimo exigible; la virtud puede pedir más. No es marginalismo, pero es una reflexión seria sobre precios, información y expectativas.',
      visual: {k: 'puntos', estilo: 'tesis', titulo: 'El comerciante de trigo', puntos: ['El precio corriente no es injusto por ser alto', 'Defectos de la cosa: deben declararse', 'Previsiones del mercado: no son defecto de la cosa', 'Justicia estricta ≠ virtud más perfecta']},
      claims: ['C-TOM-09', 'C-ANA-02'],
    },
    // 6.4 Usura y capital
    {
      id: 'c3-14',
      narracion:
        'La usura. En la cuestión setenta y ocho Tomás sostiene que cobrar por el dinero prestado es injusto en sí mismo. En el contrato de mutuo se presta un bien consumible: el trigo, el vino, el dinero. Su uso consiste en consumirlo. Quien cobra la cosa y además su uso cobra dos veces lo mismo, y vende lo que no existe.',
      visual: {k: 'cita', fuente: 'Summa Theologiae, II-II, q. 78, a. 1, co.', latin: 'accipere usuram pro pecunia mutuata est secundum se iniustum, quia venditur id quod non est', traduccion: 'Recibir usura por el dinero prestado es injusto en sí mismo, porque se vende lo que no existe.', ref: 'ST-II-II-78-1'},
      claims: ['C-TOM-10'],
    },
    {
      id: 'c3-15',
      narracion:
        'Pero en el artículo segundo, en la respuesta quinta, aparece una distinción de enorme alcance. Quien presta transfiere el dominio del dinero: el prestatario lo tiene a su riesgo y debe devolverlo íntegro. En cambio, quien confía su dinero a un mercader o a un artesano a modo de sociedad no transfiere el dominio. El dinero sigue siendo suyo, y el mercader negocia con él a riesgo del propietario. Por eso puede reclamar lícitamente una parte de la ganancia, como fruto de algo suyo.',
      visual: {k: 'anim', nombre: 'mutuoSociedad'},
      claims: ['C-TOM-11'],
    },
    {
      id: 'c3-16',
      narracion:
        'Un lector moderno verá aquí la diferencia entre deuda y capital propio, entre un rendimiento fijo garantizado y una participación en beneficios que comparte el riesgo. Es una analogía legítima, pero no debe forzarse: Tomás no defiende el interés bancario moderno. Admite que se pacte la compensación de un daño efectivamente sufrido, pero rechaza pactar de antemano la compensación por la ganancia que se deja de obtener. Los títulos extrínsecos se ampliarán después, en la escolástica tardía.',
      visual: {k: 'tabla', titulo: 'Lo que dice y lo que no dice', columnas: ['Tomás de Aquino', 'Desarrollo posterior'], filas: [
        ['Mutuo con interés: injusto', 'Lessius y otros: títulos extrínsecos ampliados'],
        ['Sociedad con riesgo: participación lícita', 'Commenda, compañías, acciones'],
        ['Daño emergente pactable', 'Lucro cesante admitido en ciertos casos'],
        ['Lucro cesante: no pactable', 'Debate sobre el interés moderno'],
      ]},
      claims: ['C-TOM-12', 'C-ANA-03'],
    },
    // 6.5 Antropología
    {
      id: 'c3-17',
      narracion:
        'Debajo de todo esto hay una antropología. El hombre es un ser racional dotado de libre albedrío, que obra siempre por un fin y está ordenado a un fin último que no es la riqueza. La ley natural es la participación de la ley eterna en la criatura racional; la ley humana debe derivarse de ella y ordenarse al bien común.',
      visual: {k: 'anim', nombre: 'fines'},
      claims: ['C-TOM-13'],
    },
    {
      id: 'c3-18',
      narracion:
        'Y aquí aparece una tesis política fundamental. La ley humana se da a una multitud en la que la mayoría no es perfecta en la virtud. Por eso no prohíbe todos los vicios, sino sólo los más graves, y sobre todo los que dañan a otros, como el homicidio o el hurto. No todo lo moralmente imperfecto debe ser delito. Entre el pecado y el delito queda un espacio amplio de libertad responsable.',
      visual: {k: 'anim', nombre: 'leyHumana'},
      claims: ['C-TOM-14'],
    },
    {
      id: 'c3-19',
      narracion:
        'Esto no es autonomía moral absoluta. Lo que la ley no prohíbe puede seguir siendo un pecado ante Dios y ante la conciencia. Pero sí es el fundamento de una distinción que la economía de mercado necesita: la diferencia entre lo que el poder político debe imponer y lo que debe confiar a la virtud de las personas.',
      visual: {k: 'distincion', titulo: 'Tres planos distintos', izquierda: 'Lo que es', derecha: 'Quién lo juzga', pares: [
        ['Pecado', 'Conciencia y ley divina'],
        ['Delito', 'Ley humana y juez'],
        ['Conducta económica permitida', 'Libertad responsable y virtud'],
      ]},
      claims: ['C-TOM-14'],
    },
  ],
};
