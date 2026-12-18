// Exporta desde el guion tipado: script/storyboard.json, entrega/01_guion_locucion.md,
// entrega/04_escaleta_tecnica.md, entrega/02_fuentes.csv, SRT principal y vertical, textos para la voz.
import fs from 'node:fs';
import {CAPITULOS, duracionFrames, FPS, palabras, framesTotal} from '../src/data/storyboard';
import {VERTICAL} from '../src/data/vertical';
import {comoSegmento} from '../src/compositions/RespuestaVertical';
import {tiemposSubtitulo} from '../src/components/Subtitles';
import type {Segmento} from '../src/data/types';
import fuentes from '../research/sources.json';

const MARGEN = Math.round(1.1 * FPS);
const tc = (fr: number) => {
  const ms = Math.round((fr / FPS) * 1000);
  const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000), s = Math.floor((ms % 60000) / 1000), r = ms % 1000;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(r).padStart(3, '0')}`;
};
const mmss = (fr: number) => tc(fr).slice(3, 8);
const srt = (segs: Segmento[]) => {
  let n = 1, t0 = 0;
  const out: string[] = [];
  for (const s of segs) {
    const d = duracionFrames(s);
    for (const b of tiemposSubtitulo(s.narracion, d - MARGEN)) out.push(`${n++}\n${tc(t0 + b.ini)} --> ${tc(t0 + b.fin)}\n${b.texto}\n`);
    t0 += d;
  }
  return out.join('\n');
};
const desc = (s: Segmento) => {
  const v = s.visual as Record<string, unknown> & {k: string};
  const m: Record<string, string> = {
    papel: `Fuente primaria en papel: ${v.autor}, ${v.obra}, ${v.localizador} [${v.ref}]`, debate: `Hoja de debate: ${v.rotulo}`, maquina: `Máquina de Clara · ${v.titulo ?? ''} (capa destacada: ${v.destacar ?? '—'})`,
    calculo: `Cálculo: ${v.titulo}`, dato: `Dato: ${v.cifra} · ${v.titulo} [${v.ref}]`, caso: `Caso hipotético: ${v.titulo}`, veredicto: `Veredictos: ${v.titulo}`,
    documento: `Documento (${v.etiqueta}): ${v.titulo} [${v.ref}]`, cita: `Cita latina: ${v.fuente} [${v.ref}]`, capitulo: `Transición: capítulo ${v.numero} · ${v.titulo}`,
    tabla: `Tabla: ${v.titulo}`, distincion: `Distinción: ${v.titulo}`, silogismo: `Silogismo: ${v.titulo}`, linea: `Línea temporal: ${v.titulo}`, puntos: `Rótulos: ${v.titulo}`,
    anim: `Animación: ${v.nombre}`, titulo: 'Secuencia de título',
  };
  return m[v.k] ?? v.k;
};

const segs = CAPITULOS.flatMap((c) => c.segmentos);
fs.mkdirSync('script', {recursive: true});
fs.mkdirSync('entrega', {recursive: true});
const total = framesTotal();

// storyboard (lo usan los validadores)
let t = 0;
fs.writeFileSync('script/storyboard.json', JSON.stringify({fps: FPS, segmentos: segs.map((s) => {
  const d = duracionFrames(s); const r = {...s, inicio_s: +(t / FPS).toFixed(2), duracion_s: +(d / FPS).toFixed(2)}; t += d; return r;
})}, null, 2));

// 01 guion de locución
t = 0;
let g = `# ¿Quién es el dueño del taller?\n## Chesterton y Belloc contra el capitalismo · propiedad, salario y libertad ante santo Tomás\n\nDuración de la locución: **${(total / FPS / 60).toFixed(1)} min** (${segs.reduce((a, s) => a + palabras(s.narracion), 0)} palabras), más 75 s de créditos. Duraciones medidas sobre el audio real cuando existe (src/data/duraciones.json).\n`;
for (const c of CAPITULOS) {
  const d = c.segmentos.reduce((a, s) => a + duracionFrames(s), 0);
  g += `\n## ${c.numero === '0' ? 'Apertura' : c.numero === 'Fin' ? 'Cierre' : `${c.numero}. ${c.titulo}`} · ${mmss(t)} (${(d / FPS / 60).toFixed(1)} min)\n\n`;
  for (const s of c.segmentos) { g += `${s.narracion}\n\n`; t += duracionFrames(s); }
}
fs.writeFileSync('entrega/01_guion_locucion.md', g);

// 04 escaleta técnica
t = 0;
let e = `# Escaleta técnica\n\n| Tiempo | Seg. | Narración (inicio) | Imagen / gráfico | Fuente | Transición |\n|---|---|---|---|---|---|\n`;
const usos: Record<string, string[]> = {};
for (const s of segs) {
  const v = s.visual as {ref?: string};
  if (v.ref) (usos[v.ref] ??= []).push(mmss(t));
  e += `| ${mmss(t)} | ${s.id} | ${s.narracion.slice(0, 70).replace(/\|/g, '/')}… | ${desc(s).replace(/\|/g, '/')} | ${v.ref ?? (s.claims ?? []).join(', ')} | fundido 0,4 s |\n`;
  t += duracionFrames(s);
}
fs.writeFileSync('entrega/04_escaleta_tecnica.md', e);

// 02 fuentes.csv
type Src = {id: string; autor: string; obra: string; edicion_consultada?: string | null; localizador?: string; lugar?: string; parte?: string; cuestion?: number; articulo?: number; url_doi?: string; texto_literal?: string; contexto?: string; estado_cotejo: string; via_secundaria?: string};
const q = (x: unknown) => `"${String(x ?? '').replace(/"/g, '""')}"`;
let csv = 'id,autor,obra,edicion,localizador,url,original_breve,traduccion,contexto,grado_comprobacion,uso_en_video,minuto\n';
for (const f of fuentes.sources as Src[]) {
  const seg = segs.find((s) => (s.visual as {ref?: string}).ref === f.id);
  const vis = seg?.visual as {traduccion?: string} | undefined;
  const loc = f.localizador ?? (f.parte ? `${f.parte}, q. ${f.cuestion}, a. ${f.articulo}, ${f.lugar}` : '');
  csv += [f.id, f.autor, f.obra, f.edicion_consultada ?? (f.via_secundaria ? `vía ${f.via_secundaria}` : 'no consultada'), loc, f.url_doi ?? '', (f.texto_literal ?? '').slice(0, 240), vis?.traduccion ?? '', f.contexto ?? '', f.estado_cotejo, seg ? desc(seg) : 'nota / bibliografía', (usos[f.id] ?? []).join(' ')].map(q).join(',') + '\n';
}
fs.writeFileSync('entrega/02_fuentes.csv', csv);

// subtítulos y textos para la voz
const s1 = srt(segs);
fs.writeFileSync('script/subtitles.srt', s1);
fs.writeFileSync('script/subtitles_vertical.srt', srt(VERTICAL.map(comoSegmento)));
fs.writeFileSync('script/chapters.json', JSON.stringify({textos_extra: VERTICAL.map((s) => ({id: s.id, narracion: s.narracion}))}, null, 2));
console.log(`Exportado: ${segs.length} segmentos · ${(total / FPS / 60).toFixed(1)} min · ${s1.split('\n\n').length} subtítulos`);
