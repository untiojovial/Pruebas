import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo, useAparicion} from './base';

export const HistoricalTimeline: React.FC<{titulo: string; hitos: {anio: string; texto: string}[]}> = ({titulo, hitos}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const a = useAparicion(0, 20);
  const linea = interpolate(f, [10, durationInFrames * 0.75], [0, 1], {extrapolateRight: 'clamp', extrapolateLeft: 'clamp'});
  const x0 = 230, x1 = 1690, y = 560;
  return (
    <FondoCarbon>
      <Rotulo size={66} style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', opacity: a}}>{titulo}</Rotulo>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <line x1={x0} y1={y} x2={x0 + (x1 - x0) * linea} y2={y} stroke={C.oro} strokeWidth={3} />
      </svg>
      {hitos.map((h, i) => {
        const p = hitos.length === 1 ? 0.5 : i / (hitos.length - 1);
        const x = x0 + (x1 - x0) * p;
        const vis = interpolate(linea, [p - 0.02, p + 0.06], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const arriba = i % 2 === 0;
        return (
          <div key={i} style={{position: 'absolute', left: x - 160, width: 320, top: arriba ? y - 200 : y + 30, opacity: vis, textAlign: 'center'}}>
            <div style={{position: 'absolute', left: 152, top: arriba ? 182 : -42, width: 16, height: 16, borderRadius: 8, background: C.granate, border: `3px solid ${C.oro}`}} />
            {arriba ? null : <div style={{height: 10}} />}
            <div style={{fontFamily: F.titulo, fontWeight: 600, fontSize: 52, color: C.oroClaro}}>{h.anio}</div>
            <div style={{fontFamily: F.sans, fontSize: 24, color: C.marfil, lineHeight: 1.3}}>{h.texto}</div>
          </div>
        );
      })}
    </FondoCarbon>
  );
};
