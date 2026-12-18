import React from 'react';
import {Composition, Folder} from 'remotion';
import './styles/fonts';
import {CAPITULOS, duracionFrames, framesCapitulo, framesTotal} from './data/storyboard';
import {VERTICAL} from './data/vertical';
import type {Segmento} from './data/types';
import {Documental, CREDITOS_FRAMES} from './compositions/Documental';
import {RespuestaVertical, comoSegmento} from './compositions/RespuestaVertical';
import {SegmentScene} from './scenes/SegmentScene';
import {TitleSequence} from './components/TitleSequence';
import {BibliographyCredits} from './components/BibliographyCredits';

const W = 1920, H = 1080, FPS = 30;
const todos = new Map<string, Segmento>(CAPITULOS.flatMap((c) => c.segmentos.map((s) => [s.id, s] as const)));

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Documental" component={Documental} durationInFrames={framesTotal() + CREDITOS_FRAMES} fps={FPS} width={W} height={H}
      defaultProps={{capitulos: CAPITULOS, borrador: true, subtitulos: true, creditos: true}} />
    <Folder name="Capitulos">
      {CAPITULOS.map((c) => (
        <Composition key={c.id} id={`Cap-${c.id}`} component={Documental} durationInFrames={framesCapitulo(c)} fps={FPS} width={W} height={H}
          defaultProps={{capitulos: [c], borrador: true, subtitulos: true, creditos: false}} />
      ))}
    </Folder>
    <Composition id="RespuestaVertical" component={RespuestaVertical} durationInFrames={VERTICAL.reduce((a, s) => a + duracionFrames(comoSegmento(s)), 0)} fps={FPS} width={1080} height={1920}
      defaultProps={{segmentos: VERTICAL}} />
    <Folder name="Escenas">
      {[...todos.values()].map((s) => (
        <Composition key={s.id} id={`Seg-${s.id}`} component={SegmentScene} durationInFrames={duracionFrames(s)} fps={FPS} width={W} height={H}
          defaultProps={{s, borrador: true, subtitulos: true}} />
      ))}
    </Folder>
    <Composition id="Creditos" component={BibliographyCredits} durationInFrames={CREDITOS_FRAMES} fps={FPS} width={W} height={H} defaultProps={{borrador: false}} />
    <Composition id="Miniatura" component={TitleSequence} durationInFrames={240} fps={FPS} width={W} height={H} />
  </>
);
