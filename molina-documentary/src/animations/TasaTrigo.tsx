import React from 'react';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {useFase} from './util';

/** Molina, Disp. 364: la tasa del trigo en el Alentejo. Naturales obligados a 6 vinténs; forasteros exentos venden a 16. */
export const TasaTrigo: React.FC = () => {
  const fase = useFase();
  const base = 760, k = 26; // px por vintén
  const barra = (x: number, v: number, color: string, p: number, titulo: string, sub: string) => (
    <div style={{position: 'absolute', left: x, width: 300, top: 0, height: '100%'}}>
      <div style={{position: 'absolute', bottom: 1080 - base, width: 300, height: v * k * fase(p, 35), background: color}} />
      <div style={{position: 'absolute', top: base - v * k - 70, width: 300, textAlign: 'center', fontFamily: F.titulo, fontWeight: 600, fontSize: 56, color: C.marfil, opacity: fase(p + 0.05)}}>{v}</div>
      <div style={{position: 'absolute', top: base + 20, width: 300, textAlign: 'center', fontFamily: F.serif, fontSize: 32, color: C.marfil, opacity: fase(p)}}>{titulo}</div>
      <div style={{position: 'absolute', top: base + 64, width: 300, textAlign: 'center', fontFamily: F.sans, fontSize: 22, color: C.marfilTenue, opacity: fase(p)}}>{sub}</div>
    </div>
  );
  return (
    <FondoCarbon tono="#14110b">
      <Rotulo size={52} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>La tasa del trigo en el Alentejo</Rotulo>
      <div style={{position: 'absolute', top: 140, width: '100%', textAlign: 'center', fontFamily: F.sans, fontSize: 24, color: C.marfilTenue, opacity: fase(0.03)}}>
        precio de una medida de trigo, en vinténs · cifras de Molina, De iustitia et iure, Disp. 364
      </div>
      <div style={{position: 'absolute', left: 300, right: 300, top: base, height: 2, background: C.marfilTenue, opacity: fase(0.05)}} />
      {barra(420, 6, C.azulClaro, 0.1, 'Precio tasado', 'obligatorio para los naturales')}
      {barra(1200, 16, C.granate, 0.3, 'Precio de los forasteros', 'exentos de la tasa, en el mercado público')}
      <div style={{position: 'absolute', left: 760, width: 400, top: 420, textAlign: 'center', fontFamily: F.serif, fontStyle: 'italic', fontSize: 30, color: C.oroClaro, opacity: fase(0.5)}}>
        los naturales no quieren vender<br />«tam vili pretio»
      </div>
      <div style={{position: 'absolute', left: 200, right: 200, top: 900, borderTop: `1px solid ${C.oro}`, paddingTop: 22, fontFamily: F.serif, fontSize: 30, color: C.marfil, textAlign: 'center', opacity: fase(0.68)}}>
        «Si el precio tasado es bajo y por esa causa faltan vendedores, sube el precio natural del trigo.» (Disp. 364)
      </div>
    </FondoCarbon>
  );
};
