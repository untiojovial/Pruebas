import type {Capitulo} from '../types';

export const cap12: Capitulo = {
  id: 'cap12',
  numero: 'XII',
  titulo: 'La refutación filosófica del anticapitalismo necesario',
  estado: 'completo',
  segmentos: [
    {
      id: 'c12-00',
      narracion: 'Queda la objeción más seria, la que no es histórica sino metafísica.',
      visual: {k: 'capitulo', numero: 'XII', titulo: 'El anticapitalismo necesario', subtitulo: 'Examen lógico y metafísico'},
    },
    {
      id: 'c12-01',
      narracion:
        'Formulémosla en su mejor versión. El capitalismo no es sólo un conjunto de instituciones: es un orden que hace del lucro el principio de coordinación social. Ese principio presupone un sujeto que se autodetermina sin referencia a un fin dado, es decir, un individuo inmanentista. Por tanto, aceptar el capitalismo es aceptar, al menos en la práctica, la antropología que el tomismo rechaza.',
      visual: {k: 'silogismo', titulo: 'La objeción en su versión más fuerte', premisas: ['El principio de coordinación capitalista es el lucro', 'Hacer del lucro principio rector presupone un sujeto sin fin dado', 'Ese sujeto es la antropología inmanentista'], conclusion: 'Todo capitalismo es incompatible con el tomismo'},
      claims: ['C-OBJ-01'],
    },
    {
      id: 'c12-02',
      narracion:
        'Versiones de esta crítica se encuentran en Chesterton y en Belloc, en el Maritain de Humanismo integral, en Fanfani y, con otro lenguaje, en Alasdair MacIntyre, que denuncia cómo las instituciones modernas subordinan los bienes internos de las prácticas a bienes externos como el dinero. Se ha atribuido también a Cornelio Fabro, el gran estudioso del inmanentismo, una condena del capitalismo; no hemos localizado la fuente primaria que la sostenga, y por eso no se la atribuimos.',
      visual: {k: 'tabla', titulo: 'Críticos católicos (y afines)', columnas: ['Autor', 'Núcleo de la crítica', 'Estado de la fuente'], filas: [
        ['Chesterton, Belloc', 'Concentración de la propiedad; Estado servil', 'Obras identificadas'],
        ['Maritain (1936)', 'Primado del lucro y fecundidad del dinero', 'Pasajes por localizar'],
        ['Fanfani (1934)', 'Espíritu capitalista contrario a la ética católica', 'Obra identificada'],
        ['MacIntyre', 'Bienes externos sobre bienes internos', 'Pasajes por localizar'],
        ['Fabro', 'Crítica del inmanentismo', 'Condena económica: NO verificada'],
      ]},
      claims: ['C-OBJ-02', 'C-OBJ-03'],
    },
    {
      id: 'c12-03',
      narracion:
        'Primera respuesta: preguntemos qué tipo de ser es un sistema económico. No es una sustancia natural, como un roble o un hombre, que posee una esencia y propiedades que derivan necesariamente de ella. Es una unidad de orden: un conjunto de relaciones entre personas, regidas por instituciones, que son artefactos sociales. Sus rasgos definitorios existen, pero muchos de los que se le atribuyen son contingentes.',
      visual: {k: 'anim', nombre: 'sistemaMetafisica'},
      claims: ['C-ARG-03'],
    },
    {
      id: 'c12-04',
      narracion:
        'En una sustancia, la esencia determina las propiedades. En un orden institucional, las reglas pueden cambiar sin que el orden deje de ser lo que es, y la intención de quienes lo usan no está fijada por la institución. Un mercado puede servir a un estafador o a una cooperativa. El objeto moral del acto lo pone la persona que actúa, no la institución en la que actúa.',
      visual: {k: 'distincion', titulo: 'Categorías que no deben confundirse', izquierda: 'Categoría', derecha: 'Aplicación', pares: [
        ['Sustancia', 'Persona humana; no el sistema'],
        ['Relación y orden', 'El sistema económico'],
        ['Institución / artefacto social', 'Propiedad, contrato, empresa, mercado'],
        ['Finalidad de la institución (finis operis)', 'Coordinar, intercambiar, producir'],
        ['Intención del agente (finis operantis)', 'Servir, enriquecerse, defraudar'],
        ['Objeto moral', 'Lo que la voluntad elige en el acto concreto'],
      ]},
      claims: ['C-ARG-03'],
    },
    {
      id: 'c12-05',
      narracion:
        'Segunda respuesta: el argumento de la compatibilidad institucional.',
      visual: {k: 'silogismo', titulo: 'Argumento de la compatibilidad institucional', premisas: [
        'Una institución no es intrínsecamente contraria al tomismo por el mero hecho de poder usarse con fines inmorales',
        'La propiedad privada, el intercambio, la inversión productiva y el beneficio proporcionado pueden ordenarse a fines legítimos',
        'Estas instituciones forman parte de determinadas configuraciones capitalistas',
      ], conclusion: 'Su presencia no demuestra una incompatibilidad intrínseca entre toda configuración capitalista y el tomismo', advertencia: 'No demuestra, por sí solo, la justicia de ningún sistema capitalista completo'},
      claims: ['C-ARG-04'],
    },
    {
      id: 'c12-06',
      narracion:
        'Tercera respuesta: el argumento modal. La tesis fuerte del adversario dice que necesariamente toda configuración capitalista presupone el inmanentismo. Para refutar una tesis de necesidad basta mostrar la posibilidad de un contraejemplo: una configuración con propiedad privada, empresa, mercados, inversión y libertad contractual, pero también con legislación laboral justa, protección de la familia, responsabilidad moral, orientación al bien común y reconocimiento del fin trascendente de la persona. ¿Hay contradicción entre estas propiedades? No la hay.',
      visual: {k: 'modal'},
      claims: ['C-ARG-06'],
    },
    {
      id: 'c12-07',
      narracion:
        'Atención a lo que esto prueba y a lo que no prueba. Prueba la posibilidad conceptual. No prueba que esa configuración haya existido con pureza, ni que sea fácil de sostener, ni que funcione económicamente. Viabilidad histórica y eficacia económica son cuestiones empíricas, que requieren otro tipo de evidencia.',
      visual: {k: 'tabla', titulo: 'Tres preguntas distintas', columnas: ['Pregunta', 'Tipo de prueba'], filas: [
        ['¿Es concebible sin contradicción?', 'Análisis lógico y metafísico'],
        ['¿Ha existido o puede existir establemente?', 'Historia comparada'],
        ['¿Funciona económicamente?', 'Evidencia empírica'],
      ]},
      claims: ['C-ARG-06'],
    },
    {
      id: 'c12-08',
      narracion:
        'Cuarta respuesta: la falacia genética. Aunque ciertas formas modernas de capitalismo hubieran nacido en contextos individualistas, de ahí no se sigue que toda economía de mercado deba asumir esos presupuestos. El origen de una idea no decide su validez. Y el mismo estándar vale en sentido contrario: demostrar antecedentes católicos no basta para justificar moralmente ninguna forma concreta de capitalismo.',
      visual: {k: 'distincion', titulo: 'El mismo estándar para ambas partes', izquierda: 'No se sigue que...', derecha: 'Porque...', pares: [
        ['origen individualista ⇒ esencia individualista', 'origen ≠ justificación'],
        ['antecedentes católicos ⇒ capitalismo justo', 'antecedente ≠ legitimación'],
        ['funciona ⇒ es moral', 'eficacia ≠ bondad'],
      ]},
      claims: ['C-ARG-07'],
    },
    {
      id: 'c12-09',
      narracion:
        'Quinta respuesta. Concedemos plenamente la tesis aristotélico-tomista: la actividad económica debe estar subordinada al bien humano. Pero subordinación normativa no es subordinación administrativa. Que la economía deba obedecer a la moral no implica que todas sus decisiones deban tomarse en un despacho político. No se deduce de ello la planificación central, ni la abolición del mercado, ni la prohibición del salario o del beneficio, ni la obligación de adoptar el distributismo.',
      visual: {k: 'silogismo', titulo: 'Subordinación normativa ≠ administrativa', premisas: ['La economía debe subordinarse al bien humano', 'La subordinación es de fines y normas, no de quién decide cada acto', 'La ley humana no prohíbe todo vicio (I-II, q. 96, a. 2)'], conclusion: 'Una actividad puede estar moralmente regulada sin estar centralizada políticamente'},
      claims: ['C-ARG-08'],
    },
    {
      id: 'c12-10',
      narracion:
        'Sexta respuesta: la teoría subjetiva del valor no implica subjetivismo moral. El precio de un bien puede depender de circunstancias, preferencias, utilidad y escasez. Pero que una valoración económica dependa de circunstancias no implica que toda verdad moral dependa de preferencias. En términos tomistas: la estimación del mercado mide la relación de un bien útil con unas necesidades; el bien moral se mide por su conformidad con la razón recta y el fin último.',
      visual: {k: 'silogismo', titulo: 'Valor económico y bien moral', premisas: ['El precio depende de circunstancias, preferencias, utilidad y escasez', 'La dependencia circunstancial de una valoración económica no implica que toda verdad moral dependa de preferencias'], conclusion: 'Una teoría subjetiva del valor económico puede coexistir con una concepción objetiva del bien moral'},
      claims: ['C-ARG-05'],
    },
    {
      id: 'c12-11',
      narracion:
        'Séptima respuesta: el beneficio no es necesariamente el fin último. Hay que distinguir el fin de la obra del fin de quien obra; el fin próximo, el intermedio y el último. Una empresa busca beneficios como condición de continuidad y como remuneración de una actividad productiva. El desorden aparece cuando el beneficio deja de ser medio y se convierte en el fin al que se sacrifican la verdad, la justicia o las personas.',
      visual: {k: 'anim', nombre: 'fines'},
      claims: ['C-ARG-02'],
    },
    {
      id: 'c12-12',
      narracion:
        'Octava respuesta: persona e individuo. Reconocer derechos y responsabilidades individuales no es individualismo ontológico. El individualismo metodológico es un método de explicación, no una metafísica, y el egoísmo es un vicio, no una institución. La persona es un ser individual y social a la vez. Por eso el bien común no es la suma de intereses particulares, pero tampoco se identifica automáticamente con la expansión del poder del Estado.',
      visual: {k: 'distincion', titulo: 'Persona, individuo, comunidad', izquierda: 'Concepto', derecha: 'Qué afirma', pares: [
        ['Persona', 'Sustancia individual de naturaleza racional, abierta a otros'],
        ['Individualismo ontológico', 'Sólo existen individuos aislados'],
        ['Individualismo metodológico', 'Explicar lo social desde acciones individuales'],
        ['Egoísmo', 'Vicio moral'],
        ['Bien común', 'Ni suma de intereses ni poder del Estado'],
      ]},
      claims: ['C-ARG-09'],
    },
  ],
};

