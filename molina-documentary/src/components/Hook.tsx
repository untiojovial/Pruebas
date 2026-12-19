import React from 'react';
import {interpolate} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, Filete, useAparicion} from './base';
import {PELICULA} from '../data/pelicula';

export const Hook: React.FC<{pregunta: string; antetitulo?: string}> = ({pregunta, antetitulo = PELICULA.corto}) => {
  const a = useAparicion(2, 18);
  const b = useAparicion(12, 22);
  return (
    <FondoCarbon>
      <div style={{position: 'absolute', inset: '0 180px 160px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30}}>
        <div style={{fontFamily: F.sans, fontSize: 24, letterSpacing: '0.4em', color: C.oro, opacity: a}}>{antetitulo.toUpperCase()}</div>
        <Filete ancho={480} progreso={a} />
        <div style={{fontFamily: F.titulo, fontWeight: 600, fontSize: 92, color: C.marfil, textAlign: 'center', lineHeight: 1.08, opacity: b, transform: `translateY(${interpolate(b, [0, 1], [20, 0])}px)`}}>{pregunta}</div>
      </div>
    </FondoCarbon>
  );
};
