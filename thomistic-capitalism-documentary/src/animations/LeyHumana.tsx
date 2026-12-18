import React from 'react';
import {random} from 'remotion';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {useFase} from './util';

/** I-II, q. 96, a. 2: la ley humana no prohíbe todos los vicios. */
export const LeyHumana: React.FC = () => {
  const fase = useFase();
  const cx = 760, cy = 560;
  return (
    <FondoCarbon>
      <Rotulo size={54} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>Pecado, delito y libertad · I-II, q. 96, a. 2</Rotulo>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <circle cx={cx} cy={cy} r={380} fill="rgba(29,43,69,0.35)" stroke={C.azulClaro} strokeWidth={3} opacity={fase(0.05)} />
        <text x={cx} y={cy - 400} fill={C.azulClaro} fontFamily="Inter" fontSize={22} textAnchor="middle" opacity={fase(0.05)}>ORDEN MORAL: todos los vicios</text>
        <circle cx={cx} cy={cy + 90} r={170} fill="rgba(125,42,42,0.4)" stroke={C.granate} strokeWidth={3} opacity={fase(0.3)} />
        <text x={cx} y={cy + 60} fill={C.marfil} fontFamily="Inter" fontSize={22} textAnchor="middle" opacity={fase(0.3)}>LEY HUMANA</text>
        <text x={cx} y={cy + 92} fill={C.marfilTenue} fontFamily="Inter" fontSize={19} textAnchor="middle" opacity={fase(0.3)}>vicios graves que dañan a otros</text>
        <text x={cx} y={cy + 122} fill={C.marfilTenue} fontFamily="Inter" fontSize={19} textAnchor="middle" opacity={fase(0.3)}>homicidio · hurto · fraude</text>
        {Array.from({length: 40}).map((_, i) => {
          const a = random(`a${i}`) * Math.PI * 2, r = 120 + random(`r${i}`) * 230;
          const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
          const dentro = Math.hypot(x - cx, y - (cy + 90)) < 165;
          return <circle key={i} cx={x} cy={y} r={7} fill={dentro ? '#c46a6a' : C.oroClaro} opacity={fase(0.15 + i * 0.004) * 0.8} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 1220, right: 100, top: 300, display: 'flex', flexDirection: 'column', gap: 28}}>
        <div style={{opacity: fase(0.5), fontFamily: F.serif, fontSize: 32, color: C.marfil}}><span style={{color: '#c46a6a'}}>●</span> Prohibido por la ley humana</div>
        <div style={{opacity: fase(0.6), fontFamily: F.serif, fontSize: 32, color: C.marfil}}><span style={{color: C.oroClaro}}>●</span> Imperfección moral no prohibida: conciencia y virtud</div>
        <div style={{opacity: fase(0.75), fontFamily: F.sans, fontSize: 24, color: C.marfilTenue, lineHeight: 1.45}}>Lo no prohibido no se vuelve bueno: la distinción no es autonomía moral, sino límite del poder.</div>
      </div>
    </FondoCarbon>
  );
};
