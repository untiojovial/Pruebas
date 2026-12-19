import React from 'react';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {useFase} from './util';

/** Propiedad → administración → uso → finalidad. */
export const PropiedadUso: React.FC = () => {
  const fase = useFase();
  const etapas = [
    {t: 'Propiedad', s: 'dominium · a quién corresponde', c: C.azulClaro},
    {t: 'Administración', s: 'potestas procurandi et dispensandi · privada', c: C.azulClaro},
    {t: 'Uso', s: 'usus · "como comunes"', c: C.granate},
    {t: 'Finalidad', s: 'necesidades ajenas · bien común', c: C.verde},
  ];
  return (
    <FondoCarbon>
      <Rotulo size={58} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>Propiedad privada, uso común</Rotulo>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        {/* granero esquemático en el centro */}
        <g transform="translate(960 360)" opacity={fase(0.02)}>
          <path d="M-90,40 L0,-50 L90,40 Z" fill="none" stroke={C.oro} strokeWidth={3} />
          <rect x={-70} y={40} width={140} height={110} fill="none" stroke={C.oro} strokeWidth={3} />
          <rect x={-22} y={90} width={44} height={60} fill={C.oro} opacity={0.3} />
        </g>
        {/* flujo hacia otros: destino común */}
        {[0, 1, 2, 3, 4].map((i) => {
          const o = fase(0.55 + i * 0.03);
          const ang = -Math.PI / 2 + (i - 2) * 0.5;
          return <line key={i} x1={960} y1={430} x2={960 + Math.cos(ang + Math.PI) * 300 * o} y2={430 - Math.sin(ang + Math.PI) * -260 * o} stroke={C.verde} strokeWidth={3} strokeDasharray="8 6" opacity={o} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 120, right: 120, top: 660, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22}}>
        {etapas.map((e, i) => {
          const o = fase(0.1 + i * 0.16);
          return (
            <div key={e.t} style={{opacity: o, borderTop: `4px solid ${e.c}`, padding: '18px 16px', background: 'rgba(242,234,216,0.04)'}}>
              <div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 38, color: C.marfil}}>{e.t}</div>
              <div style={{fontFamily: F.sans, fontSize: 22, color: C.marfilTenue, marginTop: 6}}>{e.s}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 120, right: 120, top: 860, display: 'flex', justifyContent: 'space-between', fontFamily: F.sans, fontSize: 22, letterSpacing: '0.16em', color: C.oro, opacity: fase(0.75)}}>
        <span>← GESTIÓN: PRIVADA</span><span>DESTINO: COMÚN →</span>
      </div>
    </FondoCarbon>
  );
};
