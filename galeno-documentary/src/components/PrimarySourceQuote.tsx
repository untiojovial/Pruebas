import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../styles/theme';
import {Camara, FondoCarbon, Filete, useAparicion} from './base';
import {SourceFooter} from './SourceFooter';

/** Texto latino que se revela palabra a palabra (LatinTranslation). */
export const LatinTranslation: React.FC<{latin: string; desde: number; dur: number}> = ({latin, desde, dur}) => {
  const f = useCurrentFrame();
  const pal = latin.split(' ');
  const n = interpolate(f, [desde, desde + dur], [0, pal.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{fontFamily: F.titulo, fontStyle: 'italic', fontWeight: 500, fontSize: latin.length > 160 ? 46 : 56, color: C.oroClaro, lineHeight: 1.3, textAlign: 'center', maxWidth: 1480}}>
      {pal.map((p, i) => (
        <span key={i} style={{opacity: Math.max(0.08, Math.min(1, n - i))}}>{p} </span>
      ))}
    </div>
  );
};

export const PrimarySourceQuote: React.FC<{fuente: string; latin?: string; traduccion: string; ref_: string; borrador: boolean}> = ({fuente, latin, traduccion, ref_, borrador}) => {
  const {durationInFrames} = useVideoConfig();
  const durLatin = Math.min(durationInFrames * 0.4, 150);
  const t = useAparicion(latin ? 20 + durLatin * 0.7 : 10, 30);
  const e = useAparicion(2, 20);
  return (
    <FondoCarbon>
      <Camara hasta={1.025}>
        <div style={{position: 'absolute', inset: '110px 160px 250px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40}}>
          <div style={{fontFamily: F.sans, fontSize: 22, color: C.oro, letterSpacing: '0.3em', textTransform: 'uppercase', opacity: e}}>Fuente primaria</div>
          {latin ? <LatinTranslation latin={latin} desde={14} dur={durLatin} /> : null}
          <Filete ancho={420} progreso={t} />
          <div style={{fontFamily: F.serif, fontSize: latin ? 40 : 52, color: C.marfil, lineHeight: 1.4, textAlign: 'center', maxWidth: 1400, opacity: t}}>
            {latin ? '' : '«'}{traduccion}{latin ? '' : '»'}
          </div>
        </div>
      </Camara>
      <SourceFooter texto={fuente} ref_={ref_} borrador={borrador} />
    </FondoCarbon>
  );
};
