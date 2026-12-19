import React from 'react';
import {C, F} from '../styles/theme';
import fuentes from '../../research/sources.json';

type Fuente = {id: string; estado_cotejo?: string; via_secundaria?: string};
const MAPA = new Map((fuentes.sources as Fuente[]).map((s) => [s.id, s]));

const COLORES: Record<string, string> = {
  verificada: C.verde,
  pendiente: C.oro,
  secundaria: C.azulClaro,
  'no-verificada': C.granate,
};
const TEXTOS: Record<string, string> = {
  verificada: 'Cita verificada',
  pendiente: 'Pendiente de cotejo',
  secundaria: 'Vía fuente secundaria',
  'no-verificada': 'NO verificada',
};

export const estadoDe = (ref?: string) => (ref ? MAPA.get(ref)?.estado_cotejo ?? 'no-verificada' : undefined);

/** Pie de fuente. En modo borrador muestra además el estado de verificación. */
export const SourceFooter: React.FC<{texto: string; ref_?: string; borrador: boolean; claro?: boolean}> = ({texto, ref_, borrador, claro}) => {
  const estado = estadoDe(ref_);
  return (
    <div style={{position: 'absolute', left: 96, bottom: 200, display: 'flex', gap: 18, alignItems: 'center'}}>
      <div style={{fontFamily: F.sans, fontSize: 21, color: claro ? C.tinta : C.marfilTenue, letterSpacing: '0.04em'}}>{texto}</div>
      {borrador && estado ? (
        <div style={{fontFamily: F.sans, fontSize: 16, fontWeight: 600, color: C.marfil, background: COLORES[estado], padding: '4px 10px', borderRadius: 2, letterSpacing: '0.1em', textTransform: 'uppercase'}}>
          {TEXTOS[estado]} · {ref_}
        </div>
      ) : null}
    </div>
  );
};
