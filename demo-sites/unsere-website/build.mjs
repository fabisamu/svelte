// Baut eine einzige, eigenständige dist/index.html (3D-Engine, Schriften und Bilder eingebettet).
// Aufruf: NODE_PATH=<pfad zu node_modules> node build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { head, body } from './src/seite.js';

const here = dirname(fileURLToPath(import.meta.url));
const nodePaths = [join(here, 'node_modules'), ...(process.env.NODE_PATH || '').split(':').filter(Boolean)];
const req = createRequire(join(here, 'x.js'));
const { build } = req(req.resolve('esbuild', { paths: nodePaths }));
const font = (name, weight) => `@font-face{font-family:'${name}';font-style:normal;font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${readFileSync(req.resolve(`@fontsource-variable/${name.toLowerCase()}/files/${name.toLowerCase()}-latin-wght-normal.woff2`, { paths: nodePaths })).toString('base64')}) format('woff2')}`;
const bild = (f) => 'data:image/webp;base64,' + readFileSync(join(here, 'assets', f)).toString('base64');

const js = await build({ entryPoints: [join(here, 'src/main.js')], bundle: true, minify: true, format: 'iife', target: ['es2020', 'safari15'], write: false, nodePaths, legalComments: 'none' });
const css = await build({ entryPoints: [join(here, 'src/style.css')], minify: true, write: false, target: ['safari15'] });
const teile = {
  '%%HEAD%%': head(), '%%BODY%%': body(), '/*FONTS*/': font('Gabarito', '400 900') + font('Figtree', '300 900'), '/*CSS*/': css.outputFiles[0].text,
  '%%POSTER%%': bild('poster.webp'), '%%PORTRAET0%%': bild('fabian.webp'), '%%PORTRAET1%%': bild('lukas.webp'), '/*JS*/': js.outputFiles[0].text.replace(/<\/script/gi, '<\\/script'),
};
let html = readFileSync(join(here, 'src/index.html'), 'utf8');
for (const [k, v] of Object.entries(teile)) html = html.split(k).join(v);
mkdirSync(join(here, 'dist'), { recursive: true });
writeFileSync(join(here, 'dist/index.html'), html);
console.log(`dist/index.html: ${(html.length / 1024).toFixed(0)} KB`);
