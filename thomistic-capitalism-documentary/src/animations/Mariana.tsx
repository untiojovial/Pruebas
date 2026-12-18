import React from 'react';
import {interpolate} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {Moneda} from '../components/CastilianCoin';
import {useFase} from './util';

/** Mariana: alterar la moneda es un tributo encubierto que exige consentimiento. */
export const Mariana: React.FC = () => {
  const fase = useFase();
  const envilecer = fase(0.15, 120);
  const plata = interpolate(envilecer, [0, 1], [1, 0.15]);
  return (
    <FondoCarbon>
      <Rotulo size={54} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>Juan de Mariana, De monetae mutatione (1609)</Rotulo>
      <div style={{position: 'absolute', left: 170, top: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
        <Moneda plata={plata} size={420} />
        <div style={{fontFamily: F.sans, fontSize: 24, color: C.marfil}}>Contenido de plata: {(plata * 100).toFixed(0)} %</div>
        <div style={{width: 420, height: 12, background: '#5a4630'}}><div style={{width: `${plata * 100}%`, height: '100%', background: '#cfcabd'}} /></div>
        <div style={{fontFamily: F.sans, fontSize: 19, color: C.marfilTenue}}>Ilustración: vellón cada vez más pobre en plata</div>
      </div>
      <div style={{position: 'absolute', left: 780, right: 140, top: 250, display: 'flex', flexDirection: 'column', gap: 26}}>
        {[
          'El rey no es dueño de los bienes de sus súbditos',
          'Rebajar la ley de la moneda transfiere riqueza: es un tributo encubierto',
          'Todo tributo exige el consentimiento del reino (Cortes)',
          'Consecuencia: subida de precios y daño al comercio',
        ].map((t, i) => (
          <div key={t} style={{opacity: fase(0.2 + i * 0.15), fontFamily: F.serif, fontSize: 36, color: C.marfil, paddingLeft: 22, borderLeft: `4px solid ${i === 2 ? C.granate : C.oro}`}}>{t}</div>
        ))}
        <div style={{opacity: fase(0.82), fontFamily: F.sans, fontSize: 21, color: C.marfilTenue}}>Paráfrasis · capítulos exactos pendientes de cotejo</div>
      </div>
    </FondoCarbon>
  );
};
