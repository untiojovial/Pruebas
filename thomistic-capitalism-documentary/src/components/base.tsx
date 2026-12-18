import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, F} from '../styles/theme';

export const ease = Easing.bezier(0.33, 0, 0.2, 1);

/** Aparición progresiva 0→1 entre dos fotogramas. */
export const useAparicion = (desde: number, dur = 18) => {
  const f = useCurrentFrame();
  return interpolate(f, [desde, desde + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
};

/** Fondo carbón con viñeta y grano muy sutil (sin partículas). */
export const FondoCarbon: React.FC<{children?: React.ReactNode; tono?: string}> = ({children, tono = C.carbon}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 42%, ${C.carbon2} 0%, ${tono} 62%, #070606 100%)`}}>
    <Grano opacidad={0.06} />
    {children}
  </AbsoluteFill>
);

/** Pergamino procedural (ilustración, no documento histórico). */
export const FondoPergamino: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, #e6d6b2 0%, ${C.pergamino} 55%, ${C.pergaminoOscuro} 100%)`}}>
    <Grano opacidad={0.22} base={0.9} />
    <AbsoluteFill style={{boxShadow: 'inset 0 0 220px rgba(70,45,20,0.55)'}} />
    {children}
  </AbsoluteFill>
);

let granoId = 0;
export const Grano: React.FC<{opacidad: number; base?: number}> = ({opacidad, base = 0.75}) => {
  const id = React.useMemo(() => `grano${granoId++}`, []);
  return (
    <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: opacidad, mixBlendMode: 'multiply'}}>
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency={base} numOctaves={3} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
};

/** Lento movimiento de cámara (Ken Burns contenido). */
export const Camara: React.FC<{children: React.ReactNode; desde?: number; hasta?: number}> = ({children, desde = 1, hasta = 1.05}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const s = interpolate(f, [0, durationInFrames], [desde, hasta]);
  return <AbsoluteFill style={{transform: `scale(${s})`}}>{children}</AbsoluteFill>;
};

/** Fundido de entrada/salida de cada escena. */
export const Escena: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const o = interpolate(f, [0, 12, durationInFrames - 12, durationInFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

export const Rotulo: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties}> = ({children, size = 64, color = C.marfil, style}) => (
  <div style={{fontFamily: F.titulo, fontWeight: 600, fontSize: size, color, letterSpacing: '0.01em', lineHeight: 1.1, ...style}}>{children}</div>
);

export const Etiqueta: React.FC<{children: React.ReactNode; color?: string; size?: number; style?: React.CSSProperties}> = ({children, color = C.oro, size = 22, style}) => (
  <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: size, color, letterSpacing: '0.18em', textTransform: 'uppercase', ...style}}>{children}</div>
);

/** Aviso obligatorio para reconstrucciones visuales (dirección artística, punto 20). */
export const AvisoRecreacion: React.FC<{texto?: string}> = ({texto = 'Recreación ilustrativa'}) => (
  <div style={{position: 'absolute', top: 40, right: 56, fontFamily: F.sans, fontSize: 18, color: 'rgba(242,234,216,0.55)', letterSpacing: '0.12em', textTransform: 'uppercase', border: '1px solid rgba(242,234,216,0.25)', padding: '6px 12px', borderRadius: 2, background: 'rgba(0,0,0,0.25)'}}>
    {texto}
  </div>
);

/** Filete dorado. */
export const Filete: React.FC<{ancho: number; progreso?: number; color?: string}> = ({ancho, progreso = 1, color = C.oro}) => (
  <div style={{width: ancho * progreso, height: 2, background: `linear-gradient(90deg, transparent, ${color}, transparent)`}} />
);
