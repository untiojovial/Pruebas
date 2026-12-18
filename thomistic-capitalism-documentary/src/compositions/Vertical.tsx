import React from 'react';
import {AbsoluteFill, Audio, Series, staticFile} from 'remotion';
import manifest from '../data/audio_manifest.json';
import type {Segmento} from '../data/types';
import {duracionFrames} from '../data/storyboard';
import {Escena} from '../components/base';
import {Subtitles} from '../components/Subtitles';
import {VisualDe} from '../scenes/SegmentScene';
import {C, F} from '../styles/theme';

/** Encuadre vertical: la escena 16:9 ocupa la franja central; arriba el título, abajo subtítulos grandes. */
const SegVertical: React.FC<{s: Segmento; titulo: string; borrador: boolean}> = ({s, titulo, borrador}) => (
  <AbsoluteFill style={{background: C.carbon}}>
    <div style={{position: 'absolute', top: 180, left: 60, right: 60, textAlign: 'center', fontFamily: F.titulo, fontWeight: 600, fontSize: 64, color: C.marfil, lineHeight: 1.1}}>{titulo}</div>
    <div style={{position: 'absolute', top: 470, left: 0, width: 1920, height: 1080, transform: 'scale(0.5625)', transformOrigin: 'top left'}}>
      <Escena><VisualDe s={s} borrador={borrador} /></Escena>
    </div>
    <div style={{position: 'absolute', top: 1110, left: 0, right: 0, textAlign: 'center', fontFamily: F.sans, fontSize: 26, letterSpacing: '0.3em', color: C.oro}}>ANTES DE ADAM SMITH</div>
    <Subtitles texto={s.narracion} margenFinal={33} vertical />
    {(manifest.narracion as string[]).includes(s.id) ? <Audio src={staticFile(`audio/narration/${s.id}.wav`)} /> : null}
  </AbsoluteFill>
);

export const Vertical: React.FC<{segmentos: Segmento[]; titulo: string; borrador: boolean}> = ({segmentos, titulo, borrador}) => (
  <AbsoluteFill>
    <Series>
      {segmentos.map((s) => (
        <Series.Sequence key={s.id} durationInFrames={duracionFrames(s)}>
          <SegVertical s={s} titulo={titulo} borrador={borrador} />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
