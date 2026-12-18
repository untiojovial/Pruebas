import type {Capitulo} from './types';

/**
 * Versión vertical 9:16 (3-5 min): adaptación narrativa propia, no recorte del montaje principal.
 * Reutiliza el lenguaje visual con encuadre vertical.
 */
export const VERTICAL: Capitulo = {
  id: 'vertical',
  numero: 'V9:16',
  titulo: '¿Tiene el capitalismo raíces católicas?',
  estado: 'completo',
  segmentos: [
    {id: 'v-01', narracion: '¿Tiene el capitalismo raíces católicas? La respuesta corta es: algunas, sí. La larga merece tres minutos.', visual: {k: 'gancho', pregunta: '¿Tiene el capitalismo raíces católicas?'}},
    {id: 'v-02', narracion: 'Solemos situar su origen en Adam Smith o en la Reforma protestante. Pero en 1271 santo Tomás de Aquino ya defendía que es lícito poseer bienes propios, por tres razones: cada uno cuida mejor lo suyo, los asuntos se ordenan mejor y hay más paz.', visual: {k: 'anim', nombre: 'tresRazones'}, claims: ['C-TOM-02']},
    {id: 'v-03', narracion: 'Con un matiz decisivo: la gestión es privada, pero el uso debe servir también a las necesidades de los demás. Propiedad privada, sí; propiedad absoluta, no.', visual: {k: 'anim', nombre: 'propiedadUso'}, claims: ['C-TOM-03']},
    {id: 'v-04', narracion: 'Tomás no idealiza el comercio: dice que, considerado en sí, tiene cierta torpeza. Pero la ganancia no es mala en sí misma. Es lícita cuando se busca como estipendio del trabajo, no como fin último.', visual: {k: 'anim', nombre: 'beneficio'}, claims: ['C-TOM-06', 'C-TOM-07']},
    {id: 'v-05', narracion: 'Y propone un caso famoso: un mercader lleva trigo a una ciudad con hambre, sabiendo que llegarán otros. Puede vender al precio corriente sin injusticia. Avisar sería más virtuoso, pero no lo exige la justicia estricta.', visual: {k: 'anim', nombre: 'trigo'}, claims: ['C-TOM-09']},
    {id: 'v-05b', narracion: 'Sobre el préstamo fue severo: cobrar interés por un préstamo de dinero le parecía injusto. Pero distinguió algo decisivo: quien confía su dinero a un mercader como socio, conservando la propiedad y el riesgo, puede recibir una parte legítima de la ganancia.', visual: {k: 'anim', nombre: 'mutuoSociedad'}, claims: ['C-TOM-10', 'C-TOM-11']},
    {id: 'v-06', narracion: 'En el siglo dieciséis, sus herederos en Salamanca dieron un paso más. Azpilcueta explicó que donde abunda el dinero los precios suben. Covarrubias y Molina sostuvieron que el precio depende de la estimación común, no del coste de producción.', visual: {k: 'anim', nombre: 'abundanciaMonetaria'}, claims: ['C-AZP-01', 'C-COV-01', 'C-MOL-01']},
    {id: 'v-06b', narracion: 'Ojo: que el precio dependa de la estimación no significa que la moral dependa de los gustos. Un diamante cuesta más que el agua, pero no vale más que una persona. El valor de cambio no es la dignidad de las cosas.', visual: {k: 'anim', nombre: 'valorOntologico'}, claims: ['C-ARG-05', 'C-TRA-06']},
    {id: 'v-07', narracion: 'Juan de Mariana denunció que alterar la moneda es un impuesto encubierto, y que el rey no puede imponerlo sin el consentimiento del reino.', visual: {k: 'anim', nombre: 'mariana'}, claims: ['C-MAR-01']},
    {id: 'v-08', narracion: 'Schumpeter llegó a llamar a estos escolásticos fundadores de la economía científica. Eso no los convierte en economistas modernos, ni a Tomás en capitalista.', visual: {k: 'genealogia'}, claims: ['C-HIS-01']},
    {id: 'v-08b', narracion: '¿Y Max Weber? Nunca dijo que antes de la Reforma no hubiera capitalismo; él mismo reconoció empresas capitalistas en la Edad Media. Su tesis trata del espíritu del capitalismo moderno. Los antecedentes católicos no la refutan entera, pero impiden reducir toda la historia al protestantismo.', visual: {k: 'tabla', titulo: 'Weber, bien leído', columnas: ['Concepto', '¿Antes de la Reforma?'], filas: [['Prácticas capitalistas', 'Sí'], ['Banca y contabilidad', 'Sí'], ['"Espíritu" del capitalismo moderno', 'Tesis de Weber']]}, claims: ['C-WEB-01', 'C-WEB-07']},
    {id: 'v-09', narracion: 'En 1991, Juan Pablo II distinguió dos sentidos de capitalismo. Si significa empresa, mercado, propiedad y creatividad, la respuesta es positiva. Si significa una libertad económica sin marco jurídico ni centro ético y religioso, es absolutamente negativa.', visual: {k: 'anim', nombre: 'centesimus42'}, claims: ['C-MAG-03']},
    {id: 'v-10', narracion: 'La pregunta, entonces, no es si el mercado debe sustituir a la moral, sino si puede subordinarse a ella. El mercado no tiene por qué ser el fin último del hombre. Puede ser un instrumento al servicio de un fin más alto.', visual: {k: 'titulo'}, claims: ['C-CON-02']},
  ],
};
