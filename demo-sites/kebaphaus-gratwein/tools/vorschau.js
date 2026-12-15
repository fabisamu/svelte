// Rendert das Vorschau-Video Bild für Bild (deterministisch, über den Aufnahme-Modus ?capture=1 der Seite).
// Benötigt: playwright (mit Chromium) und ffmpeg. Zuerst `node build.mjs`, dann z. B.:
//   Handy:   node tools/vorschau.js 390 844 2 30 /tmp/frames-handy
//   Desktop: node tools/vorschau.js 1440 900 1 30 /tmp/frames-desktop
//   ffmpeg -framerate 30 -i /tmp/frames-handy/%05d.jpg -c:v libx264 -crf 22 -pix_fmt yuv420p -movflags +faststart vorschau/kebaphaus-gratwein-vorschau.mp4
// Optional: <startFrame> <endFrame> <Schrittweite>, um auf mehrere Prozesse aufzuteilen.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const PAGE = 'file://' + path.resolve(__dirname, '../dist/index.html') + '?capture=1';

const [W, H, DSF, FPS] = process.argv.slice(2, 6).map(Number);
const OUT = process.argv[6];
const START = Number(process.argv[7] || 0);
const ENDARG = process.argv[8];
const STEP = Number(process.argv[9] || 1);

// Zeitachse: [Sekunde, Position]
const KEYS = [
  [0, (P) => 0],
  [1.0, (P) => 0],
  [3.2, (P) => P.hero(0.2)],
  [5.4, (P) => P.hero(0.42)],
  [7.2, (P) => P.hero(0.6)],
  [8.6, (P) => P.hero(0.74)],
  [10.4, (P) => P.hero(1)],
  [16.4, (P) => P.hero(1)],
  [18.2, (P) => P.hours(0)],
  [20.8, (P) => P.hours(1)],
  [21.3, (P) => P.hours(1)],
  [23.6, (P) => P.call(0.55)],
  [25.0, (P) => P.call(1)],
  [26.6, (P) => P.menu(0.02)],
  [28.6, (P) => P.menu(0.02)],
  [29.8, (P) => P.menu(0.45)],
  [31.4, (P) => P.favs(0)],
  [34.4, (P) => P.favs(1)],
  [35.8, (P) => P.visit(-0.06)],
  [37.2, (P) => P.visit(-0.06)],
  [38.8, (P) => P.cta(-0.03)],
  [40.6, (P) => P.cta(-0.03)],
];
const TAPS = [
  { t: 11.4, sel: '.oc-opt[data-v="k2"]', group: 'order', v: 'k2' },
  { t: 12.8, sel: '.oc-opt[data-v="k3"]', group: 'order', v: 'k3' },
  { t: 14.2, sel: '.oc-opt[data-v="k4"]', group: 'order', v: 'k4' },
  { t: 15.7, sel: '.oc-opt[data-v="k1"]', group: 'order', v: 'k1' },
  { t: 27.4, sel: '.tab[data-id="burger"]', group: 'tab', v: 'burger' },
];
const DUR = KEYS[KEYS.length - 1][0];
const TOTAL = Math.round(DUR * FPS);
const END = Math.min(TOTAL, ENDARG ? Number(ENDARG) : TOTAL);

// Monotone kubische Interpolation (Fritsch-Carlson): weich, ohne Überschwingen, Halte-Phasen bleiben exakt
function pchip(xs, ys, x) {
  const n = xs.length;
  if (x <= xs[0]) return ys[0];
  if (x >= xs[n - 1]) return ys[n - 1];
  const h = [], d = [];
  for (let i = 0; i < n - 1; i++) {
    h[i] = xs[i + 1] - xs[i];
    d[i] = (ys[i + 1] - ys[i]) / h[i];
  }
  const m = new Array(n).fill(0);
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] > 0) {
      const w1 = 2 * h[i] + h[i - 1];
      const w2 = h[i] + 2 * h[i - 1];
      m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
    }
  }
  let i = 0;
  while (x > xs[i + 1]) i++;
  const t = (x - xs[i]) / h[i];
  const t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h[i] * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h[i] * m[i + 1];
}

