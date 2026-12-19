import React from 'react';
import {interpolate} from 'remotion';
import {C, F} from '../styles/theme';
import {Camara, FondoCarbon, useAparicion} from './base';
import {SourceFooter} from './SourceFooter';

/** Lo dicho por el autor: papel marfil, original arriba y traducción propia debajo. */
export const SourcePaper: React.FC<{autor: string; obra: string; localizador: string; original: string; traduccion: string; ref_: string; nota?: string; etiquetaTrad?: string; borrador: boolean}> = ({autor, obra, localizador, original, traduccion, ref_, nota, etiquetaTrad = 'TRADUCCIÓN PROPIA', borrador}) => {
  const a = useAparicion(2, 22);
  const b = useAparicion(34, 30);
  const largo = original.length > 260;
  const arabe = /[\u0600-\u06FF]/.test(original);
  return (
    <FondoCarbon>
      <Camara hasta={1.02}>
        <div style={{position: 'absolute', left: 200, right: 200, top: 70, bottom: 250, background: '#f3ecdc', boxShadow: '0 30px 90px rgba(0,0,0,0.6)', padding: '46px 70px', opacity: a, transform: `translateY(${interpolate(a, [0, 1], [24, 0])}px)`, display: 'flex', flexDirection: 'column', gap: 18}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <div style={{fontFamily: F.titulo, fontWeight: 600, fontSize: 44, color: C.tinta}}>{autor}</div>
            <div style={{fontFamily: F.sans, fontSize: 19, color: C.granate, letterSpacing: '0.18em'}}>FUENTE PRIMARIA</div>
          </div>
          <div style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 26, color: '#5a4a38'}}>{obra} · {localizador}</div>
          <div style={{height: 2, background: C.oro, width: 260}} />
          {arabe
            ? <div dir="rtl" style={{fontFamily: F.arabe, fontSize: largo ? 34 : 40, color: '#3a2e22', lineHeight: 1.75, textAlign: 'right'}}>{original}</div>
            : <div style={{fontFamily: F.serif, fontSize: largo ? 30 : 34, color: '#3a2e22', lineHeight: 1.42}}>«{original}»</div>}
          <div style={{fontFamily: F.serif, fontSize: largo ? 30 : 34, color: C.azul, lineHeight: 1.42, opacity: b, borderLeft: `4px solid ${C.azulClaro}`, paddingLeft: 22}}>
            {traduccion}
            <div style={{fontFamily: F.sans, fontSize: 17, color: '#6b6b6b', marginTop: 8, letterSpacing: '0.08em'}}>{etiquetaTrad}</div>
          </div>
          {nota ? <div style={{fontFamily: F.sans, fontSize: 20, color: C.granate, opacity: b, marginTop: 'auto'}}>{nota}</div> : null}
        </div>
      </Camara>
      <SourceFooter texto={`${autor} · ${obra}`} ref_={ref_} borrador={borrador} />
    </FondoCarbon>
  );
};
