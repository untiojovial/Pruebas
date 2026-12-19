import React from 'react';
import {interpolate} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {useFase} from './util';

/** Agustín, De civitate Dei XI, 16: orden de la naturaleza frente a estimación por el uso. */
export const ValorOntologico: React.FC = () => {
  const fase = useFase();
  const naturaleza = ['Persona', 'Caballo', 'Ratón', 'Trigo (planta)', 'Pan', 'Diamante'];
  const precio = ['Diamante', 'Caballo', 'Pan', 'Trigo (planta)', 'Ratón'];
  const yN = (i: number) => 260 + i * 92;
  const yP = (i: number) => 260 + i * 92;
  const cruce = fase(0.55, 50);
  return (
    <FondoCarbon>
      <Rotulo size={54} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>Valor ontológico ≠ valor de cambio</Rotulo>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <text x={500} y={220} fill={C.oro} fontFamily="Inter" fontSize={22} letterSpacing={3} textAnchor="middle">ORDEN DE LA NATURALEZA</text>
        <text x={1420} y={220} fill={C.oro} fontFamily="Inter" fontSize={22} letterSpacing={3} textAnchor="middle">ESTIMACIÓN DEL MERCADO</text>
        {naturaleza.map((n, i) => (
          <g key={n} opacity={fase(0.05 + i * 0.04)}>
            <rect x={340} y={yN(i) - 30} width={320} height={58} fill="rgba(29,43,69,0.55)" stroke={C.azulClaro} />
            <text x={500} y={yN(i) + 9} fill={C.marfil} fontFamily="EB Garamond" fontSize={30} textAnchor="middle">{n}</text>
          </g>
        ))}
        {precio.map((n, i) => (
          <g key={n} opacity={fase(0.32 + i * 0.04)}>
            <rect x={1260} y={yP(i) - 30} width={320} height={58} fill="rgba(125,42,42,0.35)" stroke={C.granate} />
            <text x={1420} y={yP(i) + 9} fill={C.marfil} fontFamily="EB Garamond" fontSize={30} textAnchor="middle">{n}</text>
          </g>
        ))}
        {precio.map((n) => {
          const i = naturaleza.indexOf(n);
          const j = precio.indexOf(n);
          return <line key={n} x1={660} y1={yN(i)} x2={interpolate(cruce, [0, 1], [660, 1260])} y2={interpolate(cruce, [0, 1], [yN(i), yP(j)])} stroke={C.oro} strokeOpacity={0.55} strokeWidth={2} />;
        })}
        <text x={1420} y={yP(5) + 9} fill={C.marfilTenue} fontFamily="Inter" fontSize={22} textAnchor="middle" opacity={fase(0.5)}>La persona no tiene precio</text>
      </svg>
      <div style={{position: 'absolute', bottom: 210, width: '100%', textAlign: 'center', fontFamily: F.sans, fontSize: 22, color: C.marfilTenue, opacity: fase(0.8)}}>
        Inspirado en Agustín, De civitate Dei XI, 16 (paráfrasis) · ordenaciones ilustrativas
      </div>
    </FondoCarbon>
  );
};
