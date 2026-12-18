import React from 'react';
import {Composition, Folder} from 'remotion';
import './styles/fonts';
import {CAPITULOS, duracionFrames, framesCapitulo, framesTotal} from './data/storyboard';
import {VERTICAL} from './data/vertical';
import {FRAGMENTOS} from './data/fragmentos';
import type {Segmento} from './data/types';
import {Documental, CREDITOS_FRAMES} from './compositions/Documental';
import {Vertical} from './compositions/Vertical';
import {SegmentScene} from './scenes/SegmentScene';
import {TitleSequence} from './components/TitleSequence';
import {BibliographyCredits} from './components/BibliographyCredits';

const W = 1920, H = 1080, FPS = 30;
const todos = new Map<string, Segmento>(CAPITULOS.flatMap((c) => c.segmentos.map((s) => [s.id, s] as const)));
const segsFragmento = (fr: (typeof FRAGMENTOS)[number]): Segmento[] => [
  {id: `${fr.id}-gancho`, narracion: fr.gancho, visual: {k: 'gancho', pregunta: fr.gancho}},
  ...fr.segmentos.map((id) => {
    const s = todos.get(id);
    if (!s) throw new Error(`Fragmento ${fr.id}: segmento inexistente ${id}`);
    return s;
  }),
];
const sum = (ss: Segmento[]) => ss.reduce((a, s) => a + duracionFrames(s), 0);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Documental" component={Documental} durationInFrames={framesTotal() + CREDITOS_FRAMES} fps={FPS} width={W} height={H}
      defaultProps={{capitulos: CAPITULOS, borrador: true, subtitulos: true, creditos: true}} />
    <Composition id="DocumentalFinal" component={Documental} durationInFrames={framesTotal() + CREDITOS_FRAMES} fps={FPS} width={W} height={H}
      defaultProps={{capitulos: CAPITULOS, borrador: false, subtitulos: false, creditos: true}} />
    <Folder name="Capitulos">
      {CAPITULOS.map((c) => (
        <Composition key={c.id} id={`Cap-${c.id}`} component={Documental} durationInFrames={framesCapitulo(c)} fps={FPS} width={W} height={H}
          defaultProps={{capitulos: [c], borrador: true, subtitulos: true, creditos: false}} />
      ))}
    </Folder>
    <Composition id="Vertical" component={Vertical} durationInFrames={sum(VERTICAL.segmentos)} fps={FPS} width={1080} height={1920}
      defaultProps={{segmentos: VERTICAL.segmentos, titulo: VERTICAL.titulo, borrador: false}} />
    <Folder name="Fragmentos">
      {FRAGMENTOS.map((fr) => (
        <Composition key={fr.id} id={`Frag-${fr.id}`} component={Vertical} durationInFrames={sum(segsFragmento(fr))} fps={FPS} width={1080} height={1920}
          defaultProps={{segmentos: segsFragmento(fr), titulo: fr.titulo, borrador: false}} />
      ))}
    </Folder>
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