export const cap13: Capitulo = {
  id: 'cap13',
  numero: 'XIII',
  titulo: 'Capitalismo frente a distributismo',
  estado: 'completo',
  segmentos: [
    {
      id: 'c13-00',
      narracion: 'Hay una alternativa católica al capitalismo que merece ser tomada en serio.',
      visual: {k: 'capitulo', numero: 'XIII', titulo: 'Capitalismo frente a distributismo', subtitulo: 'Chesterton y Belloc'},
    },
    {
      id: 'c13-01',
      narracion:
        'Hilaire Belloc, en El Estado servil de 1912, y G. K. Chesterton, en The Outline of Sanity de 1926, propusieron el distributismo: no abolir la propiedad, sino extenderla. El problema del capitalismo, decía Chesterton, no es que haya demasiados capitalistas, sino demasiado pocos. Sus preocupaciones son legítimas: la concentración económica, la dependencia salarial, la fragilidad de la familia, los monopolios, el desarraigo.',
      visual: {k: 'puntos', titulo: 'Preocupaciones legítimas del distributismo', puntos: ['Concentración económica y monopolios', 'Dependencia salarial', 'Fragilidad familiar', 'Poder empresarial excesivo', 'Pérdida de autonomía y desarraigo comunitario']},
      claims: ['C-DIS-01'],
    },
    {
      id: 'c13-02',
      narracion:
        'La pregunta es si sus soluciones son exigencias del tomismo. La defensa tomista de la propiedad privada se apoya en razones prudenciales y en el destino universal de los bienes; no prescribe una distribución determinada de los medios de producción. La justicia distributiva reparte según proporción, no según igualdad patrimonial. Y la tradición nunca consideró injusto en sí el trabajo por cuenta ajena: León XIII exigió el salario justo, no la abolición del salario.',
      visual: {k: 'tabla', titulo: 'Preguntas al distributismo (I)', columnas: ['Pregunta', 'Respuesta desde las fuentes'], filas: [
        ['¿La propiedad tomista exige una distribución concreta?', 'No: razones prudenciales + destino universal'],
        ['¿Justicia distributiva = igualdad patrimonial?', 'No: igualdad proporcional'],
        ['¿El trabajo asalariado es injusto en sí?', 'No: se exige salario justo (Rerum novarum)'],
        ['¿Hay un documento magisterial que imponga el distributismo?', 'No se ha identificado ninguno'],
      ]},
      claims: ['C-DIS-02', 'C-DIS-03'],
    },
    {
      id: 'c13-03',
      narracion:
        'Otras preguntas son empíricas, no filosóficas. ¿Es la gran empresa incompatible con el bien común? ¿Cómo se financiarían hospitales, redes eléctricas o industrias de alta tecnología con unidades productivas pequeñas? ¿Qué costes de coordinación tendría una economía de pequeños propietarios? ¿Puede una economía de mercado difundir la propiedad mediante el accionariado, las cooperativas o la vivienda en propiedad? La bondad de una intención no demuestra la viabilidad de una propuesta.',
      visual: {k: 'tabla', titulo: 'Preguntas al distributismo (II): empíricas', columnas: ['Pregunta', 'Tipo'], filas: [
        ['¿La gran empresa es incompatible con el bien común?', 'Empírica y moral'],
        ['¿Cómo financiar infraestructuras y tecnología avanzada?', 'Empírica'],
        ['¿Qué costes de coordinación tendría?', 'Empírica'],
        ['¿Puede el mercado difundir la propiedad?', 'Empírica'],
        ['¿Cómo limitar la concentración sin suprimir la libertad de asociación?', 'Institucional'],
      ]},
      claims: ['C-DIS-04'],
    },
    {
      id: 'c13-04',
      narracion:
        'Capitalismo y distributismo no son necesariamente excluyentes en todo. Una economía de mercado puede adoptar aspiraciones distributistas: defensa de la competencia contra los monopolios, fomento de la pequeña empresa, participación de los trabajadores en el capital, protección de la familia. Comparemos los modelos sin construir definiciones a medida del ganador.',
      visual: {k: 'tabla', titulo: 'Comparación de modelos', columnas: ['Modelo', 'Propiedad', 'Coordinación', 'Papel del Estado', 'Riesgo principal'], filas: [
        ['Laissez-faire', 'Privada', 'Mercado', 'Mínimo', 'Concentración, desprotección'],
        ['Economía social de mercado', 'Privada', 'Mercado + orden jurídico', 'Garante de la competencia y red social', 'Burocracia, captura'],
        ['Capitalismo democrático (Novak)', 'Privada', 'Mercado + democracia + cultura', 'Limitado y plural', 'Depende de la cultura moral'],
        ['Distributismo', 'Privada y muy dispersa', 'Mercado local, gremios, cooperativas', 'Activo en redistribuir propiedad', 'Escala, financiación, coordinación'],
        ['Socialismo de planificación central', 'Estatal', 'Plan', 'Total', 'Cálculo económico, libertad'],
      ]},
      claims: ['C-DIS-05'],
    },
  ],
};

