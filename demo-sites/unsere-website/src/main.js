import { PAKETE, EXTRAS, BETREUUNG, COACHING, LOKALE, euro } from './data.js';
import { KONTAKT } from './config.js';
import { createScene, POSE } from './scene.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const z = { name: '', typ: 'cafe', abend: false, paket: 'standard', betreuung: 'rundum', coaching: 'kein', extras: [], text: null };
let S = null, neu = 3; // neu: so viele Bilder noch zeichnen (nur bei reduzierter Bewegung wichtig)
const stups = () => (neu = 3);

// ---------- Menü ----------
const nav = $('#nav'), menue = $('.menue');
const menueZu = () => { nav.classList.remove('offen'); menue.setAttribute('aria-expanded', 'false'); };
menue.addEventListener('click', () => menue.setAttribute('aria-expanded', String(nav.classList.toggle('offen'))));
nav.addEventListener('click', menueZu);
addEventListener('keydown', (e) => e.key === 'Escape' && menueZu());
addEventListener('pointerdown', (e) => { if (!e.target.closest('.kopf')) menueZu(); });
const links = $$('.nav a'), ziele = links.map((a) => $(a.getAttribute('href')));
const beob = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a, i) => a.classList.toggle('hier', ziele[i] === e.target)); }), { rootMargin: '-45% 0px -50% 0px' });
ziele.forEach((s) => beob.observe(s)); beob.observe($('#start'));

