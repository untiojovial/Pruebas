import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, useAparicion} from './base';

/** Inferencias, argumentos reconstruidos y respuestas: hoja de otro color, nunca bajo el nombre de un autor. */
export const DebateSheet: React.FC<{rotulo: string; parrafos: string[]}> = ({rotulo, parrafos}) => {
  const f = useCurrentFrame();
  const {durationInFrames: D} = useVideoConfig();
  const a = useAparicion(2, 20);
  const paso = Math.max(20, (D * 0.6) / parrafos.length);
  return (
    <FondoCarbon tono="#16110f">
      <div style={{position: 'absolute', left: 230, right: 230, top: 100, bottom: 260, background: 'linear-gradient(160deg, #4a1f1f, #2e1414)', border: `2px solid ${C.granate}`, boxShadow: '0 30px 90px rgba(0,0,0,0.6)', padding: '50px 70px', opacity: a, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 30}}>
        <div style={{fontFamily: F.sans, fontSize: 20, color: '#e0b0a8', letterSpacing: '0.2em', textTransform: 'uppercase'}}>{rotulo}</div>
        {parrafos.map((p, i) => {
          const o = interpolate(f, [12 + i * paso, 30 + i * paso], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return <div key={i} style={{fontFamily: F.serif, fontSize: parrafos.length > 2 ? 40 : 46, color: C.marfil, lineHeight: 1.35, opacity: o}}>{p}</div>;
        })}
      </div>
    </FondoCarbon>
  );
};
