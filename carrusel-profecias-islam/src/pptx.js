// Reconstruye el original editable (PPTX) a partir de las medidas del HTML maestro.
// Uso:  node render.js   (genera layout.json)
//       NODE_PATH=<node_modules con pptxgenjs@4> node pptx.js
// Opcional: APPLY_THEME=<ruta a apply_theme.js> para escribir los colores del tema con ese
// script; si no se indica, se escriben aquí mismo.
const path = require('path');
const fs = require('fs');
const pptxgen = require('pptxgenjs');
const JSZip = require(require.resolve('jszip', { paths: [require.resolve('pptxgenjs')] }));

const ROOT = path.resolve(__dirname, '..');
const LAYOUT = JSON.parse(fs.readFileSync(path.join(__dirname, 'layout.json'), 'utf8'));
const OUT = path.join(ROOT, 'carrusel-profecias-islam.pptx');

// 1080 × 1920 px  →  6,75 × 12 in  (160 px por pulgada; 1 px = 0,45 pt)
const PPI = 160;
const inch = (v) => Math.round((v / PPI) * 10000) / 10000;
const pt = (v) => Math.round(v * (72 / PPI) * 100) / 100;

const THEME = {
  name: 'Edición crítica',
  headFontFace: 'EB Garamond',
  bodyFontFace: 'Source Serif 4',
  colors: {
    dk1: '1E1915', lt1: 'F3ECDF', dk2: '5A4F44', lt2: 'EAE1D1',
    accent1: '7A1C2A', accent2: 'C9BCA8', accent3: '8C7B69', accent4: 'A99A86',
    accent5: '3B322B', accent6: 'B04A57', hlink: '7A1C2A', folHlink: '5A4F44',
  },
};

const pres = new pptxgen();
const C = pres.SchemeColor;
const SCHEME = {
  '1E1915': C.text1, F3ECDF: C.background1, '5A4F44': C.text2,
  EAE1D1: C.background2, '7A1C2A': C.accent1, C9BCA8: C.accent2,
};
const col = (hex) => {
  if (!hex) return undefined;
  if (!SCHEME[hex]) throw new Error('Color fuera del tema: ' + hex);
  return SCHEME[hex];
};

pres.defineLayout({ name: 'VERTICAL_9x16', width: 6.75, height: 12 });
pres.layout = 'VERTICAL_9x16';
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = 'Las profecías del islam: por qué un acierto no demuestra que el Corán venga de Dios';
pres.subject = 'Carrusel de diez láminas: lógica de la predicción, Muslim 8a y Corán 30:2–4';
pres.author = 'Carrusel editorial';

// Fuentes por papel tipográfico: las dos del tema y el naskh para el árabe.
const FONT = { 'EB Garamond': '+mj-lt', 'Source Serif 4': '+mn-lt', 'Noto Naskh Arabic': 'Noto Naskh Arabic' };
const isGreek = (s) => /[Ͱ-Ͽἀ-῿]/.test(s);

// ---------- Plantillas (diseños) ----------
const s1 = LAYOUT[0], s2 = LAYOUT[1];
const has = (t, c) => t.cls.split(/\s+/).includes(c);
const find = (s, c) => s.texts.find((t) => has(t, c));
const coverTitle = find(s1, 'cover-title');
const coverKick = find(s1, 'kicker');
const title2 = find(s2, 'title');
const kick2 = find(s2, 'kicker');
const rhL = find(s2, 'rh-l');

const ph = (name, type, box, o, prompt) => ({
  placeholder: {
    options: Object.assign({ name, type, x: inch(box.x), y: inch(box.y), w: inch(box.w), h: inch(box.h),
      margin: 0, valign: 'top', paraSpaceBefore: 0.01 }, o),
    text: prompt,
  },
});
const runHead = (o) => Object.assign({ fontFace: '+mn-lt', fontSize: pt(25), color: C.text2, lineSpacing: pt(30) }, o);
const commonHeads = [
  ph('cabecera', 'body', { x: 80, y: rhL.y, w: 600, h: 30 }, runHead({ bold: true, charSpacing: pt(3.5), align: 'left' }), 'CABECERA'),
  ph('folio', 'body', { x: 630, y: rhL.y, w: 300, h: 30 }, runHead({ charSpacing: pt(2), align: 'right' }), `n / ${LAYOUT.length}`),
];
const kickOpts = { fontFace: '+mn-lt', fontSize: pt(25), bold: true, color: C.accent1, charSpacing: pt(3.5), lineSpacing: pt(kick2.lh) };

