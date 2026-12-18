import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, F} from '../styles/theme';
import {Camara, FondoCarbon, Filete, useAparicion} from './base';

export const ChapterTransition: React.FC<{numero: string; titulo: string; subtitulo?: string}> = ({numero, titulo, subtitulo}) => {
  const f = useCurrentFrame();
  const a = useAparicion(4, 30);
  const b = useAparicion(22, 26);
  const c = useAparicion(40, 24);
  return (
    <FondoCarbon>
      <Camara hasta={1.03}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28}}>
          <div style={{fontFamily: F.titulo, fontSize: 260, color: C.oro, opacity: 0.16 + 0.1 * a, lineHeight: 0.8, position: 'absolute', top: 190, letterSpacing: '0.05em'}}>{numero}</div>
          <div style={{fontFamily: F.sans, fontSize: 22, letterSpacing: '0.4em', color: C.oro, opacity: a, marginTop: 120}}>CAPÍTULO {numero}</div>
          <Filete ancho={520} progreso={b} />
          <div style={{fontFamily: F.titulo, fontWeight: 600, fontSize: 84, color: C.marfil, opacity: b, transform: `translateY(${interpolate(b, [0, 1], [18, 0])}px)`, textAlign: 'center', maxWidth: 1500, lineHeight: 1.05}}>{titulo}</div>
          {subtitulo ? <div style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 40, color: C.marfilTenue, opacity: c}}>{subtitulo}</div> : null}
        </div>
      </Camara>
      <div style={{position: 'absolute', bottom: 0, left: 0, height: 3, width: `${interpolate(f, [0, 90], [0, 100], {extrapolateRight: 'clamp'})}%`, background: C.granate, opacity: 0.6}} />
    </FondoCarbon>
  );
};
