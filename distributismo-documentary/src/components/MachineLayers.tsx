import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, F} from '../styles/theme';
import type {CapasMaquina} from '../data/types';
import {AvisoRecreacion, FondoCarbon, useAparicion} from './base';

const ETQ: Record<keyof CapasMaquina, string> = {propietarios: 'Propietarios del capital', direccion: 'Órgano que dirige', trabajadores: 'Trabajadores', resultados: 'Destinatarios de los resultados'};
const ORDEN: (keyof CapasMaquina)[] = ['propietarios', 'direccion', 'trabajadores', 'resultados'];

/** La máquina de Clara no se mueve nunca: solo cambian sus cuatro capas, una cada vez. */
export const MachineLayers: React.FC<{capas: CapasMaquina; destacar?: keyof CapasMaquina; titulo?: string}> = ({capas, destacar, titulo}) => {
  const f = useCurrentFrame();
  const a = useAparicion(0, 18);
  const pulso = 0.6 + 0.4 * Math.abs(Math.sin(f / 18));
  return (
    <FondoCarbon tono="#10151c">
      {titulo ? <div style={{position: 'absolute', top: 60, width: '100%', textAlign: 'center', fontFamily: F.titulo, fontWeight: 600, fontSize: 52, color: C.marfil, opacity: a}}>{titulo}</div> : null}
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        {/* máquina: brazo industrial y célula de visión (esquemática, siempre igual) */}
        <g transform="translate(960 470)" stroke={C.oroClaro} strokeWidth={4} fill="none">
          <rect x={-170} y={120} width={340} height={40} rx={4} />
          <rect x={-60} y={60} width={120} height={60} rx={6} />
          <path d="M0,60 L-40,-60 L80,-150" strokeWidth={14} strokeLinecap="round" stroke="#7c8aa3" />
          <circle cx={-40} cy={-60} r={16} fill="#10151c" />
          <path d="M80,-150 l40,20 M80,-150 l30,-35" strokeWidth={8} stroke="#7c8aa3" strokeLinecap="round" />
          <rect x={150} y={-220} width={70} height={40} rx={6} stroke={C.azulClaro} />
          <path d="M185,-180 L140,110 M185,-180 L230,110" stroke={C.azulClaro} strokeDasharray="6 6" opacity={0.7} />
          <rect x={150} y={95} width={70} height={22} fill={C.granate} stroke="none" />
        </g>
      </svg>
      {ORDEN.map((k, i) => {
        const izq = i % 2 === 0;
        const y = i < 2 ? 200 : 660;
        const dest = destacar === k;
        const o = interpolate(f, [8 + i * 8, 24 + i * 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <div key={k} style={{position: 'absolute', top: y, left: izq ? 110 : undefined, right: izq ? undefined : 110, width: 520, padding: '18px 24px', background: dest ? 'rgba(184,149,74,0.18)' : 'rgba(242,234,216,0.05)', border: `2px solid ${dest ? `rgba(217,191,127,${pulso})` : 'rgba(242,234,216,0.2)'}`, opacity: o}}>
            <div style={{fontFamily: F.sans, fontSize: 18, letterSpacing: '0.16em', color: C.oro, textTransform: 'uppercase'}}>{ETQ[k]}</div>
            <div style={{fontFamily: F.serif, fontSize: 32, color: C.marfil, marginTop: 6}}>{capas[k]}</div>
          </div>
        );
      })}
      <AvisoRecreacion texto="Caso hipotético · empresa ficticia" />
    </FondoCarbon>
  );
};
