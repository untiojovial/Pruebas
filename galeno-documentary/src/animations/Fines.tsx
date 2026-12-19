import React from 'react';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {useFase} from './util';

/** Jerarquía de fines en la actividad económica. */
export const Fines: React.FC = () => {
  const fase = useFase();
  const niveles = [
    {t: 'Fin último', d: 'Bienaventuranza: Dios (I-II, q. 1)', c: C.oro, w: 760},
    {t: 'Bien común', d: 'Vida buena de la comunidad', c: C.verde, w: 960},
    {t: 'Fin intermedio', d: 'Sustento familiar, servicio, empleo', c: C.azulClaro, w: 1160},
    {t: 'Fin próximo', d: 'Beneficio: continuidad y remuneración', c: C.pergaminoOscuro, w: 1360},
  ];
  const desorden = fase(0.78, 30);
  return (
    <FondoCarbon>
      <Rotulo size={54} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>La jerarquía de fines</Rotulo>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
        {niveles.map((n, i) => {
          const o = fase(0.08 + (niveles.length - 1 - i) * 0.12);
          return (
            <div key={n.t} style={{opacity: o, width: n.w, padding: '18px 26px', border: `2px solid ${n.c}`, background: 'rgba(242,234,216,0.04)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
              <div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 36, color: C.marfil}}>{n.t}</div>
              <div style={{fontFamily: F.sans, fontSize: 23, color: C.marfilTenue}}>{n.d}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 340, right: 340, top: 720, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, opacity: fase(0.6)}}>
        <div style={{fontFamily: F.sans, fontSize: 24, color: C.marfil, padding: 16, borderLeft: `4px solid ${C.oro}`}}><b>Finis operis</b>: el fin propio de la obra (producir, intercambiar)</div>
        <div style={{fontFamily: F.sans, fontSize: 24, color: C.marfil, padding: 16, borderLeft: `4px solid ${C.oro}`}}><b>Finis operantis</b>: la intención de quien obra</div>
      </div>
      <div style={{position: 'absolute', width: '100%', top: 860, textAlign: 'center', fontFamily: F.serif, fontSize: 32, color: '#d9a5a5', opacity: desorden}}>
        Desorden: cuando el fin próximo ocupa el lugar del fin último
      </div>
    </FondoCarbon>
  );
};
