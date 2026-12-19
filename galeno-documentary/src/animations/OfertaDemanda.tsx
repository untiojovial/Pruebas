import React from 'react';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {AvisoHerramientaModerna, EconomicGraph} from '../components/EconomicGraph';
import {useFase} from './util';

/** Escasez y precio: trigo normal → trigo en hambruna; agua y diamantes. */
export const OfertaDemanda: React.FC = () => {
  const fase = useFase();
  const hambruna = fase(0.35, 60);
  return (
    <FondoCarbon>
      <AvisoHerramientaModerna />
      <Rotulo size={54} style={{position: 'absolute', top: 90, width: '100%', textAlign: 'center', opacity: fase(0)}}>Escasez, utilidad y precio</Rotulo>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <EconomicGraph x={170} y={260} w={760} h={520} desplOferta={0.3 * hambruna} titulo={hambruna > 0.5 ? 'Trigo en tiempo de hambruna' : 'Trigo en año normal'} etiquetaQ="Cantidad de trigo" progreso={fase(0.03)} />
        {/* agua y diamante */}
        <g opacity={fase(0.62)}>
          <text x={1180} y={250} fill={C.marfil} fontFamily="Cormorant Garamond" fontWeight={600} fontSize={36}>Agua y diamantes</text>
          {[
            {n: 'Agua', util: 0.95, precio: 0.06, c: C.azulClaro},
            {n: 'Diamante', util: 0.15, precio: 0.92, c: C.oroClaro},
          ].map((b, i) => (
            <g key={b.n} transform={`translate(${1200 + i * 300} 0)`}>
              <rect x={0} y={780 - 440 * b.util * fase(0.66, 30)} width={70} height={440 * b.util * fase(0.66, 30)} fill={b.c} opacity={0.4} />
              <rect x={90} y={780 - 440 * b.precio * fase(0.72, 30)} width={70} height={440 * b.precio * fase(0.72, 30)} fill={b.c} />
              <text x={80} y={820} fill={C.marfil} fontFamily="Inter" fontSize={24} textAnchor="middle">{b.n}</text>
              <text x={35} y={850} fill={C.marfilTenue} fontFamily="Inter" fontSize={17} textAnchor="middle">importancia</text>
              <text x={125} y={850} fill={C.marfilTenue} fontFamily="Inter" fontSize={17} textAnchor="middle">precio</text>
            </g>
          ))}
        </g>
      </svg>
      <div style={{position: 'absolute', left: 170, bottom: 205, fontFamily: F.sans, fontSize: 21, color: C.marfilTenue, opacity: fase(0.85)}}>
        El precio no mide la importancia del bien en abstracto, sino la estimación de una cantidad concreta en circunstancias concretas.
      </div>
    </FondoCarbon>
  );
};
