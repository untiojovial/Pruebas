import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import {AvisoRecreacion, Camara, FondoCarbon, Grano} from './base';

/** Folio de códice reconstruido procedimentalmente. Siempre rotulado como recreación. */
export const ManuscriptViewer: React.FC<{texto: string; inicial?: string; rotulo?: string}> = ({texto, inicial = 'R', rotulo}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const revel = interpolate(f, [10, durationInFrames * 0.85], [0, 1], {extrapolateRight: 'clamp', extrapolateLeft: 'clamp'});
  const texto2 = (texto + ' ').repeat(6);
  return (
    <FondoCarbon>
      <Camara desde={1.06} hasta={1.14}>
        <div style={{position: 'absolute', left: 430, top: 60, width: 1060, height: 960, background: `radial-gradient(ellipse at 40% 40%, #eadbb8, ${C.pergamino} 60%, ${C.pergaminoOscuro})`, boxShadow: '0 40px 120px rgba(0,0,0,0.75)', transform: 'rotate(-1.2deg)', overflow: 'hidden'}}>
          <Grano opacidad={0.28} base={0.8} />
          <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 120px rgba(80,50,20,0.55)'}} />
          {/* líneas de pautado */}
          {Array.from({length: 22}).map((_, i) => (
            <div key={i} style={{position: 'absolute', left: 110, right: 110, top: 150 + i * 34, height: 1, background: 'rgba(120,60,40,0.12)'}} />
          ))}
          <div style={{position: 'absolute', left: 110, top: 126, width: 170, height: 190, background: C.granate, border: `6px solid ${C.oro}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.titulo, fontWeight: 600, fontSize: 170, color: C.oroClaro}}>{inicial}</div>
          <div style={{position: 'absolute', left: 110, right: 110, top: 128, columnCount: 2, columnGap: 60, fontFamily: F.serif, fontStyle: 'italic', fontSize: 27, lineHeight: '34px', color: C.tinta, textAlign: 'left', clipPath: `inset(0 0 ${(1 - revel) * 100}% 0)`}}>
            <span style={{display: 'inline-block', width: 190, height: 190, float: 'left'}} />
            {texto2}
          </div>
        </div>
      </Camara>
      <AvisoRecreacion texto={rotulo ?? 'Recreación ilustrativa'} />
    </FondoCarbon>
  );
};
