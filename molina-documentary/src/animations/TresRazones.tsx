import React from 'react';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {useFase} from './util';

const R = [
  {lat: 'sollicitior', es: 'Mayor diligencia', txt: 'Cada uno cuida más lo que le corresponde sólo a él', mod: 'Incentivos · responsabilidad'},
  {lat: 'ordinatius', es: 'Mayor orden', txt: 'Cada cual con su cuidado propio; si no, confusión', mod: 'Costes de coordinación'},
  {lat: 'pacificus status', es: 'Mayor paz', txt: 'Lo poseído en común e indiviso multiplica las disputas', mod: 'Conflictos sobre recursos'},
];

export const TresRazones: React.FC = () => {
  const fase = useFase();
  return (
    <FondoCarbon>
      <Rotulo size={58} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>Las tres razones · II-II, q. 66, a. 2</Rotulo>
      <div style={{position: 'absolute', left: 120, right: 120, top: 190, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 44}}>
        {R.map((r, i) => {
          const o = fase(0.08 + i * 0.24);
          const m = fase(0.78, 24);
          return (
            <div key={r.lat} style={{opacity: o, transform: `translateY(${(1 - o) * 30}px)`, border: `1px solid rgba(184,149,74,0.5)`, padding: '34px 30px', background: 'rgba(29,43,69,0.35)', display: 'flex', flexDirection: 'column', gap: 18, minHeight: 520}}>
              <div style={{fontFamily: F.titulo, fontSize: 100, color: C.oro, lineHeight: 0.8}}>{i + 1}</div>
              <div style={{fontFamily: F.titulo, fontStyle: 'italic', fontSize: 50, color: C.oroClaro}}>{r.lat}</div>
              <div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 38, color: C.marfil}}>{r.es}</div>
              <div style={{fontFamily: F.sans, fontSize: 26, color: C.marfilTenue, lineHeight: 1.4}}>{r.txt}</div>
              <div style={{marginTop: 'auto', opacity: m, fontFamily: F.sans, fontSize: 21, color: C.marfil, borderTop: `1px dashed ${C.oro}`, paddingTop: 14}}>
                <span style={{color: C.oro, letterSpacing: '0.12em'}}>ANALOGÍA MODERNA · </span>{r.mod}
              </div>
            </div>
          );
        })}
      </div>
    </FondoCarbon>
  );
};
