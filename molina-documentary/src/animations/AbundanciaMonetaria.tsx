import React from 'react';
import {interpolate} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {Moneda} from '../components/CastilianCoin';
import {useFase} from './util';

/** Azpilcueta: más dinero, mismos bienes → precios más altos (ceteris paribus). */
export const AbundanciaMonetaria: React.FC = () => {
  const fase = useFase();
  const plata = fase(0.08, 140);
  const monedas = Math.round(interpolate(plata, [0, 1], [4, 22]));
  const indice = interpolate(plata, [0, 1], [100, 200]);
  return (
    <FondoCarbon>
      <Rotulo size={54} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>Abundancia de dinero y precios</Rotulo>
      <div style={{position: 'absolute', left: 120, top: 200, width: 520}}>
        <div style={{fontFamily: F.sans, fontSize: 22, letterSpacing: '0.16em', color: C.oro}}>DINERO EN CIRCULACIÓN</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 20, width: 520}}>
          {Array.from({length: monedas}).map((_, i) => <Moneda key={i} size={74} />)}
        </div>
        <div style={{fontFamily: F.sans, fontSize: 22, color: C.marfilTenue, marginTop: 16}}>Llegada de plata americana</div>
      </div>
      <div style={{position: 'absolute', left: 720, top: 200, width: 460}}>
        <div style={{fontFamily: F.sans, fontSize: 22, letterSpacing: '0.16em', color: C.oro}}>BIENES DISPONIBLES</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 20}}>
          {Array.from({length: 8}).map((_, i) => <div key={i} style={{width: 90, height: 90, borderRadius: '40% 40% 12% 12%', background: C.pergaminoOscuro, opacity: 0.85}} />)}
        </div>
        <div style={{fontFamily: F.sans, fontSize: 22, color: C.marfilTenue, marginTop: 16}}>Constantes (ceteris paribus)</div>
      </div>
      <div style={{position: 'absolute', left: 1270, top: 200, width: 520}}>
        <div style={{fontFamily: F.sans, fontSize: 22, letterSpacing: '0.16em', color: C.oro}}>NIVEL DE PRECIOS</div>
        <div style={{fontFamily: F.titulo, fontWeight: 600, fontSize: 150, color: C.oroClaro, lineHeight: 1.1}}>{indice.toFixed(0)}</div>
        <div style={{height: 14, width: 520 * (indice / 220), background: C.granate}} />
        <div style={{fontFamily: F.sans, fontSize: 20, color: C.marfilTenue, marginTop: 10}}>índice ilustrativo (base 100)</div>
      </div>
      <div style={{position: 'absolute', left: 120, right: 120, top: 700, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, opacity: fase(0.65)}}>
        {[{p: 'Francia: poca plata', v: 0.35}, {p: 'España: mucha plata', v: 0.85}].map((x) => (
          <div key={x.p}>
            <div style={{fontFamily: F.serif, fontSize: 30, color: C.marfil}}>{x.p}</div>
            <div style={{height: 22, width: `${x.v * 100 * fase(0.68, 30)}%`, background: C.oro, marginTop: 8}} />
            <div style={{fontFamily: F.sans, fontSize: 19, color: C.marfilTenue, marginTop: 6}}>precio de bienes y trabajo en dinero</div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 120, bottom: 200, fontFamily: F.sans, fontSize: 20, color: C.marfilTenue, opacity: fase(0.8)}}>
        Antecedente de la teoría cuantitativa del dinero · modelo ilustrativo moderno, no formulación de Azpilcueta
      </div>
    </FondoCarbon>
  );
};
