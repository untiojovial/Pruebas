// Tipos del guion: una única fuente de verdad para vídeo, guion, subtítulos y verificación.

export type EstadoCita =
  | 'verificada' // cotejada con edición identificada en sources.json
  | 'pendiente' // texto canónico conocido, aún no cotejado en esta producción
  | 'secundaria' // conocida sólo a través de fuente secundaria (indicada)
  | 'no-verificada'; // no debe aparecer en la versión final

export type Evidencia = 'directa' | 'indirecta' | 'semejanza' | 'hipotesis';

export type Visual =
  | {k: 'titulo'}
  | {k: 'gancho'; pregunta: string; antetitulo?: string}
  | {k: 'capitulo'; numero: string; titulo: string; subtitulo?: string}
  | {k: 'manuscrito'; texto: string; inicial?: string; rotulo?: string}
  | {k: 'moneda'; leyenda?: string}
  | {k: 'mapa'}
  | {k: 'autor'; nombre: string; fechas: string; rasgos: string[]; motivo?: 'retrato' | 'edificio' | 'libro' | 'industria'; imagen?: string; credito?: string}
  | {k: 'cita'; fuente: string; latin?: string; traduccion: string; ref: string}
  | {k: 'magisterio'; documento: string; fecha: string; fuente: string; texto: string; ref: string}
  | {k: 'tabla'; titulo: string; columnas: string[]; filas: string[][]; nota?: string}
  | {k: 'distincion'; titulo: string; pares: [string, string][]; izquierda?: string; derecha?: string}
  | {k: 'silogismo'; titulo: string; premisas: string[]; conclusion: string; advertencia?: string}
  | {k: 'modal'}
  | {k: 'linea'; titulo: string; hitos: {anio: string; texto: string}[]}
  | {k: 'genealogia'}
  | {k: 'puntos'; titulo: string; puntos: string[]; estilo?: 'lista' | 'tesis'}
  | {k: 'anim'; nombre: AnimNombre};

export type AnimNombre =
  | 'tresRazones'
  | 'propiedadUso'
  | 'justicias'
  | 'feria'
  | 'ofertaDemanda'
  | 'escasezUtilidad'
  | 'abundanciaMonetaria'
  | 'trigo'
  | 'mutuoSociedad'
  | 'riesgo'
  | 'valorOntologico'
  | 'fines'
  | 'sistemaMetafisica'
  | 'centesimus42'
  | 'leyHumana'
  | 'mariana'
  | 'beneficio';

export interface Segmento {
  id: string;
  narracion: string;
  visual: Visual;
  /** identificadores de claims.json que sustentan lo que se dice en este segmento */
  claims?: string[];
}

export interface Capitulo {
  id: string;
  numero: string; // "0", "I", "II"...
  titulo: string;
  /** 'provisional' si la especificación del capítulo no llegó completa */
  estado?: 'completo' | 'provisional';
  segmentos: Segmento[];
}
