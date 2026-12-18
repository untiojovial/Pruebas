import type {Capitulo, Segmento} from './types';
import {apertura, cap1, cap2} from './guion/a-apertura-cap1-cap2';
import {cap3} from './guion/b-cap3-tomas';
import {cap4, cap5} from './guion/c-cap4-cap5';
import {cap6, cap7, cap8, cap9} from './guion/d-cap6-cap9';
import {cap12, cap13, cap14, conclusion} from './guion/e-cap12-conclusion';
import duracionesReales from './duraciones.json';

/** Capítulos que entran en el montaje. X y XI quedan fuera (ver chapters.json). */
export const CAPITULOS: Capitulo[] = [apertura, cap1, cap2, cap3, cap4, cap5, cap6, cap7, cap8, cap9, cap12, cap13, cap14, conclusion];

/** Capítulos previstos pero no montados, con el motivo. */
export const CAPITULOS_PENDIENTES = [
  {numero: 'X', titulo: '(sin título)', motivo: 'La especificación del capítulo X no llegó al equipo de producción.'},
  {numero: 'XI', titulo: 'El padre Francisco José Delgado', motivo: 'Bloqueado: no se ha podido consultar ninguna fuente primaria (vídeos, artículos, documentos). No se le atribuye ninguna posición ni cita. Ver research/francisco_jose_delgado.md.'},
];

export const FPS = 30;
/** Ritmo de lectura estimado para locución académica pausada en español de España. */
export const PALABRAS_POR_SEGUNDO = 2.45;
const MARGEN_S = 1.1; // respiración tras cada bloque
const MIN_S = 4;

export const palabras = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;

/**
 * Duración de un segmento. Si existe locución real (audio/narration/<id>.*),
 * scripts/measure_narration.py escribe su duración en duraciones.json y se usa ésa:
 * así la animación termina exactamente con la voz.
 */
export const duracionSegundos = (s: Segmento): number => {
  const real = (duracionesReales as Record<string, number>)[s.id];
  if (typeof real === 'number' && real > 0) return real + MARGEN_S;
  return Math.max(MIN_S, palabras(s.narracion) / PALABRAS_POR_SEGUNDO + MARGEN_S);
};

export const duracionFrames = (s: Segmento) => Math.ceil(duracionSegundos(s) * FPS);
export const framesCapitulo = (c: Capitulo) => c.segmentos.reduce((a, s) => a + duracionFrames(s), 0);
export const framesTotal = (caps: Capitulo[] = CAPITULOS) => caps.reduce((a, c) => a + framesCapitulo(c), 0);
export const tieneAudio = (id: string) => typeof (duracionesReales as Record<string, number>)[id] === 'number';
