// Zeichnet die Beispiel-Website, die im 3D-Handy läuft (2D-Canvas).
export const W = 780, H = 1688, BAR = 172;
const DISPLAY = 'Gabarito, sans-serif', TEXT = 'Figtree, sans-serif';
const INK = '#1b1b22', MUTE = '#6a6a76', PAPER = '#ffffff';

// Ältere iPhones (vor iOS 16) kennen roundRect noch nicht
if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) { r = Math.min(r || 0, w / 2, h / 2); this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); };

const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export function fit(g, text, max, size, weight, family) {
  do { g.font = `${weight} ${size}px ${family}`; if (g.measureText(text).width <= max) break; size -= 2; } while (size > 14);
  return size;
}
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
export { shade };

// Positionen der vier Stationen auf der langen Seite
export const SPOTS = { zeiten: { scroll: 1690, x: 560, y: 760 }, karte: { scroll: 900, x: 470, y: 330 }, anruf: { scroll: 0, x: 205, y: 1590 }, route: { scroll: 2044, x: 575, y: 1590 } };

export function drawPage(o) { // o: {name, lokal, farbe, bild}
  const c = canvas(W, 3560), g = c.getContext('2d'), L = o.lokal;
  g.fillStyle = PAPER; g.fillRect(0, 0, W, c.height);
  g.textBaseline = 'alphabetic';
  // Titelbild
  const gr = g.createLinearGradient(0, 0, 0, 1090);
  gr.addColorStop(0, shade(o.farbe, -.28)); gr.addColorStop(1, o.farbe);
  g.fillStyle = gr; g.fillRect(0, 0, W, 1000);
  g.fillStyle = shade(o.farbe, .16); g.beginPath(); g.arc(W * .52, 720, 330, 0, 7); g.fill();
  if (o.bild) g.drawImage(o.bild, 50, 400, 680, 680);
  g.fillStyle = '#fff';
  const parts = o.name.trim() || 'Ihr Lokal';
  const s = fit(g, parts, W - 110, 104, 800, DISPLAY);
  g.fillText(parts, 55, 245);
  g.font = `500 37px ${TEXT}`; g.fillStyle = 'rgba(255,255,255,.92)'; g.fillText(L.zeile, 57, 245 + Math.max(58, s * .62));
  const offen = 'Jetzt geöffnet ' + L.heute.replace(':00 Uhr', ' Uhr'); g.font = `700 32px ${TEXT}`;
  g.fillStyle = 'rgba(255,255,255,.95)'; rr(g, 55, 352, g.measureText(offen).width + 98, 74, 37); g.fill();
  g.fillStyle = '#1f9d57'; g.beginPath(); g.arc(95, 389, 11, 0, 7); g.fill();
  g.fillStyle = INK; g.font = `700 32px ${TEXT}`; g.fillText(offen, 122, 400);
  // Speisekarte
  let y = 1130;
  g.fillStyle = INK; g.font = `800 72px ${DISPLAY}`; g.fillText('Speisekarte', 55, y); y += 40;
  for (const [n, d, p] of L.karte) {
    g.fillStyle = INK; fit(g, n, 510, 42, 700, TEXT); g.fillText(n, 55, y + 62);
    g.fillStyle = MUTE; g.font = `400 31px ${TEXT}`; g.fillText(d, 55, y + 106);
    g.fillStyle = o.farbe; g.font = `800 46px ${DISPLAY}`; g.textAlign = 'right'; g.fillText(p + ' €', W - 55, y + 74); g.textAlign = 'left';
    g.fillStyle = '#e7e5e3'; g.fillRect(55, y + 138, W - 110, 2); y += 140;
  }
  // Öffnungszeiten
  y = 1965;
  g.fillStyle = '#f5f2ee'; g.fillRect(0, 1905, W, 840);
  g.fillStyle = INK; g.font = `800 72px ${DISPLAY}`; g.fillText('Öffnungszeiten', 55, y + 60); y += 105;
  ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'].forEach((d, i) => {
    const heute = i === 4;
    if (heute) { g.fillStyle = o.farbe; rr(g, 35, y + 6, W - 70, 74, 20); g.fill(); }
    g.fillStyle = heute ? '#fff' : INK; g.font = `${heute ? 800 : 500} 37px ${TEXT}`;
    g.fillText(heute ? d + ' · heute' : d, 65, y + 56); g.textAlign = 'right';
    g.fillText(i === 6 ? 'Ruhetag' : L.offen, W - 65, y + 56); g.textAlign = 'left'; y += 84;
  });
  // Anfahrt
  g.fillStyle = INK; g.font = `800 72px ${DISPLAY}`; g.fillText('So finden Sie uns', 55, 2860);
  g.save(); rr(g, 55, 2905, W - 110, 440, 34); g.clip();
  g.fillStyle = '#e9e4da'; g.fillRect(0, 2900, W, 460);
  g.fillStyle = '#cfe3c4'; g.fillRect(500, 2900, 260, 170); g.fillStyle = '#bcd9ee'; g.beginPath(); g.moveTo(55, 3240); g.bezierCurveTo(260, 3180, 420, 3350, 760, 3270); g.lineTo(760, 3360); g.lineTo(55, 3360); g.fill();
  g.strokeStyle = '#fff'; g.lineWidth = 26; g.lineCap = 'round';
  for (const [a, b, d, e] of [[40, 3010, 760, 3090], [210, 2890, 160, 3360], [470, 2890, 430, 3360], [40, 3170, 760, 3200]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(d, e); g.stroke(); }
  g.strokeStyle = '#2b62d9'; g.lineWidth = 14; g.beginPath(); g.moveTo(177, 3300); g.lineTo(192, 3177); g.lineTo(445, 3187); g.lineTo(456, 3075); g.stroke();
  g.fillStyle = o.farbe; g.beginPath(); g.arc(457, 3010, 40, Math.PI * .85, Math.PI * .15); g.lineTo(457, 3078); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(457, 3006, 15, 0, 7); g.fill();
  g.restore();
  g.fillStyle = MUTE; g.font = `400 29px ${TEXT}`; g.fillText('Impressum   ·   Datenschutz', 55, 3440);
  return c;
}