// ---------- Preisrechner ----------
const mitWebsite = () => z.paket !== 'keine';
export function rechne() {
  const zeilen = [], P = PAKETE.find((p) => p.id === z.paket), web = [], B = P && BETREUUNG.find((b) => b.id === z.betreuung), C = COACHING.find((c) => c.id === z.coaching);
  if (P) web.push({ art: 'Website', name: `Website ${P.name}`, preis: P.preis });
  if (P) EXTRAS.filter((e) => z.extras.includes(e.id)).forEach((e) => web.push({ art: 'Extra', name: e.name, preis: e.preis, ab: e.ab }));
  zeilen.push(...web); if (C) zeilen.push({ art: 'Coaching', name: `Coaching: ${C.name}`, preis: C.preis });
  const summe = (a) => a.reduce((s, x) => s + x.preis, 0);
  return { zeilen, betreuung: B, einmalig: summe(zeilen), web: summe(web), ab: zeilen.some((x) => x.ab), monat: B ? B.preis : 0 };
}
const preisText = (n, ab) => (ab ? 'ab ' : '') + euro(n).replace(' ', '\u00a0');
let gezeigt = 690, zaehler;
function zaehle(ziel, ab) {
  const el = $('#summe-einmalig'); cancelAnimationFrame(zaehler);
  if (ruhig) { gezeigt = ziel; el.textContent = preisText(ziel, ab); return; }
  const von = gezeigt, t0 = performance.now();
  const lauf = (t) => { const k = Math.min(1, (t - t0) / 380), e = 1 - (1 - k) ** 3; gezeigt = Math.round(von + (ziel - von) * e); el.textContent = preisText(gezeigt, ab); if (k < 1) zaehler = requestAnimationFrame(lauf); };
  zaehler = requestAnimationFrame(lauf);
}
function brief(r) {
  const L = LOKALE[z.typ].label, t = ['Hallo Fabian, hallo Lukas,', '', mitWebsite() ? 'ich interessiere mich für eine Website für mein Lokal.' : 'ich interessiere mich für ein Coaching für mein Lokal.', '', `Lokal: ${z.name.trim() || '(bitte Name eintragen)'}, ${L}`];
  if (mitWebsite()) { t.push(`Website: ${PAKETE.find((p) => p.id === z.paket).name}, ${euro(PAKETE.find((p) => p.id === z.paket).preis)}`); const ex = r.zeilen.filter((x) => x.art === 'Extra'); if (ex.length) t.push('Extras: ' + ex.map((x) => `${x.name} (${preisText(x.preis, x.ab).replace('\u00a0', ' ')})`).join('; ')); t.push(`Betreuung: ${r.betreuung.name}, ${euro(r.betreuung.preis)} pro Monat`); }
  const C = COACHING.find((c) => c.id === z.coaching); if (C) t.push(`Coaching: ${C.name}, ${euro(C.preis)}`);
  if (r.einmalig) t.push('', `Summe laut Preisrechner: ${preisText(r.einmalig, r.ab).replace('\u00a0', ' ')} einmalig` + (r.monat ? `, ${euro(r.monat)} pro Monat` : ''));
  t.push('', 'Bitte melden Sie sich bei mir.'); return t.join('\n');
}
// Der Preisrechner zeigt immer nur einen Schritt, so passt alles auf einen Blick
let schritt = 'paket';
const regler = $('#regler'), reiter = $$('[data-gehe]'); regler.classList.add('gestuft');
const wege = () => (mitWebsite() ? ['paket', 'betreuung', 'extra', 'coaching', 'uebersicht'] : ['paket', 'coaching', 'uebersicht']);
function zeigeSchritt() {
  const w = wege(); if (!w.includes(schritt)) schritt = 'paket'; const i = w.indexOf(schritt);
  $$('[data-schritt]').forEach((f) => { const an = f.dataset.schritt === schritt; f.classList.toggle('an', an); f.inert = !an; });
  reiter.forEach((b) => { const k = w.indexOf(b.dataset.gehe); b.hidden = k < 0; b.classList.toggle('fertig', k >= 0 && k < i); if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  $('#weiter').hidden = schritt === 'uebersicht'; $('#anfragen').hidden = schritt !== 'uebersicht';
}
function gehe(k) {
  schritt = k; zeigeSchritt(); stups();
  if (innerWidth <= 900) { const y = $('#stage-planer').getBoundingClientRect().top; if (y < 40 || y > innerHeight * .4) scrollTo({ top: scrollY + y - 64, behavior: ruhig ? 'instant' : 'smooth' }); }
}
reiter.forEach((b) => b.addEventListener('click', () => gehe(b.dataset.gehe)));
$('#weiter').addEventListener('click', () => { const w = wege(); gehe(w[Math.min(w.length - 1, w.indexOf(schritt) + 1)]); if (schritt === 'uebersicht') $('#anfragen').focus({ preventScroll: true }); });
const feld = $('#nachricht');
function versand() {
  const t = feld.value, w = $('#per-whatsapp'), m = $('#per-mail');
  if (w) w.href = `https://wa.me/${KONTAKT.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(t)}`;
  if (m) m.href = `mailto:${KONTAKT.mail}?subject=${encodeURIComponent('Anfrage für mein Lokal')}&body=${encodeURIComponent(t)}`;
}
function zeigePreis() {
  const r = rechne(), web = mitWebsite(), ab = z.paket === 'standard' || z.paket === 'premium';
  zeigeSchritt(); $('[data-ab-standard]').hidden = !ab; $('#coaching-kein').closest('.wahl').hidden = !web;
  $('#coaching-hinweis').textContent = ab ? '1 Stunde ist in Ihrem Paket schon dabei.' : 'Können Sie später jederzeit dazubuchen.';
  zaehle(r.einmalig, r.ab); $('#summe-monat').textContent = preisText(r.monat); $('#summe-monat-zeile').hidden = !web;
  const dl = $('#auswahl-liste'); dl.replaceChildren(); const zeile = (a, b) => { const t = document.createElement('dt'), d = document.createElement('dd'); t.textContent = a; d.textContent = b; dl.append(t, d); };
  r.zeilen.forEach((x) => zeile(x.name, preisText(x.preis, x.ab))); if (r.betreuung) zeile(`Betreuung ${r.betreuung.name}`, `${preisText(r.monat)} pro Monat`);
  $('#auswahl-text').textContent = web ? `Bis zum fertigen Entwurf zahlen Sie nichts. Danach ${preisText(r.web / 2, r.ab)} nach Ihrem Okay und ${preisText(r.web / 2, r.ab)}, wenn die Seite online ist.${r.ab ? ' Den genauen Preis der Extras mit „ab“ nennen wir Ihnen vor dem Auftrag.' : ''}` : r.einmalig ? 'Wir kommen zu Ihnen ins Lokal. Absagen bis 24 Stunden vorher ist kostenlos.' : '';
  if (z.text === null) feld.value = brief(r); $('#neu-fuellen').hidden = z.text === null; versand(); figuren(); stups();
}
feld.addEventListener('input', () => { z.text = feld.value; $('#neu-fuellen').hidden = false; versand(); });
$('#neu-fuellen').addEventListener('click', () => { z.text = null; zeigePreis(); });
$('#kopieren').addEventListener('click', async () => {
  let ok = false; try { await navigator.clipboard.writeText(feld.value); ok = true; } catch { feld.focus(); feld.select(); try { ok = document.execCommand('copy'); } catch {} }
  $('#kopiert').textContent = ok ? 'Text kopiert. Fügen Sie ihn in WhatsApp oder in eine E-Mail ein und senden Sie ihn ab.' : 'Der Text ist markiert. Bitte kopieren Sie ihn jetzt von Hand.';
});
$('#regler').addEventListener('change', (e) => { const { name, value, checked } = e.target; if (name === 'extra') z.extras = checked ? [...z.extras, value] : z.extras.filter((x) => x !== value); else z[name] = value; if (name === 'coaching') vorgeschlagen = false; if (name === 'paket') coachingAbgleich(); zeigePreis(); });
// „Nur Coaching“ braucht einen Termin; zurück bei einer Website wird der Vorschlag wieder entfernt
let vorgeschlagen = false;
function coachingAbgleich() { const setze = (c) => { z.coaching = c; $(`#coaching-${c}`).checked = true; }; if (!mitWebsite() && z.coaching === 'kein') { setze('einzel'); vorgeschlagen = true; } else if (mitWebsite() && vorgeschlagen) { setze('kein'); vorgeschlagen = false; } }
$('#regler').addEventListener('submit', (e) => e.preventDefault());
$$('[data-waehle]').forEach((b) => b.addEventListener('click', () => { z.paket = b.dataset.waehle; $(`#paket-${z.paket}`).checked = true; coachingAbgleich(); schritt = 'paket'; zeigePreis(); $('#planer').scrollIntoView(); $(`#paket-${z.paket}`).focus({ preventScroll: true }); }));

// ---------- Ihr Lokal im Modell ----------
let warte;
function lokal() { S?.setLokal({ name: z.name, typ: z.typ }); stups(); }
$('#lokalname').addEventListener('input', (e) => { z.name = e.target.value; clearTimeout(warte); warte = setTimeout(() => { lokal(); zeigePreis(); }, 90); });
$('#probe').addEventListener('change', (e) => { if (e.target.name === 'typ') { z.typ = e.target.value; lokal(); zeigePreis(); } });
$('#probe').addEventListener('submit', (e) => { e.preventDefault(); document.activeElement.blur(); });
const abendKnopf = $('#abend'); const zeigeAbend = () => { abendKnopf.setAttribute('aria-pressed', String(z.abend)); document.body.classList.toggle('abend', z.abend); stups(); };
abendKnopf.addEventListener('click', () => { z.abend = !z.abend; zeigeAbend(); });

// ---------- Checkliste und kippende Karten ----------
$('.check').addEventListener('change', () => { const n = $$('.check :checked').length; $('#bereit').textContent = n === 6 ? 'Alles da. Dann können wir sofort loslegen.' : n ? `${n} von 6 haben Sie schon. Beim Rest helfen wir.` : 'Haken Sie ab, was Sie schon haben.'; });
if (!ruhig && matchMedia('(hover:hover) and (min-width:1081px)').matches) $$('[data-kipp]').forEach((k) => { k.addEventListener('pointermove', (e) => { const r = k.getBoundingClientRect(); k.style.transform = `rotateY(${((e.clientX - r.left) / r.width - .5) * 9}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 6}deg)`; }); k.addEventListener('pointerleave', () => (k.style.transform = '')); });
$$('a[href="#impressum"],a[href="#datenschutz"]').forEach((a) => a.addEventListener('click', () => ($(a.getAttribute('href')).open = true)));

// Auf der Startbühne bleibt das Bild stehen, nur der Text wechselt. So liegt nie Text auf Text.
// Ohne 3D oder bei sehr niedrigen Fenstern stehen Überschrift und Fragen normal untereinander.
const buehne = $('#start'), rahmen = $('.rahmen'), heroEl = $('.hero'), tourEl = $('.tour'), karten = $$('.tour-schritt'), punkte = $$('[data-tour]');
const slotHero = $('.slot-hero'), slotTour = $('.slot-tour'), posterHero = $('#stage-hero .poster'), nameFeld = $('#lokalname');
let kann3D = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();
const schmal = () => innerWidth <= 900, fest = () => buehne.classList.contains('fest');
const TAKT = .7; // so viel Bildschirmhöhe Scrollweg braucht ein Schritt
function platz() {
  buehne.classList.toggle('fest', kann3D && innerHeight >= 560);
  const h = rahmen.offsetHeight; buehne.style.height = fest() ? `${Math.round(h * (1 + 5 * TAKT))}px` : '';
  const o = $('.hero-text').offsetTop + $('.hero-text').offsetHeight, u = $('#probe').offsetTop, hoch = schmal() && innerHeight >= 560;
  for (const e of [slotHero, posterHero]) { e.style.top = hoch ? `${o + 4}px` : ''; e.style.height = hoch ? `${Math.max(140, u - o + 6)}px` : ''; }
  slotTour.style.height = hoch ? `${tourEl.offsetTop - 14}px` : ''; stelle(); stups();
}
function weg() { // 0 = Start, 1 bis 5 = die vier Fragen
  if (!fest()) return 0; if (document.activeElement === nameFeld) return 0;
  return Math.max(0, Math.min(4.999, (64 - buehne.getBoundingClientRect().top) / (rahmen.offsetHeight * TAKT)));
}
let zuletzt = -2;
function stelle() {
  const s = weg(), f = fest(), i = Math.floor(s) - 1, d = f ? Math.max(0, 1 - s / .4) : 1;
  heroEl.style.opacity = d; heroEl.style.visibility = d < .02 ? 'hidden' : ''; heroEl.style.transform = f && s ? `translateY(${-s * 60}px)` : '';
  if (f) { const t = Math.max(0, Math.min(1, (s - .7) / .25)); tourEl.style.opacity = t; tourEl.style.visibility = t < .02 ? 'hidden' : 'visible'; } else { tourEl.style.opacity = tourEl.style.visibility = ''; }
  const k = Math.max(0, i); if (k !== zuletzt) { zuletzt = k; karten.forEach((e, n) => e.classList.toggle('an', n === k)); punkte.forEach((e, n) => (n === k ? e.setAttribute('aria-current', 'step') : e.removeAttribute('aria-current'))); }
  return s;
}
punkte.forEach((b) => b.addEventListener('click', () => scrollTo({ top: buehne.offsetTop - 64 + rahmen.offsetHeight * TAKT * (+b.dataset.tour + 1.45), behavior: ruhig ? 'instant' : 'smooth' })));
nameFeld.addEventListener('blur', () => { const y = buehne.offsetTop; if (fest() && scrollY > 4 && scrollY < y + rahmen.offsetHeight * TAKT) scrollTo({ top: 0, behavior: ruhig ? 'instant' : 'smooth' }); });
addEventListener('scroll', stelle, { passive: true }); addEventListener('resize', platz); document.fonts?.ready.then(platz); platz();

// ---------- 3D ----------
const stageHero = $('#stage-hero'), stagePlaner = $('#stage-planer'), schilder = $('#schilder');
const SCHILD = { qr: 'QR-Speisekarte', pin: 'Google-Profil', camera: 'Fotos vor Ort', fan: 'Unterseiten', heart: 'Instagram', review: 'Bewertungs-QR', coach1: 'Coaching', coach2: 'Coaching-Paket', board: 'Speisekarte zum Drucken', bunting: 'Aktionsseite', effect: '3D-Effekt' };
let aktiv = null, planerTeile = [], schildBis = {}, spotJetzt;
function teile() {
  const f = new Set(), web = mitWebsite(), std = z.paket === 'standard' || z.paket === 'premium';
  if (web) { f.add('phone').add('domain'); if (z.betreuung === 'rundum') f.add('chat'); if (std) ['qr', 'pin', 'camera', 'coach1'].forEach((x) => f.add(x)); if (z.paket === 'premium') ['fan', 'heart', 'review', 'sprache'].forEach((x) => f.add(x));
    const M = { qr: 'qr', fotos: 'camera', druck: 'board', aktion: 'bunting', sprache: 'sprache', effekt: 'effect' }; z.extras.forEach((e) => f.add(M[e])); }
  if (z.coaching === 'einzel') f.add('coach1'); if (z.coaching === 'paket') { f.delete('coach1'); f.add('coach2'); }
  return [...f];
}
function figuren() { const n = teile(), jetzt = performance.now(); n.filter((k) => !planerTeile.includes(k) && SCHILD[k]).forEach((k) => (schildBis[k] = jetzt + 4500)); planerTeile = n; if (S && aktiv === stagePlaner) S.setFeatures(n); }

async function start3D() {
  const cv = document.createElement('canvas'); cv.id = 'gl'; cv.tabIndex = 0; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', '3D-Modell eines Lokals mit seiner Website am Handy. Mit den Pfeiltasten drehen.');
  await Promise.all([document.fonts.load('800 40px Gabarito'), document.fonts.load('700 40px Figtree'), document.fonts.load('400 40px Figtree')]).catch(() => {});
  // Scharf, aber mit Obergrenze für die Pixelzahl, damit es am Handy flüssig bleibt
  let grenze = schmal() ? 1.9e6 : 5.2e6; const dichte = (w, h) => Math.max(1, Math.min(devicePixelRatio || 1, schmal() ? 2.75 : 2, Math.sqrt(grenze / Math.max(1, w * h))));
  S = createScene(cv, { small: schmal(), still: ruhig, dpr: 1 }); lokal();
  const hinweis = () => { const d = document.createElement('div'); d.className = 'dreh'; d.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 12c0-2.8 4-5 9-5s9 2.2 9 5-4 5-9 5"/><path d="M15 13.5 11.5 17l3.5 3.5"/></svg>Zum Drehen ziehen'; return d; };
  stageHero.append(hinweis()); stagePlaner.append(hinweis());

  // Drehen mit Maus, Finger oder Pfeiltasten
  let px = 0, py = 0, pt = 0, gedreht = -1e9;
  cv.addEventListener('pointerdown', (e) => { S.u.drag = true; S.u.vy = 0; px = e.clientX; py = e.clientY; pt = e.timeStamp; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', (e) => { if (!S.u.drag) return; const dx = e.clientX - px, dy = e.clientY - py, dt = Math.max(8, e.timeStamp - pt) / 1000; S.u.yaw -= dx * .0065; if (e.pointerType === 'mouse') S.u.pitch += dy * .004; S.u.vy = ruhig ? 0 : Math.max(-3, Math.min(3, -dx * .0065 / dt)); px = e.clientX; py = e.clientY; pt = e.timeStamp; gedreht = performance.now(); if (Math.abs(S.u.yaw) > .15) document.body.classList.add('gedreht'); stups(); });
  const los = () => { S.u.drag = false; stups(); }; cv.addEventListener('pointerup', los); cv.addEventListener('pointercancel', los);
  cv.addEventListener('keydown', (e) => { const d = { ArrowLeft: [-.25, 0], ArrowRight: [.25, 0] }[e.key]; if (!d) return; e.preventDefault(); gedreht = performance.now(); S.u.yaw += d[0]; document.body.classList.add('gedreht'); stups(); });

  const glatt = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;
  const mixPose = (a, b, t) => ({ t: a.t.map((v, i) => mix(v, b.t[i], t)), yaw: mix(a.yaw, b.yaw, t), pitch: mix(a.pitch, b.pitch, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t) });
  const rechteck = (st, name) => { const e = $(`[data-slot=${name}]`, st); return { x: e.offsetLeft + e.offsetWidth / 2, y: e.offsetTop + e.offsetHeight / 2, w: e.offsetWidth, h: e.offsetHeight }; };
  const sicht = (el) => { const r = el.getBoundingClientRect(); return Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / Math.max(1, Math.min(innerHeight, r.height)); };
  let bw = 0, bh = 0, nahJetzt;
  function wechsle(st) {
    if (aktiv) { let b = $('.standbild', aktiv); if (!b) { b = document.createElement('canvas'); b.className = 'standbild'; aktiv.append(b); } b.width = cv.width; b.height = cv.height; S.render(); b.getContext('2d').drawImage(cv, 0, 0); }
    document.body.classList.remove('in-tour'); st.append(cv); $('.standbild', st)?.remove(); aktiv = st; bw = 0; schildBis = {}; S.u.yaw = 0; S.u.vy = 0; S.setSpot(null); spotJetzt = nahJetzt = undefined; S.wolken(true); S.setFeatures(st === stagePlaner ? planerTeile : ['phone', 'domain']);
  }
  // Beschriftungen im Modell: nur neue Teile, nie übereinander
  function beschrifte(t, w, h) {
    const belegt = [];
    for (const k in SCHILD) {
      let el = schilder[k]; const q = t < (schildBis[k] || 0) && S.project(k); let ok = false;
      if (q) {
        if (!el) { el = schilder[k] = document.createElement('span'); el.className = 'schild'; el.textContent = SCHILD[k]; schilder.append(el); }
        const b = el.offsetWidth, hoehe = el.offsetHeight, x = Math.max(b / 2 + 8, Math.min(w - b / 2 - 8, q.x)); let y = Math.max(hoehe + 6, Math.min(h - 6, q.y));
        for (let n = 0; n < 5 && !ok; n++) { ok = y - hoehe > 4 && !belegt.some((o) => Math.abs(o.x - x) < (o.b + b) / 2 + 6 && y - hoehe < o.y + 4 && y > o.y - o.h - 4); if (!ok) y -= hoehe + 6; }
        if (ok) { belegt.push({ x, y, b, h: hoehe }); el.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px) translate(-50%,-100%)`; }
      }
      if (el) el.style.opacity = ok ? 1 : 0;
    }
  }
  let letzte = performance.now(), weit = 0, abend = 0, uhr = 0, langsam = 0, bilder = 0;
  function bild(t) {
    requestAnimationFrame(bild); const roh = (t - letzte) / 1000; letzte = t; const dt = Math.min(.05, Math.max(.001, roh));
    if (document.hidden) return;
    const a = sicht(stageHero), b = sicht(stagePlaner); if (a < .02 && b < .02) return;
    const st = b > a ? stagePlaner : stageHero; if (st !== aktiv) { wechsle(st); stups(); }
    const w = st.clientWidth, h = st.clientHeight; if (w !== bw || h !== bh) { bw = w; bh = h; S.setDpr(dichte(w, h)); S.resize(w, h); stups(); }
    if (ruhig) { if (neu-- <= 0 && Math.abs(scrollY - (bild.y ?? -1)) < 1) return; bild.y = scrollY; }
    uhr += dt; const zeit = ruhig ? 4 : uhr;
    const ziel = z.abend ? 1 : 0; if (abend !== ziel) { abend = ruhig ? ziel : ziel > abend ? Math.min(1, abend + dt * 1.3) : Math.max(0, abend - dt * 1.3); S.setEvening(glatt(abend)); }
    // Nach dem Loslassen dreht sich das Modell von selbst wieder nach vorne
    if (!S.u.drag && !ruhig && t - gedreht > 3500) { S.u.yaw -= Math.round(S.u.yaw / 6.28319) * 6.28319; S.u.yaw *= Math.exp(-dt * 1.8); }
    const wiege = ruhig || S.u.drag ? 0 : Math.sin(uhr * .32) * .07; let pose, r;
    if (st === stageHero) {
      const s = stelle(), p = glatt((s - .25) / .65), H = POSE[schmal() ? 'heroSchmal' : 'hero'], A = rechteck(st, 'hero'), B = rechteck(st, 'tour');
      pose = mixPose(H, POSE.tour, p); r = { x: mix(A.x, B.x, p), y: mix(A.y, B.y, p), w: mix(A.w, B.w, p), h: mix(A.h, B.h, p) }; S.wolken(!schmal());
      const spot = s >= 1 ? karten[Math.min(3, Math.floor(s) - 1)].dataset.spot : null;
      if (p > .5 && !S.u.drag && !ruhig) { S.u.yaw -= Math.round(S.u.yaw / 6.28319) * 6.28319; S.u.yaw *= Math.exp(-dt * 1.6); }
      document.body.classList.toggle('in-tour', p > .3); const nah = p > .6; if (spot !== spotJetzt || nah !== nahJetzt) { stups(); if (spot !== spotJetzt) S.setSpot(spot); spotJetzt = spot; nahJetzt = nah; S.setFeatures(nah ? ['phone'] : ['phone', 'domain']); }
      pose.yaw += wiege * (1 - p * .6);
    } else { const P = POSE[schmal() ? 'planerSchmal' : 'planer'], zw = planerTeile.includes('fan') ? 1 : 0; weit = ruhig ? zw : weit + (zw - weit) * (1 - Math.exp(-dt * 4)); pose = { ...P, t: [P.t[0] + weit * .75, P.t[1], P.t[2]], w: P.w + weit * 2.2, yaw: P.yaw + wiege }; r = rechteck(st, 'planer'); if (!mitWebsite()) pose = { ...pose, t: [0, 2.9, .6], w: pose.w * .86, h: pose.h * .86 }; }
    S.step(dt, zeit); S.view(pose, r); S.render();
    if (st === stagePlaner) beschrifte(t, w, h);
    if (!document.body.classList.contains('bereit')) document.body.classList.add('bereit');
    // Auf schwächeren Geräten die Auflösung senken, damit es flüssig bleibt
    if (!ruhig && ++bilder > 30) { langsam = langsam * .95 + (roh > .045 ? 1 : 0) * .05; if (langsam > .6 && grenze > 6e5) { grenze *= .62; bw = 0; langsam = 0; bilder = 0; } }
  }
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); document.body.classList.remove('bereit'); cv.style.visibility = 'hidden'; kann3D = false; platz(); });
  requestAnimationFrame(bild);
}

// ---------- Start ----------
function uebernehmen(d) { Object.assign(z, d); $('#lokalname').value = z.name; const an = (id) => { const e = document.getElementById(id); if (e) e.checked = true; }; an(`typ-${z.typ}`); an(`paket-${z.paket}`); an(`betreuung-${z.betreuung}`); an(`coaching-${z.coaching}`); EXTRAS.forEach((e) => ($(`#extra-${e.id}`).checked = z.extras.includes(e.id))); if (z.text !== null) feld.value = z.text; zeigeAbend(); lokal(); zeigePreis(); }
uebernehmen({}); // Browser merken sich manchmal alte Häkchen, daher alles auf den Startzustand setzen
try { window.claude?.hot?.snapshot(() => ({ ...z })); window.claude?.hot?.ready?.then((d) => d && uebernehmen(d)); } catch {}
const gl = () => start3D().catch((e) => { S = null; kann3D = false; platz(); console.warn('3D nicht verfügbar:', e.message); });
'requestIdleCallback' in window ? requestIdleCallback(gl, { timeout: 600 }) : setTimeout(gl, 60);
