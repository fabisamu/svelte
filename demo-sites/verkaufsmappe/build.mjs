// Baut Verkaufsmappe.html und Visitenkarten.html (Schriften und QR-Bibliothek eingebettet)
// und erzeugt daraus die PDFs im Ordner pdf/.
// Aufruf: NODE_PATH=<pfad zu node_modules> node build.mjs        (nur HTML: node build.mjs --nopdf)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const here = dirname(fileURLToPath(import.meta.url));
const nodePaths = (process.env.NODE_PATH || '').split(':').filter(Boolean);
const req = createRequire(join(nodePaths[0] || here, 'x.js'));
const pkgDir = (pkg) => dirname(req.resolve(`${pkg}/package.json`));
const font = (pkg, file) => readFileSync(join(pkgDir(pkg), 'files', file)).toString('base64');

const fonts = `@font-face{font-family:'Anton';font-style:normal;font-weight:400;src:url(data:font/woff2;base64,${font('@fontsource/anton', 'anton-latin-400-normal.woff2')}) format('woff2')}
${[400, 500, 600, 700, 800].map((w) => `@font-face{font-family:'InterV';font-style:normal;font-weight:${w};src:url(data:font/woff2;base64,${font('@fontsource/inter', `inter-latin-${w}-normal.woff2`)}) format('woff2')}`).join('\n')}
@font-face{font-family:'InterV';font-style:italic;font-weight:400;src:url(data:font/woff2;base64,${font('@fontsource/inter', 'inter-latin-400-italic.woff2')}) format('woff2')}`;
// Statische Schnitte (keine variable Schrift), damit die PDFs echte TrueType-Schriften enthalten statt Type 3.
const qrLib = readFileSync(join(pkgDir('qrcode-generator'), 'qrcode.js'), 'utf8').replace(/<\/script/gi, '<\\/script');

const out = {};
for (const [src, dst] of [['mappe.html', 'Verkaufsmappe.html'], ['visitenkarten.html', 'Visitenkarten.html']]) {
  const html = readFileSync(join(here, 'src', src), 'utf8')
    .replace('/*FONTS*/', () => fonts)
    .replace('/*QR*/', () => qrLib);
  writeFileSync(join(here, dst), html);
  out[dst] = pathToFileURL(join(here, dst)).href;
  console.log(`${dst}: ${(html.length / 1024).toFixed(0)} KB`);
}

if (!process.argv.includes('--nopdf')) {
  let pw;
  for (const base of [join(here, 'x.js'), ...nodePaths.map((p) => join(p, 'x.js'))]) { try { pw = createRequire(base)('playwright'); break; } catch (e) {} }
  if (!pw) pw = req('playwright');
  const { chromium } = pw;
  const browser = await chromium.launch();
  const page = await browser.newPage();
  mkdirSync(join(here, 'pdf'), { recursive: true });
  const jobs = [
    ['Verkaufsmappe_komplett.pdf', out['Verkaufsmappe.html'] + '?render'],
    ['1_Fuer_euch_intern.pdf', out['Verkaufsmappe.html'] + '?render&teil=A'],
    ['2_Zum_Herzeigen.pdf', out['Verkaufsmappe.html'] + '?render&teil=B'],
    ['3_Formulare.pdf', out['Verkaufsmappe.html'] + '?render&teil=C'],
    ['Visitenkarten_Vorschau_A4.pdf', out['Visitenkarten.html'] + '?mode=a4'],
    ['Visitenkarten_Vorschau_Druckerei.pdf', out['Visitenkarten.html'] + '?mode=druck'],
  ];
  for (const [name, url] of jobs) {
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await page.emulateMedia({ media: 'print' });
    const bad = await page.evaluate(() =>
      [...document.querySelectorAll('.sheet')]
        .filter((s) => s.scrollHeight > s.clientHeight + 1 || s.scrollWidth > s.clientWidth + 1)
        .map((s) => (s.querySelector('.tab b') || {}).textContent || 'Deckblatt'));
    if (bad.length) console.warn(`  WARNUNG ${name}: Inhalt zu lang auf ${bad.join(', ')}`);
    await page.pdf({ path: join(here, 'pdf', name), preferCSSPageSize: true, printBackground: true });
    console.log(`pdf/${name}`);
  }
  await browser.close();
}
