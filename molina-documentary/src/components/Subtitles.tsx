import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {F} from '../styles/theme';

/** Divide la narración en frases para subtítulos (máx. ~84 caracteres por bloque). */
export const bloquesSubtitulo = (texto: string): string[] => {
  const crudas = texto.match(/[^.!?]+[.!?]*/g)?.map((s) => s.trim()).filter(Boolean) ?? [texto];
  // fusiona frases muy cortas con la siguiente para evitar subtítulos de una palabra
  const frases: string[] = [];
  for (const c of crudas) {
    const prev = frases[frases.length - 1];
    if (prev !== undefined && prev.length < 28 && (prev + ' ' + c).length <= 84) frases[frases.length - 1] = prev + ' ' + c;
    else frases.push(c);
  }
  const out: string[] = [];
  for (const fr of frases) {
    if (fr.length <= 84) { out.push(fr); continue; }
    const pal = fr.split(' ');
    const objetivo = fr.length / Math.ceil(fr.length / 80);
    let cur = '';
    for (const p of pal) {
      if (cur.length >= objetivo - 6 && cur.length > 30) { out.push(cur.trim()); cur = ''; }
      if ((cur + ' ' + p).trim().length > 84 && cur.length > 30) { out.push(cur.trim()); cur = p; } else cur += ' ' + p;
      // corte preferente tras coma o punto y coma cuando el bloque ya es largo
      if (cur.length > 52 && /[,;:]$/.test(p)) { out.push(cur.trim()); cur = ''; }
    }
    if (cur.trim()) out.push(cur.trim());
  }
  return out;
};

/** Reparte los bloques en el tiempo hablado del segmento, en proporción a su longitud. */
export const tiemposSubtitulo = (texto: string, framesHabla: number) => {
  const b = bloquesSubtitulo(texto);
  const total = b.reduce((a, s) => a + s.length, 0);
  let acc = 0;
  return b.map((s) => {
    const ini = Math.round((acc / total) * framesHabla);
    acc += s.length;
    return {texto: s, ini, fin: Math.round((acc / total) * framesHabla)};
  });
};

export const Subtitles: React.FC<{texto: string; margenFinal: number; vertical?: boolean}> = ({texto, margenFinal, vertical}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = tiemposSubtitulo(texto, durationInFrames - margenFinal).find((b) => f >= b.ini && f < b.fin);
  if (!t) return null;
  return (
    <div style={{position: 'absolute', left: vertical ? 60 : 200, right: vertical ? 60 : 200, bottom: vertical ? 260 : 64, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: F.sans, fontWeight: 500, fontSize: vertical ? 40 : 34, lineHeight: 1.35, color: '#fbf6ea', background: 'rgba(10,9,8,0.72)', padding: '10px 22px', borderRadius: 4, textAlign: 'center', maxWidth: vertical ? 960 : 1400}}>
        {t.texto}
      </div>
    </div>
  );
};
