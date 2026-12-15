import { createStory } from './scene.js';

// ---------- Daten (Speisekarte laut Facebook-Beitrag, Stand 03.07.2022) ----------
const MENU = [
  {
    id: 'kebap', label: 'Kebap & Co', note: 'Alle mit Sauce und 5 Salaten nach Wahl.',
    items: [
      ['K1', 'Kebap', 'ACFGN', 'Kebapfleisch, Sauce, 5 Salate nach Wahl', '4,70'],
      ['K2', 'Kebap mit Käse', 'ACFGN', 'Kebapfleisch, Käse, Sauce, 5 Salate nach Wahl', '5,50'],
      ['K3', 'Kebap de Luxe', 'ACFGN', 'Mehr Kebapfleisch, Sauce, 5 Salate nach Wahl', '5,50'],
      ['K4', 'Dürüm', 'CFG', 'Kebapfleisch, Sauce, 5 Salate nach Wahl', '5,50'],
      ['K5', 'Veggie Dürüm', 'ACGN', 'Weichkäse, Sauce, 5 Salate nach Wahl', '5,50'],
      ['K6', 'Veggie Sandwich', 'ACGN', 'Käse, Sauce, 5 Salate nach Wahl', '4,70'],
      ['K7', 'Falafel', 'ACGN', '4 Gemüselaibchen, Sauce, 5 Salate nach Wahl', '4,70'],
      ['K8', 'Kebap Box', 'ACFGN', 'Kebapfleisch, Sauce, 5 Salate nach Wahl – mit Reis oder mit Pommes', '5,50'],
      ['K9', 'Kebap Teller', 'ACFGN', 'Kebapfleisch, Sauce, 5 Salate nach Wahl, Stangerlbrot', '9,00'],
      ['K10', 'Kapsalon Kebap', 'ACFGN', 'Pommes frites mit Kebapfleisch, mit Käse überbacken. Darauf Sauce, dazu Stangerlbrot', '9,50'],
    ],
  },
  {
    id: 'salate', label: 'Salate', note: 'Alle Salate mit Dressing.',
    items: [
      ['S1', 'Grüner Salat', '', 'Blattsalat nach Saison', '4,50'],
      ['S2', 'Tomatensalat', '', 'Mit Balsamico und Zwiebel', '4,90'],
      ['S3', 'Gemischter Salat', '', 'Nach Saison', '5,50'],
      ['S4', 'Thunfisch Salat', 'ACDG', 'Gemischter Salat mit Thunfisch, dazu Brot', '8,90'],
      ['S5', 'Griechischer Bauernsalat', 'ACG', 'Tomaten, Gurken, Weichkäse, Oliven, Zwiebelringe, dazu Brot', '9,90'],
      ['S6', 'Capricciosa Salat', 'ACG', 'Schinken, Käse, Tomaten, Gurken, Oliven, dazu Brot', '8,90'],
      ['S7', 'Kebap Salat', 'ACFGH', 'Kebapfleisch auf gemischtem Salat, dazu Brot', '9,20'],
      ['S8', 'Schinken Salat', 'ACG', 'Grüner Salat, Tomaten, Gurken, Schinken, dazu Brot', '8,90'],
      ['S9', 'Gratweiner Salat', '', 'Gebackene Hühnerstreifen, grüner Salat, Tomaten, Gurken, Zwiebel, Oliven, dazu Brot', '9,20'],
      ['S10', 'Giovanni Salat', 'ACDG', 'Gebackene Hühnerstreifen auf griechischem Salat, dazu Brot', '9,20'],
      ['S11', 'Chef Salat', 'ACG', 'Gebackene Hühnerstreifen auf griechischem Salat, dazu Brot', '9,20'],
    ],
  },
  {
    id: 'burger', label: 'Burger', note: 'Jeder Burger mit Pommes. Dazu Joghurt-Dressing, Cocktailsauce, Ketchup oder Mayonnaise nach Wahl. Burger ohne Pommes: 7,20 €.',
    items: [
      ['B1', 'Hamburger', 'AC', 'Mit Fleischlaibchen, Salat und Essiggurken', '9,20'],
      ['B2', 'Cheeseburger', 'ACG', 'Mit Fleischlaibchen, Käse und Salat', '9,20'],
      ['B3', 'Hawaii Burger', 'ACG', 'Mit Fleischlaibchen, Tomaten, Schinken, Ananas, Salat und Käse', '9,20'],
      ['B4', 'Steirischer Burger', 'ACG', 'Mit Fleischlaibchen, Speck, Ei, Salat und Käse', '9,20'],
      ['B5', 'Mexicana Burger', 'ACG', 'Mit Fleischlaibchen, Speck, Jalapeño, Salat und Käse', '9,20'],
    ],
  },
  {
    id: 'getraenke', label: 'Getränke', note: 'Kalt aus dem Kühlschrank.',
    items: [
      ['', 'Alkoholfreie Dosengetränke', '', '0,33 l', '2,10'],
      ['', 'Alkoholfreie PET-Getränke', '', '0,5 l', '2,50'],
      ['', 'Mineralwasser', '', '0,5 l PET', '2,00'],
      ['', 'Red Bull', '', '0,25 l', '3,20'],
      ['', 'Ayran', 'G', 'Joghurtgetränk', '2,00'],
      ['', 'Puntigamer', '', '0,5 l Dose', '3,20'],
      ['', 'Radler', '', '0,33 l Flasche', '3,20'],
    ],
  },
];

