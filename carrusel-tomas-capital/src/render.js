// Renderiza el HTML maestro: un PNG por diapositiva y el PDF del carrusel.
// Uso: node render.js   (requiere playwright con Chromium)
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const HTML = path.join(__dirname, 'carrusel.html');
const OUT_PNG = path.join(ROOT, 'laminas');
const OUT_PDF = path.join(ROOT, 'carrusel-tomas-capital.pdf');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + HTML);
  await page.evaluate(() => document.fonts.ready);

  // Control de desbordes: nada debe salir de la zona segura de TikTok (x 80–930, y 214–1482)
  const problems = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('section.slide').forEach((s) => {
      const sr = s.getBoundingClientRect();
      const f = s.querySelector('.frame');
      if (f.scrollHeight > f.clientHeight + 1) out.push(`${s.id}: el marco desborda ${f.scrollHeight - f.clientHeight}px`);
      f.querySelectorAll('*').forEach((e) => {
        const r = e.getBoundingClientRect();
        if (r.right - sr.left > 931 || r.bottom - sr.top > 1483)
          out.push(`${s.id}: «${(e.textContent || '').trim().slice(0, 40)}» termina en x=${(r.right - sr.left).toFixed(0)} y=${(r.bottom - sr.top).toFixed(0)}`);
      });
      // hueco libre sobre la línea de referencia
      const ref = f.querySelector('.ref'), prev = ref && ref.previousElementSibling;
      if (prev) out.push(`${s.id}: hueco libre ${(ref.getBoundingClientRect().top - prev.getBoundingClientRect().bottom).toFixed(0)}px`);
    });
    return out;
  });
  console.log(problems.join('\n'));

  fs.mkdirSync(OUT_PNG, { recursive: true });
  const ids = await page.$$eval('section.slide', (els) => els.map((e) => e.id));
  for (let i = 0; i < ids.length; i++) {
    const el = await page.$('#' + ids[i]);
    await el.screenshot({ path: path.join(OUT_PNG, String(i + 1).padStart(2, '0') + '.png') });
  }

  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: OUT_PDF, width: '1080px', height: '1920px', printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log('PNG:', ids.length, '· PDF:', path.basename(OUT_PDF));
})();
