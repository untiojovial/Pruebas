import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, useAparicion} from './base';

const EST = {
  concedido: {c: '#8fb08a', t: 'CONCEDIDO'},
  comparacion: {c: C.oroClaro, t: 'EXIGE COMPARACIÓN'},
  premisa: {c: '#d08a8a', t: 'PREMISA AUSENTE'},
  abierto: {c: '#9db3d6', t: 'ABIERTO'},
  rechazado: {c: '#d08a8a', t: 'NO SE SIGUE'},
} as const;

export const VerdictList: React.FC<{titulo: string; items: {texto: string; estado: keyof typeof EST}[]}> = ({titulo, items}) => {
  const f = useCurrentFrame();
  const {durationInFrames: D} = useVideoConfig();
  const a = useAparicion(0, 18);
  const paso = Math.max(18, (D * 0.65) / items.length);
  return (
    <FondoCarbon>
      <div style={{position: 'absolute', left: 200, right: 200, top: 0, bottom: 220, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 22}}>
        <div style={{fontFamily: F.titulo, fontWeight: 600, fontSize: 60, color: C.marfil, opacity: a, marginBottom: 14}}>{titulo}</div>
        {items.map((it, i) => {
          const o = interpolate(f, [14 + i * paso, 30 + i * paso], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const e = EST[it.estado];
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, opacity: o, padding: '16px 22px', background: 'rgba(242,234,216,0.04)', borderLeft: `6px solid ${e.c}`}}>
              <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 17, letterSpacing: '0.14em', color: e.c, minWidth: 230}}>{e.t}</div>
              <div style={{fontFamily: F.serif, fontSize: 34, color: C.marfil, lineHeight: 1.3}}>{it.texto}</div>
            </div>
          );
        })}
      </div>
    </FondoCarbon>
  );
};
