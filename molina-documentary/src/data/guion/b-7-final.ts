import type {Capitulo} from '../types';

const T2 = 'De iustitia et iure, t. II: De contractibus (1.ª ed. 1597); ed. Maguncia, 1659';
const T1 = 'De iustitia et iure, t. I (1.ª ed. 1593); ed. Maguncia, 1659';
const NL = 'Latín con grafía normalizada (s larga, u/v, ae). Cotejado sobre el OCR del escaneo de la ed. de 1659 en archive.org.';
const HDS = 'Money, Bank Credit, and Economic Cycles (2.ª ed. inglesa, 2009; orig. Dinero, crédito bancario y ciclos económicos, 1998)';
const ROTH = 'An Austrian Perspective on the History of Economic Thought, vol. I (1995)';

export const cap7: Capitulo = {
  id: 'cap7',
  numero: 'VII',
  titulo: 'Monopolios y privilegios',
  segmentos: [
    {
      id: 'c7-00',
      narracion: 'Si el precio justo es el que se forma sin fraude ni monopolio, Molina tiene que decir qué es un monopolio. Lo hace en la disputa trescientos cuarenta y cinco.',
      visual: {k: 'capitulo', numero: 'VII', titulo: 'Monopolios y privilegios', subtitulo: 'Cuándo puede el poder restringir el comercio'},
    },
    {
      id: 'c7-01',
      narracion:
        'Monopolio viene del griego y significa un solo vendedor. Lo hay, explica, cuando uno o varios consiguen que solo ellos puedan vender ciertas mercancías. Y eso, por regla general, es inicuo y dañoso para la república: los ciudadanos se ven obligados a comprar más caro, y los forasteros quedan impedidos de comerciar con justicia y comodidad. Por eso condena también que los mercaderes se pongan de acuerdo para no vender por debajo de cierto precio o no comprar por encima.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 345', original: 'Est autem monopolium proprie, quando aliquis, aut aliqui, obtinent, ipsos tantum merces aliquas vendere, quod regulariter est iniquum, Reipublicaeque iniuriosum: eo quod cives emere cogantur carius merces de eorum manu', traduccion: 'Hay monopolio en sentido propio cuando uno o varios obtienen que solo ellos vendan ciertas mercancías, lo cual, por regla general, es inicuo y dañoso para la república, porque los ciudadanos se ven obligados a comprarles las mercancías más caras', ref: 'MOL2-345', nota: NL},
      claims: ['MO-MO-01'],
    },
    {
      id: 'c7-02',
      narracion:
        'Pero Molina no es un abolicionista del privilegio. Dice por regla general porque a veces el monopolio no es inicuo: cuando lo concede la autoridad pública porque el bien común lo exige. Si la república necesita una mercancía y nadie quiere traerla por el trabajo y el riesgo, puede darse el privilegio a uno solo, con un precio moderado y tasado. Lo mismo con los libros, para que haya quien los imprima. Y en una necesidad pública, el rey puede vender a algunos mercaderes el derecho exclusivo de vender. La regla, concluye, es conceder privilegios cuando lo piden la recta razón y el bien común.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 345', original: 'hac de re commodiorem aliam tradi non posse regulam, quam tunc licere eiusmodi privilegia concedere, quando id postulat recta ratio ac commune bonum', traduccion: 'en esta materia no puede darse otra regla más adecuada que esta: es lícito conceder tales privilegios cuando lo piden la recta razón y el bien común', ref: 'MOL2-345', nota: NL},
      claims: ['MO-MO-02'],
    },
    {
      id: 'c7-03',
      narracion:
        'Compárese con Juan de Mariana, que doce años después equiparaba los estancos a los tributos para exigir que pasaran por las Cortes. Molina hace la misma equiparación, pero con la conclusión contraria: si en una necesidad pública el rey podía exigir a sus súbditos una contribución, también puede imponerles ese gravamen, con tal de que sea moderado. Aquí no se pide el consentimiento de nadie.',
      visual: {k: 'distincion', titulo: 'Monopolio y tributo: la misma equiparación, dos conclusiones', izquierda: 'Molina (1597)', derecha: 'Mariana (1609)', pares: [
        ['Monopolio regio ≈ contribución', 'Estanco = tributo («pecho»)'],
        ['Lícito en necesidad pública, si es moderado', 'Exige los mismos requisitos que un tributo'],
        ['Criterio: recta razón y bien común', 'Criterio: consentimiento del reino en Cortes'],
      ]},
      claims: ['MO-MO-03'],
    },
  ],
};

