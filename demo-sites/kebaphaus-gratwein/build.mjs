// Baut eine einzige, eigenständige index.html (3D-Engine, Schriften und Foto eingebettet).
// Aufruf: NODE_PATH=<pfad zu node_modules> node build.mjs
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const here = dirname(fileURLToPath(import.meta.url));
const nodePaths = (process.env.NODE_PATH || '').split(':').filter(Boolean);
const req = createRequire(join(nodePaths[0] || here, 'x.js'));
const fontFile = (pkg, file) => readFileSync(join(dirname(req.resolve(`${pkg}/package.json`)), 'files', file)).toString('base64');

const js = await build({
  entryPoints: [join(here, 'src/main.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020', 'safari15'],
  write: false,
  nodePaths,
  legalComments: 'none',
});
const code = js.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');

const fonts = `@font-face{font-family:'Anton';font-style:normal;font-weight:400;font-display:swap;src:url(data:font/woff2;base64,${fontFile('@fontsource/anton', 'anton-latin-400-normal.woff2')}) format('woff2')}
@font-face{font-family:'InterV';font-style:normal;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,${fontFile('@fontsource-variable/inter', 'inter-latin-wght-normal.woff2')}) format('woff2')}`;

const css = readFileSync(join(here, 'src/style.css'), 'utf8');
const photo = 'data:image/jpeg;base64,' + readFileSync(join(here, 'assets/laden.jpg')).toString('base64');
let html = readFileSync(join(here, 'src/index.html'), 'utf8');
html = html.replace('/*FONTS*/', () => fonts).replace('/*CSS*/', () => css).replace('%%PHOTO%%', () => photo).replace('/*JS*/', () => code);

mkdirSync(join(here, 'dist'), { recursive: true });
writeFileSync(join(here, 'dist/index.html'), html);
console.log(`dist/index.html: ${(html.length / 1024).toFixed(0)} KB (JS ${(code.length / 1024).toFixed(0)} KB)`);
