import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
/** Fase relativa a la duración de la escena (0-1), para sincronizar con la locución. */
export const useFase = () => {
  const f = useCurrentFrame();
  const {durationInFrames: D} = useVideoConfig();
  return (p: number, d = 20) => interpolate(f, [D * p, D * p + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
};
