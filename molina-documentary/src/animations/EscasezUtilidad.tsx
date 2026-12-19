import React from 'react';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {useFase} from './util';

/** Olivi: virtuositas, raritas, complacibilitas. */
export const EscasezUtilidad: React.FC = () => {
  const fase = useFase();
  const factores = [
    {lat: 'virtuositas', es: 'Capacidad de satisfacer necesidades', ej: 'El pan alimenta'},
    {lat: 'raritas', es: 'Escasez', ej: 'En la hambruna hay poco trigo'},
    {lat: 'complacibilitas', es: 'Deseabilidad para quien compra', ej: 'Lo que el comprador aprecia'},
  ];
  return (
    <FondoCarbon>
      <Rotulo size={56} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>Pedro de Juan Olivi: tres factores del valor</Rotulo>
      <div style={{position: 'absolute', left: 160, right: 160, top: 220, display: 'flex', flexDirection: 'column', gap: 26}}>
        {factores.map((f, i) => {
          const o = fase(0.1 + i * 0.2);
          return (
            <div key={f.lat} style={{opacity: o, display: 'grid', gridTemplateColumns: '360px 1fr 520px', alignItems: 'center', gap: 30, padding: '24px 30px', background: 'rgba(242,234,216,0.04)', borderLeft: `5px solid ${C.oro}`}}>
              <div style={{fontFamily: F.titulo, fontStyle: 'italic', fontSize: 52, color: C.oroClaro}}>{f.lat}</div>
              <div style={{fontFamily: F.serif, fontSize: 34, color: C.marfil}}>{f.es}</div>
              <div style={{fontFamily: F.sans, fontSize: 24, color: C.marfilTenue}}>Ej.: {f.ej}</div>
            </div>
          );
        })}
        <div style={{marginTop: 20, fontFamily: F.sans, fontSize: 24, color: C.marfilTenue, opacity: fase(0.75)}}>
          Olivi es franciscano, no tomista · términos según la edición de S. Piron (2012), pendientes de cotejo
        </div>
      </div>
    </FondoCarbon>
  );
};