export const cap8: Capitulo = {
  id: 'cap8',
  numero: 'VIII',
  titulo: 'La tasa del trigo',
  segmentos: [
    {
      id: 'c8-00',
      narracion: 'Volvamos al trigo del Alentejo con el que empezamos.',
      visual: {k: 'capitulo', numero: 'VIII', titulo: 'La tasa del trigo', subtitulo: 'Lo que Molina vio en Portugal'},
    },
    {
      id: 'c8-01',
      narracion:
        'Molina no niega que la autoridad pueda tasar precios: el precio legal es legítimo si queda dentro de la latitud del natural. El problema aparece cuando la tasa queda por debajo. En la disputa trescientos sesenta y cuatro cuenta un caso que conoció de cerca: el año en que explicaba esto, en el Alentejo se mantuvo la tasa de seis vinténs del año anterior, mientras los forasteros vendían a dieciséis en el mercado público. Un exceso así, dice, prueba que la tasa había sido más benigna de lo justo, por no decir abiertamente injusta.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 364', original: 'videant, qui in Transtagana Lusitana regione eo anno, quo haec ibi exposui, taxam sex vigenorum anni antecedentis perseverare fecerunt, num tantus excessus, quantus fuit triticum ab exteris sedecim vigenis vendi in publico foro, sufficienter arguat plus iusto benignam fuisse, ne dicam aperte iniustam', traduccion: 'vean quienes, en la región portuguesa del otro lado del Tajo, el año en que expliqué esto allí, hicieron que se mantuviera la tasa de seis vinténs del año anterior, si un exceso tan grande como vender los forasteros el trigo a dieciséis vinténs en el mercado público no prueba suficientemente que [la tasa] fue más benigna de lo justo, por no decir abiertamente injusta', ref: 'MOL2-364', nota: NL},
      claims: ['MO-TA-01', 'MO-TA-02'],
    },
    {
      id: 'c8-02',
      narracion:
        'Y resume el mecanismo en una frase que cualquier economista de hoy firmaría: si el precio tasado es bajo y por esa causa faltan vendedores, sube el precio natural del trigo.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 364', original: 'quod si pretium taxatum sit vile, eaque de causa deficiant venditores, accrescit pretium naturale tritici', traduccion: 'si el precio tasado es bajo y por esa causa faltan vendedores, sube el precio natural del trigo', ref: 'MOL2-364', nota: NL},
      claims: ['MO-TA-03'],
    },
    {
      id: 'c8-03',
      narracion:
        '¿Convenía entonces tasar el trigo en Portugal? En la disputa siguiente, Molina cuenta que, tras la experiencia de muchos años, juzgó que esas tasas no convenían, y que contestó por escrito a quienes las defendían, con la esperanza de que no volvieran a ponerse. No se pusieron, dice, hasta su salida de Portugal en mil quinientos noventa y uno. Pero atención a su razón principal: le movían más los gravísimos peligros para las almas que las ventajas o desventajas temporales.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 365, «Utrum expediat, in Lusitano praesertim Regno, taxari frumentum»', original: 'cum longa multorum annorum experientia, ego quoque minime eas taxas expedire iudicarem, ductus potius gravissimis animarum periculis, quae deprehendebam, quam commodis aut incommodis temporalibus', traduccion: 'como yo también, por la larga experiencia de muchos años, juzgaba que esas tasas en modo alguno convenían, movido más por los gravísimos peligros de las almas que advertía que por las ventajas o desventajas temporales', ref: 'MOL2-365', nota: NL},
      claims: ['MO-TA-04'],
    },
    {
      id: 'c8-04',
      narracion:
        '¿Qué peligros? Ante una tasa muy por debajo del precio natural, los dueños del trigo acababan incumpliendo la ley convencidos de pecar gravemente, mientras sus confesores les mandaban restituir. Molina llega a la misma conclusión práctica que Hayek, pero por un camino completamente distinto: Hayek mira la información que se pierde cuando los precios se vuelven rígidos; Molina, las conciencias que una ley injusta pone en peligro.',
      visual: {k: 'veredicto', titulo: 'Molina ante la tasa del trigo', items: [
        {texto: 'Una tasa demasiado baja deja el mercado sin vendedores', estado: 'concedido'},
        {texto: 'Juzga inconveniente tasar el trigo en Portugal', estado: 'concedido'},
        {texto: 'Motivo principal: el peligro para las conciencias', estado: 'premisa'},
        {texto: 'Rechazo de todo precio legal', estado: 'rechazado'},
      ]},
      claims: ['MO-TA-04', 'MO-TA-05'],
    },
  ],
};

