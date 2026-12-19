import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo, useAparicion} from './base';

const PROPS = ['Propiedad privada', 'Empresa', 'Mercados', 'Inversión', 'Libertad contractual', 'Legislación laboral justa', 'Protección de la familia', 'Responsabilidad moral', 'Orientación al bien común', 'Fin trascendente de la persona'];

export const ModalLogicDiagram: React.FC = () => {
  const f = useCurrentFrame();
  const {durationInFrames: D} = useVideoConfig();
  const a = useAparicion(0, 20);
  const fase = (p: number, d = 20) => interpolate(f, [D * p, D * p + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const mono: React.CSSProperties = {fontFamily: '"EB Garamond", serif', fontSize: 38, color: C.marfil};
  return (
    <FondoCarbon>
      <Rotulo size={56} style={{position: 'absolute', top: 60, width: '100%', textAlign: 'center', opacity: a}}>El argumento modal</Rotulo>
      <div style={{position: 'absolute', left: 110, top: 160, width: 820, display: 'flex', flexDirection: 'column', gap: 16}}>
        <div style={{fontFamily: F.sans, fontSize: 20, letterSpacing: '0.18em', color: C.oro, opacity: fase(0.02)}}>DEFINICIONES</div>
        <div style={{...mono, fontSize: 30, opacity: fase(0.04)}}><b>C(x)</b>: x es una configuración económica capitalista</div>
        <div style={{...mono, fontSize: 30, opacity: fase(0.07)}}><b>T(x)</b>: x es compatible con los principios morales tomistas</div>
        <div style={{...mono, fontSize: 30, opacity: fase(0.1)}}><b>I(x)</b>: x presupone necesariamente una metafísica inmanentista</div>
        <div style={{fontFamily: F.sans, fontSize: 20, letterSpacing: '0.18em', color: C.granate, marginTop: 18, opacity: fase(0.16)}}>TESIS FUERTE DEL ADVERSARIO</div>
        <div style={{...mono, opacity: fase(0.18)}}>□ ∀x ( C(x) → I(x) )</div>
        <div style={{...mono, fontSize: 30, opacity: fase(0.22), color: C.marfilTenue}}>junto con ∀x ( I(x) → ¬T(x) ), daría □ ∀x ( C(x) → ¬T(x) )</div>
        <div style={{fontFamily: F.sans, fontSize: 20, letterSpacing: '0.18em', color: C.oro, marginTop: 18, opacity: fase(0.3)}}>PARA REFUTARLA BASTA</div>
        <div style={{...mono, opacity: fase(0.32)}}>◇ ∃x ( C(x) ∧ ¬I(x) )</div>
        <div style={{...mono, fontSize: 28, color: C.marfilTenue, opacity: fase(0.36)}}>pues ¬□φ ≡ ◇¬φ, y ¬( C → I ) ≡ C ∧ ¬I</div>
      </div>
      <div style={{position: 'absolute', left: 1010, top: 160, width: 800, opacity: fase(0.42)}}>
        <div style={{fontFamily: F.sans, fontSize: 20, letterSpacing: '0.18em', color: C.oro, marginBottom: 14}}>CONTRAEJEMPLO INSTITUCIONAL  k</div>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10}}>
          {PROPS.map((p, i) => {
            const o = fase(0.44 + i * 0.022, 12);
            const cap = i < 5;
            return (
              <div key={p} style={{opacity: o, fontFamily: F.sans, fontSize: 23, color: C.marfil, padding: '10px 14px', background: cap ? 'rgba(29,43,69,0.6)' : 'rgba(77,107,74,0.35)', borderLeft: `3px solid ${cap ? C.azulClaro : C.verde}`}}>{p}</div>
            );
          })}
        </div>
        <div style={{marginTop: 22, display: 'flex', gap: 22, alignItems: 'center', opacity: fase(0.72)}}>
          <div style={{fontFamily: F.sans, fontSize: 24, color: C.marfilTenue}}>¿Contradicción entre algún par de propiedades?</div>
          <div style={{fontFamily: F.titulo, fontSize: 44, color: C.oroClaro, fontWeight: 600}}>No</div>
        </div>
        <div style={{marginTop: 18, padding: '18px 22px', border: `2px solid ${C.oro}`, background: 'rgba(184,149,74,0.14)', opacity: fase(0.8)}}>
          <div style={{...mono, fontSize: 34}}>◇ ( C(k) ∧ ¬I(k) )  ⊢  ¬□ ∀x ( C(x) → I(x) )</div>
          <div style={{fontFamily: F.sans, fontSize: 21, color: C.marfilTenue, marginTop: 10}}>Prueba posibilidad conceptual · no viabilidad histórica · no eficacia económica · T(k) requiere examen propio</div>
        </div>
      </div>
    </FondoCarbon>
  );
};
