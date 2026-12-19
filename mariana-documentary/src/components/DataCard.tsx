import React from 'react';
import {interpolate} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, Filete, useAparicion} from './base';
import {SourceFooter} from './SourceFooter';

/** Una cifra, su ámbito, su fuente y su límite. Nunca una cifra sin unidad ni fecha. */
export const DataCard: React.FC<{cifra: string; titulo: string; ambito: string; fuente: string; nota: string; ref_: string; borrador: boolean}> = ({cifra, titulo, ambito, fuente, nota, ref_, borrador}) => {
  const a = useAparicion(4, 26);
  const b = useAparicion(30, 26);
  return (
    <FondoCarbon tono="#10151c">
      <div style={{position: 'absolute', inset: '0 200px 240px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 22, textAlign: 'center'}}>
        <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 200, color: C.oroClaro, opacity: a, transform: `scale(${interpolate(a, [0, 1], [0.94, 1])})`, fontVariantNumeric: 'tabular-nums'}}>{cifra}</div>
        <div style={{fontFamily: F.serif, fontSize: 46, color: C.marfil, opacity: a}}>{titulo}</div>
        <Filete ancho={500} progreso={b} />
        <div style={{fontFamily: F.sans, fontSize: 28, color: C.marfilTenue, opacity: b}}>{ambito}</div>
        <div style={{fontFamily: F.sans, fontSize: 24, color: '#e0b0a8', opacity: b}}>Límite: {nota}</div>
      </div>
      <SourceFooter texto={fuente} ref_={ref_} borrador={borrador} />
    </FondoCarbon>
  );
};
