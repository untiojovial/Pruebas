// Renderiza fotogramas de control de las escenas indicadas (bundle único).
// Uso: node scripts/render_stills.mjs [fraccion=0.8] [ids...]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';

const [, , frac = '0.8', ...ids] = process.argv;
const browserExecutable = process.env.REMOTION_CHROMIUM || undefined;
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
fs.mkdirSync('output/stills', {recursive: true});
for (const id of ids) {
  const composition = await selectComposition({serveUrl, id, browserExecutable});
  const frame = Math.min(composition.durationInFrames - 1, Math.floor(composition.durationInFrames * Number(frac)));
  const output = `output/stills/${id}.png`;
  await renderStill({composition, serveUrl, output, frame, browserExecutable, scale: 0.5});
  console.log('✓', output, 'frame', frame);
}
