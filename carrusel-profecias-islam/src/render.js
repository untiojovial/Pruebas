// Renderiza el HTML maestro: PNG por lámina, PDF del carrusel y medidas para el PPTX.
// Uso: node render.js   (requiere playwright con Chromium)
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const HTML = path.join(__dirname, 'carrusel.html');
const OUT_PNG = path.join(ROOT, 'laminas');
const OUT_PDF = path.join(ROOT, 'carrusel-profecias-islam.pdf');
const OUT_JSON = path.join(__dirname, 'layout.json');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + HTML);
  await page.evaluate(() => document.fonts.ready);

  // Control de desbordes: nada debe salir de la zona segura (x 80–930, y 214–1482)
  const problems = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('section.slide').forEach((s) => {
      const sr = s.getBoundingClientRect();
      s.querySelectorAll('.tb,.shp').forEach((e) => {
        const r = e.getBoundingClientRect();
        const x2 = r.right - sr.left, y2 = r.bottom - sr.top;
        if (x2 > 931 || y2 > 1483) out.push(`${s.id}: ${e.className} «${(e.textContent || '').trim().slice(0, 40)}» termina en x=${x2.toFixed(0)} y=${y2.toFixed(0)}`);
      });
      const f = s.querySelector('.frame');
      if (f && f.scrollHeight > f.clientHeight + 1) out.push(`${s.id}: el marco desborda ${f.scrollHeight - f.clientHeight}px`);
      // El PPTX coloca antetítulo y título en marcadores fijos: el antetítulo ha de caber en una línea
      // y el título, en dos como máximo.
      const k = s.querySelector('.kicker'), t = s.querySelector('.title');
      const lines = (e) => e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight);
      if (k && lines(k) > 1.5) out.push(`${s.id}: el antetítulo ocupa ${lines(k).toFixed(1)} líneas`);
      if (t && lines(t) > 2.5) out.push(`${s.id}: el título ocupa ${lines(t).toFixed(1)} líneas`);
    });
    return out;
  });
  console.log(problems.length ? 'DESBORDES:\n' + problems.join('\n') : 'Sin desbordes.');

  fs.mkdirSync(OUT_PNG, { recursive: true });
  const ids = await page.$$eval('section.slide', (els) => els.map((e) => e.id));
  for (let i = 0; i < ids.length; i++) {
    const el = await page.$('#' + ids[i]);
    await el.screenshot({ path: path.join(OUT_PNG, String(i + 1).padStart(2, '0') + '.png') });
  }

  // Medidas de cada bloque para reconstruir el PPTX editable
  const layout = await page.evaluate(() => {
    const px = (v) => parseFloat(v) || 0;
    const hex = (c) => {
      const m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (!m) return null;
      if (m[4] !== undefined && parseFloat(m[4]) === 0) return null;
      return [m[1], m[2], m[3]].map((n) => (+n).toString(16).padStart(2, '0')).join('').toUpperCase();
    };
    return [...document.querySelectorAll('section.slide')].map((s) => {
      const sr = s.getBoundingClientRect();
      const box = (e) => {
        const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
        return { x: r.left - sr.left, y: r.top - sr.top, w: r.width, h: r.height,
          pl: px(cs.paddingLeft) + px(cs.borderLeftWidth), pr: px(cs.paddingRight) + px(cs.borderRightWidth),
          pt: px(cs.paddingTop) + px(cs.borderTopWidth), pb: px(cs.paddingBottom) + px(cs.borderBottomWidth) };
      };
      const shapes = [...s.querySelectorAll('.shp')].map((e) => {
        const cs = getComputedStyle(e), b = box(e);
        return { cls: e.className, x: b.x, y: b.y, w: b.w, h: b.h, fill: hex(cs.backgroundColor),
          line: px(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none' ? hex(cs.borderTopColor) : null,
          lw: px(cs.borderTopWidth), radius: px(cs.borderTopLeftRadius), round: cs.borderTopLeftRadius === '50%' || e.classList.contains('dot') };
      });
      const lines = [];
      s.querySelectorAll('.row,.app,.syl .r').forEach((e) => {
        const cs = getComputedStyle(e), b = box(e);
        if (px(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none' && !e.classList.contains('shp'))
          lines.push({ x: b.x, y: b.y, w: b.w, color: hex(cs.borderTopColor), wt: px(cs.borderTopWidth) });
        if (px(cs.borderBottomWidth) > 0 && cs.borderBottomStyle !== 'none' && !e.classList.contains('shp'))
          lines.push({ x: b.x, y: b.y + b.h, w: b.w, color: hex(cs.borderBottomColor), wt: px(cs.borderBottomWidth) });
      });
      const texts = [...s.querySelectorAll('.tb')].map((e) => {
        const b = box(e), cs = getComputedStyle(e);
        const runs = [];
        const walk = (n) => {
          if (n.nodeType === 3) {
            const p = n.parentElement, ps = getComputedStyle(p);
            // conserva los espacios de no separación y convierte en ellos los de los tramos «nowrap»
            let t = n.nodeValue.replace(/[ \t\n\r\f]+/g, ' ');
            if (ps.whiteSpace === 'nowrap') t = t.replace(/ /g, '\u00a0');
            if (ps.textTransform === 'uppercase') t = t.toUpperCase();
            if (t) runs.push({ t, font: ps.fontFamily.split(',')[0].replace(/["']/g, '').trim(), size: px(ps.fontSize),
              bold: (parseInt(ps.fontWeight) || 400) >= 600, italic: ps.fontStyle === 'italic', color: hex(ps.color),
              ls: ps.letterSpacing === 'normal' ? 0 : px(ps.letterSpacing) });
          } else if (n.nodeName === 'BR') runs.push({ br: true });
          else n.childNodes.forEach(walk);
        };
        e.childNodes.forEach(walk);
        // recorta espacios en los extremos y alrededor de los saltos
        for (let i = 0; i < runs.length; i++) {
          if (runs[i].br) continue;
          if (i === 0 || runs[i - 1].br) runs[i].t = runs[i].t.replace(/^ +/, '');
          if (i === runs.length - 1 || runs[i + 1].br) runs[i].t = runs[i].t.replace(/ +$/, '');
        }
        return { cls: e.className, x: b.x + b.pl, y: b.y + b.pt, w: b.w - b.pl - b.pr, h: b.h - b.pt - b.pb,
          align: cs.textAlign === 'center' ? 'center' : cs.textAlign === 'right' ? 'right' : 'left',
          rtl: cs.direction === 'rtl', lh: px(cs.lineHeight), runs: runs.filter((r) => r.br || r.t) };
      });
      // Notas del orador y secciones del PPTX: atributos data-notes y data-section de cada lámina
      return { id: s.id, section: s.dataset.section || null, notes: s.dataset.notes || '', shapes, lines, texts };
    });
  });
  fs.writeFileSync(OUT_JSON, JSON.stringify(layout, null, 1));

  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: OUT_PDF, width: '1080px', height: '1920px', printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log('PNG:', ids.length, '· PDF:', path.basename(OUT_PDF), '· layout.json');
})();