pres.defineSlideMaster({
  title: 'PORTADA',
  background: { color: C.background1 },
  objects: [
    ...commonHeads,
    ph('antetitulo', 'body', { x: 80, y: coverKick.y, w: 850, h: coverKick.h + 4 }, Object.assign({ align: 'center' }, kickOpts), 'ANTETÍTULO'),
    ph('title', 'title', { x: 80, y: coverTitle.y, w: 850, h: coverTitle.h + 10 },
      { fontFace: '+mj-lt', fontSize: pt(coverTitle.runs.find((r) => !r.br).size), bold: false, color: C.text1, align: 'center', lineSpacing: pt(coverTitle.lh), charSpacing: pt(-1.3) },
      'Título de portada'),
  ],
});
pres.defineSlideMaster({
  title: 'LAMINA',
  background: { color: C.background1 },
  objects: [
    ...commonHeads,
    ph('antetitulo', 'body', { x: 80, y: kick2.y, w: 850, h: kick2.h + 4 }, Object.assign({ align: 'left' }, kickOpts), 'ANTETÍTULO'),
    ph('title', 'title', { x: 80, y: title2.y, w: 850, h: 2 * title2.lh + 6 },
      { fontFace: '+mj-lt', fontSize: pt(title2.runs.find((r) => !r.br).size), bold: true, color: C.text1, align: 'left', lineSpacing: pt(title2.lh), charSpacing: pt(-0.33) },
      'Título de la lámina'),
  ],
});

// ---------- Notas del orador y secciones ----------
// Salen del HTML maestro: atributos data-notes y data-section de cada lámina (render.js los
// copia a layout.json). Cada sección empieza en la lámina que lleva data-section.
if (!LAYOUT[0].section) throw new Error('La primera lámina debe abrir una sección (data-section).');
for (const s of LAYOUT) if (!s.notes) throw new Error(`Lámina ${s.id} sin notas (data-notes).`);

// ---------- Utilidades ----------
const NAMES = [['cover-list', 'Lista de fuentes'], ['cover-sub', 'Subtítulo'], ['cover-q', 'Lema'], ['cover-no', 'Respuesta'],
  ['chal', 'Reto'], ['lq', 'Cita'], ['tx', 'Cita'], ['tg', 'Etiqueta'], ['lbl', 'Etiqueta'],
  ['ar', 'Texto árabe'], ['app', 'Aparato'], ['note', 'Comentario'], ['src', 'Referencia'], ['q', 'Cita'], ['tq', 'Cita'],
  ['num', 'Número'], ['vn', 'Versículo'], ['arr', 'Flecha'], ['idl', 'Identificación'], ['body', 'Texto'], ['big', 'Pregunta final'],
  ['cta', 'Llamada'], ['ver', 'Veredicto'], ['big', 'Rótulo grande'], ['node', 'Nodo'], ['say', 'Réplica'], ['inf', 'Inferencia'], ['cap', 'Pie'], ['syn', 'Síntesis'], ['after', 'Texto'], ['h', 'Rótulo'], ['c', 'Texto'], ['t', 'Texto']];
const nameOf = (t) => { for (const [c, n] of NAMES) if (has(t, c)) return n; return 'Texto'; };

function runsOf(t, { styled }) {
  const out = [];
  let brk = false;
  for (const r of t.runs) {
    if (r.br) { brk = true; continue; }
    const o = { lang: r.font === 'Noto Naskh Arabic' ? 'ar-SA' : isGreek(r.t) ? 'el-GR' : 'es-ES' };
    // pptxgenjs solo escribe rtl="1" en el párrafo si lo lleva el primer fragmento de cada línea
    if (t.rtl) o.rtlMode = true;
    if (styled) {
      Object.assign(o, { fontFace: FONT[r.font], fontSize: pt(r.size), color: col(r.color) });
      if (r.bold) o.bold = true;
      if (r.italic) o.italic = true;
      if (r.ls) o.charSpacing = pt(r.ls);
    }
    if (brk) { o.softBreakBefore = true; brk = false; }
    out.push({ text: r.t, options: o });
  }
  return out;
}

function addTextBlock(slide, t, i) {
  const single = t.h < t.lh * 1.5;
  let { x, w } = t;
  let align = t.align;
  if (has(t, 'arr')) { x -= 20; w += 40; align = 'center'; }
  else if (single && align === 'center') { const cx = x + w / 2; w = Math.max(w, 850); x = cx - w / 2; }
  else if (single && align === 'right') { const extra = Math.max(40, w * 0.25); x -= extra; w += extra; } // holgura a la izquierda
  else if (single && !t.rtl) w = Math.max(w + 40, Math.min(w * 1.25, 930 - x)); // una línea: holgura a la derecha
  else w = w * 1.015; // varias líneas: holgura mínima para que no se parta distinto
  slide.addText(runsOf(t, { styled: true }), {
    x: inch(x), y: inch(t.y), w: inch(w), h: inch(t.h + 2),
    margin: 0, valign: 'top', isTextBox: true, align, lineSpacing: pt(t.lh),
    rtlMode: t.rtl || undefined, objectName: `${nameOf(t)} ${i + 1}`,
  });
}