export const cap14: Capitulo = {
  id: 'cap14',
  numero: 'XIV',
  titulo: '¿Qué capitalismo puede defender un católico?',
  estado: 'completo',
  segmentos: [
    {
      id: 'c14-00',
      narracion: 'Llegamos a la síntesis.',
      visual: {k: 'capitulo', numero: 'XIV', titulo: '¿Qué capitalismo puede defender un católico?', subtitulo: 'Una síntesis normativa'},
    },
    {
      id: 'c14-01',
      narracion:
        'Una economía de mercado compatible con el catolicismo reconoce la dignidad humana como anterior al beneficio, la propiedad privada con su función social y el destino universal de los bienes, la justicia conmutativa, distributiva y legal, la solidaridad y la subsidiariedad, la protección de la familia, el salario justo y la libertad de asociación.',
      visual: {k: 'puntos', titulo: 'Condiciones (I)', puntos: ['Dignidad humana anterior al beneficio', 'Propiedad privada con función social', 'Destino universal de los bienes', 'Justicia conmutativa, distributiva y legal', 'Solidaridad y subsidiariedad', 'Familia, salario justo, libertad de asociación']},
      claims: ['C-SIN-01'],
    },
    {
      id: 'c14-02',
      narracion:
        'Exige además responsabilidad empresarial, protección de los vulnerables, prohibición del fraude, lucha contra la corrupción, competencia justa y límites a los abusos monopolísticos, responsabilidad ambiental, intervención pública cuando sea necesaria y proporcionada, y la subordinación de toda la economía al bien común. No es, por tanto, una defensa del capitalismo ilimitado.',
      visual: {k: 'puntos', titulo: 'Condiciones (II)', puntos: ['Responsabilidad empresarial', 'Protección de los vulnerables', 'Contra el fraude y la corrupción', 'Competencia justa, límites al monopolio', 'Responsabilidad ambiental', 'Intervención pública necesaria y proporcionada', 'Economía subordinada al bien común']},
      claims: ['C-SIN-01'],
    },
    {
      id: 'c14-03',
      narracion:
        'La clave está en una distinción. El mercado como instrumento de coordinación económica puede integrarse en una filosofía cristiana. El mercado como criterio absoluto del valor humano, no. La primera concepción sirve a la persona; la segunda la mide por su precio.',
      visual: {k: 'distincion', titulo: 'Dos concepciones del mercado', izquierda: 'Instrumento de coordinación', derecha: 'Criterio absoluto de valor', pares: [
        ['Sirve a fines que no fija', 'Pretende fijar todos los fines'],
        ['La persona es sujeto', 'La persona es precio'],
        ['Integrable en una filosofía cristiana', 'Incompatible con la primacía del bien moral'],
      ]},
      claims: ['C-SIN-02'],
    },
  ],
};

