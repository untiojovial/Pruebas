import type {Capitulo} from '../types';

export const apertura: Capitulo = {
  id: 'apertura',
  numero: '0',
  titulo: 'Apertura',
  estado: 'completo',
  segmentos: [
    {
      id: 'ap-01',
      narracion:
        'Cuando pensamos en los orígenes intelectuales del capitalismo, solemos imaginar a Adam Smith, la Reforma protestante o la Revolución Industrial.',
      visual: {k: 'manuscrito', inicial: 'C', rotulo: 'Recreación ilustrativa de un códice', texto: 'circa rem exteriorem duo competunt homini quorum unum est potestas procurandi et dispensandi et quantum ad hoc licitum est quod homo propria possideat'},
    },
    {
      id: 'ap-02',
      narracion:
        'Pero varios siglos antes de que Smith publicara La riqueza de las naciones, unos teólogos católicos ya discutían sobre la propiedad privada, el precio de mercado, la legitimidad del beneficio comercial, el valor de las mercancías y los límites del poder político.',
      visual: {k: 'mapa'},
      claims: ['C-SAL-01'],
    },
    {
      id: 'ap-03',
      narracion: 'Discutían en las aulas de Salamanca, en los puertos de Sevilla y en las ferias de Medina del Campo, mientras la plata de América cambiaba los precios de toda Europa.',
      visual: {k: 'moneda', leyenda: 'Recreación ilustrativa · moneda castellana del siglo XVI'},
      claims: ['C-SAL-02'],
    },
    {
      id: 'ap-04',
      narracion: 'Eran los herederos intelectuales de santo Tomás de Aquino.',
      visual: {k: 'autor', nombre: 'Tomás de Aquino', fechas: 'c. 1225 – 1274', rasgos: ['Dominico', 'Summa Theologiae'], motivo: 'retrato'},
    },
    {
      id: 'ap-05',
      narracion:
        'Después vendrían Adam Smith, la Revolución Industrial y, ya en el siglo veinte, un papa que se preguntó en voz alta si un cristiano podía aceptar la economía de mercado.',
      visual: {k: 'linea', titulo: 'Seis siglos de una conversación', hitos: [
        {anio: '1272', texto: 'Summa Theologiae, II-II'},
        {anio: '1556', texto: 'Azpilcueta, Cambios'},
        {anio: '1571', texto: 'Mercado, Suma de tratos'},
        {anio: '1776', texto: 'Smith, La riqueza de las naciones'},
        {anio: '1891', texto: 'León XIII, Rerum novarum'},
        {anio: '1991', texto: 'Juan Pablo II, Centesimus annus'},
      ]},
    },
    {
      id: 'ap-06',
      narracion:
        '¿Y si una parte de los fundamentos intelectuales de la economía de mercado no hubiera nacido contra la tradición católica, sino dentro de ella?',
      visual: {k: 'titulo'},
    },
  ],
};

