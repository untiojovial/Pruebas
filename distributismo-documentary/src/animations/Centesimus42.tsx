import React from 'react';
import {C, F} from '../styles/theme';
import {FondoCarbon, Rotulo} from '../components/base';
import {SourceFooter} from '../components/SourceFooter';
import {useFase} from './util';

/** Las dos acepciones de "capitalismo" en Centesimus annus 42. */
export const Centesimus42: React.FC<{borrador: boolean}> = ({borrador}) => {
  const fase = useFase();
  return (
    <FondoCarbon tono="#0e1420">
      <Rotulo size={54} style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', opacity: fase(0)}}>Centesimus annus, 42: dos sentidos de «capitalismo»</Rotulo>
      <div style={{position: 'absolute', left: 120, right: 120, top: 190, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 50}}>
        <div style={{opacity: fase(0.05), padding: '30px 36px', borderTop: `6px solid ${C.verde}`, background: 'rgba(77,107,74,0.14)'}}>
          <div style={{fontFamily: F.sans, fontSize: 21, letterSpacing: '0.16em', color: '#9cc097'}}>PRIMER SENTIDO · RESPUESTA POSITIVA</div>
          <div style={{fontFamily: F.serif, fontSize: 30, color: C.marfil, lineHeight: 1.45, marginTop: 16}}>
            «un sistema económico que reconoce el papel fundamental y positivo de la empresa, del mercado, de la propiedad privada y de la consiguiente responsabilidad para con los medios de producción, de la libre creatividad humana en el sector de la economía»
          </div>
          <div style={{fontFamily: F.sans, fontSize: 24, color: C.oroClaro, marginTop: 18, opacity: fase(0.3)}}>→ «economía de empresa», «de mercado» o «economía libre»</div>
        </div>
        <div style={{opacity: fase(0.45), padding: '30px 36px', borderTop: `6px solid ${C.granate}`, background: 'rgba(125,42,42,0.16)'}}>
          <div style={{fontFamily: F.sans, fontSize: 21, letterSpacing: '0.16em', color: '#d08a8a'}}>SEGUNDO SENTIDO · RESPUESTA NEGATIVA</div>
          <div style={{fontFamily: F.serif, fontSize: 30, color: C.marfil, lineHeight: 1.45, marginTop: 16}}>
            «un sistema en el cual la libertad, en el ámbito económico, no está encuadrada en un sólido contexto jurídico que la ponga al servicio de la libertad humana integral y la considere como una particular dimensión de la misma, cuyo centro es ético y religioso»
          </div>
          <div style={{fontFamily: F.sans, fontSize: 24, color: '#d08a8a', marginTop: 18, opacity: fase(0.7)}}>→ «la respuesta es absolutamente negativa»</div>
        </div>
      </div>
      <SourceFooter texto="Juan Pablo II, Centesimus annus (1991), n. 42 · traducción oficial, vatican.va" ref_="CA-42" borrador={borrador} />
    </FondoCarbon>
  );
};