const ICON = {
  tel: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.8 2z',
  route: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
};
export function compose(g, page, o) { // o: {scroll, farbe, spot, puls, uhr}
  g.clearRect(0, 0, W, H);
  g.drawImage(page, 0, o.scroll, W, H, 0, 0, W, H);
  // Statusleiste
  const top = o.scroll < 860;
  if (!top) { g.fillStyle = 'rgba(255,255,255,.96)'; g.fillRect(0, 0, W, 104); }
  g.fillStyle = top ? '#fff' : INK; g.font = `700 33px ${TEXT}`; g.fillText(o.uhr, 74, 68);
  g.lineWidth = 4; g.strokeStyle = g.fillStyle; rr(g, 650, 42, 52, 27, 8); g.stroke(); rr(g, 656, 48, 34, 15, 4); g.fill();
  for (let i = 0; i < 4; i++) g.fillRect(592 + i * 12, 63 - i * 6, 8, 6 + i * 6);
  // Fußleiste mit den zwei wichtigsten Knöpfen
  g.fillStyle = '#fff'; g.shadowColor = 'rgba(0,0,0,.2)'; g.shadowBlur = 26; g.fillRect(0, H - BAR, W, BAR); g.shadowBlur = 0; g.shadowColor = 'transparent';
  for (const [x, key, txt, voll] of [[36, 'tel', 'Anrufen', 1], [402, 'route', 'Route', 0]]) {
    const y = H - BAR + 26;
    g.fillStyle = voll ? o.farbe : '#fff'; g.strokeStyle = o.farbe; g.lineWidth = 4; rr(g, x, y, 342, 98, 49); g.fill(); g.stroke();
    g.fillStyle = g.strokeStyle = voll ? '#fff' : o.farbe; g.font = `700 41px ${TEXT}`; g.fillText(txt, x + 142, y + 64);
    g.save(); g.translate(x + 78, y + 27); g.scale(1.9, 1.9); g.lineWidth = 2; g.stroke(new Path2D(ICON[key])); g.restore();
  }
  g.fillStyle = '#1b1b22'; rr(g, W / 2 - 120, H - 20, 240, 8, 4); g.fill();
  // Fingertipp
  if (o.spot && o.puls > 0) {
    const p = o.puls;
    g.strokeStyle = `rgba(255,255,255,${.95 * p})`; g.fillStyle = `rgba(27,27,34,${.26 * p})`; g.lineWidth = 8;
    g.beginPath(); g.arc(o.spot.x, o.spot.y, 58 + 14 * o.welle, 0, 7); g.fill(); g.stroke();
  }
}

// Schmale Zusatzseiten für das Premium-Paket
export function drawSub(kind, o) {
  const c = canvas(420, 880), g = c.getContext('2d'), L = o.lokal;
  g.fillStyle = '#fff'; g.fillRect(0, 0, 420, 880); g.fillStyle = o.farbe; g.fillRect(0, 0, 420, 250);
  g.fillStyle = '#fff'; const t = { mittag: 'Mittagsmenü', catering: 'Catering', en: 'Menu' }[kind];
  fit(g, t, 350, 62, 800, DISPLAY); g.fillText(t, 34, 150); g.font = `500 25px ${TEXT}`;
  g.fillText({ mittag: 'Montag bis Freitag', catering: 'Für Feiern und Firmen', en: 'English version' }[kind], 36, 196);
  let y = 300;
  if (kind === 'en') for (const [n, p] of L.en) { g.fillStyle = INK; fit(g, n, 250, 30, 700, TEXT); g.fillText(n, 34, y + 40); g.fillStyle = o.farbe; g.font = `800 32px ${DISPLAY}`; g.textAlign = 'right'; g.fillText(p + ' €', 386, y + 40); g.textAlign = 'left'; g.fillStyle = '#e7e5e3'; g.fillRect(34, y + 72, 352, 2); y += 92; }
  else if (kind === 'mittag') ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'].forEach((d, i) => { g.fillStyle = i === 1 ? shade(o.farbe, .84) : '#f5f2ee'; rr(g, 26, y, 368, 90, 18); g.fill(); g.fillStyle = INK; g.font = `700 27px ${TEXT}`; g.fillText(d, 48, y + 40); g.fillStyle = MUTE; g.fillRect(48, y + 56, 190 - (i % 3) * 34, 9); g.fillStyle = o.farbe; g.font = `800 28px ${DISPLAY}`; g.textAlign = 'right'; g.fillText('9,90 €', 374, y + 56); g.textAlign = 'left'; y += 104; });
  else { if (o.bild) g.drawImage(o.bild, 30, 250, 360, 360); g.fillStyle = '#d9d5cf'; [340, 300, 250].forEach((w, i) => g.fillRect(36, 650 + i * 28, w, 11)); g.fillStyle = o.farbe; rr(g, 34, 760, 352, 74, 37); g.fill(); g.fillStyle = '#fff'; g.font = `700 29px ${TEXT}`; g.fillText('Anfrage senden', 108, 807); }
  return c;
}
