import React from 'react';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {useFase} from './util';

/** Distinción entre sistema económico (instituciones) y metafísica (presupuestos filosóficos). */
export const SistemaMetafisica: React.FC = () => {
  const fase = useFase();
  const inst = ['Propiedad privada', 'Contrato libre', 'Mercado y precios', 'Empresa', 'Inversión', 'Trabajo remunerado'];
  const meta = [
    {t: 'Antropología cristiana', d: 'persona, fin trascendente, bien común', c: C.verde},
    {t: 'Inmanentismo / individualismo radical', d: 'sujeto sin fin dado, lucro como fin último', c: C.granate},
  ];
  return (
    <FondoCarbon>
      <Rotulo size={54} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>Instituciones económicas y presupuestos filosóficos</Rotulo>
      <div style={{position: 'absolute', left: 140, right: 140, top: 200}}>
        <div style={{fontFamily: F.sans, fontSize: 21, letterSpacing: '0.18em', color: C.oro, opacity: fase(0.04)}}>NIVEL INSTITUCIONAL (artefactos sociales, unidad de orden)</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 14, marginTop: 16}}>
          {inst.map((t, i) => (
            <div key={t} style={{opacity: fase(0.06 + i * 0.03), padding: '20px 12px', textAlign: 'center', fontFamily: F.sans, fontSize: 24, color: C.marfil, background: 'rgba(29,43,69,0.6)', borderTop: `3px solid ${C.azulClaro}`}}>{t}</div>
          ))}
        </div>
        <div style={{display: 'flex', justifyContent: 'center', margin: '30px 0', fontFamily: F.serif, fontSize: 34, color: C.marfilTenue, opacity: fase(0.35)}}>pueden integrarse en marcos filosóficos distintos ↓</div>
        <div style={{fontFamily: F.sans, fontSize: 21, letterSpacing: '0.18em', color: C.oro, opacity: fase(0.4)}}>NIVEL METAFÍSICO Y MORAL (no forma parte de la definición operativa)</div>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, marginTop: 16}}>
          {meta.map((m, i) => (
            <div key={m.t} style={{opacity: fase(0.45 + i * 0.12), padding: '26px 30px', border: `2px solid ${m.c}`, background: 'rgba(242,234,216,0.03)'}}>
              <div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 36, color: C.marfil}}>{m.t}</div>
              <div style={{fontFamily: F.sans, fontSize: 24, color: C.marfilTenue, marginTop: 8}}>{m.d}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop: 30, fontFamily: F.serif, fontStyle: 'italic', fontSize: 32, color: C.oroClaro, textAlign: 'center', opacity: fase(0.75)}}>
          La cuestión: ¿qué rasgos son necesarios para el sistema y cuáles contingentes?
        </div>
      </div>
    </FondoCarbon>
  );
};
