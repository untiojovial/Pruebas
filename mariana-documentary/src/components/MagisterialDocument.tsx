import React from 'react';
import {interpolate} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, useAparicion} from './base';
import {SourceFooter} from './SourceFooter';

export const MagisterialDocument: React.FC<{etiqueta?: string; documento: string; fecha: string; fuente: string; texto: string; ref_: string; borrador: boolean}> = ({etiqueta = 'MAGISTERIO', documento, fecha, fuente, texto, ref_, borrador}) => {
  const a = useAparicion(4, 26);
  const b = useAparicion(26, 30);
  return (
    <FondoCarbon tono="#0e1420">
      <div style={{position: 'absolute', left: 260, right: 260, top: '50%', bottom: 'auto', marginTop: -330, minHeight: 0, background: C.marfil, boxShadow: '0 30px 90px rgba(0,0,0,0.6)', transform: `translateY(${interpolate(a, [0, 1], [40, 0])}px)`, opacity: a, padding: '70px 110px', display: 'flex', flexDirection: 'column', gap: 26}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <div style={{fontFamily: F.sans, fontSize: 20, letterSpacing: '0.3em', color: C.granate}}>{etiqueta}</div>
          <div style={{fontFamily: F.sans, fontSize: 22, color: C.tinta}}>{fecha}</div>
        </div>
        <div style={{fontFamily: F.titulo, fontWeight: 600, fontSize: documento.length > 40 ? 48 : 64, color: C.azul, lineHeight: 1.05}}>{documento}</div>
        <div style={{height: 2, background: C.oro, width: 300 * b}} />
        <div style={{fontFamily: F.serif, fontSize: texto.length > 420 ? 32 : 38, color: C.tinta, lineHeight: 1.45, opacity: b}}>{texto}</div>
      </div>
      <SourceFooter texto={fuente} ref_={ref_} borrador={borrador} />
    </FondoCarbon>
  );
};
