import React from 'react';
import {Img, interpolate, staticFile} from 'remotion';
import {C, F} from '../styles/theme';
import {Camara, FondoCarbon, Filete, useAparicion} from './base';

const Grabado: React.FC<{motivo: string}> = ({motivo}) => {
  // Marcadores gráficos neutros (no retratos inventados): se sustituyen por imágenes de archivo con licencia.
  const trazo = {stroke: C.oro, strokeWidth: 2, fill: 'none', opacity: 0.8};
  return (
    <svg viewBox="0 0 400 500" width="100%" height="100%">
      <defs>
        <pattern id="trama" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="8" stroke={C.oro} strokeWidth="1" opacity="0.25" />
        </pattern>
      </defs>
      <rect x="10" y="10" width="380" height="480" fill="url(#trama)" stroke={C.oro} strokeWidth="3" />
      {motivo === 'retrato' && <g {...trazo}><ellipse cx="200" cy="200" rx="80" ry="100" /><path d="M80 470 Q100 330 200 320 Q300 330 320 470" /></g>}
      {motivo === 'edificio' && <g {...trazo}><rect x="70" y="180" width="260" height="280" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${95 + i * 60} 460 v-120 a25 25 0 0 1 50 0 v120`} />)}<path d="M60 180 L200 90 L340 180" /></g>}
      {motivo === 'libro' && <g {...trazo}><path d="M50 160 Q125 130 200 165 Q275 130 350 160 V400 Q275 370 200 405 Q125 370 50 400 Z" /><line x1="200" y1="165" x2="200" y2="405" />{[0, 1, 2, 3, 4].map((i) => <g key={i}><line x1="75" y1={200 + i * 35} x2="180" y2={205 + i * 35} /><line x1="220" y1={205 + i * 35} x2="325" y2={200 + i * 35} /></g>)}</g>}
      {motivo === 'industria' && <g {...trazo}><path d="M40 460 V300 L120 340 V300 L200 340 V300 L280 340 V200 H320 V460 Z" /><path d="M300 190 q20 -40 -10 -70 q-25 -30 10 -70" /></g>}
    </svg>
  );
};

export const AuthorIntroduction: React.FC<{nombre: string; fechas: string; rasgos: string[]; motivo?: string; imagen?: string; credito?: string; borrador: boolean}> = ({nombre, fechas, rasgos, motivo = 'retrato', imagen, credito, borrador}) => {
  const a = useAparicion(4, 30);
  const b = useAparicion(20, 28);
  return (
    <FondoCarbon>
      <Camara hasta={1.03}>
        <div style={{position: 'absolute', left: 190, top: 170, width: 520, height: 650, opacity: a, boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
          {imagen ? <Img src={staticFile(imagen)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <Grabado motivo={motivo} />}
        </div>
        <div style={{position: 'absolute', left: 820, top: 260, right: 150, display: 'flex', flexDirection: 'column', gap: 26}}>
          <div style={{fontFamily: F.titulo, fontWeight: 600, fontSize: nombre.length > 30 ? 70 : 92, color: C.marfil, lineHeight: 1.02, opacity: b, transform: `translateX(${interpolate(b, [0, 1], [30, 0])}px)`}}>{nombre}</div>
          <div style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 40, color: C.oroClaro, opacity: b}}>{fechas}</div>
          <Filete ancho={380} progreso={b} />
          {rasgos.map((r, i) => (
            <div key={r} style={{fontFamily: F.sans, fontSize: 30, color: C.marfilTenue, opacity: interpolate(b, [0, 1], [0, 1]) * Math.min(1, Math.max(0, (b * 3) - i * 0.5))}}>— {r}</div>
          ))}
        </div>
      </Camara>
      <div style={{position: 'absolute', left: 190, top: 836, fontFamily: F.sans, fontSize: 17, color: 'rgba(242,234,216,0.5)', letterSpacing: '0.06em'}}>
        {imagen ? credito ?? '' : borrador ? 'MARCADOR GRÁFICO · sustituir por imagen de archivo con licencia (assets/portraits)' : 'Ilustración'}
      </div>
    </FondoCarbon>
  );
};
