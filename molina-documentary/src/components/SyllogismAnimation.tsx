import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo, useAparicion} from './base';

/** Premisas en secuencia; la conclusión se destaca al final (punto 21). */
export const SyllogismAnimation: React.FC<{titulo: string; premisas: string[]; conclusion: string; advertencia?: string}> = ({titulo, premisas, conclusion, advertencia}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const a = useAparicion(0, 20);
  const tramo = (durationInFrames * 0.72) / (premisas.length + 1);
  const ap = (i: number) => interpolate(f, [12 + i * tramo, 12 + i * tramo + 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pc = ap(premisas.length);
  const fs = premisas.some((p) => p.length > 90) ? 30 : 34;
  return (
    <FondoCarbon>
      <Rotulo size={58} style={{position: 'absolute', top: 80, width: '100%', textAlign: 'center', opacity: a}}>{titulo}</Rotulo>
      <div style={{position: 'absolute', left: 220, right: 220, top: 190, display: 'flex', flexDirection: 'column', gap: 22}}>
        {premisas.map((p, i) => (
          <div key={i} style={{display: 'flex', gap: 28, alignItems: 'baseline', opacity: ap(i), transform: `translateY(${interpolate(ap(i), [0, 1], [16, 0])}px)`}}>
            <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 22, color: C.oro, letterSpacing: '0.12em', minWidth: 60}}>P{i + 1}</div>
            <div style={{fontFamily: F.serif, fontSize: fs, color: C.marfil, lineHeight: 1.35}}>{p}</div>
          </div>
        ))}
        <div style={{height: 2, background: C.oro, width: `${pc * 100}%`, marginTop: 10}} />
        <div style={{display: 'flex', gap: 28, alignItems: 'baseline', opacity: pc, padding: '22px 28px', background: `rgba(184,149,74,${0.16 * pc})`, border: `2px solid rgba(184,149,74,${pc})`, transform: `scale(${interpolate(pc, [0, 1], [0.97, 1])})`}}>
          <div style={{fontFamily: F.titulo, fontSize: 46, color: C.oroClaro, minWidth: 60}}>∴</div>
          <div style={{fontFamily: F.serif, fontWeight: 600, fontSize: fs + 4, color: C.marfil, lineHeight: 1.3}}>{conclusion}</div>
        </div>
        {advertencia ? (
          <div style={{fontFamily: F.sans, fontSize: 24, color: '#d9a5a5', opacity: ap(premisas.length + 0.6), paddingLeft: 88}}>Límite: {advertencia}</div>
        ) : null}
      </div>
    </FondoCarbon>
  );
};