const ICON = {
  kebap: '<path d="M3.5 17.6 12.6 4.6c4.6 2.6 7.7 7.4 7.9 13z"/><path d="M5.7 14.6c1.3-1.1 2.4.9 3.7-.1 1.3-1.1 2.3.9 3.6-.1 1.3-1 2.4.9 3.7-.1 1.1-.9 2.1.5 3.1.1"/><path d="M8.3 11.3c.9.5 1.8-.4 2.7.2.9.5 1.8-.4 2.7.2"/>',
  durum: '<path d="M5.2 17.8 15.6 6.4a3.4 3.4 0 0 1 4.9 4.6L10.1 22.4"/><ellipse cx="7.6" cy="20.1" rx="2.4" ry="3.3" transform="rotate(-43 7.6 20.1)"/><path d="M9.9 13.8l3.4 3.1M12.7 10.8l3.4 3.1"/>',
  box: '<path d="M4.5 10h15l-1.6 10h-11.8z"/><path d="M7.5 10V4.6M10.5 10V3.5M13.5 10V4.4M16.5 10V5.4"/><path d="M8 14.5h8"/>',
  plate: '<ellipse cx="12" cy="15.5" rx="9.5" ry="4.5"/><path d="M6.8 14.6c.9-3 2.9-4.6 5.2-4.6s4.3 1.6 5.2 4.6"/><path d="M15.5 7.8l4.5-2.6"/>',
  kapsalon: '<path d="M3.5 12.5h17v4.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M4.5 12.5c1.4 2.1 2.9.1 4.3 1.5s2.9-1 4.3 0 2.9 1.3 4.3-1.5"/><path d="M9 9.2c0-1.1 1.1-1.6 1.1-2.8M13.4 9.2c0-1.1 1.1-1.6 1.1-2.8"/>',
  burger: '<path d="M4 11a8 5.6 0 0 1 16 0z"/><path d="M3.5 14c1.4 1 2.8-1 4.2 0s2.8 1 4.2 0 2.8-1 4.2 0 2.8 1 4.4 0"/><rect x="4" y="16.2" width="16" height="3.6" rx="1.8"/>',
  salat: '<path d="M2.8 12.5h18.4a9.2 7 0 0 1-18.4 0z"/><path d="M7.2 12.5c-.2-3 1.7-5.4 4.3-5.6M12.3 12.5c0-2.7 1.6-4.9 4.3-5.3M9.6 12.5c.6-2 2.1-3.2 3.9-3.3"/>',
  falafel: '<circle cx="8" cy="15" r="3.4"/><circle cx="15.6" cy="15" r="3.4"/><circle cx="11.8" cy="9" r="3.4"/><path d="M7 14.4h.01M15 16h.01M11.4 8.4h.01"/>',
  drink: '<path d="M7 6.5h10l-1.3 13.1a1.6 1.6 0 0 1-1.6 1.4H9.9a1.6 1.6 0 0 1-1.6-1.4z"/><path d="M7.4 10.6h9.2"/><path d="M13.2 6.5l2.3-4"/>',
};
const FAVS = [
  ['K1', 'Kebap', 'Sauce & 5 Salate', '4,70', 'kebap'],
  ['K4', 'Dürüm', 'Im Wrap gerollt', '5,50', 'durum'],
  ['K2', 'Mit Käse', 'Kebap mit Käse', '5,50', 'kebap'],
  ['K8', 'Kebap Box', 'Mit Reis oder Pommes', '5,50', 'box'],
  ['K7', 'Falafel', '4 Gemüselaibchen', '4,70', 'falafel'],
  ['K9', 'Kebap Teller', 'Mit Stangerlbrot', '9,00', 'plate'],
  ['K10', 'Kapsalon', 'Pommes, Kebap, Käse', '9,50', 'kapsalon'],
  ['B4', 'Steirischer', 'Burger mit Speck & Ei', '9,20', 'burger'],
  ['S9', 'Gratweiner Salat', 'Mit Hühnerstreifen', '9,20', 'salat'],
  ['', 'Ayran', 'Erfrischend', '2,00', 'drink'],
];