function addShapeBlock(slide, sh, i) {
  const men = sh.cls.split(/\s+/).includes('men'); // fila tintada del silogismo: solo filete superior
  const lw = sh.line && !men ? sh.lw : 0;
  const x = sh.x + lw / 2, y = sh.y + lw / 2, w = sh.w - lw, h = sh.h - lw;
  const dot = /\bdot\b/.test(sh.cls);
  const r = Math.min(sh.radius, h / 2, w / 2);
  const type = dot ? pres.shapes.OVAL : r > 0.5 ? pres.shapes.ROUNDED_RECTANGLE : pres.shapes.RECTANGLE;
  const o = { x: inch(x), y: inch(y), w: inch(w), h: inch(h), objectName: `Forma ${i + 1}` };
  if (sh.fill) o.fill = { color: col(sh.fill) };
  o.line = lw ? { color: col(sh.line), width: pt(sh.lw) } : { type: 'none' };
  if (type === pres.shapes.ROUNDED_RECTANGLE) o.rectRadius = inch(r);
  slide.addShape(type, o);
  if (men && sh.line) slide.addShape(pres.shapes.LINE, { x: inch(sh.x), y: inch(sh.y + sh.lw / 2), w: inch(sh.w), h: 0,
    line: { color: col(sh.line), width: pt(sh.lw) }, objectName: `Filete ${i + 1}` });
}

// ---------- Láminas ----------
let sectionTitle = null;
LAYOUT.forEach((s, idx) => {
  if (s.section) { pres.addSection({ title: s.section }); sectionTitle = s.section; }
  const slide = pres.addSlide({ masterName: idx === 0 ? 'PORTADA' : 'LAMINA', sectionTitle });

  s.shapes.forEach((sh, i) => addShapeBlock(slide, sh, i));
  s.lines.forEach((ln, i) => slide.addShape(pres.shapes.LINE, {
    x: inch(ln.x), y: inch(ln.y + ln.wt / 2), w: inch(ln.w), h: 0,
    line: { color: col(ln.color), width: pt(ln.wt) }, objectName: `Filete ${s.shapes.length + i + 1}`,
  }));

  s.texts.forEach((t, i) => {
    const role = has(t, 'rh-l') ? 'cabecera' : has(t, 'rh-r') ? 'folio' : has(t, 'kicker') ? 'antetitulo'
      : has(t, 'title') || has(t, 'cover-title') ? 'title' : null;
    if (role) slide.addText(runsOf(t, { styled: false }), { placeholder: role });
    else addTextBlock(slide, t, i);
  });
  slide.addNotes(s.notes);
});

// ---------- Escritura, tema y limpieza del paquete ----------
async function themeColors(file) {
  if (process.env.APPLY_THEME) return require(process.env.APPLY_THEME).applyTheme(file, THEME);
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  const part = 'ppt/theme/theme1.xml';
  const slots = ['dk1', 'lt1', 'dk2', 'lt2', 'accent1', 'accent2', 'accent3', 'accent4', 'accent5', 'accent6', 'hlink', 'folHlink'];
  const scheme = `<a:clrScheme name="${THEME.name}">` + slots.map((k) => `<a:${k}><a:srgbClr val="${THEME.colors[k]}"/></a:${k}>`).join('') + '</a:clrScheme>';
  const xml = (await zip.file(part).async('string')).replace(/<a:clrScheme\b[\s\S]*?<\/a:clrScheme>/, () => scheme);
  zip.file(part, xml);
  fs.writeFileSync(file, await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
}

// pptxgenjs repite <a:pPr> delante de cada fragmento de un párrafo: se deja solo el primero.
// Además se quitan las entradas de carpeta del ZIP.
async function tidy(file) {
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  const out = new JSZip();
  const names = Object.keys(zip.files).filter((n) => !zip.files[n].dir)
    .sort((a, b) => (a === '[Content_Types].xml' ? -1 : b === '[Content_Types].xml' ? 1 : 0));
  for (const n of names) {
    const text = /\.(xml|rels)$/.test(n);
    let data = await zip.file(n).async(text ? 'string' : 'nodebuffer');
    if (text && /^ppt\/(slides|slideLayouts|notesSlides)\//.test(n)) {
      data = data.replace(/<a:p>([\s\S]*?)<\/a:p>/g, (m, inner) => {
        let first = true;
        return '<a:p>' + inner.replace(/<a:pPr\b[^>]*?(?:\/>|>[\s\S]*?<\/a:pPr>)/g, (pp) => (first ? ((first = false), pp) : '')) + '</a:p>';
      }).replace(/<a:ln><\/a:ln>/g, '<a:ln><a:noFill/></a:ln>'); // sin filete explícito
    }
    out.file(n, data, { createFolders: false });
  }
  fs.writeFileSync(file, await out.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE',
    mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' }));
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await themeColors(OUT);
  await tidy(OUT);
  console.log('PPTX:', path.relative(ROOT, OUT));
})();
