import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, useAparicion} from './base';

export const CaseCard: React.FC<{titulo: string; lineas: string[]}> = ({titulo, lineas}) => {
  const f = useCurrentFrame();
  const {durationInFrames: D} = useVideoConfig();
  const a = useAparicion(0, 18);
  const paso = Math.max(16, (D * 0.6) / lineas.length);
  return (
    <FondoCarbon tono="#10151c">
      <div style={{position: 'absolute', top: 60, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 22, letterSpacing: '0.3em', color: '#10151c', background: C.oroClaro, padding: '8px 18px', opacity: a}}>CASO HIPOTÉTICO</div>
      </div>
      <div style={{position: 'absolute', left: 260, right: 260, top: 160, bottom: 220, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 30}}>
        <div style={{fontFamily: F.titulo, fontWeight: 600, fontSize: 64, color: C.marfil, opacity: a}}>{titulo}</div>
        {lineas.map((l, i) => {
          const o = interpolate(f, [14 + i * paso, 30 + i * paso], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return <div key={i} style={{fontFamily: F.sans, fontSize: 38, color: C.marfil, opacity: o, paddingLeft: 24, borderLeft: `4px solid ${C.azulClaro}`, lineHeight: 1.35}}>{l}</div>;
        })}
      </div>
    </FondoCarbon>
  );
};