export const cap9: Capitulo = {
  id: 'cap9',
  numero: 'IX',
  titulo: 'El valor del dinero',
  segmentos: [
    {
      id: 'c9-00',
      narracion: 'Rothbard sostiene que Molina fue, en economía, ante todo un teórico del dinero. Veamos por qué.',
      visual: {k: 'capitulo', numero: 'IX', titulo: 'El valor del dinero', subtitulo: 'Cantidad y necesidad de dinero'},
    },
    {
      id: 'c9-01',
      narracion:
        'En la disputa cuatrocientos seis, sobre el doble valor de una misma moneda en lugares distintos, Molina distingue dos razones por las que el dinero puede valer más en un sitio que en otro. Una es legal: por ley o costumbre, el ducado vale cuatrocientos maravedís en Portugal y trescientos setenta y cinco en Castilla. La otra no depende de ninguna ley: el dinero vale más allí donde hay menos. Lo demás igual, escribe, cuanto más abundante es el dinero en un lugar, menos vale allí para comprar. Igual que la abundancia de mercancías las abarata, la abundancia de dinero las encarece.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 406, «De duplici valore eiusdem pecuniae in diversis locis»', original: 'Caeteris enim paribus, quo maior est pecuniae copia in aliquo loco, eo minus in eo valet ad res emendas […] Quemadmodum enim abundantia mercium facit eas decrescere in pretio, existente aequali pecunia ac mercatorum copia, sic etiam pecuniae abundantia facit merces accrescere in pretio, existente eadem mercium ac mercatorum copia', traduccion: 'En igualdad de condiciones, cuanto mayor es la cantidad de dinero en un lugar, menos vale allí para comprar las cosas […] Pues así como la abundancia de mercancías hace bajar su precio, siendo igual la cantidad de dinero y de mercaderes, así también la abundancia de dinero hace subir el precio de las mercancías, siendo igual la cantidad de mercancías y de mercaderes', ref: 'MOL2-406', nota: NL, cotejo: ['paribus, quo maior est pecuniae copia in aliquo', 'in eo valet ad res emendas', 'enim abundantia mercium facit eas decrescere in pretio', 'pecuniae abundantia facit merces accrescere in pretio', 'mercium ac mercatorum copia']},
      claims: ['MO-DI-01', 'MO-DI-02'],
    },
    {
      id: 'c9-02',
      narracion:
        'Y lo aplica a su propio país. Hoy, dice, el dinero vale en España mucho menos para comprar que hace ochenta años, por su abundancia. Lo que entonces se compraba por dos, hoy se compra por cinco, por seis y quizá por más, y en la misma proporción han subido los salarios, las dotes, el valor de las tierras y las rentas de los beneficios. En el Nuevo Mundo, sobre todo en el Perú, donde hay más plata, vale todavía menos; y dentro de España vale menos en Sevilla, adonde llegan las flotas de América, que en otros lugares.',
      visual: {k: 'calculo', titulo: 'Lo que observa Molina (disp. 406)', filas: [
        {concepto: 'Lo que hace ochenta años costaba', valor: '2'},
        {concepto: 'Hoy cuesta', valor: '5, 6 o más'},
        {concepto: 'Pérdida de poder adquisitivo del dinero', valor: '× 2,5 a 3', destacado: true},
        {concepto: 'Suben «en la misma proporción»', valor: 'salarios, dotes, tierras, rentas'},
        {concepto: 'Donde el dinero vale menos', valor: 'Perú; en España, Sevilla'},
      ], nota: 'El latín no da unidad monetaria («quod tunc duobus emebatur»); la traducción de Rothbard dice «ducados».'},
      claims: ['MO-DI-03'],
    },
    {
      id: 'c9-03',
      narracion:
        'Pero Molina no se queda en la cantidad. Añade la necesidad de dinero: una mayor necesidad de dinero en un lugar, para comprar mercancías y transportarlas, para otros negocios, para los gastos de una guerra o de la corte del rey, hace que allí valga más. Es lo que hoy llamaríamos demanda de dinero.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 406', original: 'maior pecuniae necessitas in uno loco quam in alio, sive id sit ad merces ibi emendas, indeque eas transportandas, sive ad aliam negotiationem, aut ad sumptus belli, vel curiae Regis in eo loco, vel ad quodvis aliud, facit pecuniam plus valere in uno loco, quam in alio', traduccion: 'una mayor necesidad de dinero en un lugar que en otro, ya sea para comprar allí mercancías y transportarlas, ya para otro negocio, o para los gastos de la guerra o de la corte del rey en ese lugar, o para cualquier otra cosa, hace que el dinero valga más en un lugar que en otro', ref: 'MOL2-406', nota: NL},
      claims: ['MO-DI-04'],
    },
    {
      id: 'c9-04',
      narracion:
        'Rothbard considera este análisis el más sutil hasta entonces sobre el valor del dinero, por el uso explícito del caeteris paribus y por atender a la demanda de dinero. Pero no surge de la nada. En estas mismas disputas, Molina cita a Domingo de Soto, a Martín de Azpilcueta y a Tomás de Mercado. Es la culminación de una tradición, no una invención solitaria.',
      visual: {k: 'papel', autor: 'Murray N. Rothbard', obra: ROTH, localizador: 'cap. 4.6, «The late Salamancans»', original: 'Molina\'s analysis of the determination of the value of money and its changes was the most subtle to date, using explicit \'other things being equal\' (ceteris paribus) clauses, and developing the analysis of the determinants of the demand for money.', traduccion: 'El análisis de Molina sobre la determinación del valor del dinero y sus cambios fue el más sutil hasta la fecha: usaba cláusulas explícitas de «lo demás igual» (ceteris paribus) y desarrollaba el análisis de los determinantes de la demanda de dinero.', ref: 'ROTH-1995'},
      claims: ['MO-DI-05'],
    },
  ],
};

