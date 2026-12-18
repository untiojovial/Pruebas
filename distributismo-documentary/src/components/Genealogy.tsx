import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import {ARISTAS, EPOCAS, NODOS} from '../data/genealogia';
import type {Evidencia} from '../data/types';
import {FondoCarbon, useAparicion} from './base';

const X = (col: number) => 130 + col * 238;
const Y = (fila: number) => 170 + fila * 112;

const ESTILO: Record<Evidencia, {color: string; dash?: string; flecha: boolean; ancho: number}> = {
  directa: {color: C.oroClaro, flecha: true, ancho: 2.6},
  indirecta: {color: C.oro, dash: '10 7', flecha: true, ancho: 2.2},
  semejanza: {color: 'rgba(242,234,216,0.45)', dash: '2 7', flecha: false, ancho: 2},
  hipotesis: {color: '#b04a4a', dash: '14 6 3 6', flecha: false, ancho: 2.2},
};

/** Genealogía con el protocolo de evidencia: nunca una flecha para una mera semejanza. */
export const Genealogy: React.FC = () => {
  const f = useCurrentFrame();
  const {durationInFrames: D} = useVideoConfig();
  const a = useAparicion(0, 20);
  const avance = interpolate(f, [10, D * 0.75], [0, EPOCAS.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pos = Object.fromEntries(NODOS.map((n) => [n.id, n]));
  return (
    <FondoCarbon>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          {(['directa', 'indirecta'] as Evidencia[]).map((e) => (
            <marker key={e} id={`fl-${e}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill={ESTILO[e].color} />
            </marker>
          ))}
        </defs>
        {EPOCAS.map((e, i) => (
          <g key={e} opacity={a}>
            <text x={X(i)} y={100} fill={C.oro} fontFamily="Inter" fontSize={19} letterSpacing={3} textAnchor="middle">{e.toUpperCase()}</text>
            <line x1={X(i)} y1={115} x2={X(i)} y2={850} stroke={C.oro} strokeOpacity={0.08} />
          </g>
        ))}
        {ARISTAS.map((ar, i) => {
          const n1 = pos[ar.de], n2 = pos[ar.a];
          const vis = interpolate(avance, [n2.col + 0.2, n2.col + 0.9], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const s = ESTILO[ar.ev];
          const x1 = X(n1.col) + 70, y1 = Y(n1.fila), x2 = X(n2.col) - 70, y2 = Y(n2.fila);
          const mismoCol = n1.col === n2.col;
          const xl = X(n1.col) - 110;
          const d = mismoCol ? `M${xl},${y1} C${xl - 60},${y1} ${xl - 60},${y2} ${xl},${y2}` : `M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}`;
          const largo = n2.col - n1.col > 2 ? 0.45 : 1;
          return <path key={i} d={d} fill="none" stroke={s.color} strokeWidth={s.ancho} strokeDasharray={s.dash} opacity={vis * largo} markerEnd={s.flecha ? `url(#fl-${ar.ev})` : undefined} />;
        })}
        {NODOS.map((n) => {
          const vis = interpolate(avance, [n.col, n.col + 0.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <g key={n.id} opacity={vis}>
              <rect x={X(n.col) - 110} y={Y(n.fila) - 22} width={220} height={44} rx={3} fill="#1d1a16" stroke={C.oro} strokeOpacity={0.6} />
              <text x={X(n.col)} y={Y(n.fila) + 7} fill={C.marfil} fontFamily="EB Garamond" fontSize={n.nombre.length > 17 ? 19 : 23} textAnchor="middle">{n.nombre}</text>
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: 130, bottom: 200, display: 'flex', gap: 46, fontFamily: F.sans, fontSize: 19, color: C.marfilTenue, opacity: a}}>
        <span><span style={{color: C.oroClaro}}>⟶</span> Influencia directa documentada</span>
        <span><span style={{color: C.oro}}>⇢</span> Indirecta documentada</span>
        <span><span style={{color: 'rgba(242,234,216,0.6)'}}>┈┈</span> Semejanza conceptual (sin flecha)</span>
        <span><span style={{color: '#b04a4a'}}>─·─</span> Hipótesis discutida</span>
      </div>
    </FondoCarbon>
  );
};