function stateAt(t) {
  let order = 'k1', tab = 'kebap', tap = null;
  for (const e of TAPS) {
    if (e.t <= t) e.group === 'order' ? (order = e.v) : (tab = e.v);
    const dd = t - e.t;
    if (dd > -0.35 && dd < 0.55) tap = { sel: e.sel, d: dd };
  }
  return { order, tab, tap };
}

// Überblendung der Varianten wie im echten Seitenbetrieb (exponentiell, Zeitkonstante 1/7 s)
function mixAt(frame) {
  const dt = 1 / FPS;
  const k = { k2: 0, k3: 0, k4: 0 };
  for (let f = 0; f <= frame; f++) {
    const { order } = stateAt(f / FPS);
    const a = 1 - Math.exp(-dt * 7);
    for (const v of ['k2', 'k3', 'k4']) k[v] += ((order === v ? 1 : 0) - k[v]) * a;
  }
  return k;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: DSF });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => console.error('PAGEERROR', e.message));
  await p.goto(PAGE);
  await p.waitForFunction(() => window.__ready === true);
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => {
    const d = document.createElement('div');
    d.id = 'tapdot';
    d.style.cssText = 'position:fixed;left:0;top:0;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:rgba(255,255,255,.28);border:2px solid rgba(255,255,255,.85);box-shadow:0 0 24px rgba(255,255,255,.35);z-index:99999;pointer-events:none;opacity:0;';
    document.body.appendChild(d);
  });
  const t0 = Date.now();
  for (let f = START; f < END; f += STEP) {
    const t = f / FPS;
    const st = stateAt(t);
    const mix = mixAt(f);
    const pos = await p.evaluate(({ st, mix }) => {
      const cur = document.querySelector('.oc-opt.on')?.dataset.v;
      if (cur !== st.order) document.querySelector(`.oc-opt[data-v="${st.order}"]`).click();
      const tabCur = document.querySelector('.tab.on')?.dataset.id;
      if (tabCur !== st.tab) document.querySelector(`.tab[data-id="${st.tab}"]`).click();
      window.__mix(mix);
      const vh = innerHeight;
      const g = (id) => {
        const r = document.getElementById(id).getBoundingClientRect();
        return { top: r.top + scrollY, h: r.height };
      };
      return { vh, hero: g('hero'), hours: g('hours'), call: g('call'), karte: g('karte'), favs: g('favs'), besuch: g('besuch'), kontakt: g('kontakt'), max: document.documentElement.scrollHeight - vh };
    }, { st, mix });
    const P = {
      hero: (q) => pos.hero.top + q * (pos.hero.h - pos.vh),
      hours: (q) => pos.hours.top + q * (pos.hours.h - pos.vh),
      call: (q) => pos.call.top + q * (pos.call.h - pos.vh),
      menu: (q) => pos.karte.top + q * pos.karte.h,
      favs: (q) => pos.favs.top + q * (pos.favs.h - pos.vh),
      visit: (q) => pos.besuch.top + q * pos.vh,
      end: () => pos.max,
      cta: (q) => Math.min(pos.max, pos.kontakt.top + q * pos.vh),
    };
    const y = pchip(KEYS.map((k) => k[0]), KEYS.map((k) => k[1](P)), t);
    await p.evaluate(({ y, t, tap }) => {
      window.__step(Math.round(y), t);
      const dot = document.getElementById('tapdot');
      if (!tap) {
        dot.style.opacity = '0';
        return;
      }
      const r = document.querySelector(tap.sel).getBoundingClientRect();
      const d = tap.d;
      let o, s;
      if (d < 0) {
        o = (1 + d / 0.35) * 0.95;
        s = 1.15 + d * 0.6;
      } else {
        o = 0.95 * (1 - d / 0.55);
        s = d < 0.1 ? 0.92 : 0.92 + (d - 0.1) * 1.6;
      }
      dot.style.opacity = o.toFixed(3);
      dot.style.transform = `translate(${(r.left + r.width / 2).toFixed(1)}px, ${(r.top + r.height / 2).toFixed(1)}px) scale(${s.toFixed(3)})`;
    }, { y, t, tap: st.tap });
    await p.screenshot({ path: `${OUT}/${String(f).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 93 });
    if (((f - START) / STEP) % 50 === 0) console.log(`frame ${f}/${END} ${((Date.now() - t0) / 1000 / (f - START + 1)).toFixed(2)} s/frame`);
  }
  await b.close();
  console.log('done', START, END);
})();
