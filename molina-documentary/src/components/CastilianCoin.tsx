import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, F} from '../styles/theme';
import {AvisoRecreacion, FondoCarbon} from './base';

/** Moneda heráldica genérica (castillo y león). No reproduce una pieza concreta. */
export const Moneda: React.FC<{plata?: number; size?: number}> = ({plata = 1, size = 560}) => {
  const metal = `rgb(${Math.round(interpolate(plata, [0, 1], [150, 205]))}, ${Math.round(interpolate(plata, [0, 1], [95, 200]))}, ${Math.round(interpolate(plata, [0, 1], [60, 190]))})`;
  return (
    <svg viewBox="0 0 400 400" width={size} height={size}>
      <defs>
        <radialGradient id="brillo" cx="38%" cy="32%">
          <stop offset="0%" stopColor="#fff" stopOpacity={0.55} />
          <stop offset="60%" stopColor="#fff" stopOpacity={0} />
        </radialGradient>
        <path id="orla" d="M200,200 m-150,0 a150,150 0 1,1 300,0 a150,150 0 1,1 -300,0" />
      </defs>
      <circle cx="200" cy="200" r="190" fill={metal} stroke="#6b5a3a" strokeWidth="4" />
      {Array.from({length: 72}).map((_, i) => {
        const a = (i / 72) * Math.PI * 2;
        return <circle key={i} cx={200 + Math.cos(a) * 178} cy={200 + Math.sin(a) * 178} r={3.2} fill="#6b5a3a" opacity={0.7} />;
      })}
      <text fontFamily="EB Garamond" fontSize="26" fill="#4a3d27" letterSpacing="6"><textPath href="#orla">· PLVS · VLTRA · HISPANIARVM · ET · INDIARVM ·</textPath></text>
      <g transform="translate(200 205)" stroke="#4a3d27" strokeWidth="3" fill="none">
        <path d="M-95,-100 H95 V20 Q95,100 0,120 Q-95,100 -95,20 Z" />
        <line x1="0" y1="-100" x2="0" y2="118" />
        <line x1="-95" y1="10" x2="95" y2="10" />
        {/* castillos */}
        <path d="M-75,-20 v-45 h10 v-10 h10 v10 h10 v-10 h10 v10 h10 v-10 h10 v55 Z" />
        <path d="M18,90 v-45 h10 v-10 h10 v10 h10 v-10 h10 v10 h10 v-10 h10 v55 Z" transform="translate(0 -14)" />
        {/* leones esquemáticos */}
        <path d="M20,-25 q15,-45 45,-35 q10,15 -5,22 q15,8 5,20 l-10,-5 l-5,10 l-10,-5 Z" />
        <path d="M-70,80 q15,-45 45,-35 q10,15 -5,22 q15,8 5,20 l-10,-5 l-5,10 l-10,-5 Z" transform="translate(0 -12)" />
      </g>
      <circle cx="200" cy="200" r="190" fill="url(#brillo)" />
    </svg>
  );
};

export const CastilianCoin: React.FC<{leyenda?: string}> = ({leyenda}) => {
  const f = useCurrentFrame();
  const giro = Math.cos(f / 55);
  return (
    <FondoCarbon>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{transform: `scaleX(${0.25 + 0.75 * Math.abs(giro)})`, filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.7))'}}>
          <Moneda />
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 210, textAlign: 'center', fontFamily: F.serif, fontStyle: 'italic', fontSize: 30, color: C.marfilTenue}}>{leyenda}</div>
      <AvisoRecreacion />
    </FondoCarbon>
  );
};
