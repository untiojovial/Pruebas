import React from 'react';
import {C, F} from '../styles/theme';

/**
 * Gráfico de oferta y demanda. Herramienta MODERNA de interpretación:
 * siempre lleva el rótulo correspondiente (no se atribuye a los escolásticos).
 */
export const EconomicGraph: React.FC<{
  x: number; y: number; w: number; h: number;
  desplOferta?: number; desplDemanda?: number; etiquetaQ?: string; etiquetaP?: string; titulo?: string; progreso?: number;
}> = ({x, y, w, h, desplOferta = 0, desplDemanda = 0, etiquetaQ = 'Cantidad', etiquetaP = 'Precio', titulo, progreso = 1}) => {
  // Demanda: P = 0.9 - 0.8 q + dD ; Oferta: P = 0.1 + 0.8 (q + dS)  (unidades normalizadas 0-1)
  const dD = desplDemanda, dS = desplOferta;
  const q = (0.8 - 0.8 * dS + dD) / 1.6;
  const p = 0.9 - 0.8 * q + dD;
  const X = (v: number) => x + v * w;
  const Y = (v: number) => y + h - v * h;
  const linea = (f: (t: number) => number) => {
    const pts: string[] = [];
    for (let t = 0.02; t <= 0.98; t += 0.02) {
      const v = f(t);
      if (v >= 0 && v <= 1) pts.push(`${X(t)},${Y(v)}`);
    }
    return pts.join(' ');
  };
  return (
    <g opacity={progreso}>
      {titulo ? <text x={x} y={y - 24} fill={C.marfil} fontFamily="Cormorant Garamond" fontWeight={600} fontSize={36}>{titulo}</text> : null}
      <line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke={C.marfilTenue} strokeWidth={2} />
      <line x1={x} y1={y} x2={x} y2={y + h} stroke={C.marfilTenue} strokeWidth={2} />
      <text x={x + w} y={y + h + 34} fill={C.marfilTenue} fontFamily="Inter" fontSize={20} textAnchor="end">{etiquetaQ}</text>
      <text x={x - 14} y={y - 4} fill={C.marfilTenue} fontFamily="Inter" fontSize={20} textAnchor="end">{etiquetaP}</text>
      <polyline points={linea((t) => 0.9 - 0.8 * t + dD)} fill="none" stroke={C.azulClaro} strokeWidth={4} />
      <polyline points={linea((t) => 0.1 + 0.8 * (t + dS))} fill="none" stroke={C.granate} strokeWidth={4} />
      <text x={X(0.86)} y={Y(0.9 - 0.69 + dD) - 18} fill={C.azulClaro} fontFamily="Inter" fontSize={22}>Demanda</text>
      <text x={X(Math.min(0.9, (0.92 - 0.1) / 0.8 - dS)) + 10} y={Y(0.92) + 6} fill="#c06060" fontFamily="Inter" fontSize={22}>Oferta</text>
      <line x1={x} y1={Y(p)} x2={X(q)} y2={Y(p)} stroke={C.oro} strokeDasharray="6 6" strokeWidth={2} />
      <line x1={X(q)} y1={Y(p)} x2={X(q)} y2={y + h} stroke={C.oro} strokeDasharray="6 6" strokeWidth={2} />
      <circle cx={X(q)} cy={Y(p)} r={9} fill={C.oroClaro} />
      <text x={x + 10} y={Y(p) - 10} fill={C.oroClaro} fontFamily="Inter" fontSize={22}>P* = {(p * 100).toFixed(0)}</text>
    </g>
  );
};

export const AvisoHerramientaModerna: React.FC = () => (
  <div style={{position: 'absolute', top: 40, left: 56, fontFamily: F.sans, fontSize: 18, color: C.oroClaro, letterSpacing: '0.1em', textTransform: 'uppercase', border: `1px solid ${C.oro}`, padding: '6px 12px', background: 'rgba(0,0,0,0.3)'}}>
    Herramienta moderna de interpretación · no escolástica
  </div>
);
