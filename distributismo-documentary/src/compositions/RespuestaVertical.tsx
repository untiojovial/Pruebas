import React from 'react';
import {AbsoluteFill, Audio, Series, interpolate, staticFile, useCurrentFrame} from 'remotion';
import manifest from '../data/audio_manifest.json';
import type {SegVertical} from '../data/vertical';
import {duracionFrames} from '../data/storyboard';
import type {Segmento} from '../data/types';
import {FondoCarbon, Filete, useAparicion, Escena} from '../components/base';
import {Subtitles} from '../components/Subtitles';
import {C, F} from '../styles/theme';
import {PELICULA} from '../data/pelicula';

export const comoSegmento = (s: SegVertical): Segmento => ({id: s.id, narracion: s.narracion, visual: {k: 'titulo'}});

/** Tarjeta nativa 9:16: tipografía grande, una idea por pantalla. */
const Tarjeta: React.FC<{s: SegVertical}> = ({s}) => {
  const f = useCurrentFrame();
  const a = useAparicion(2, 18);
  const b = useAparicion(14, 24);
  return (
    <FondoCarbon>
      <div style={{position: 'absolute', top: 150, left: 0, right: 0, textAlign: 'center', fontFamily: F.sans, fontSize: 30, letterSpacing: '0.28em', color: C.oro, opacity: a}}>{PELICULA.corto.toUpperCase()}</div>
      <div style={{position: 'absolute', top: 360, left: 80, right: 80, display: 'flex', flexDirection: 'column', gap: 36}}>
        <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 34, letterSpacing: '0.2em', color: '#e0b0a8', textTransform: 'uppercase', opacity: a}}>{s.rotulo}</div>
        <Filete ancho={500} progreso={a} />
        {s.clave.split('\n').map((l, i) => (
          <div key={i} style={{fontFamily: F.titulo, fontWeight: 600, fontSize: s.clave.length > 70 ? 70 : 84, lineHeight: 1.08, color: C.marfil, opacity: interpolate(b, [0, 1], [0, 1]) , transform: `translateY(${interpolate(b, [0, 1], [24, 0]) + i * 0}px)`}}>{l}</div>
        ))}
        {s.fuente ? <div style={{fontFamily: F.sans, fontSize: 30, color: C.marfilTenue, opacity: b, marginTop: 10}}>{s.fuente}</div> : null}
      </div>
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, height: 4, background: C.granate, width: `${Math.min(100, f / 3)}%`, opacity: 0.5}} />
    </FondoCarbon>
  );
};

export const RespuestaVertical: React.FC<{segmentos: SegVertical[]}> = ({segmentos}) => (
  <AbsoluteFill style={{background: C.carbon}}>
    <Series>
      {segmentos.map((s) => (
        <Series.Sequence key={s.id} durationInFrames={duracionFrames(comoSegmento(s))}>
          <AbsoluteFill>
            <Escena><Tarjeta s={s} /></Escena>
            <Subtitles texto={s.narracion} margenFinal={33} vertical />
            {(manifest.narracion as string[]).includes(s.id) ? <Audio src={staticFile(`audio/narration/${s.id}.wav`)} /> : null}
          </AbsoluteFill>
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
