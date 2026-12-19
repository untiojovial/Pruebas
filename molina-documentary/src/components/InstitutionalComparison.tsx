import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo, useAparicion} from './base';

/** Tabla comparativa con filas reveladas en secuencia. */
export const InstitutionalComparison: React.FC<{titulo: string; columnas: string[]; filas: string[][]; nota?: string}> = ({titulo, columnas, filas, nota}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const a = useAparicion(0, 20);
  const paso = Math.max(10, Math.min(45, (durationInFrames * 0.6) / filas.length));
  const nc = columnas.length;
  const fs = nc >= 5 ? 22 : filas.length > 6 ? 26 : 30;
  const pad = nc >= 5 ? '12px 16px' : '16px 24px';
  return (
    <FondoCarbon>
      <Rotulo size={60} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: a}}>{titulo}</Rotulo>
      <div style={{position: 'absolute', left: 120, right: 120, top: 175, bottom: 250, display: 'flex', alignItems: 'center'}}>
        <table style={{width: '100%', borderCollapse: 'collapse', fontFamily: F.sans}}>
          <thead>
            <tr>
              {columnas.map((c) => (
                <th key={c} style={{textAlign: 'left', padding: pad, fontSize: fs - 4, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.oro, borderBottom: `2px solid ${C.oro}`, opacity: a}}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filas.map((fila, i) => {
              const o = interpolate(f, [14 + i * paso, 14 + i * paso + 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
              return (
                <tr key={i} style={{opacity: o, background: i % 2 ? 'rgba(242,234,216,0.035)' : 'transparent'}}>
                  {fila.map((celda, j) => (
                    <td key={j} style={{padding: pad, fontSize: fs, color: j === 0 ? C.marfil : C.marfilTenue, fontWeight: j === 0 ? 600 : 400, borderBottom: '1px solid rgba(184,149,74,0.22)', lineHeight: 1.3, fontFamily: j === 0 ? F.serif : F.sans}}>{celda}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {nota ? <div style={{position: 'absolute', left: 120, bottom: 205, fontFamily: F.sans, fontSize: 18, color: 'rgba(242,234,216,0.5)', letterSpacing: '0.05em'}}>{nota}</div> : null}
    </FondoCarbon>
  );
};