export const cap10: Capitulo = {
  id: 'cap10',
  numero: 'X',
  titulo: 'El dinero como mercancía',
  segmentos: [
    {
      id: 'c10-00',
      narracion: 'De ahí sale su doctrina sobre los cambios, el gran negocio financiero de la época.',
      visual: {k: 'capitulo', numero: 'X', titulo: 'El dinero como mercancía', subtitulo: 'Los cambios entre plazas'},
    },
    {
      id: 'c10-01',
      narracion:
        'El dinero de un lugar, cambiado por dinero de otro, se comporta, dice Molina, como una mercancía cuyo precio no está tasado por ley: su valor unas veces sube y otras baja, según la necesidad que haya de él en un sitio y en otro. Por eso es lícito, por ejemplo, entregar trescientos sesenta maravedís en Flandes para recibir cuatrocientos en Medina, si en Flandes escasea el dinero y en Medina abunda. No es usura: se cambian dos cosas de igual valor, aunque de distinta cantidad.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 406 (el ejemplo de Flandes y Medina, en la disp. 410)', original: 'Pecunia quippe unius loci, commutanda pro pecunia in alio […] habet se instar mercis lege minime taxatae, cuius valor modo accrescit, modo decrescit', traduccion: 'El dinero de un lugar, que se ha de cambiar por dinero de otro […], se comporta como una mercancía no tasada por la ley, cuyo valor unas veces sube y otras baja', ref: 'MOL2-406', nota: NL, cotejo: ['Pecunia quippe unius loci, commutanda pro', 'habet se instar mercis lege minime taxatae', 'cuius valor modo accrescit, modo decrescit']},
      claims: ['MO-CA-01', 'MO-CA-02'],
    },
    {
      id: 'c10-02',
      narracion:
        '¿Y si la república fijara por ley el valor de ese cambio? Molina responde que las leyes que tasan las monedas se refieren a su uso dentro de un mismo lugar, nunca a su cambio por dinero de otras plazas. Porque ese valor es inconstante, y porque fijarlo causaría el máximo perjuicio a las propias repúblicas, que se quedarían sin las mercancías necesarias. Y recuerda que el papa Pío quinto aprobó en una bula este tipo de cambios con ganancia.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 406', original: 'Nunquam tamen Respub. taxare eas intenderunt quoad valorem, de quo loquimur, in commutationem pro pecuniis in aliis locis; quoniam hic valor inconstans est […] quoniam id fieret in maximum ipsarummet Rerumpub. detrimentum, quae eo ipso mercibus necessariis carerent', traduccion: 'Pero nunca pretendieron las repúblicas tasarlas en cuanto al valor del que hablamos, el de su cambio por dinero de otros lugares, porque ese valor es inconstante […] y porque ello redundaría en el máximo perjuicio de las propias repúblicas, que por eso mismo carecerían de las mercancías necesarias', ref: 'MOL2-406', nota: NL, cotejo: ['taxare eas intenderunt quoad valorem, de quo loquimur', 'commutationem pro pecuniis in aliis locis', 'quoniam hic valor inconstans est', 'mercibus necessariis carerent']},
      claims: ['MO-CA-03'],
    },
    {
      id: 'c10-03',
      narracion:
        'Rothbard ve aquí la teoría de la paridad del poder adquisitivo, que Molina recibe de Soto y de Azpilcueta y en la que llega a apoyarse incluso en su adversario teológico, Báñez. Y subraya su rechazo de los cambios fijos. La analogía con el debate moderno entre tipos de cambio fijos y flexibles es tentadora, pero hay que hacerla con cuidado: Molina habla de letras de cambio entre ferias y plazas comerciales, no de política monetaria.',
      visual: {k: 'veredicto', titulo: 'Molina y los cambios', items: [
        {texto: 'El valor del dinero entre plazas lo fija la necesidad y la abundancia', estado: 'concedido'},
        {texto: 'Fijar por ley ese valor perjudicaría a la república', estado: 'concedido'},
        {texto: 'Paridad del poder adquisitivo (lectura de Rothbard)', estado: 'comparacion'},
        {texto: 'Una doctrina sobre tipos de cambio flexibles en sentido moderno', estado: 'rechazado'},
      ]},
      claims: ['MO-CA-04'],
    },
  ],
};