// ---------- Helfer ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const range = (a, b, v) => clamp((v - a) / (b - a));
const sstep = (a, b, v) => {
  const t = range(a, b, v);
  return t * t * (3 - 2 * t);
};
const params = new URLSearchParams(location.search);
const CAPTURE = params.has('capture');
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

// ---------- Öffnungszeiten (Europe/Vienna) ----------
const DAYS = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
function viennaNow() {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Vienna', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t)?.value;
    const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    return { day: wd < 0 ? new Date().getDay() : wd, h: +get('hour') % 24, m: +get('minute') };
  } catch {
    const d = new Date();
    return { day: d.getDay(), h: d.getHours(), m: d.getMinutes() };
  }
}
function setStatus() {
  const n = viennaNow();
  const t = n.h + n.m / 60;
  const open = t >= 10 && t < 22;
  const txt = open ? 'Jetzt geöffnet · bis 22 Uhr' : t < 10 ? 'Geschlossen · öffnet heute um 10 Uhr' : 'Geschlossen · öffnet morgen um 10 Uhr';
  $$('.js-status').forEach((e) => (e.textContent = txt));
  $$('.js-dot').forEach((e) => e.classList.toggle('closed', !open));
  $('#hours-list').innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => `<li class="${d === n.day ? 'today' : ''}"><span>${DAYS[d]}${d === n.day ? ' (heute)' : ''}</span><span>10:00 – 22:00</span></li>`).join('');
}
setStatus();
setInterval(setStatus, 60000);
$('#year').textContent = new Date().getFullYear();

// ---------- Speisekarte ----------
const tabs = $('#tabs');
const items = $('#items');
function showMenu(id, instant) {
  const cat = MENU.find((c) => c.id === id);
  $$('.tab', tabs).forEach((b) => {
    const on = b.dataset.id === id;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on);
  });
  const fill = () => {
    $('#board-note').textContent = cat.note;
    items.innerHTML = cat.items
      .map(([code, name, all, desc, price]) => `<div class="item">${code ? `<span class="code">${code}</span>` : '<span></span>'}<div class="iname">${name}${all ? `<sup>${all}</sup>` : ''}</div><div class="iprice">${price} €</div><div class="idesc">${desc}</div></div>`)
      .join('');
  };
  if (instant || CAPTURE) return fill();
  items.classList.add('swap');
  setTimeout(() => {
    fill();
    items.classList.remove('swap');
  }, 200);
}
tabs.innerHTML = MENU.map((c) => `<button class="tab" role="tab" data-id="${c.id}">${c.label}</button>`).join('');
tabs.addEventListener('click', (e) => {
  const b = e.target.closest('.tab');
  if (b) showMenu(b.dataset.id);
});
showMenu('kebap', true);

// ---------- Favoriten-Rad ----------
const wheel = $('#wheel');
wheel.innerHTML = FAVS.map(([code, name, desc, price, icon]) => `<div class="fcard"><div class="fc-top"><span class="fc-code">${code || '&nbsp;'}</span><span class="fc-price">${price} €</span></div><div class="fc-icon">${svg(icon)}</div><div class="fc-name">${name}</div><div class="fc-desc">${desc}</div></div>`).join('');
const cards = $$('.fcard', wheel);

// ---------- Bestellkarte ----------
let story = null;
$('#order').addEventListener('click', (e) => {
  const b = e.target.closest('.oc-opt');
  if (!b) return;
  $$('.oc-opt').forEach((o) => {
    o.classList.toggle('on', o === b);
    o.setAttribute('aria-checked', o === b);
  });
  $('#oc-price').textContent = `${b.dataset.price} €`;
  story?.setVariant(b.dataset.v);
});

