// Exporta, desde el guion en TypeScript (fuente única), todos los materiales textuales:
// script/full_script.md, narration.txt, storyboard.json, chapters.json, subtitles.srt,
// output/subtitles.srt, output/subtitles_vertical.srt, output/transcript.md, output/references.md
import fs from 'node:fs';
import {CAPITULOS, CAPITULOS_PENDIENTES, duracionFrames, FPS, palabras, framesTotal} from '../src/data/storyboard';
import {VERTICAL} from '../src/data/vertical';
import {FRAGMENTOS} from '../src/data/fragmentos';
import {tiemposSubtitulo} from '../src/components/Subtitles';
import type {Segmento} from '../src/data/types';
import fuentes from '../research/sources.json';
import claims from '../research/claims.json';

const MARGEN = Math.round(1.1 * FPS);
const tc = (fr: number) => {
  const ms = Math.round((fr / FPS) * 1000);
  const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000), s = Math.floor((ms % 60000) / 1000), r = ms % 1000;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(r).padStart(3, '0')}`;
};
const tcCorto = (fr: number) => tc(fr).slice(0, 8);

const srt = (segs: Segmento[]) => {
  let n = 1, t0 = 0;
  const out: string[] = [];
  for (const s of segs) {
    const d = duracionFrames(s);
    for (const b of tiemposSubtitulo(s.narracion, d - MARGEN)) {
      out.push(`${n++}\n${tc(t0 + b.ini)} --> ${tc(t0 + b.fin)}\n${b.texto}\n`);
    }
    t0 += d;
  }
  return out.join('\n');
};

const describeVisual = (s: Segmento) => {
  const v = s.visual as Record<string, unknown> & {k: string};
  switch (v.k) {
    case 'anim': return `Animación «${v.nombre}»`;
    case 'cita': return `Cita de fuente primaria: ${v.fuente} [${v.ref}]`;
    case 'magisterio': return `Documento magisterial: ${v.documento} [${v.ref}]`;
    case 'capitulo': return `Transición de capítulo ${v.numero}: ${v.titulo}`;
    case 'autor': return `Presentación de autor: ${v.nombre} (${v.fechas})`;
    case 'tabla': return `Tabla: ${v.titulo}`;
    case 'distincion': return `Distinción filosófica: ${v.titulo}`;
    case 'silogismo': return `Silogismo: ${v.titulo}`;
    case 'linea': return `Línea temporal: ${v.titulo}`;
    case 'puntos': return `Rótulos: ${v.titulo}`;
    default: return v.k;
  }
};

const todos = CAPITULOS.flatMap((c) => c.segmentos);
fs.mkdirSync('script', {recursive: true});
fs.mkdirSync('output', {recursive: true});

// full_script.md
let md = `# Antes de Adam Smith\n## Las raíces tomistas y escolásticas del capitalismo\n\n*Guion completo generado desde \`src/data/guion/\`. Duración estimada: ${(framesTotal() / FPS / 60).toFixed(1)} min (sin créditos).*\n\n`;
md += `> Pregunta central: ¿es necesariamente el capitalismo una consecuencia del individualismo filosófico moderno, del protestantismo o del inmanentismo, o existen fundamentos anteriores dentro de la propia tradición intelectual católica?\n\n`;
let t = 0;
for (const c of CAPITULOS) {
  md += `\n---\n\n## ${c.numero === '0' ? 'Apertura' : c.numero === 'Fin' ? 'Conclusión' : `Capítulo ${c.numero}. ${c.titulo}`}${c.estado === 'provisional' ? ' *(provisional)*' : ''}\n\n`;
  for (const s of c.segmentos) {
    md += `**[${tcCorto(t)}] ${s.id}** · _${describeVisual(s)}_${s.claims?.length ? ` · afirmaciones: ${s.claims.join(', ')}` : ''}\n\n${s.narracion}\n\n`;
    t += duracionFrames(s);
  }
}
md += `\n---\n\n## Capítulos no montados\n\n` + CAPITULOS_PENDIENTES.map((p) => `- **${p.numero}. ${p.titulo}** — ${p.motivo}`).join('\n') + '\n';
fs.writeFileSync('script/full_script.md', md);