export const cap11: Capitulo = {
  id: 'cap11',
  numero: 'XI',
  titulo: 'El banquero, dueño del depósito',
  segmentos: [
    {
      id: 'c11-00',
      narracion: 'Y llegamos al punto en que la escuela austriaca, que tanto elogia a Molina, se separa de él.',
      visual: {k: 'capitulo', numero: 'XI', titulo: 'El banquero, dueño del depósito', subtitulo: 'Donde la escuela austriaca discrepa'},
    },
    {
      id: 'c11-01',
      narracion:
        'En la disputa cuatrocientos ocho, Molina describe a los banqueros de su tiempo, que guardan el dinero de mercaderes de Lisboa, Génova, Florencia, Venecia, Medina o Toledo. Y afirma algo decisivo: son verdaderos dueños del dinero que tienen en depósito. No lo reciben para custodiar esas mismas monedas, sino para devolver una cantidad igual cuando se les pida. Lo reciben, dice, casi como un préstamo, y por tanto a su propio riesgo: si se pierde, se pierde para ellos.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 408', original: 'bancarii, veri domini pecuniae, quam apud se depositam habent […] Etenim illam recipiunt, non ut eandem numero custodiant, ac reddant, sed ut parati sint aequalem pecuniae quantitatem reddere […] quasi precario mutuo, ac proinde suo periculo eam recipiant', traduccion: 'los banqueros son verdaderos dueños del dinero que tienen depositado […] Pues no lo reciben para custodiar y devolver las mismas monedas, sino para estar dispuestos a devolver una cantidad igual de dinero […] lo reciben casi como un préstamo en precario y, por tanto, a su propio riesgo', ref: 'MOL2-408', nota: NL, cotejo: ['bancarii, veri domini pecuniae', 'Etenim illam recipiunt, non ut eandem numero custodiant', 'quasi precario mutuo, ac proinde suo']},
      claims: ['MO-BA-01'],
    },
    {
      id: 'c11-02',
      narracion:
        'Y como nunca ocurre, observa, que todos los depositantes necesiten su dinero a la vez, siempre quedan en depósito muchos miles de ducados con los que el banquero puede negociar, para su provecho o para su pérdida. Es, en germen, la lógica de la banca de reserva fraccionaria.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T2, localizador: 'tract. II, disp. 408', original: 'nunquam evenit, ut depositores omnes ita pecunia indigeant, quin semper multa ducatorum millia maneant in deposito, quibus bancarii negotiari suo commodo, ac detrimento possint', traduccion: 'nunca ocurre que todos los depositantes necesiten su dinero de tal modo que no queden siempre en depósito muchos miles de ducados, con los que los banqueros puedan negociar para su provecho o su pérdida', ref: 'MOL2-408', nota: NL},
      claims: ['MO-BA-02'],
    },
    {
      id: 'c11-03',
      narracion:
        'Molina no es ingenuo. Advierte que los banqueros pecan mortalmente si emplean en sus negocios tanto dinero depositado que no pueden pagar a tiempo lo que les piden los depositantes, y que deben restituir los daños. Y pecan también si se exponen a ese riesgo, por ejemplo enviando tantas mercancías a ultramar que, si el barco naufraga o lo apresan los enemigos, no podrían devolver los depósitos ni vendiendo todo su patrimonio. No solo cuando el negocio sale mal: también cuando sale bien, por el peligro al que exponen a los depositantes.',
      visual: {k: 'anim', nombre: 'deposito'},
      claims: ['MO-BA-03'],
    },
    {
      id: 'c11-04',
      narracion:
        'Para Jesús Huerta de Soto, esto es un error de doctrina. En Dinero, crédito bancario y ciclos económicos escribe que Molina es el autor que ha sostenido con más claridad una doctrina errónea sobre el depósito irregular de dinero. Admira su advertencia sobre el pecado mortal, pero señala una contradicción: por prudente que sea el banquero, la única forma segura de que los depósitos estén siempre disponibles es mantener en todo momento un coeficiente de caja del cien por cien.',
      visual: {k: 'papel', autor: 'Jesús Huerta de Soto', obra: HDS, localizador: 'cap. 2 (trad. de Melinda A. Stroup)', original: 'Nevertheless, the Jesuit Luis de Molina is the scholar who has most clearly maintained an erroneous doctrine on the bank contract of monetary irregular deposit […] the only surefire way to avoid risks and ensure that deposits are permanently available to depositors is to maintain a 100-percent reserve ratio at all times.', traduccion: 'Sin embargo, el jesuita Luis de Molina es el autor que ha sostenido con mayor claridad una doctrina errónea sobre el contrato bancario de depósito irregular de dinero […] la única forma segura de evitar riesgos y garantizar que los depósitos estén permanentemente a disposición de los depositantes es mantener en todo momento un coeficiente de reserva del cien por cien.', ref: 'HDS-MBCEC'},
      claims: ['MO-BA-04'],
    },
    {
      id: 'c11-05',
      narracion:
        'El propio Huerta de Soto llega a situar a Molina, junto a Juan de Lugo, en una corriente próxima a la que siglos después se llamará Banking School, frente a otra, la de Saravia de la Calle, Azpilcueta y Mercado, más próxima a la Currency School. Es decir: en la banca, el gran elogio austriaco a los escolásticos tiene una excepción, y esa excepción es Molina.',
      visual: {k: 'veredicto', titulo: 'Molina y la banca', items: [
        {texto: 'Molina: el depósito de dinero transfiere la propiedad; el banquero puede negociar con él', estado: 'concedido'},
        {texto: 'Molina: pecado mortal si arriesga no poder devolver', estado: 'concedido'},
        {texto: 'Huerta de Soto: error doctrinal; exige reserva del 100 %', estado: 'comparacion'},
        {texto: 'Molina, precursor de la doctrina bancaria austriaca', estado: 'rechazado'},
      ]},
      claims: ['MO-BA-05'],
    },
  ],
};