// ---------- 3D ----------
const canvas = $('#gl');
try {
  const small = Math.min(innerWidth, innerHeight) < 700;
  story = createStory(canvas, { capture: CAPTURE, lowPower: small && !CAPTURE, maxDpr: small && !CAPTURE ? 1.75 : 2 });
} catch (err) {
  console.warn('WebGL nicht verfügbar', err);
  document.documentElement.classList.add('no-gl');
}

// ---------- Scroll-Steuerung ----------
const hero = $('#hero');
const hours = $('#hours');
const call = $('#call');
const favs = $('#favs');
const menuSec = $('#karte');
const steps = $$('#hero [data-in]');
const hint = $('#hint');
const clockEl = $('#clock');
const dayEls = $$('#days span');
const hoursInner = $('.hours-inner');
const shade = $('#hours .shade');
const w1 = $('.call-w.w1');
const w2 = $('.call-w.w2');
const callSub = $('.call-sub');
const wipe = $('#wipe');
const board = $('#board');
const photo = $('#photo .frame');
const nav = $('#nav');
const callbar = $('#callbar');
const ctaSec = $('#kontakt');

const pinP = (el, vh) => {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / Math.max(1, r.height - vh));
};
const enterP = (el, vh) => {
  const r = el.getBoundingClientRect();
  return clamp((vh - r.top) / Math.max(1, r.height));
};
const cache = new Map();
function css(el, k, v) {
  const key = el;
  let m = cache.get(key);
  if (!m) cache.set(key, (m = {}));
  if (m[k] === v) return;
  m[k] = v;
  el.style.setProperty(k, v);
}

function clockText(q) {
  const mins = 600 + Math.round((q * 720) / 5) * 5;
  const h = String(Math.floor(mins / 60)).padStart(2, '0');
  const m = String(mins % 60).padStart(2, '0');
  return `<span class="d">${h[0]}</span><span class="d">${h[1]}</span><span class="c">:</span><span class="d">${m[0]}</span><span class="d">${m[1]}</span>`;
}
let lastClock = '';

const sm = { hero: 0, hoursE: 0, hoursP: 0, callE: 0, callP: 0, favs: 0 };
function update(t, dt, instant) {
  const vh = innerHeight;
  const raw = {
    hero: pinP(hero, vh),
    hoursE: enterP(hours, vh),
    hoursP: pinP(hours, vh),
    callE: enterP(call, vh),
    callP: pinP(call, vh),
    favs: pinP(favs, vh),
  };
  const k = instant || REDUCE ? 1 : 1 - Math.exp(-dt * 9);
  for (const key in raw) sm[key] += (raw[key] - sm[key]) * k;

  // Hero-Texte
  const p = sm.hero;
  for (const el of steps) {
    const a = +el.dataset.in;
    const b = +el.dataset.out;
    const v = sstep(a - 0.035, a + 0.035, p) * (1 - sstep(b - 0.035, b + 0.035, p));
    const y = (p < (a + b) / 2 ? 1 : -1) * (1 - v) * 46;
    css(el, '--v', v.toFixed(3));
    css(el, '--y', `${y.toFixed(1)}px`);
    el.style.pointerEvents = v > 0.6 ? 'auto' : 'none';
    el.style.visibility = v < 0.002 ? 'hidden' : 'visible';
  }
  css(hint, '--v', (1 - sstep(0.0, 0.04, p)).toFixed(3));

  // Öffnungszeiten
  const q = sm.hoursP;
  const hv = sstep(0.42, 0.6, sm.hoursE) * (1 - sstep(0.93, 1, q) * 0 - sstep(0.985, 1.0, sm.callE) * 0);
  css(hoursInner, '--v', hv.toFixed(3));
  css(hoursInner, '--y', `${((1 - hv) * 40).toFixed(1)}px`);
  css(shade, '--shade', sstep(0.25, 0.55, sm.hoursE).toFixed(3));
  const ct = clockText(sstep(0.05, 0.85, q));
  if (ct !== lastClock) {
    clockEl.innerHTML = ct;
    lastClock = ct;
  }
  dayEls.forEach((d, i) => d.classList.toggle('on', q > 0.08 + i * 0.11));

  // Ruf an. Hol ab.
  const c = sm.callP;
  const ce = sm.callE;
  css(w1, '--x1', `${((1 - eOutC(range(0.3, 0.62, ce))) * -110).toFixed(2)}vw`);
  css(w2, '--x2', `${((1 - eOutC(range(0.38, 0.7, ce))) * 110).toFixed(2)}vw`);
  css(w1, '--o', (1 - sstep(0.8, 0.92, c)).toFixed(3));
  css(w2, '--o', (1 - sstep(0.8, 0.92, c)).toFixed(3));
  css(callSub, '--s', (sstep(0.55, 0.7, ce) * (1 - sstep(0.72, 0.85, c))).toFixed(3));
  css(wipe, '--r', `${(sstep(0.8, 1.0, c) * 76).toFixed(2)}%`);

  // Speisekarte kippt in den Bildschirm
  const br = board.getBoundingClientRect();
  css(board, '--t', sstep(0, 1, (vh - br.top) / (vh * 0.8)).toFixed(3));

  // Favoriten-Rad
  const fr = favs.getBoundingClientRect();
  if (fr.bottom > 0 && fr.top < vh) layoutWheel(sm.favs, t);

  // Foto
  const pr = photo.getBoundingClientRect();
  css(photo, '--t', sstep(0, 1, (vh - pr.top) / (vh * 0.85)).toFixed(3));

  // Navigation hell auf der Speisekarte
  const mr = menuSec.getBoundingClientRect();
  const callBox = call.getBoundingClientRect();
  const wipeOver = sstep(0.8, 1.0, c) > 0.85 && callBox.bottom > 40;
  nav.classList.toggle('light', (mr.top < 40 && mr.bottom > 40) || wipeOver);
  const cr = ctaSec.getBoundingClientRect();
  callbar.classList.toggle('show', sm.hoursE > 0.45 && cr.top > vh * 0.6);

  // 3D
  const storyV = sm.hero + sm.hoursE + range(0.0, 1.0, sm.callE);
  const callRect = call.getBoundingClientRect();
  const glOn = callRect.bottom > 1;
  canvas.style.visibility = glOn ? 'visible' : 'hidden';
  // Nach der 3D-Strecke bekommt die Navigation einen Verlauf, damit nichts darunter durchscheint
  nav.classList.toggle('solid', !glOn || wipeOver);
  if (story && glOn) story.render(storyV, t, dt);
}
const eOutC = (x) => 1 - Math.pow(1 - x, 3);

