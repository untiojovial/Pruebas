// Renderiza src/dossier.html a dossier-jadir.pdf (A4) con Chromium/Playwright.
// Uso: node src/render.js
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const root = path.resolve(__dirname, '..');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(root, 'src', 'dossier.html'), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const faces = await page.evaluate(() =>
    [...document.fonts].map(f => `${f.family} ${f.weight} ${f.style}: ${f.status}`));
  const bad = faces.filter(f => !f.endsWith('loaded'));
  if (bad.length) console.warn('Fuentes sin cargar:', bad);

  const foot = `<div style="width:100%;font-family:serif;font-size:7.5pt;color:#6b6457;padding:0 18mm;display:flex;justify-content:space-between">
    <span>El muchacho que mató al-Jaḍir · Corán 18:74–82</span>
    <span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;
  await page.pdf({
    path: path.join(root, 'dossier-jadir.pdf'),
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate: foot,
  });
  await browser.close();
  console.log('PDF escrito');
})();
