import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import type {Segmento, AnimNombre} from '../data/types';
import manifest from '../data/audio_manifest.json';
import {Escena} from '../components/base';
import {Subtitles} from '../components/Subtitles';
import {TitleSequence} from '../components/TitleSequence';
import {ChapterTransition} from '../components/ChapterTransition';
import {ManuscriptViewer} from '../components/ManuscriptViewer';
import {CastilianCoin} from '../components/CastilianCoin';
import {TradeMap} from '../components/TradeMap';
import {AuthorIntroduction} from '../components/AuthorIntroduction';
import {PrimarySourceQuote} from '../components/PrimarySourceQuote';
import {MagisterialDocument} from '../components/MagisterialDocument';
import {InstitutionalComparison} from '../components/InstitutionalComparison';
import {PhilosophicalDistinction} from '../components/PhilosophicalDistinction';
import {SyllogismAnimation} from '../components/SyllogismAnimation';
import {ModalLogicDiagram} from '../components/ModalLogicDiagram';
import {HistoricalTimeline} from '../components/HistoricalTimeline';
import {Genealogy} from '../components/Genealogy';
import {PointsList} from '../components/PointsList';
import {Hook} from '../components/Hook';
import {SourcePaper} from '../components/SourcePaper';
import {DebateSheet} from '../components/DebateSheet';
import {MachineLayers} from '../components/MachineLayers';
import {CalcCard} from '../components/CalcCard';
import {DataCard} from '../components/DataCard';
import {CaseCard} from '../components/CaseCard';
import {VerdictList} from '../components/VerdictList';
import {TresRazones} from '../animations/TresRazones';
import {PropiedadUso} from '../animations/PropiedadUso';
import {Justicias} from '../animations/Justicias';
import {Feria} from '../animations/Feria';
import {OfertaDemanda} from '../animations/OfertaDemanda';
import {EscasezUtilidad} from '../animations/EscasezUtilidad';
import {AbundanciaMonetaria} from '../animations/AbundanciaMonetaria';
import {Trigo} from '../animations/Trigo';
import {MutuoSociedad} from '../animations/MutuoSociedad';
import {Riesgo} from '../animations/Riesgo';
import {ValorOntologico} from '../animations/ValorOntologico';
import {Fines} from '../animations/Fines';
import {SistemaMetafisica} from '../animations/SistemaMetafisica';
import {Centesimus42} from '../animations/Centesimus42';
import {LeyHumana} from '../animations/LeyHumana';
import {Mariana} from '../animations/Mariana';
import {Beneficio} from '../animations/Beneficio';
import {Latitud} from '../animations/Latitud';
import {TasaTrigo} from '../animations/TasaTrigo';
import {Deposito} from '../animations/Deposito';
import {FPS} from '../styles/theme';

const ANIM: Record<AnimNombre, React.FC<{borrador: boolean}>> = {
  tresRazones: TresRazones, propiedadUso: PropiedadUso, justicias: Justicias, feria: Feria, ofertaDemanda: OfertaDemanda,
  escasezUtilidad: EscasezUtilidad, abundanciaMonetaria: AbundanciaMonetaria, trigo: Trigo, mutuoSociedad: MutuoSociedad,
  riesgo: Riesgo, valorOntologico: ValorOntologico, fines: Fines, sistemaMetafisica: SistemaMetafisica,
  centesimus42: Centesimus42, leyHumana: LeyHumana, mariana: Mariana, beneficio: Beneficio, latitud: Latitud, tasaTrigo: TasaTrigo, deposito: Deposito,
};

export const VisualDe: React.FC<{s: Segmento; borrador: boolean}> = ({s, borrador}) => {
  const v = s.visual;
  switch (v.k) {
    case 'titulo': return <TitleSequence />;
    case 'gancho': return <Hook pregunta={v.pregunta} antetitulo={v.antetitulo} />;
    case 'capitulo': return <ChapterTransition numero={v.numero} titulo={v.titulo} subtitulo={v.subtitulo} />;
    case 'manuscrito': return <ManuscriptViewer texto={v.texto} inicial={v.inicial} rotulo={v.rotulo} />;
    case 'moneda': return <CastilianCoin leyenda={v.leyenda} />;
    case 'mapa': return <TradeMap />;
    case 'autor': return <AuthorIntroduction {...v} borrador={borrador} />;
    case 'cita': return <PrimarySourceQuote fuente={v.fuente} latin={v.latin} traduccion={v.traduccion} ref_={v.ref} borrador={borrador} />;
    case 'magisterio': return <MagisterialDocument documento={v.documento} fecha={v.fecha} fuente={v.fuente} texto={v.texto} ref_={v.ref} borrador={borrador} />;
    case 'tabla': return <InstitutionalComparison titulo={v.titulo} columnas={v.columnas} filas={v.filas} nota={v.nota} />;
    case 'distincion': return <PhilosophicalDistinction titulo={v.titulo} pares={v.pares} izquierda={v.izquierda} derecha={v.derecha} />;
    case 'silogismo': return <SyllogismAnimation titulo={v.titulo} premisas={v.premisas} conclusion={v.conclusion} advertencia={v.advertencia} />;
    case 'modal': return <ModalLogicDiagram />;
    case 'linea': return <HistoricalTimeline titulo={v.titulo} hitos={v.hitos} />;
    case 'genealogia': return <Genealogy />;
    case 'puntos': return <PointsList titulo={v.titulo} puntos={v.puntos} estilo={v.estilo} />;
    case 'papel': return <SourcePaper autor={v.autor} obra={v.obra} localizador={v.localizador} original={v.original} traduccion={v.traduccion} ref_={v.ref} nota={v.nota} etiquetaTrad={v.etiquetaTrad} borrador={borrador} />;
    case 'debate': return <DebateSheet rotulo={v.rotulo} parrafos={v.parrafos} />;
    case 'maquina': return <MachineLayers capas={v.capas} destacar={v.destacar} titulo={v.titulo} />;
    case 'calculo': return <CalcCard titulo={v.titulo} filas={v.filas} nota={v.nota} />;
    case 'dato': return <DataCard cifra={v.cifra} titulo={v.titulo} ambito={v.ambito} fuente={v.fuente} nota={v.nota} ref_={v.ref} borrador={borrador} />;
    case 'caso': return <CaseCard titulo={v.titulo} lineas={v.lineas} />;
    case 'veredicto': return <VerdictList titulo={v.titulo} items={v.items} />;
    case 'documento': return <MagisterialDocument etiqueta={v.etiqueta} documento={v.titulo} fecha={v.fecha} fuente={v.fuente} texto={v.texto} ref_={v.ref} borrador={borrador} />;
    case 'anim': {
      const A = ANIM[v.nombre];
      return <A borrador={borrador} />;
    }
  }
};

export const SegmentScene: React.FC<{s: Segmento; borrador: boolean; subtitulos: boolean}> = ({s, borrador, subtitulos}) => {
  const conVoz = (manifest.narracion as string[]).includes(s.id);
  return (
    <AbsoluteFill>
      <Escena>
        <VisualDe s={s} borrador={borrador} />
      </Escena>
      {subtitulos ? <Subtitles texto={s.narracion} margenFinal={Math.round(1.1 * FPS)} /> : null}
      {conVoz ? <Audio src={staticFile(`audio/narration/${s.id}.wav`)} /> : null}
    </AbsoluteFill>
  );
};
