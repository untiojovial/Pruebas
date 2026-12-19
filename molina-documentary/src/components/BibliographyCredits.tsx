import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import fuentes from '../../research/sources.json';
import {FondoCarbon} from './base';
import {PELICULA} from '../data/pelicula';
import voz from '../../audio/narration/VOZ.json';

type S = {id: string; autor: string; obra: string; anio_original?: string; estado_cotejo?: string};

/** Créditos finales: fuentes primarias y bibliografía, generados desde sources.json. */
export const BibliographyCredits: React.FC<{borrador: boolean}> = ({borrador}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const vistos = new Set<string>();
  // una línea por obra (varios pasajes de un mismo libro se agrupan)
  const lista = (fuentes.sources as S[]).filter((s) => s.estado_cotejo !== 'no-verificada' || borrador).filter((s) => {
    const k = `${s.autor}|${s.obra.replace(/,\s*\d.*$/, '')}`;
    if (vistos.has(k)) return false;
    vistos.add(k);
    return true;
  });
  const alto = lista.length * 62 + 900;
  const y = interpolate(f, [0, durationInFrames], [1080, -alto + 1080]);
  return (
    <FondoCarbon>
      <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
        <div style={{fontFamily: F.titulo, fontWeight: 600, fontSize: 80, color: C.marfil}}>{PELICULA.titulo}</div>
        <div style={{fontFamily: F.sans, fontSize: 24, letterSpacing: '0.3em', color: C.oro, marginBottom: 60}}>FUENTES Y BIBLIOGRAFÍA</div>
        {lista.map((s) => (
          <div key={s.id} style={{width: 1300, display: 'flex', gap: 30, fontFamily: F.serif, fontSize: 28, color: C.marfilTenue}}>
            <div style={{width: 470, textAlign: 'right', color: C.marfil}}>{s.autor}</div>
            <div style={{flex: 1}}><i>{s.obra}</i>{s.anio_original ? ` (${s.anio_original})` : ''}</div>
          </div>
        ))}
        <div style={{marginTop: 80, fontFamily: F.sans, fontSize: 26, color: C.marfil, textAlign: 'center', lineHeight: 1.7}}>
          <div style={{color: C.oro, letterSpacing: '0.3em', fontSize: 22}}>PRODUCCIÓN</div>
          Locución sintética: {voz.motor}, voz {voz.modelo.replace('.onnx', '')} ({voz.licencia})<br />
          Música: composición original generada por código<br />
          Textos latinos de Molina: De iustitia et iure, ed. Maguncia, 1659 (escaneos de archive.org), grafía normalizada<br />
          Animación: Remotion · Tipografías: Cormorant Garamond, EB Garamond, Inter (SIL OFL)
        </div>
        <div style={{marginTop: 40, fontFamily: F.sans, fontSize: 22, color: 'rgba(242,234,216,0.5)', maxWidth: 1200, textAlign: 'center', lineHeight: 1.5}}>
          Las reconstrucciones visuales están identificadas como recreaciones. Ninguna imagen generada se presenta como documento histórico.
          Registro completo de citas y afirmaciones: research/sources.json y research/claims.json.
        </div>
      </div>
    </FondoCarbon>
  );
};
