import React from 'react';
import {AbsoluteFill, Audio, Series, staticFile} from 'remotion';
import type {Capitulo} from '../data/types';
import {duracionFrames} from '../data/storyboard';
import manifest from '../data/audio_manifest.json';
import {SegmentScene} from '../scenes/SegmentScene';
import {BibliographyCredits} from '../components/BibliographyCredits';

export const CREDITOS_FRAMES = 30 * 75;

export type PropsDoc = {borrador: boolean; subtitulos: boolean; musica?: boolean};

export const Documental: React.FC<PropsDoc & {capitulos: Capitulo[]; creditos: boolean}> = ({capitulos, borrador, subtitulos, creditos, musica = true}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <Series>
      {capitulos.flatMap((c) =>
        c.segmentos.map((s) => (
          <Series.Sequence key={s.id} durationInFrames={duracionFrames(s)} name={`${c.numero} · ${s.id}`}>
            <SegmentScene s={s} borrador={borrador} subtitulos={subtitulos} />
          </Series.Sequence>
        )),
      )}
      {creditos ? (
        <Series.Sequence durationInFrames={CREDITOS_FRAMES} name="Créditos">
          <BibliographyCredits borrador={borrador} />
        </Series.Sequence>
      ) : null}
    </Series>
    {musica && manifest.musica ? <Audio src={staticFile('audio/music/ambiente.wav')} volume={0.12} loop /> : null}
  </AbsoluteFill>
);