export const cap12: Capitulo = {
  id: 'cap12',
  numero: 'XII',
  titulo: 'Derechos, libertad y una sombra',
  segmentos: [
    {
      id: 'c12-00',
      narracion: 'Queda una pregunta de fondo: qué idea de la persona sostiene todo esto.',
      visual: {k: 'capitulo', numero: 'XII', titulo: 'Derechos, libertad y una sombra', subtitulo: 'El ius, la Concordia y la esclavitud'},
    },
    {
      id: 'c12-01',
      narracion:
        'En el primer tomo, Molina define el derecho, el ius, como una facultad: la de hacer algo, obtenerlo, mantenerse en ello o comportarse de algún modo, de tal manera que si alguien la contraría sin causa legítima, comete una injuria contra quien la tiene. Sus ejemplos son cotidianos: usar las cosas propias, comer el propio alimento, vestir la propia ropa, pasear por la propia casa o por la vía pública.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T1, localizador: 'tract. II, disp. 1, «Quid sit ius»', original: 'Est facultas aliquid faciendi, sive obtinendi, aut in eo insistendi, vel aliquo alio modo se habendi, cui si, sine legitima causa, contraveniatur, iniuria fit eam habenti.', traduccion: 'Es la facultad de hacer algo, de obtenerlo, de mantenerse en ello o de comportarse de algún otro modo, de tal suerte que, si se la contraría sin causa legítima, se hace injuria a quien la tiene.', ref: 'MOL1-T2D1', nota: NL},
      claims: ['MO-DE-01'],
    },
    {
      id: 'c12-02',
      narracion:
        'Rothbard da mucha importancia a este pasaje: ve en Molina a quien revitalizó una teoría activa de los derechos naturales y de la propiedad, y lo relaciona con su defensa del libre albedrío frente a Báñez. En su lectura, el derecho del mercader a vender sus mercancías es una facultad suya, no una concesión. El vínculo entre la Concordia y esta teoría de los derechos es una hipótesis de Rothbard, sugerente, pero Molina no lo formula así.',
      visual: {k: 'papel', autor: 'Murray N. Rothbard', obra: ROTH, localizador: 'cap. 4.6, «The late Salamancans»', original: 'Luis de Molina also played an important role in reviving active natural rights and private-property rights theory', traduccion: 'Luis de Molina también desempeñó un papel importante en la revitalización de una teoría activa de los derechos naturales y de los derechos de propiedad privada', ref: 'ROTH-1995'},
      claims: ['MO-DE-02'],
    },
    {
      id: 'c12-03',
      narracion:
        'Y ahora la sombra, que no se puede omitir. Ese mismo tomo dedica varias disputas a la esclavitud. Molina admite que hay títulos legítimos para ser esclavo, como la guerra justa, y describe con detalle el comercio portugués de esclavos en Guinea, el Congo, Angola y Asia. Su principio es claro: los esclavizados por un título legítimo pueden ser transportados y poseídos lícitamente; los demás, no pueden ser ni transportados ni retenidos, por mucho que se hayan comprado.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T1, localizador: 'tract. II, disp. 35, «De mancipiis et commercio Lusitano quid sentiendum»', original: 'nihil facilius ac certius dici potest, quam ea mancipia, quae aliquo illorum titulorum […] in servitutem sunt redacta, licite asportari ac possideri: quae vero non ita servituti sunt subiecta, neque licite asportari, neque posse retineri', traduccion: 'nada puede decirse con más facilidad y certeza que esto: los esclavos que fueron reducidos a servidumbre por alguno de aquellos títulos […] pueden ser transportados y poseídos lícitamente; los que no están sometidos así a servidumbre, ni pueden ser transportados lícitamente ni retenidos', ref: 'MOL1-T2D35', nota: NL, cotejo: ['nihil facilius ac certius dici potest', 'licite asportari ac', 'quae vero non ita servituti sunt subiecta']},
      claims: ['MO-ES-01'],
    },
    {
      id: 'c12-04',
      narracion:
        'Su juicio sobre el comercio real es severo. Escribe que el asunto está lleno, en muchos casos, no solo de escrúpulos, sino de peligros manifiestos para las almas; duda de que los mercaderes examinen si los esclavos que compran fueron capturados justamente; y pide que el rey de Portugal mande examinar los títulos por hombres doctos y temerosos de Dios, como, recuerda, hizo Carlos quinto con los indios del Nuevo Mundo, a quienes declaró libres.',
      visual: {k: 'papel', autor: 'Luis de Molina', obra: T1, localizador: 'tract. II, disp. 35', original: 'rem hanc, non solum scrupulis, sed et apertis animarum periculis in multis esse plenam', traduccion: 'que este asunto está lleno, en muchos casos, no solo de escrúpulos, sino de peligros manifiestos para las almas', ref: 'MOL1-T2D35', nota: NL, cotejo: ['apertis animarum periculis in']},
      claims: ['MO-ES-02'],
    },
    {
      id: 'c12-05',
      narracion:
        'Molina denuncia los abusos de la trata, pero no condena la esclavitud como institución, y en su teoría del precio la menciona como una mercancía más. Es un límite serio de su pensamiento y, a la vez, una advertencia: su teoría de los derechos todavía no tenía el alcance universal que hoy le damos.',
      visual: {k: 'veredicto', titulo: 'Derechos y esclavitud en Molina', items: [
        {texto: 'El derecho como facultad del sujeto', estado: 'concedido'},
        {texto: 'Denuncia de capturas injustas y exigencia de examen', estado: 'concedido'},
        {texto: 'Condena de la esclavitud como institución', estado: 'rechazado'},
        {texto: 'Derechos de alcance universal', estado: 'rechazado'},
      ]},
      claims: ['MO-ES-03'],
    },
  ],
};

