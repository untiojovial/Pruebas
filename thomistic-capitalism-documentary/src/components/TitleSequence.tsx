import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, Filete, useAparicion} from './base';

export const TitleSequence: React.FC = () => {
  const f = useCurrentFrame();
  const {durationInFrames: D} = useVideoConfig();
  const a = useAparicion(Math.min(20, D * 0.1), 40);
  const b = useAparicion(Math.min(55, D * 0.3), 40);
  const c = useAparicion(Math.min(85, D * 0.45), 30);
  const espaciado = interpolate(a, [0, 1], [0.5, 0.14]);
  const luz = interpolate(f, [0, D], [-30, 130]);
  return (
    <FondoCarbon>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 34, marginTop: -60}}>
        <div style={{fontFamily: F.sans, fontWeight: 500, fontSize: 30, letterSpacing: '0.6em', color: C.oro, opacity: a}}>ANTES DE</div>
        <div style={{position: 'relative'}}>
          <div style={{fontFamily: F.titulo, fontWeight: 600, fontSize: 200, letterSpacing: `${espaciado}em`, opacity: a, lineHeight: 1.05, paddingLeft: `${espaciado}em`,
            backgroundImage: `linear-gradient(100deg, ${C.marfil} ${luz - 14}%, ${C.oroClaro} ${luz}%, ${C.marfil} ${luz + 14}%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'}}>ADAM SMITH</div>
        </div>
        <Filete ancho={760} progreso={b} />
        <div style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 50, color: C.marfilTenue, opacity: b}}>Las raíces tomistas y escolásticas del capitalismo</div>
        <div style={{fontFamily: F.sans, fontSize: 20, letterSpacing: '0.3em', color: 'rgba(242,234,216,0.45)', opacity: c, marginTop: 30}}>UN ENSAYO DOCUMENTAL</div>
      </div>
    </FondoCarbon>
  );
};
