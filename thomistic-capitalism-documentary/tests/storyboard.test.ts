// Pruebas del guion y de los formatos: npx tsx --test tests/storyboard.test.ts
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CAPITULOS, duracionFrames, framesTotal, FPS} from '../src/data/storyboard';
import {VERTICAL} from '../src/data/vertical';
import {FRAGMENTOS} from '../src/data/fragmentos';
import {bloquesSubtitulo} from '../src/components/Subtitles';
import claims from '../research/claims.json';
import fuentes from '../research/sources.json';

const segs = CAPITULOS.flatMap((c) => c.segmentos);
const porId = new Map(segs.map((s) => [s.id, s]));
const dur = (ids: string[], extra = 0) => ids.reduce((a, id) => a + duracionFrames(porId.get(id)!), extra) / FPS;

test('ids de segmento únicos', () => {
  assert.equal(new Set(segs.map((s) => s.id)).size, segs.length);
});

test('duración principal entre 25 y 45 minutos', () => {
  const min = framesTotal() / FPS / 60;
  assert.ok(min >= 25 && min <= 45, `duración ${min.toFixed(1)} min`);
});

test('versión vertical entre 3 y 5 minutos', () => {
  const s = VERTICAL.segmentos.reduce((a, x) => a + duracionFrames(x), 0) / FPS;
  assert.ok(s >= 180 && s <= 300, `vertical ${s.toFixed(0)} s`);
});

test('entre 8 y 12 fragmentos de 45-90 s', () => {
  assert.ok(FRAGMENTOS.length >= 8 && FRAGMENTOS.length <= 12);
  for (const f of FRAGMENTOS) {
    for (const id of f.segmentos) assert.ok(porId.has(id), `${f.id}: ${id}`);
    const gancho = duracionFrames({id: 'x', narracion: f.gancho, visual: {k: 'titulo'}}) / FPS;
    const s = dur(f.segmentos) + gancho;
    assert.ok(s >= 45 && s <= 90, `${f.id}: ${s.toFixed(0)} s`);
  }
});

test('todo claim referenciado existe y toda cita en pantalla tiene fuente', () => {
  const ids = new Set((claims.claims as {id: string}[]).map((c) => c.id));
  const fids = new Set((fuentes.sources as {id: string}[]).map((f) => f.id));
  for (const s of [...segs, ...VERTICAL.segmentos]) {
    for (const c of s.claims ?? []) assert.ok(ids.has(c), `${s.id}: ${c}`);
    const v = s.visual as {ref?: string};
    if (v.ref) assert.ok(fids.has(v.ref), `${s.id}: ref ${v.ref}`);
  }
});

test('ninguna fuente no verificada se muestra como cita', () => {
  const nv = new Set((fuentes.sources as {id: string; estado_cotejo: string}[]).filter((f) => f.estado_cotejo === 'no-verificada').map((f) => f.id));
  for (const s of segs) {
    const v = s.visual as {ref?: string};
    assert.ok(!v.ref || !nv.has(v.ref), `${s.id} muestra ${v.ref}`);
  }
});

test('el capítulo sobre F. J. Delgado no se monta sin fuentes', () => {
  const texto = segs.map((s) => s.narracion).join(' ');
  assert.ok(!/Delgado/.test(texto), 'el montaje no debe atribuir nada al P. Delgado mientras no haya fuentes');
});

test('subtítulos legibles (≤ 90 caracteres por bloque)', () => {
  for (const s of segs) for (const b of bloquesSubtitulo(s.narracion)) assert.ok(b.length <= 90, `${s.id}: «${b}»`);
});
