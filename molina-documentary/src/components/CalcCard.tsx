import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, useAparicion} from './base';

/** Cálculo reproducible, operación a la vista; los supuestos ficticios se rotulan. */
export const CalcCard: React.FC<{titulo: string; filas: {concepto: string; valor: string; destacado?: boolean}[]; nota: string}> = ({titulo, filas, nota}) => {
  const f = useCurrentFrame();
  const {durationInFrames: D} = useVideoConfig();
  const a = useAparicion(0, 18);
  const paso = Math.max(18, (D * 0.62) / filas.length);
  return (
    <FondoCarbon tono="#10151c">
      <div style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', fontFamily: F.titulo, fontWeight: 600, fontSize: 56, color: C.marfil, opacity: a}}>{titulo}</div>
      <div style={{position: 'absolute', left: 300, right: 300, top: 200, display: 'flex', flexDirection: 'column', gap: 14}}>
        {filas.map((r, i) => {
          const o = interpolate(f, [14 + i * paso, 30 + i * paso], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '18px 28px', opacity: o, background: r.destacado ? 'rgba(184,149,74,0.16)' : 'rgba(242,234,216,0.04)', borderLeft: `5px solid ${r.destacado ? C.oro : C.azulClaro}`}}>
              <div style={{fontFamily: F.sans, fontSize: 32, color: C.marfil}}>{r.concepto}</div>
              <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: r.destacado ? 46 : 38, color: r.destacado ? C.oroClaro : C.marfil, fontVariantNumeric: 'tabular-nums'}}>{r.valor}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 300, right: 300, bottom: 200, fontFamily: F.sans, fontSize: 21, color: '#e0b0a8', lineHeight: 1.4}}>{nota}</div>
    </FondoCarbon>
  );
};
