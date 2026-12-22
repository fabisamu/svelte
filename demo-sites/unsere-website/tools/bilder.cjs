// Rendert das Vorschaubild und die beiden Figuren aus der 3D-Szene (nur nötig, wenn sich das Modell ändert).
// Aufruf: NODE_PATH=<pfad zu node_modules, mit playwright> node tools/bilder.cjs
const { chromium } = require('playwright'), { buildSync } = require('esbuild'), fs = require('fs'), path = require('path');
const src = path.join(__dirname, '../src'), out = path.join(__dirname, '../assets'), nodePaths = (process.env.NODE_PATH || '').split(':');
const js = buildSync({ stdin: { contents: "import {createScene,POSE} from './scene.js'; window.mk=createScene; window.POSE=POSE;", resolveDir: src }, bundle: true, format: 'iife', write: false, nodePaths }).outputFiles[0].text;
const f = (n) => fs.readFileSync(require.resolve(`@fontsource-variable/${n}/files/${n}-latin-wght-normal.woff2`)).toString('base64');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage();
  await p.setContent(`<style>${[['Gabarito', 'gabarito'], ['Figtree', 'figtree']].map(([a, n]) => `@font-face{font-family:${a};font-weight:300 900;src:url(data:font/woff2;base64,${f(n)})}`).join('')}</style><canvas id=c></canvas>`);
  await p.addScriptTag({ content: js });
  const r = await p.evaluate(async () => {
    await Promise.all(['800 40px Gabarito', '700 40px Figtree', '400 40px Figtree'].map((x) => document.fonts.load(x)));
    const c = document.getElementById('c'), s = mk(c, { still: true, dpr: 1 }), w = 1600, h = 1218; const portraets = [0, 1].map((i) => s.portraet(i).toDataURL('image/webp', .86));
    s.setLokal({ name: '', typ: 'cafe' }); s.resize(w, h); s.setFeatures(['phone', 'domain']); for (let i = 0; i < 3; i++) s.step(.016, 4); s.wolken(false);
    // 40 % Rand (gleicht .poster{transform:scale(1.4)} aus) und weich auslaufende Kanten, damit nichts hart abgeschnitten ist
    s.view(POSE.hero, { x: w / 2, y: h / 2, w: w / 1.4, h: h / 1.4 }); s.render(); const o = document.createElement('canvas'); o.width = w; o.height = h; const g = o.getContext('2d'); g.drawImage(c, 0, 0, w, h); g.globalCompositeOperation = 'destination-in';
    for (const [x, y] of [[w, 0], [0, h]]) { const v = g.createLinearGradient(0, 0, x, y); v.addColorStop(0, 'transparent'); v.addColorStop(.035, '#000'); v.addColorStop(.965, '#000'); v.addColorStop(1, 'transparent'); g.fillStyle = v; g.fillRect(0, 0, w, h); }
    return [o.toDataURL('image/webp', .8), ...portraets];
  });
  ['poster', 'fabian', 'lukas'].forEach((n, i) => fs.writeFileSync(path.join(out, n + '.webp'), Buffer.from(r[i].split(',')[1], 'base64'))); await b.close();
})();
