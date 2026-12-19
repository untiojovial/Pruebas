import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/eb-garamond/400.css';
import '@fontsource/eb-garamond/400-italic.css';
import '@fontsource/eb-garamond/600.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import {continueRender, delayRender, staticFile} from 'remotion';

// Espera a que las fuentes estén listas antes de renderizar cada fotograma.
if (typeof document !== 'undefined') {
  const h = delayRender('Cargando fuentes');
  // Amiri (SIL OFL 1.1) para los textos árabes: public/fonts/
  const amiri = [400, 700].map((w) => new FontFace('Amiri', `url(${staticFile(`fonts/amiri-arabic-${w}-normal.woff2`)}) format('woff2')`, {weight: String(w)}));
  amiri.forEach((f) => document.fonts.add(f));
  Promise.all([
    ...amiri.map((f) => f.load()),
    document.fonts.load('600 40px "Cormorant Garamond"'),
    document.fonts.load('500 italic 40px "Cormorant Garamond"'),
    document.fonts.load('400 40px "EB Garamond"'),
    document.fonts.load('italic 400 40px "EB Garamond"'),
    document.fonts.load('600 40px "EB Garamond"'),
    document.fonts.load('400 40px Inter'),
    document.fonts.load('600 40px Inter'),
  ])
    .then(() => continueRender(h))
    .catch(() => continueRender(h));
}
