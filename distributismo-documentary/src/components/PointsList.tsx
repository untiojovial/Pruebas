import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, Filete, Rotulo, useAparicion} from './base';

export const PointsList: React.FC<{titulo: string; puntos: string[]; estilo?: 'lista' | 'tesis'}> = ({titulo, puntos, estilo = 'lista'}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const a = useAparicion(0, 22);
  const paso = Math.max(10, Math.min(55, (durationInFrames * 0.65) / puntos.length));
  const tesis = estilo === 'tesis';
  return (
    <FondoCarbon tono={tesis ? '#14110d' : C.carbon}>
      <div style={{position: 'absolute', left: 200, right: 200, top: 0, bottom: 200, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 26}}>
        <Etq tesis={tesis} o={a} />
        <Rotulo size={68} style={{opacity: a}}>{titulo}</Rotulo>
        <Filete ancho={500} progreso={a} />
        {puntos.map((p, i) => {
          const o = interpolate(f, [18 + i * paso, 34 + i * paso], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <div key={i} style={{display: 'flex', gap: 24, alignItems: 'baseline', opacity: o, transform: `translateX(${interpolate(o, [0, 1], [24, 0])}px)`}}>
              <div style={{fontFamily: F.titulo, fontSize: 40, color: C.oro, minWidth: 40}}>{tesis ? '§' : '—'}</div>
              <div style={{fontFamily: tesis ? F.serif : F.sans, fontSize: puntos.length > 6 ? 32 : 38, color: C.marfil, lineHeight: 1.3}}>{p}</div>
            </div>
          );
        })}
      </div>
    </FondoCarbon>
  );
};

const Etq: React.FC<{tesis: boolean; o: number}> = ({tesis, o}) => (
  <div style={{fontFamily: F.sans, fontSize: 20, letterSpacing: '0.3em', color: tesis ? C.granate : C.oro, opacity: o}}>{tesis ? 'TESIS' : 'CLAVES'}</div>
);