function layoutWheel(q, t) {
  const W = innerWidth;
  const H = innerHeight;
  const portrait = W < H;
  const cw = portrait ? Math.min(158, W * 0.4) : Math.min(210, W * 0.15);
  const ch = cw * 1.3;
  const R = portrait ? Math.max(H * 0.62, 430) : Math.min(W * 0.47, 760);
  const cx = W / 2;
  const cy = portrait ? H * 0.96 : H * 1.0;
  const step = portrait ? 19 : 20;
  const span = cards.length * step;
  const off = 30 - q * 200;
  cards.forEach((el, i) => {
    let a = (((i * step + off) % span) + span) % span;
    a -= span / 2;
    const rad = (a * Math.PI) / 180;
    const x = cx + R * Math.sin(rad) - cw / 2;
    const y = cy - R * Math.cos(rad) - ch / 2 + Math.sin(t * 1.3 + i) * 4;
    const vis = 1 - sstep(portrait ? 42 : 70, portrait ? 58 : 88, Math.abs(a));
    css(el, '--cw', `${cw.toFixed(0)}px`);
    css(el, '--ch', `${ch.toFixed(0)}px`);
    el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(a * 0.85).toFixed(2)}deg) rotateY(${(a * 0.55).toFixed(2)}deg) rotateX(8deg)`;
    el.style.opacity = vis.toFixed(3);
    el.style.visibility = vis < 0.01 ? 'hidden' : 'visible';
  });
}

// ---------- Schleife ----------
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(now / 1000, dt, false);
  requestAnimationFrame(frame);
}
if (CAPTURE) {
  document.documentElement.classList.add('capture');
  // Für die Vorschau-Aufnahme: Bild für Bild, ohne Glättung
  window.__step = (y, t) => {
    window.scrollTo(0, y);
    update(t, 1 / 30, true);
  };
  window.__variant = (v) => story?.setVariant(v);
  window.__mix = (m) => story?.setVariantMix(m);
  window.__ready = true;
} else {
  requestAnimationFrame(frame);
}

// sanftes Scrollen für Anker
$$('a[href^="#"]').forEach((a) =>
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const el = id === '#top' ? document.body : $(id);
    if (!el) return;
    e.preventDefault();
    window.scrollTo({ top: id === '#top' ? 0 : el.getBoundingClientRect().top + scrollY, behavior: 'smooth' });
  })
);