export const cap13: Capitulo = {
  id: 'cap13',
  numero: 'XIII',
  titulo: '¿Protocapitalismo?',
  segmentos: [
    {
      id: 'c13-00',
      narracion: 'Con todo esto sobre la mesa, ¿podemos llamar a Molina protocapitalista?',
      visual: {k: 'capitulo', numero: 'XIII', titulo: '¿Protocapitalismo?', subtitulo: 'El veredicto'},
    },
    {
      id: 'c13-01',
      narracion:
        'Recapitulemos con el criterio de todo el vídeo. En el valor, en la formación de los precios, en el rechazo del precio de coste y en los efectos de las tasas, hay convergencias reales con la escuela austriaca, aunque desde fundamentos distintos. En la teoría del dinero hay algo más: una recepción explícita, porque Schumpeter y Rothbard leen a Molina y lo reivindican. En los derechos, una hipótesis interesante. Y en la banca, una divergencia frontal.',
      visual: {k: 'tabla', titulo: 'Molina y la escuela austriaca: tipo de relación', columnas: ['Tema', 'Molina', 'Escuela austriaca', 'Relación'], filas: [
        ['Valor', 'Uso y estimación común', 'Valoración subjetiva (Mises)', 'Convergencia'],
        ['Precios', 'Intervalo según las circunstancias', 'Precios como información (Hayek)', 'Convergencia'],
        ['Costes', 'Rechaza la regla de Escoto', 'Los costes no fijan el precio', 'Semejanza conceptual'],
        ['Tasas', 'Tasa baja: faltan vendedores', 'Precios rígidos: peor información', 'Convergencia, motivos distintos'],
        ['Dinero y cambios', 'Cantidad y necesidad de dinero', 'Rothbard lo reivindica', 'Recepción documentada'],
        ['Banca', 'El depósito es casi un préstamo', 'Reserva del 100 % (Huerta de Soto)', 'Divergencia'],
        ['Derechos', 'Ius como facultad', 'Derechos de propiedad', 'Hipótesis (Rothbard)'],
      ], nota: 'Convergencia: misma conclusión sin influencia documentada. Recepción: el autor moderno cita y usa a Molina.'},
      claims: ['MO-VE-01'],
    },
    {
      id: 'c13-02',
      narracion:
        'Lo que se puede conceder es mucho. Molina describe el mercado como un orden que funciona por sí mismo, donde los precios dependen de la estimación, la escasez, los compradores y el dinero, y donde el mercader asume sus pérdidas y puede quedarse sus ganancias. Defiende la libertad de comerciar frente a los monopolios y desconfía de las tasas que dejan el mercado sin vendedores.',
      visual: {k: 'veredicto', titulo: 'Lo que se puede conceder', items: [
        {texto: 'Análisis del precio por estimación común y circunstancias', estado: 'concedido'},
        {texto: 'Ganancia y pérdida del mercader como suyas', estado: 'concedido'},
        {texto: 'Monopolio privado: por regla general, inicuo', estado: 'concedido'},
        {texto: 'Teoría del valor del dinero con cantidad y demanda', estado: 'concedido'},
      ]},
      claims: ['MO-VE-02'],
    },
    {
      id: 'c13-03',
      narracion:
        'Lo que no se puede conceder es que defendiera el capitalismo como sistema. Para Molina, el mercado está dentro de la justicia, no por encima de ella. El precio corriente es justo porque se forma sin fraude ni monopolio; la autoridad puede tasar precios dentro del intervalo y conceder privilegios por el bien común; y la última palabra la tiene la conciencia. Además, sigue sosteniendo que cobrar por el préstamo mismo es usura, aunque amplía los títulos, como el lucro cesante o el riesgo, que permiten cobrar algo.',
      visual: {k: 'veredicto', titulo: 'Lo que no se puede conceder', items: [
        {texto: 'El mercado como esfera autónoma de la moral', estado: 'rechazado'},
        {texto: 'Rechazo de toda tasa y de todo privilegio', estado: 'rechazado'},
        {texto: 'El interés como precio legítimo del préstamo en sí', estado: 'rechazado'},
        {texto: 'Amplía los títulos de lucro cesante y riesgo (Rothbard)', estado: 'comparacion'},
      ]},
      claims: ['MO-VE-03'],
    },
    {
      id: 'c13-04',
      narracion:
        'Así que la respuesta más honrada es esta. Molina no es un protocapitalista, pero sí uno de los mejores analistas del mercado antes de la economía moderna. En él no hay un sistema capitalista, sino algo anterior y quizá más interesante: una teoría moral que, para juzgar los precios con justicia, tuvo que entender cómo se forman. Si hay un germen, no es ideológico. Es analítico.',
      visual: {k: 'veredicto', titulo: 'Veredicto', items: [
        {texto: 'Analista del mercado de primer orden', estado: 'concedido'},
        {texto: 'Germen analítico de la teoría de los precios y del dinero', estado: 'concedido'},
        {texto: 'Defensor del capitalismo como sistema', estado: 'rechazado'},
        {texto: 'Precursor de la doctrina bancaria austriaca', estado: 'rechazado'},
      ]},
      claims: ['MO-VE-04'],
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
        'Molina murió pobre, en Madrid, sin llegar a estrenar su cátedra, y dejó dicho que la Compañía hiciera con sus libros lo que quisiera. Cuatro siglos después, esos libros los leen sobre todo economistas. Quizá a él le habría sorprendido: escribía para confesores, para que supieran cuándo un mercader tenía que devolver lo que no era suyo.',
      visual: {k: 'puntos', titulo: 'Luis de Molina, en cinco tesis', estilo: 'tesis', puntos: [
        'El precio justo es un intervalo, no un punto',
        'El valor nace del uso y de la estimación común',
        'Una tasa demasiado baja deja el mercado sin vendedores',
        'Cuanto más dinero, menos vale el dinero',
        'El banquero es dueño del depósito: aquí la escuela austriaca discrepa',
      ]},
      claims: ['MO-BI-05', 'MO-VE-04'],
    },
    {
      id: 'ci-02',
      narracion:
        'Y quizá esa sea la lección. Una de las mejores descripciones del mercado de su siglo no la escribió alguien que quisiera justificarlo, sino alguien que quería juzgarlo.',
      visual: {k: 'gancho', pregunta: '¿Germen del capitalismo, o la mejor descripción del mercado escrita para juzgarlo?'},
    },
  ],
};
