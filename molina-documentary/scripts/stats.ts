import {CAPITULOS, framesCapitulo, framesTotal, palabras, FPS} from '../src/data/storyboard';
let tw = 0;
for (const c of CAPITULOS) {
  const w = c.segmentos.reduce((a, s) => a + palabras(s.narracion), 0);
  tw += w;
  console.log(`${c.numero.padEnd(5)} ${c.titulo.slice(0, 50).padEnd(52)} ${String(w).padStart(5)} palabras  ${(framesCapitulo(c) / FPS / 60).toFixed(2)} min`);
}
console.log(`TOTAL ${tw} palabras · ${(framesTotal() / FPS / 60).toFixed(2)} min`);