export const cap1: Capitulo = {
  id: 'cap1',
  numero: 'I',
  titulo: '¿Qué es realmente el capitalismo?',
  estado: 'completo',
  segmentos: [
    {
      id: 'c1-00',
      narracion: 'Antes de discutir si el capitalismo es legítimo, hay que saber de qué hablamos.',
      visual: {k: 'capitulo', numero: 'I', titulo: '¿Qué es realmente el capitalismo?', subtitulo: 'Definir antes de juzgar'},
    },
    {
      id: 'c1-01',
      narracion:
        'La palabra capitalismo no nació como nombre técnico neutral. Se popularizó en el siglo diecinueve, a menudo en boca de sus críticos, y Werner Sombart la convirtió a comienzos del siglo veinte en categoría histórica. Desde entonces se usa para designar realidades muy distintas.',
      visual: {k: 'puntos', titulo: 'Cinco usos de una misma palabra', puntos: ['Sistema económico', 'Orden institucional', 'Fenómeno histórico', 'Ideología', 'Insulto o bandera política']},
      claims: ['C-CAP-01'],
    },
    {
      id: 'c1-02',
      narracion:
        'El Fondo Monetario Internacional lo describe como un sistema en el que actores privados poseen y controlan la propiedad, y en el que la oferta y la demanda fijan libremente los precios. La Encyclopaedia Britannica subraya la propiedad privada de la mayoría de los medios de producción y la coordinación a través de mercados. Ninguna de las dos definiciones incluye una tesis sobre Dios, el alma o el sentido de la vida.',
      visual: {k: 'tabla', titulo: 'Definiciones de referencia (paráfrasis)', columnas: ['Fuente', 'Elementos que destaca'], filas: [
        ['FMI, Finance & Development (2015)', 'Propiedad privada · precios libres de oferta y demanda'],
        ['Encyclopaedia Britannica', 'Medios de producción privados · producción y renta coordinadas por mercados'],
        ['Max Weber', 'Empresa racional · contabilidad de capital · trabajo libre'],
        ['Joseph Schumpeter', 'Empresario innovador · crédito · destrucción creadora'],
        ['Douglass North', 'Instituciones: reglas del juego que estructuran el intercambio'],
      ], nota: 'Paráfrasis de trabajo · citas literales pendientes de cotejo'},
      claims: ['C-CAP-02', 'C-CAP-03'],
    },
    {
      id: 'c1-03',
      narracion:
        'Weber se interesó por la empresa racional que calcula pérdidas y ganancias con contabilidad de capital y emplea trabajo formalmente libre. Schumpeter puso en el centro al empresario que innova con crédito y destruye creando. Douglass North recordó que ningún mercado funciona sin instituciones: reglas que garantizan la propiedad, hacen cumplir los contratos y reducen la incertidumbre.',
      visual: {k: 'autor', nombre: 'Weber · Schumpeter · North', fechas: 'siglos XX', rasgos: ['Racionalidad empresarial', 'Innovación', 'Instituciones'], motivo: 'libro'},
      claims: ['C-CAP-03'],
    },
    {
      id: 'c1-04',
      narracion:
        'Conviene, por tanto, distinguir. El liberalismo económico no es lo mismo que el liberalismo filosófico. El individualismo metodológico, que explica los fenómenos sociales a partir de acciones individuales, no es el individualismo moral, que hace del individuo la medida de todo bien. Y el consumismo o el materialismo son actitudes ante la vida, no instituciones económicas.',
      visual: {k: 'distincion', titulo: 'No son equivalentes', izquierda: 'Plano económico-institucional', derecha: 'Plano filosófico-moral', pares: [
        ['Liberalismo económico', 'Liberalismo filosófico'],
        ['Individualismo metodológico', 'Individualismo moral'],
        ['Libertad de mercado', 'Autonomía moral absoluta'],
        ['Consumo', 'Consumismo'],
        ['Riqueza material', 'Materialismo'],
      ]},
      claims: ['C-CAP-04'],
    },
    {
      id: 'c1-05',
      narracion:
        'Tampoco hay un único capitalismo. Existe el laissez-faire, que reduce el Estado al mínimo; la economía social de mercado alemana, con fuerte marco jurídico y protección social; el capitalismo de Estado, en el que el poder político controla las grandes empresas; y el capitalismo clientelar, donde el beneficio depende del favor del gobernante más que del servicio al cliente.',
      visual: {k: 'tabla', titulo: 'Variedades de capitalismo', columnas: ['Modelo', 'Rasgo distintivo'], filas: [
        ['Laissez-faire', 'Intervención pública mínima'],
        ['Economía social de mercado', 'Competencia + orden jurídico + red social'],
        ['Capitalismo de Estado', 'El poder político dirige las grandes empresas'],
        ['Capitalismo clientelar', 'Beneficio obtenido por privilegio político'],
      ]},
    },
    {
      id: 'c1-06',
      narracion:
        'En este documental usaremos una definición operativa: un orden económico en el que predominan la propiedad privada de los medios de producción, los mercados con precios libres, la inversión de capital, la iniciativa empresarial y el trabajo remunerado. Nada en esta definición exige una metafísica materialista, nominalista o inmanentista.',
      visual: {k: 'puntos', estilo: 'tesis', titulo: 'Definición operativa', puntos: ['Propiedad privada de los medios de producción', 'Mercados y precios libres', 'Inversión de capital', 'Actividad empresarial', 'Trabajo remunerado']},
      claims: ['C-ARG-01'],
    },
    {
      id: 'c1-07',
      narracion:
        '¿Y la maximización ilimitada del beneficio? Muchos la consideran la esencia del sistema. Pero es una interpretación de la conducta empresarial, no un requisito institucional. Una empresa necesita beneficios para sobrevivir; de ahí no se sigue que deba convertirlos en su fin último. Reconocer la libertad económica no obliga a aceptar una libertad humana desvinculada de la verdad y del bien.',
      visual: {k: 'anim', nombre: 'sistemaMetafisica'},
      claims: ['C-ARG-02'],
    },
  ],
};

