import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import {AvisoRecreacion, Camara, FondoCarbon} from './base';

// Proyección equirectangular simple (esquema, no carta histórica).
const LON0 = -130, LON1 = 140, LAT0 = -40, LAT1 = 65;
const P = (lon: number, lat: number): [number, number] => [((lon - LON0) / (LON1 - LON0)) * 1920, ((LAT1 - lat) / (LAT1 - LAT0)) * 1080];

const CIUDADES: Record<string, [number, number]> = {
  Sevilla: [-5.98, 37.39], 'Medina del Campo': [-4.91, 41.31], Amberes: [4.4, 51.22], Génova: [8.95, 44.41],
  Veracruz: [-96.13, 19.17], Portobelo: [-79.65, 9.55], Potosí: [-65.75, -19.58], Acapulco: [-99.88, 16.85], Manila: [120.98, 14.6], Zacatecas: [-102.57, 22.77],
};
const RUTAS: {de: string; a: string; t: number; curva?: number}[] = [
  {de: 'Sevilla', a: 'Veracruz', t: 0.1, curva: -120},
  {de: 'Sevilla', a: 'Portobelo', t: 0.16, curva: -60},
  {de: 'Potosí', a: 'Portobelo', t: 0.24, curva: 40},
  {de: 'Zacatecas', a: 'Veracruz', t: 0.28, curva: -20},
  {de: 'Medina del Campo', a: 'Amberes', t: 0.36, curva: -40},
  {de: 'Sevilla', a: 'Génova', t: 0.42, curva: 40},
];

export const TradeMap: React.FC = () => {
  const f = useCurrentFrame();
  const {durationInFrames: D} = useVideoConfig();
  const prog = (t: number) => interpolate(f, [D * t, D * t + 50], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const [ax, ay] = P(...CIUDADES.Acapulco);
  const [mx, my] = P(...CIUDADES.Manila);
  const pa = prog(0.5);
  return (
    <FondoCarbon tono="#0d121c">
      <Camara hasta={1.06}>
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          {/* retícula */}
          {Array.from({length: 10}).map((_, i) => <line key={'v' + i} x1={i * 213} y1={0} x2={i * 213} y2={1080} stroke={C.oro} strokeOpacity={0.07} />)}
          {Array.from({length: 6}).map((_, i) => <line key={'h' + i} x1={0} y1={i * 216} x2={1920} y2={i * 216} stroke={C.oro} strokeOpacity={0.07} />)}
          {/* rosa de los vientos con loxodrómicas */}
          {Array.from({length: 16}).map((_, i) => {
            const [cx, cy] = P(-40, 30);
            const ang = (i * Math.PI) / 8;
            return <line key={'r' + i} x1={cx} y1={cy} x2={cx + Math.cos(ang) * 1400} y2={cy + Math.sin(ang) * 1400} stroke={C.oro} strokeOpacity={0.05} />;
          })}
          {RUTAS.map((r, i) => {
            const [x1, y1] = P(...CIUDADES[r.de]);
            const [x2, y2] = P(...CIUDADES[r.a]);
            const mxp = (x1 + x2) / 2, myp = (y1 + y2) / 2 + (r.curva ?? 0);
            const d = `M${x1},${y1} Q${mxp},${myp} ${x2},${y2}`;
            const p = prog(r.t);
            return <path key={i} d={d} fill="none" stroke={C.oroClaro} strokeWidth={2.4} strokeDasharray="2000" strokeDashoffset={2000 * (1 - p)} opacity={0.85} />;
          })}
          {/* Galeón de Manila: sale por el borde izquierdo y reaparece por el derecho */}
          <line x1={ax} y1={ay} x2={ax - (ax - 0) * pa} y2={ay + 20 * pa} stroke={C.granate} strokeWidth={2.4} strokeDasharray="10 8" />
          <line x1={1920} y1={my + 20} x2={1920 - (1920 - mx) * pa} y2={my + 20 - 20 * pa} stroke={C.granate} strokeWidth={2.4} strokeDasharray="10 8" />
          {Object.entries(CIUDADES).map(([n, ll]) => {
            const [x, y] = P(...ll);
            return (
              <g key={n} opacity={prog(0.04)}>
                <circle cx={x} cy={y} r={6} fill={C.granate} stroke={C.oro} strokeWidth={2} />
                <text x={n === 'Medina del Campo' ? x - 12 : x + 12} y={n === 'Medina del Campo' ? y - 12 : n === 'Sevilla' ? y + 26 : y - 10} textAnchor={n === 'Medina del Campo' ? 'end' : 'start'} fill={C.marfil} fontFamily="Inter" fontSize={19}>{n}</text>
              </g>
            );
          })}
        </svg>
      </Camara>
      <div style={{position: 'absolute', left: 60, top: 44, fontFamily: F.sans, fontSize: 18, color: 'rgba(242,234,216,0.55)', letterSpacing: '0.06em'}}>
        <span style={{color: C.oroClaro}}>━</span> Carrera de Indias y rutas europeas   <span style={{color: C.granate}}>╍</span> Galeón de Manila (Acapulco–Manila)
      </div>
      <AvisoRecreacion texto="Esquema cartográfico ilustrativo · sin contornos costeros" />
    </FondoCarbon>
  );
};
