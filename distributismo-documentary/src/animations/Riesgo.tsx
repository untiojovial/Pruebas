import React from 'react';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {useFase} from './util';

/** Riesgo (probabilidades conocidas) frente a incertidumbre (no cuantificable). */
export const Riesgo: React.FC = () => {
  const fase = useFase();
  const naves = 10;
  return (
    <FondoCarbon tono="#0e1219">
      <Rotulo size={56} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>Riesgo e incertidumbre</Rotulo>
      <div style={{position: 'absolute', left: 140, top: 210, width: 780, opacity: fase(0.08)}}>
        <div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 44, color: C.oroClaro}}>Riesgo asegurable</div>
        <div style={{fontFamily: F.sans, fontSize: 26, color: C.marfilTenue, margin: '10px 0 26px'}}>De cada diez naves, la experiencia dice cuántas se pierden: la prima del seguro puede calcularse.</div>
        <div style={{display: 'flex', gap: 14}}>
          {Array.from({length: naves}).map((_, i) => (
            <div key={i} style={{width: 56, height: 36, background: i === 7 && fase(0.3) > 0.5 ? C.granate : C.oro, opacity: fase(0.12 + i * 0.015), clipPath: 'polygon(0 0,100% 0,82% 100%,18% 100%)'}} />
          ))}
        </div>
        <div style={{fontFamily: F.sans, fontSize: 24, color: C.marfil, marginTop: 20, opacity: fase(0.35)}}>Prima ≈ pérdida esperada + servicio del asegurador</div>
      </div>
      <div style={{position: 'absolute', right: 140, top: 210, width: 780, opacity: fase(0.45)}}>
        <div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 44, color: C.oroClaro}}>Incertidumbre comercial</div>
        <div style={{fontFamily: F.sans, fontSize: 26, color: C.marfilTenue, margin: '10px 0 26px'}}>Cuánto valdrá la mercancía en otra plaza, dentro de meses, depende de estimaciones que nadie conoce del todo.</div>
        <div style={{fontFamily: F.titulo, fontSize: 160, color: C.oro, opacity: 0.6 + 0.4 * Math.sin(fase(0.5, 120) * 6)}}>?</div>
      </div>
      <div style={{position: 'absolute', left: 140, right: 140, top: 720, borderTop: `1px solid ${C.oro}`, paddingTop: 24, fontFamily: F.serif, fontSize: 32, color: C.marfil, opacity: fase(0.7)}}>
        Lessius y la escolástica tardía: el riesgo asumido y el lucro cesante pueden fundar una compensación. La distinción técnica riesgo/incertidumbre es moderna (Knight, 1921): aquí se usa como analogía.
      </div>
    </FondoCarbon>
  );
};
