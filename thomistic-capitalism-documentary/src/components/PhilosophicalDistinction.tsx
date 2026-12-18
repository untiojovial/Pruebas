import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo, useAparicion} from './base';

/** Dos columnas enfrentadas: cada par se separa visualmente con un "≠". */
export const PhilosophicalDistinction: React.FC<{titulo: string; pares: [string, string][]; izquierda?: string; derecha?: string}> = ({titulo, pares, izquierda, derecha}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const a = useAparicion(0, 20);
  const paso = Math.max(12, Math.min(50, (durationInFrames * 0.6) / pares.length));
  const fs = pares.length > 5 ? 28 : 34;
  return (
    <FondoCarbon>
      <Rotulo size={62} style={{position: 'absolute', top: 80, width: '100%', textAlign: 'center', opacity: a}}>{titulo}</Rotulo>
      <div style={{position: 'absolute', left: 140, right: 140, top: 200, display: 'grid', gridTemplateColumns: '1fr 90px 1fr', rowGap: 18, alignItems: 'center'}}>
        {izquierda ? <div style={{fontFamily: F.sans, fontSize: 20, letterSpacing: '0.2em', textTransform: 'uppercase', color: C.oro, opacity: a, textAlign: 'right'}}>{izquierda}</div> : <div />}
        <div />
        {derecha ? <div style={{fontFamily: F.sans, fontSize: 20, letterSpacing: '0.2em', textTransform: 'uppercase', color: C.oro, opacity: a}}>{derecha}</div> : <div />}
        {pares.map(([l, r], i) => {
          const o = interpolate(f, [16 + i * paso, 30 + i * paso], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const d = interpolate(o, [0, 1], [40, 0]);
          return (
            <React.Fragment key={i}>
              <div style={{fontFamily: F.serif, fontSize: fs, color: C.marfil, textAlign: 'right', opacity: o, transform: `translateX(${d}px)`, padding: '14px 22px', background: 'rgba(29,43,69,0.45)', borderRight: `3px solid ${C.azulClaro}`}}>{l}</div>
              <div style={{fontFamily: F.titulo, fontSize: 50, color: C.oro, textAlign: 'center', opacity: o}}>≠</div>
              <div style={{fontFamily: F.serif, fontSize: fs, color: C.marfil, opacity: o, transform: `translateX(${-d}px)`, padding: '14px 22px', background: 'rgba(125,42,42,0.35)', borderLeft: `3px solid ${C.granate}`}}>{r}</div>
            </React.Fragment>
          );
        })}
      </div>
    </FondoCarbon>
  );
};