export const cap2: Capitulo = {
  id: 'cap2',
  numero: 'II',
  titulo: 'Aristóteles y los fundamentos pretomistas',
  estado: 'completo',
  segmentos: [
    {
      id: 'c2-00',
      narracion: 'Santo Tomás no partió de cero. Su interlocutor principal en materia económica fue Aristóteles.',
      visual: {k: 'capitulo', numero: 'II', titulo: 'Aristóteles', subtitulo: 'Los fundamentos pretomistas'},
    },
    {
      id: 'c2-01',
      narracion:
        'En el libro segundo de la Política, Aristóteles critica la comunidad de bienes propuesta por Platón. Lo que es de muchos, observa, recibe menos cuidado, porque cada uno se preocupa sobre todo de lo suyo; y la propiedad común multiplica las disputas. Su propuesta es que la propiedad sea privada y el uso, en cierto sentido, común.',
      visual: {k: 'anim', nombre: 'propiedadUso'},
      claims: ['C-ARI-01'],
    },
    {
      id: 'c2-02',
      narracion:
        'En la Ética a Nicómaco distingue dos formas de justicia particular. La distributiva reparte bienes comunes según una proporción, según el mérito o la condición de cada uno. La correctiva, o sinalagmática, restablece la igualdad entre las partes de un intercambio, sin mirar quiénes son. Santo Tomás llamará a esta última justicia conmutativa.',
      visual: {k: 'anim', nombre: 'justicias'},
      claims: ['C-ARI-02'],
    },
    {
      id: 'c2-03',
      narracion:
        'Allí mismo explica que lo que mantiene unido el intercambio es la necesidad, y que la moneda se introdujo por convención como medida común que hace conmensurables cosas muy distintas. Es una intuición sorprendente: el valor de intercambio depende de la necesidad humana, no sólo de la naturaleza física de las cosas.',
      visual: {k: 'puntos', titulo: 'Ética a Nicómaco, V (paráfrasis)', puntos: ['La necesidad (chreia) une el intercambio', 'La moneda (nomisma) es medida convencional', 'La reciprocidad debe ser proporcional']},
      claims: ['C-ARI-03'],
    },
    {
      id: 'c2-04',
      narracion:
        'Pero Aristóteles no es un precursor ingenuo del mercado. En el libro primero de la Política distingue la economía doméstica, que adquiere lo necesario para vivir bien, de la crematística, el arte de hacer dinero, que no conoce límite. Y condena el préstamo a interés como la forma de adquisición más contraria a la naturaleza, porque hace que el dinero engendre dinero.',
      visual: {k: 'distincion', titulo: 'Política, I (paráfrasis)', izquierda: 'Oikonomía', derecha: 'Crematística ilimitada', pares: [
        ['Adquiere lo necesario', 'Acumula sin término'],
        ['Limitada por el fin', 'El medio se vuelve fin'],
        ['Intercambio para el uso', 'Interés: dinero que engendra dinero'],
      ]},
      claims: ['C-ARI-04'],
    },
    {
      id: 'c2-05',
      narracion:
        'Esta tensión atraviesa todo el documental. Tomás recibirá de Aristóteles a la vez la defensa de la propiedad privada y la sospecha ante la ganancia ilimitada y el interés. Lo que hará con esa herencia es precisamente lo que debemos examinar.',
      visual: {k: 'puntos', estilo: 'tesis', titulo: 'La herencia aristotélica', puntos: ['Recibe: propiedad privada, uso común', 'Recibe: justicia en el intercambio', 'Recibe también: sospecha ante la acumulación y el interés']},
    },
  ],
};
