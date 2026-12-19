import React from 'react';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {useFase} from './util';

export const Beneficio: React.FC = () => {
  const fase = useFase();
  const items = [
    {t: 'Beneficio como medio', d: 'Sustento de la casa, ayuda a los necesitados, utilidad pública', ok: true},
    {t: 'Beneficio como remuneración', d: 'stipendium laboris: pago proporcionado de un servicio', ok: true},
    {t: 'Beneficio como fin último', d: 'Absolutización: todo se subordina a la ganancia', ok: false},
  ];
  return (
    <FondoCarbon>
      <Rotulo size={58} style={{position: 'absolute', top: 80, width: '100%', textAlign: 'center', opacity: fase(0)}}>El lucro: moralmente indiferente en sí</Rotulo>
      <div style={{position: 'absolute', left: 200, right: 200, top: 230, display: 'flex', flexDirection: 'column', gap: 30}}>
        {items.map((it, i) => {
          const o = fase(0.12 + i * 0.22);
          const tachado = !it.ok ? fase(0.12 + i * 0.22 + 0.12) : 0;
          return (
            <div key={it.t} style={{opacity: o, position: 'relative', display: 'flex', alignItems: 'center', gap: 34, padding: '26px 34px', borderLeft: `6px solid ${it.ok ? C.verde : C.granate}`, background: it.ok ? 'rgba(77,107,74,0.16)' : 'rgba(125,42,42,0.2)'}}>
              <div style={{fontFamily: F.titulo, fontSize: 64, color: it.ok ? '#8fb08a' : '#c46a6a', width: 60}}>{it.ok ? '✓' : '✗'}</div>
              <div>
                <div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 42, color: C.marfil}}>{it.t}</div>
                <div style={{fontFamily: F.sans, fontSize: 26, color: C.marfilTenue, marginTop: 6}}>{it.d}</div>
              </div>
              {!it.ok ? <div style={{position: 'absolute', left: 110, top: '50%', height: 3, width: `${tachado * 70}%`, background: '#c46a6a'}} /> : null}
            </div>
          );
        })}
      </div>
    </FondoCarbon>
  );
};
