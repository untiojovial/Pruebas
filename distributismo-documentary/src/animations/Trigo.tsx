import React from 'react';
import {interpolate} from 'remotion';
import {C, F} from '../styles/theme';
import {AvisoRecreacion, FondoCarbon} from '../components/base';
import {useFase} from './util';

/** El comerciante de trigo (II-II, q. 77, a. 3, ad 4). */
export const Trigo: React.FC = () => {
  const fase = useFase();
  const llegada = fase(0.05, 60);
  const otros = fase(0.35, 80);
  const futuro = fase(0.5, 60);
  const barco = (x: number, y: number, o: number, c: string) => (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <path d="M-50,0 H50 L35,22 H-35 Z" fill={c} />
      <line x1={0} y1={0} x2={0} y2={-70} stroke={C.marfil} strokeWidth={3} />
      <path d="M2,-66 L40,-20 H2 Z" fill={C.marfil} opacity={0.85} />
    </g>
  );
  // precio: alto hoy, más bajo cuando lleguen los demás
  const px = (t: number) => 1060 + t * 700;
  const py = (v: number) => 600 - v * 360;
  const curva = Array.from({length: 41}, (_, i) => i / 40).map((t) => `${px(t)},${py(t < 0.45 ? 0.85 : 0.85 - 0.55 * Math.min(1, (t - 0.45) / 0.3))}`).join(' ');
  return (
    <FondoCarbon tono="#0e1219">
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        {/* mar y ciudad */}
        <rect x={0} y={560} width={1000} height={4} fill={C.azulClaro} opacity={0.5} />
        <g opacity={fase(0)}>
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={70 + i * 60} y={420 - (i % 3) * 40} width={50} height={140 + (i % 3) * 40} fill="none" stroke={C.oro} strokeWidth={2} />)}
          <text x={200} y={620} fill={C.marfil} fontFamily="Inter" fontSize={24} textAnchor="middle">Ciudad con carestía</text>
        </g>
        {barco(interpolate(llegada, [0, 1], [900, 470]), 540, fase(0.03), C.oro)}
        {[0, 1, 2].map((i) => barco(900 - i * 30 + 120 * (1 - otros), 500 - i * 20, otros * (0.5 + i * 0.15), C.pergaminoOscuro))}
        <text x={720} y={370} fill={C.marfilTenue} fontFamily="Inter" fontSize={22} opacity={otros} textAnchor="middle">otros mercaderes en camino</text>
        {/* gráfico del precio esperado */}
        <g opacity={futuro}>
          <line x1={1060} y1={600} x2={1780} y2={600} stroke={C.marfilTenue} strokeWidth={2} />
          <line x1={1060} y1={220} x2={1060} y2={600} stroke={C.marfilTenue} strokeWidth={2} />
          <text x={1060} y={205} fill={C.marfilTenue} fontFamily="Inter" fontSize={20}>precio del trigo</text>
          <text x={1780} y={632} fill={C.marfilTenue} fontFamily="Inter" fontSize={20} textAnchor="end">tiempo</text>
          <polyline points={curva} fill="none" stroke={C.oroClaro} strokeWidth={4} strokeDasharray="1600" strokeDashoffset={1600 * (1 - futuro)} />
          <text x={px(0.05)} y={py(0.85) - 16} fill={C.oroClaro} fontFamily="Inter" fontSize={22}>hoy: precio corriente</text>
          <text x={px(0.66)} y={py(0.3) + 36} fill={C.oro} fontFamily="Inter" fontSize={22}>mañana: más oferta</text>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 100, right: 100, top: 700, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40}}>
        <div style={{opacity: fase(0.62), borderLeft: `5px solid ${C.azulClaro}`, padding: '14px 22px', background: 'rgba(29,43,69,0.5)', maxWidth: 820}}>
          <div style={{fontFamily: F.sans, fontSize: 20, letterSpacing: '0.16em', color: C.oro}}>JUSTICIA ESTRICTA</div>
          <div style={{fontFamily: F.serif, fontSize: 30, color: C.marfil}}>No está obligado a revelar lo que vendrá</div>
        </div>
        <div style={{opacity: fase(0.75), borderLeft: `5px solid ${C.verde}`, padding: '14px 22px', background: 'rgba(77,107,74,0.25)', maxWidth: 820}}>
          <div style={{fontFamily: F.sans, fontSize: 20, letterSpacing: '0.16em', color: C.oro}}>VIRTUD MÁS ABUNDANTE</div>
          <div style={{fontFamily: F.serif, fontSize: 30, color: C.marfil}}><i>abundantioris esset virtutis</i>: revelarlo o bajar el precio</div>
        </div>
      </div>
      <AvisoRecreacion texto="Recreación ilustrativa · gráfico moderno" />
    </FondoCarbon>
  );
};
