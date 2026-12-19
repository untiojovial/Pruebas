import React from 'react';
import {interpolate} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {useFase} from './util';

/** Justicia conmutativa (igualdad aritmética) frente a distributiva (igualdad proporcional). */
export const Justicias: React.FC = () => {
  const fase = useFase();
  const intercambio = fase(0.15, 40);
  const reparto = fase(0.55, 40);
  const pesos = [3, 2, 1];
  return (
    <FondoCarbon>
      <Rotulo size={56} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>Dos formas de justicia particular</Rotulo>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        {/* Conmutativa */}
        <g opacity={fase(0.05)}>
          <text x={480} y={230} fill={C.oroClaro} fontFamily="Cormorant Garamond" fontWeight={600} fontSize={46} textAnchor="middle">Conmutativa</text>
          <text x={480} y={268} fill={C.marfilTenue} fontFamily="Inter" fontSize={21} textAnchor="middle">de parte a parte · igualdad aritmética</text>
          <circle cx={300} cy={480} r={60} fill="none" stroke={C.azulClaro} strokeWidth={3} />
          <text x={300} y={488} fill={C.marfil} fontFamily="Inter" fontSize={22} textAnchor="middle">A</text>
          <circle cx={660} cy={480} r={60} fill="none" stroke={C.azulClaro} strokeWidth={3} />
          <text x={660} y={488} fill={C.marfil} fontFamily="Inter" fontSize={22} textAnchor="middle">B</text>
          <rect x={interpolate(intercambio, [0, 1], [360, 580])} y={410} width={40} height={28} fill={C.oro} />
          <circle cx={interpolate(intercambio, [0, 1], [600, 380])} cy={540} r={16} fill={C.oroClaro} />
          <text x={480} y={640} fill={C.marfil} fontFamily="EB Garamond" fontSize={40} textAnchor="middle" opacity={intercambio}>cosa = precio</text>
        </g>
        {/* Distributiva */}
        <g opacity={fase(0.45)}>
          <text x={1440} y={230} fill={C.oroClaro} fontFamily="Cormorant Garamond" fontWeight={600} fontSize={46} textAnchor="middle">Distributiva</text>
          <text x={1440} y={268} fill={C.marfilTenue} fontFamily="Inter" fontSize={21} textAnchor="middle">del todo a las partes · igualdad proporcional</text>
          <rect x={1340} y={320} width={200} height={90} fill="none" stroke={C.oro} strokeWidth={3} />
          <text x={1440} y={374} fill={C.marfil} fontFamily="Inter" fontSize={22} textAnchor="middle">bien común</text>
          {pesos.map((p, i) => {
            const x = 1220 + i * 220;
            return (
              <g key={i}>
                <line x1={1440} y1={410} x2={x} y2={560} stroke={C.oro} strokeOpacity={0.5} />
                <rect x={x - 40} y={720 - p * 50 * reparto} width={80} height={p * 50 * reparto} fill={C.granate} />
                <text x={x} y={760} fill={C.marfilTenue} fontFamily="Inter" fontSize={20} textAnchor="middle">según {['mérito', 'necesidad', 'función'][i]}</text>
              </g>
            );
          })}
        </g>
      </svg>
      <div style={{position: 'absolute', bottom: 210, width: '100%', textAlign: 'center', fontFamily: F.sans, fontSize: 22, color: C.marfilTenue, opacity: fase(0.85)}}>
        Aristóteles, Ética a Nicómaco V · Tomás de Aquino, II-II, q. 61 (paráfrasis)
      </div>
    </FondoCarbon>
  );
};
