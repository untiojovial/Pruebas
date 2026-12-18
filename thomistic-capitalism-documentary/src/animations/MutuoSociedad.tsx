import React from 'react';
import {interpolate} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {useFase} from './util';

const Panel: React.FC<{x: number; titulo: string; mov: number; dominioViaja: boolean; filas: [string, string][]; o: number; color: string}> = ({x, titulo, mov, dominioViaja, filas, o, color}) => (
  <g opacity={o} transform={`translate(${x} 0)`}>
    <text x={380} y={240} fill={C.oroClaro} fontFamily="Cormorant Garamond" fontWeight={600} fontSize={48} textAnchor="middle">{titulo}</text>
    <circle cx={120} cy={390} r={56} fill="none" stroke={C.marfil} strokeWidth={3} />
    <text x={120} y={398} fill={C.marfil} fontFamily="Inter" fontSize={20} textAnchor="middle">Propietario</text>
    <circle cx={640} cy={390} r={56} fill="none" stroke={C.marfil} strokeWidth={3} />
    <text x={640} y={398} fill={C.marfil} fontFamily="Inter" fontSize={20} textAnchor="middle">{dominioViaja ? 'Prestatario' : 'Mercader'}</text>
    <circle cx={interpolate(mov, [0, 1], [190, 570])} cy={360} r={18} fill={C.oroClaro} />
    <text x={interpolate(dominioViaja ? mov : 0, [0, 1], [120, 640])} y={300} fill={color} fontFamily="Inter" fontWeight={600} fontSize={20} textAnchor="middle">DOMINIO</text>
    <text x={interpolate(dominioViaja ? mov : 0, [0, 1], [120, 640])} y={480} fill="#c46a6a" fontFamily="Inter" fontWeight={600} fontSize={20} textAnchor="middle">⚠ RIESGO</text>
    {filas.map(([k, v], i) => (
      <g key={k}>
        <text x={40} y={570 + i * 50} fill={C.marfilTenue} fontFamily="Inter" fontSize={22}>{k}</text>
        <text x={330} y={570 + i * 50} fill={C.marfil} fontFamily="EB Garamond" fontSize={28}>{v}</text>
      </g>
    ))}
  </g>
);

/** II-II, q. 78, a. 2, ad 5: mutuo frente a sociedad. */
export const MutuoSociedad: React.FC = () => {
  const fase = useFase();
  return (
    <FondoCarbon>
      <Rotulo size={54} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>Préstamo frente a participación · II-II, q. 78, a. 2, ad 5</Rotulo>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <Panel x={120} titulo="Mutuo" mov={fase(0.12, 40)} dominioViaja o={fase(0.05)} color={C.azulClaro} filas={[['Dominio', 'pasa al prestatario'], ['Riesgo', 'del prestatario'], ['Retorno fijo', 'usura: ilícito'], ['Lectura moderna', 'deuda (analogía)']]} />
        <line x1={960} y1={200} x2={960} y2={800} stroke={C.oro} strokeOpacity={0.25} />
        <Panel x={1040} titulo="Sociedad" mov={fase(0.5, 40)} dominioViaja={false} o={fase(0.45)} color={C.verde} filas={[['Dominio', 'permanece en el dueño'], ['Riesgo', 'del dueño'], ['Parte del lucro', 'lícita, "como de cosa suya"'], ['Lectura moderna', 'capital propio (analogía)']]} />
      </svg>
      <div style={{position: 'absolute', bottom: 210, width: '100%', textAlign: 'center', fontFamily: F.sans, fontSize: 22, color: C.marfilTenue, opacity: fase(0.85)}}>
        Tomás no legitima el interés bancario moderno: la licitud depende de quién conserva el dominio y el riesgo
      </div>
    </FondoCarbon>
  );
};
