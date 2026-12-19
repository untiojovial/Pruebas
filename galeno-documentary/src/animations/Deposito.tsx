import React from 'react';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {useFase} from './util';

/** Molina, Disp. 408: el banquero recibe los depósitos «como un mutuo» y negocia con la parte que nunca se retira. */
export const Deposito: React.FC = () => {
  const fase = useFase();
  const n = 40, col = 10;
  const prestadas = Math.round(26 * fase(0.35, 60));
  const retiradas = Math.round(9 * fase(0.62, 40));
  return (
    <FondoCarbon tono="#0f1116">
      <Rotulo size={52} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>El depósito según Molina</Rotulo>
      <div style={{position: 'absolute', left: 170, top: 200, width: 640, opacity: fase(0.05)}}>
        <div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 38, color: C.oroClaro, marginBottom: 18}}>Caja del banquero</div>
        <div style={{display: 'grid', gridTemplateColumns: `repeat(${col}, 52px)`, gap: 10}}>
          {Array.from({length: n}).map((_, i) => {
            const fuera = i >= n - prestadas;
            const retirada = i < retiradas;
            return <div key={i} style={{width: 52, height: 52, borderRadius: 26, border: `2px solid ${C.oro}`, background: retirada ? 'transparent' : fuera ? 'rgba(125,42,42,0.85)' : C.oro, opacity: retirada ? 0.25 : 1}} />;
          })}
        </div>
        <div style={{display: 'flex', gap: 30, marginTop: 26, fontFamily: F.sans, fontSize: 22, color: C.marfilTenue}}>
          <span><span style={{color: C.oro}}>●</span> en caja</span>
          <span><span style={{color: '#b65a5a'}}>●</span> empleado en negocios</span>
          <span style={{opacity: 0.6}}>○ retirado por depositantes</span>
        </div>
      </div>
      <div style={{position: 'absolute', right: 150, top: 210, width: 820}}>
        {[
          ['«veri domini pecuniae»', 'El banquero es dueño del dinero depositado: si se pierde, se pierde para él.', 0.12],
          ['«quasi precario mutuo»', 'Lo recibe como un préstamo, a su riesgo, obligado a devolver cuando se le pida.', 0.3],
          ['«nunquam evenit…»', 'Nunca ocurre que todos los depositantes pidan su dinero a la vez.', 0.48],
          ['«lethaliter peccare»', 'Pero peca gravemente si arriesga tanto que no puede devolver a tiempo.', 0.66],
        ].map(([l, t, p]) => (
          <div key={l as string} style={{marginBottom: 30, opacity: fase(p as number)}}>
            <div style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 34, color: C.oroClaro}}>{l}</div>
            <div style={{fontFamily: F.sans, fontSize: 25, color: C.marfil, lineHeight: 1.4}}>{t}</div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 170, right: 150, top: 920, borderTop: `1px solid ${C.oro}`, paddingTop: 20, fontFamily: F.sans, fontSize: 24, color: C.marfilTenue, opacity: fase(0.8)}}>
        Esquema ilustrativo: las proporciones no son de Molina. Molina no da ningún coeficiente de reserva.
      </div>
    </FondoCarbon>
  );
};