// narration.txt (texto limpio para locución)
fs.writeFileSync('script/narration.txt', CAPITULOS.map((c) => `### ${c.numero} · ${c.titulo}\n\n` + c.segmentos.map((s) => `[${s.id}]\n${s.narracion}`).join('\n\n')).join('\n\n\n') + '\n');

// storyboard.json y chapters.json
t = 0;
const sb = todos.map((s) => {
  const d = duracionFrames(s);
  const r = {id: s.id, inicio_s: +(t / FPS).toFixed(2), duracion_s: +(d / FPS).toFixed(2), palabras: palabras(s.narracion), narracion: s.narracion, visual: s.visual, claims: s.claims ?? []};
  t += d;
  return r;
});
fs.writeFileSync('script/storyboard.json', JSON.stringify({fps: FPS, resolucion: '1920x1080', segmentos: sb}, null, 2));
t = 0;
fs.writeFileSync('script/chapters.json', JSON.stringify({
  montados: CAPITULOS.map((c) => {
    const d = c.segmentos.reduce((a, s) => a + duracionFrames(s), 0);
    const r = {numero: c.numero, id: c.id, titulo: c.titulo, estado: c.estado ?? 'completo', inicio: tcCorto(t), duracion_s: +(d / FPS).toFixed(1), segmentos: c.segmentos.map((s) => s.id)};
    t += d;
    return r;
  }),
  no_montados: CAPITULOS_PENDIENTES,
  vertical: {titulo: VERTICAL.titulo, duracion_s: +(VERTICAL.segmentos.reduce((a, s) => a + duracionFrames(s), 0) / FPS).toFixed(1)},
  fragmentos: FRAGMENTOS.map((f) => f.id),
  // textos que se locutan fuera del montaje principal
  textos_extra: [
    ...VERTICAL.segmentos.map((s) => ({id: s.id, narracion: s.narracion})),
    ...FRAGMENTOS.map((f) => ({id: `${f.id}-gancho`, narracion: f.gancho})),
  ],
}, null, 2));

// subtítulos
const s1 = srt(todos);
fs.writeFileSync('script/subtitles.srt', s1);
fs.writeFileSync('output/subtitles.srt', s1);
fs.writeFileSync('output/subtitles_vertical.srt', srt(VERTICAL.segmentos));

// transcript.md (para publicación: capítulos con marcas de tiempo, estilo YouTube)
t = 0;
let tr = `# Antes de Adam Smith — Transcripción\n\n## Capítulos\n\n`;
for (const c of CAPITULOS) {
  tr += `${tcCorto(t).replace(/^00:/, '')} ${c.numero === '0' ? 'Apertura' : c.numero === 'Fin' ? 'Conclusión' : `${c.numero}. ${c.titulo}`}\n`;
  t += c.segmentos.reduce((a, s) => a + duracionFrames(s), 0);
}
tr += `\n## Texto\n\n` + CAPITULOS.map((c) => `### ${c.titulo}\n\n` + c.segmentos.map((s) => s.narracion).join('\n\n')).join('\n\n');
fs.writeFileSync('output/transcript.md', tr + '\n');

// references.md
type F = {id: string; autor: string; obra: string; anio_original?: string; estado_cotejo: string; url_doi?: string; via_secundaria?: string};
const lista = fuentes.sources as F[];
const est = {verificada: 'verificada', pendiente: 'pendiente de cotejo', secundaria: 'vía fuente secundaria', 'no-verificada': 'NO verificada (no se usa como cita)'} as Record<string, string>;
let ref = `# Referencias\n\nEstado de cotejo a ${fuentes._meta.fecha}. Ver \`research/fact_check.md\`.\n\n| Id | Autor | Obra | Año | Estado |\n|---|---|---|---|---|\n`;
ref += lista.map((f) => `| ${f.id} | ${f.autor} | *${f.obra}*${f.url_doi ? ` ([enlace](${f.url_doi}))` : ''} | ${f.anio_original ?? ''} | ${est[f.estado_cotejo]}${f.via_secundaria ? ` — vía: ${f.via_secundaria}` : ''} |`).join('\n');
ref += `\n\n${(claims.claims as unknown[]).length} afirmaciones registradas en research/claims.json.\n`;
fs.writeFileSync('output/references.md', ref);

console.log(`Exportado: ${todos.length} segmentos · ${(framesTotal() / FPS / 60).toFixed(1)} min · ${s1.split('\n\n').length} subtítulos`);
