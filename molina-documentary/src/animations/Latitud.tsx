import React from 'react';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {useFase} from './util';

/** Molina, Disp. 347: el precio justo natural no es un punto, sino un intervalo (pío · medio · riguroso). */
export const Latitud: React.FC = () => {
  const fase = useFase();
  const x0 = 260, x1 = 1660; // 90 … 110
  const px = (v: number) => x0 + ((v - 90) / 20) * (x1 - x0);
  const marcas = [
    {v: 95, t: 'pío', s: 'ínfimo'},
    {v: 100, t: 'medio', s: 'moderado'},
    {v: 105, t: 'riguroso', s: 'supremo'},
  ];
  const ley = 101;
  return (
    <FondoCarbon tono="#12100c">
      <Rotulo size={56} style={{position: 'absolute', top: 80, width: '100%', textAlign: 'center', opacity: fase(0)}}>Un precio con margen</Rotulo>
      <div style={{position: 'absolute', top: 160, width: '100%', textAlign: 'center', fontFamily: F.sans, fontSize: 26, color: C.marfilTenue, opacity: fase(0.04)}}>
        Ejemplo del propio Molina (Disp. 347): precio medio 100
      </div>
      {/* eje */}
      <div style={{position: 'absolute', left: x0, width: x1 - x0, top: 560, height: 2, background: C.marfilTenue, opacity: fase(0.08)}} />
      {[90, 95, 100, 105, 110].map((v) => (
        <div key={v} style={{position: 'absolute', left: px(v) - 40, width: 80, top: 580, textAlign: 'center', fontFamily: F.sans, fontSize: 26, color: C.marfilTenue, opacity: fase(0.1)}}>{v}</div>
      ))}
      {/* latitud */}
      <div style={{position: 'absolute', left: px(95), width: (px(105) - px(95)) * fase(0.18, 40), top: 470, height: 90, background: 'rgba(184,149,74,0.28)', borderLeft: `3px solid ${C.oro}`, borderRight: fase(0.18, 40) > 0.98 ? `3px solid ${C.oro}` : 'none'}} />
      <div style={{position: 'absolute', left: px(95), width: px(105) - px(95), top: 420, textAlign: 'center', fontFamily: F.serif, fontStyle: 'italic', fontSize: 34, color: C.oroClaro, opacity: fase(0.26)}}>latitudo pretii iusti</div>
      {marcas.map((m, i) => (
        <div key={m.v} style={{position: 'absolute', left: px(m.v) - 120, width: 240, top: 640, textAlign: 'center', opacity: fase(0.3 + i * 0.06)}}>
          <div style={{width: 3, height: 34, background: C.oro, margin: '0 auto 10px'}} />
          <div style={{fontFamily: F.titulo, fontWeight: 600, fontSize: 40, color: C.marfil}}>{m.t}</div>
          <div style={{fontFamily: F.sans, fontSize: 22, color: C.marfilTenue}}>{m.s} · {m.v}</div>
        </div>
      ))}
      {/* fuera de la latitud */}
      <div style={{position: 'absolute', left: px(90), width: px(95) - px(90), top: 480, textAlign: 'center', fontFamily: F.sans, fontSize: 22, color: '#c98b8b', opacity: fase(0.5)}}>injusto<br />(por debajo)</div>
      <div style={{position: 'absolute', left: px(105), width: px(110) - px(105), top: 480, textAlign: 'center', fontFamily: F.sans, fontSize: 22, color: '#c98b8b', opacity: fase(0.5)}}>injusto<br />(por encima)</div>
      {/* precio legal */}
      <div style={{position: 'absolute', left: px(ley) - 2, top: 340, width: 4, height: 220 * fase(0.62, 25), background: C.azulClaro}} />
      <div style={{position: 'absolute', left: px(ley) + 14, top: 330, fontFamily: F.sans, fontSize: 24, color: '#9fb6da', opacity: fase(0.66)}}>precio legal: la ley elige un punto<br />dentro del intervalo natural</div>
      <div style={{position: 'absolute', left: 200, right: 200, top: 860, borderTop: `1px solid ${C.oro}`, paddingTop: 22, fontFamily: F.serif, fontSize: 30, color: C.marfil, textAlign: 'center', opacity: fase(0.78)}}>
        Dentro del intervalo no se viola la justicia conmutativa. Esquema ilustrativo de la distinción de Molina.
      </div>
    </FondoCarbon>
  );
};
