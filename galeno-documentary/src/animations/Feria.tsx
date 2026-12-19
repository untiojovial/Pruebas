import React from 'react';
import {interpolate, useCurrentFrame, random} from 'remotion';
import {C, F} from '../styles/theme';
import {AvisoRecreacion, FondoCarbon, Rotulo} from '../components/base';
import {useFase} from './util';

/** Formación descentralizada de precios en una feria del siglo XVI (recreación). */
export const Feria: React.FC = () => {
  const f = useCurrentFrame();
  const fase = useFase();
  const N = 14;
  const conv = fase(0.1, 220);
  const objetivo = 62;
  // ofertas y pujas que convergen hacia la estimación común
  const compradores = Array.from({length: N}, (_, i) => 30 + random(`c${i}`) * 35);
  const vendedores = Array.from({length: N}, (_, i) => 75 + random(`v${i}`) * 35);
  const val = (v: number, i: number) => v + (objetivo - v) * conv + Math.sin(f / 9 + i) * 2.5 * (1 - conv);
  const Y = (p: number) => 660 - p * 4.2;
  return (
    <FondoCarbon tono="#15110c">
      <Rotulo size={54} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>Una feria del siglo XVI: la estimación común</Rotulo>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <line x1={200} y1={Y(objetivo)} x2={1720} y2={Y(objetivo)} stroke={C.oro} strokeDasharray="10 8" opacity={conv} />
        <text x={1720} y={Y(objetivo) - 14} fill={C.oroClaro} fontFamily="Inter" fontSize={24} textAnchor="end" opacity={conv}>precio corriente de la plaza</text>
        {compradores.map((v, i) => (
          <g key={'c' + i}>
            <circle cx={260 + i * 50} cy={Y(val(v, i))} r={13} fill={C.azulClaro} />
          </g>
        ))}
        {vendedores.map((v, i) => (
          <g key={'v' + i}>
            <rect x={1000 + i * 50} y={Y(val(v, i)) - 12} width={24} height={24} fill={C.granate} />
          </g>
        ))}
        <text x={560} y={720} fill={C.azulClaro} fontFamily="Inter" fontSize={24} textAnchor="middle">compradores (lo que ofrecen)</text>
        <text x={1340} y={720} fill="#c06060" fontFamily="Inter" fontSize={24} textAnchor="middle">vendedores (lo que piden)</text>
        <text x={120} y={Y(105)} fill={C.marfilTenue} fontFamily="Inter" fontSize={20}>maravedís</text>
      </svg>
      <div style={{position: 'absolute', left: 200, top: 770, fontFamily: F.serif, fontSize: 30, color: C.marfilTenue, width: 1500, opacity: fase(0.6)}}>
        Nadie fija el precio: emerge de muchas estimaciones. Abundancia o falta de mercancías, de compradores, de vendedores y de dinero lo desplazan.
      </div>
      <AvisoRecreacion texto="Recreación ilustrativa · simulación moderna" />
      <div style={{position: 'absolute', left: 200, bottom: 200, fontFamily: F.sans, fontSize: 20, color: C.marfilTenue, opacity: interpolate(conv, [0.6, 1], [0, 1], {extrapolateLeft: 'clamp'})}}>
        Mercado critica a la vez el fraude, el monopolio y los abusos de los cambistas
      </div>
    </FondoCarbon>
  );
};