export const conclusion: Capitulo = {
  id: 'conclusion',
  numero: 'Fin',
  titulo: 'Conclusión',
  estado: 'completo',
  segmentos: [
    {
      id: 'cf-01',
      narracion:
        'Santo Tomás de Aquino no fue un economista capitalista moderno. Pero tampoco fue un enemigo de la propiedad privada, del comercio o de toda forma de beneficio. Sus discípulos y los representantes de la escolástica tardía desarrollaron análisis sobre precios, dinero, contratos, incertidumbre y justicia económica que ocupan un lugar importante en la historia del pensamiento económico occidental.',
      visual: {k: 'manuscrito', inicial: 'S', rotulo: 'Recreación ilustrativa', texto: 'lucrum expetit non quasi finem sed quasi stipendium laboris iustum pretium rerum in quadam aestimatione consistit'},
      claims: ['C-CON-01'],
    },
    {
      id: 'cf-02',
      narracion:
        'Siglos después, historiadores como Schumpeter y Grice-Hutchinson recuperaron esa tradición. Pensadores católicos contemporáneos como Michael Novak, Alejandro Chafuen y otros volvieron a plantear la posibilidad de integrar la libertad económica en una concepción cristiana de la persona.',
      visual: {k: 'genealogia'},
      claims: ['C-HIS-01', 'C-REC-01'],
    },
    {
      id: 'cf-03',
      narracion:
        'La cuestión no es si el mercado debe sustituir a la moral. La cuestión es si el mercado puede estar subordinado a ella. El catolicismo no exige convertir la riqueza en un absoluto. Pero tampoco exige abolir las instituciones económicas que, correctamente ordenadas, pueden contribuir a la prosperidad, la libertad responsable y el bien común.',
      visual: {k: 'puntos', estilo: 'tesis', titulo: 'La cuestión', puntos: ['No: ¿debe el mercado sustituir a la moral?', 'Sí: ¿puede el mercado subordinarse a ella?']},
      claims: ['C-CON-02'],
    },
    {
      id: 'cf-04',
      narracion:
        'El mercado no tiene por qué ser el fin último del hombre. Puede ser uno de los instrumentos mediante los cuales el hombre, orientado hacia un fin superior, organiza su actividad económica.',
      visual: {k: 'titulo'},
      claims: ['C-CON-02'],
    },
  ],
};
