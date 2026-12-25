// Prozedurale Texturen (Canvas 2D) – keine externen Bilder nötig.
import * as THREE from 'three';

export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mk(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d', { willReadFrequently: true })];
}

function tex(c, { srgb = true, repeat = false } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

// weicher, elliptischer Fleck (funktioniert ohne ctx.filter, auch in Safari)
function soft(g, x, y, rx, ry, col, alpha, rot = 0) {
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.scale(1, ry / rx);
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx);
  gr.addColorStop(0, `rgba(${col},${alpha})`);
  gr.addColorStop(1, `rgba(${col},0)`);
  g.fillStyle = gr;
  g.beginPath();
  g.arc(0, 0, rx, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

function grain(g, w, h, amount, r, tint = [1, 0.85, 0.7]) {
  const img = g.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (r() - 0.5) * amount;
    d[i] += n * tint[0];
    d[i + 1] += n * tint[1];
    d[i + 2] += n * tint[2];
  }
  g.putImageData(img, 0, 0);
}

// Oberfläche des Drehspießes: Farbe + Bump (horizontale Fleischschichten, Röstung, Saft)
export function meatMaps(seed = 3) {
  const r = rng(seed);
  const S = 1024;
  const [c, g] = mk(S, S);
  const [b, h] = mk(S, S);
  g.fillStyle = '#6a2f17';
  g.fillRect(0, 0, S, S);
  h.fillStyle = '#7a7a7a';
  h.fillRect(0, 0, S, S);

  // feine Schichtung: viele kurze, leicht gewellte Streifen statt durchgehender Ringe
  for (let i = 0; i < 1500; i++) {
    const y = r() * S;
    const x0 = r() * S;
    const len = 60 + r() * 420;
    const th = 1.5 + r() * 6;
    const k = r();
    const col = k < 0.3 ? '74,31,13' : k < 0.62 ? '116,54,25' : k < 0.9 ? '156,86,44' : '196,130,80';
    const alpha = 0.18 + r() * 0.4;
    const gray = Math.floor(60 + r() * 150);
    const amp = 0.5 + r() * 2.5;
    const fq = 0.01 + r() * 0.03;
    for (const ox of [-S, 0]) {
      const p = new Path2D();
      for (let x = 0; x <= len; x += 10) p.lineTo(x0 + ox + x, y + Math.sin(x * fq) * amp);
      for (let x = len; x >= 0; x -= 10) p.lineTo(x0 + ox + x, y + th * Math.sin((x / len) * Math.PI) + Math.sin(x * fq + 0.8) * amp);
      p.closePath();
      g.fillStyle = `rgba(${col},${alpha})`;
      g.fill(p);
      h.fillStyle = `rgba(${gray},${gray},${gray},0.55)`;
      h.fill(p);
    }
  }
  // Röstflecken, Karamellisierung, helle Fettstellen (horizontal nahtlos)
  for (let i = 0; i < 300; i++) {
    const x = r() * S;
    const yy = r() * S;
    const rx = 8 + r() * 60;
    const ry = 3 + r() * 13;
    const k = r();
    const a = 0.3 + r() * 0.4;
    const col = k < 0.42 ? '34,12,4' : k < 0.8 ? '96,40,14' : '222,150,86';
    const hv = k < 0.42 ? '40,40,40' : k < 0.8 ? '110,110,110' : '190,190,190';
    for (const ox of [-S, 0, S]) {
      soft(g, x + ox, yy, rx, ry, col, a * (k < 0.8 ? 1 : 0.7));
      soft(h, x + ox, yy, rx, ry, hv, 0.45);
    }
  }
  // Saftspuren nach unten
  for (let i = 0; i < 70; i++) {
    const x = r() * S;
    const y0 = r() * S;
    const len = 30 + r() * 140;
    const w = 1.5 + r() * 3.5;
    const lg = g.createLinearGradient(0, y0, 0, y0 + len);
    lg.addColorStop(0, 'rgba(48,18,6,0.35)');
    lg.addColorStop(1, 'rgba(48,18,6,0)');
    g.fillStyle = lg;
    g.fillRect(x, y0, w, len);
  }
  grain(g, S, S, 26, r);
  grain(h, S, S, 30, r, [1, 1, 1]);

  const map = tex(c, { repeat: true });
  const bump = tex(b, { srgb: false, repeat: true });
  map.repeat.set(2, 1);
  bump.repeat.set(2, 1);
  return { map, bump };
}

// Fladenbrot: Kruste (oben, mit Rautenmuster, Schwarzkümmel & Sesam), Krume (innen), Seite
export function breadMaps(seed = 11) {
  const r = rng(seed);
  const S = 1024;
  const [c, g] = mk(S, S);
  const rg = g.createRadialGradient(S * 0.45, S * 0.45, S * 0.05, S * 0.4, S * 0.4, S * 0.85);
  rg.addColorStop(0, '#e6ae60');
  rg.addColorStop(0.55, '#d39243');
  rg.addColorStop(1, '#a9631f');
  g.fillStyle = rg;
  g.fillRect(0, 0, S, S);
  // Rautenmuster (eingedrückt)
  g.save();
  g.translate(S / 2, S / 2);
  g.rotate(Math.PI / 4);
  for (let k = -S; k <= S; k += 120) {
    for (const [w, a] of [[34, 0.05], [18, 0.08], [8, 0.12]]) {
      g.strokeStyle = `rgba(118,58,16,${a})`;
      g.lineWidth = w;
      g.beginPath();
      g.moveTo(k, -S);
      g.lineTo(k, S);
      g.stroke();
      g.beginPath();
      g.moveTo(-S, k);
      g.lineTo(S, k);
      g.stroke();
    }
  }
  g.restore();
  for (let i = 0; i < 220; i++) {
    const light = r() < 0.55;
    const rx = 8 + r() * 36;
    soft(g, r() * S, r() * S, rx, rx * (0.45 + r() * 0.5), light ? '248,208,142' : '118,54,14', 0.12 + r() * 0.22, r() * 3);
  }
  for (let i = 0; i < 230; i++) {
    const x = r() * S;
    const yy = r() * S;
    g.save();
    g.translate(x, yy);
    g.rotate(r() * Math.PI);
    if (r() < 0.6) {
      g.fillStyle = '#1a120d';
      g.beginPath();
      g.ellipse(0, 0, 8, 4.6, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,0.22)';
      g.beginPath();
      g.ellipse(-2, -1.4, 2.6, 1.2, 0, 0, Math.PI * 2);
      g.fill();
    } else {
      g.fillStyle = '#f2dcae';
      g.beginPath();
      g.ellipse(0, 0, 11, 6, 0, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = 'rgba(150,104,52,0.55)';
      g.lineWidth = 1.5;
      g.stroke();
    }
    g.restore();
  }
  grain(g, S, S, 14, r);

  const [c2, g2] = mk(512, 512);
  g2.fillStyle = '#f0dcb6';
  g2.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 520; i++) {
    const rx = 1.5 + r() * 8;
    soft(g2, r() * 512, r() * 512, rx, rx * (0.5 + r() * 0.6), '168,124,72', 0.35, r() * 3);
  }
  grain(g2, 512, 512, 14, r);

  const [c3, g3] = mk(512, 256);
  g3.fillStyle = '#c47e3a';
  g3.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 160; i++) {
    const rx = 6 + r() * 26;
    soft(g3, r() * 512, r() * 256, rx, rx * 0.5, r() < 0.5 ? '238,184,112' : '120,58,18', 0.25, r() * 3);
  }
  grain(g3, 512, 256, 16, r);

  const side = tex(c3, { repeat: true });
  side.repeat.set(2, 2);
  return { crust: tex(c), crumb: tex(c2), side };
}

// Fleischscheibe (vom Spieß geschnitten)
export function sliceTex(seed = 5) {
  const r = rng(seed);
  const [c, g] = mk(256, 128);
  g.fillStyle = '#8a4421';
  g.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 46; i++) {
    g.fillStyle = `rgba(${r() < 0.5 ? '108,48,20' : '168,96,52'},${0.3 + r() * 0.45})`;
    g.fillRect(0, r() * 128, 256, 1 + r() * 5);
  }
  for (let i = 0; i < 40; i++) soft(g, r() * 256, r() * 128, 10 + r() * 30, 4 + r() * 10, r() < 0.6 ? '50,18,6' : '210,140,80', 0.35);
  const eg = g.createLinearGradient(0, 0, 0, 128);
  eg.addColorStop(0, 'rgba(36,12,4,0.95)');
  eg.addColorStop(0.2, 'rgba(60,22,8,0)');
  eg.addColorStop(0.8, 'rgba(60,22,8,0)');
  eg.addColorStop(1, 'rgba(36,12,4,0.9)');
  g.fillStyle = eg;
  g.fillRect(0, 0, 256, 128);
  grain(g, 256, 128, 24, r);
  return tex(c);
}

export function tomatoTex() {
  const S = 256;
  const [c, g] = mk(S, S);
  const m = S / 2;
  g.fillStyle = '#b3170e';
  g.fillRect(0, 0, S, S);
  const fg = g.createRadialGradient(m, m, 8, m, m, m);
  fg.addColorStop(0, '#f2694a');
  fg.addColorStop(0.8, '#de3b24');
  fg.addColorStop(0.93, '#c4200f');
  fg.addColorStop(1, '#9c120a');
  g.fillStyle = fg;
  g.beginPath();
  g.arc(m, m, m - 1, 0, Math.PI * 2);
  g.fill();
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2 + 0.4;
    g.save();
    g.translate(m + Math.cos(a) * m * 0.47, m + Math.sin(a) * m * 0.47);
    g.rotate(a + Math.PI / 2);
    const lg = g.createRadialGradient(0, 0, 2, 0, 0, m * 0.32);
    lg.addColorStop(0, 'rgba(255,176,124,0.95)');
    lg.addColorStop(1, 'rgba(242,110,70,0.15)');
    g.fillStyle = lg;
    g.beginPath();
    g.ellipse(0, 0, m * 0.32, m * 0.2, 0, 0, Math.PI * 2);
    g.fill();
    for (let s = 0; s < 7; s++) {
      g.fillStyle = 'rgba(250,224,140,0.95)';
      g.beginPath();
      g.ellipse((s - 3) * 6, Math.sin(s * 1.7) * 5, 3.4, 2, 0.5, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }
  soft(g, m, m, 26, 26, '255,196,156', 0.8);
  return tex(c);
}

export function cucumberTex() {
  const S = 256;
  const [c, g] = mk(S, S);
  const m = S / 2;
  g.fillStyle = '#2c5418';
  g.fillRect(0, 0, S, S);
  const fg = g.createRadialGradient(m, m, 4, m, m, m);
  fg.addColorStop(0, '#f1f6d2');
  fg.addColorStop(0.55, '#dcebb0');
  fg.addColorStop(0.86, '#b9d78a');
  fg.addColorStop(0.9, '#3f7424');
  fg.addColorStop(1, '#244815');
  g.fillStyle = fg;
  g.beginPath();
  g.arc(m, m, m - 1, 0, Math.PI * 2);
  g.fill();
  for (let k = 0; k < 3; k++) {
    g.save();
    g.translate(m, m);
    g.rotate((k * Math.PI * 2) / 3);
    for (let s = 0; s < 5; s++) {
      g.fillStyle = 'rgba(252,252,236,0.9)';
      g.beginPath();
      g.ellipse(14 + s * 7, 0, 4, 2.4, 0, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }
  return tex(c);
}

// Salatblatt mit Transparenz (Kontur gekräuselt)
export function lettuceTex(seed = 21) {
  const r = rng(seed);
  const S = 256;
  const [c, g] = mk(S, S);
  g.clearRect(0, 0, S, S);
  const p = new Path2D();
  const N = 120;
  const ph1 = r() * 6;
  const ph2 = r() * 6;
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2;
    const rr = (0.41 + 0.05 * Math.sin(t * 3 + ph1) + 0.022 * Math.sin(t * 13 + ph2) + 0.01 * Math.sin(t * 29)) * S;
    const x = S / 2 + Math.cos(t) * rr;
    const y = S / 2 + Math.sin(t) * rr * 0.82;
    i ? p.lineTo(x, y) : p.moveTo(x, y);
  }
  const gr = g.createRadialGradient(S * 0.5, S * 0.92, 4, S * 0.5, S * 0.5, S * 0.56);
  gr.addColorStop(0, '#f4f8d6');
  gr.addColorStop(0.42, '#bfe070');
  gr.addColorStop(1, '#56a02a');
  g.fillStyle = gr;
  g.fill(p);
  g.save();
  g.clip(p);
  g.strokeStyle = 'rgba(244,252,214,0.6)';
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(S / 2, S * 0.95);
  g.quadraticCurveTo(S * 0.53, S * 0.5, S * 0.5, S * 0.08);
  g.stroke();
  g.lineWidth = 1.6;
  for (let k = 0; k < 8; k++) {
    const y = S * (0.2 + k * 0.085);
    g.beginPath();
    g.moveTo(S * 0.5, y);
    g.quadraticCurveTo(S * 0.3, y - 12, S * 0.08, y - 24);
    g.moveTo(S * 0.5, y);
    g.quadraticCurveTo(S * 0.7, y - 12, S * 0.92, y - 24);
    g.stroke();
  }
  g.restore();
  return tex(c);
}

// Glühende Keramik-Brenner des Grills
export function burnerTex() {
  const W = 512;
  const H = 1024;
  const [c, g] = mk(W, H);
  g.fillStyle = '#080402';
  g.fillRect(0, 0, W, H);
  const cols = 3;
  const rows = 7;
  const px = 24;
  const py = 30;
  const gx = 18;
  const gy = 20;
  const tw = (W - px * 2 - gx * (cols - 1)) / cols;
  const th = (H - py * 2 - gy * (rows - 1)) / rows;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const x = px + i * (tw + gx);
      const y = py + j * (th + gy);
      const lg = g.createLinearGradient(x, y, x, y + th);
      lg.addColorStop(0, '#ff5a14');
      lg.addColorStop(0.5, '#ff8526');
      lg.addColorStop(1, '#d53a0c');
      g.fillStyle = lg;
      g.beginPath();
      g.roundRect ? g.roundRect(x, y, tw, th, 10) : g.rect(x, y, tw, th);
      g.fill();
      g.fillStyle = 'rgba(110,22,4,0.6)';
      for (let yy = y + 7, row = 0; yy < y + th - 4; yy += 9, row++) {
        for (let xx = x + 6 + (row % 2) * 4.5; xx < x + tw - 4; xx += 9) {
          g.beginPath();
          g.arc(xx, yy, 2.6, 0, Math.PI * 2);
          g.fill();
        }
      }
      soft(g, x + tw / 2, y + th / 2, tw * 0.62, th * 0.62, '255,226,160', 0.4);
    }
  }
  return tex(c);
}

export function radialTex(size, stops) {
  const [c, g] = mk(size, size);
  const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [o, col] of stops) gr.addColorStop(o, col);
  g.fillStyle = gr;
  g.fillRect(0, 0, size, size);
  return tex(c);
}

// Dürüm: Teigfladen (Lavash), Anschnitt mit Füllung, Papier-Manschette mit Logo
export function lavashTex(seed = 31) {
  const r = rng(seed);
  const S = 512;
  const [c, g] = mk(S, S);
  g.fillStyle = '#efd5a5';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 90; i++) {
    const x = r() * S;
    const y = r() * S;
    const big = r() < 0.25;
    const rx = big ? 18 + r() * 30 : 4 + r() * 10;
    for (const [ox, oy] of [[0, 0], [-S, 0], [S, 0], [0, -S], [0, S]]) soft(g, x + ox, y + oy, rx, rx * (0.5 + r() * 0.5), big ? '176,112,52' : '120,66,24', big ? 0.28 : 0.55, r() * 3);
  }
  for (let i = 0; i < 40; i++) {
    const x = r() * S;
    const y = r() * S;
    const rx = 20 + r() * 40;
    const ry = 10 + r() * 20;
    const rot = r() * 3;
    for (const [ox, oy] of [[0, 0], [-S, 0], [S, 0], [0, -S], [0, S]]) soft(g, x + ox, y + oy, rx, ry, '255,244,220', 0.3, rot);
  }
  // Grillstreifen vom Kontaktgrill: schräge Bänder auf zwei gepressten Seiten (in u und v kachelbar)
  const img = g.getImageData(0, 0, S, S);
  const d = img.data;
  for (let y = 0; y < S; y++) {
    const v = y / S;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      const band = Math.max(0, (Math.cos(2 * Math.PI * (4 * u + 3 * v)) - 0.5) / 0.5);
      const side = Math.pow(Math.max(0, Math.cos(2 * Math.PI * u)), 0.6);
      const vary = 0.65 + 0.35 * Math.sin(2 * Math.PI * (2 * u + v + 0.2)) * Math.cos(2 * Math.PI * (3 * v + 0.1));
      const k = band * band * side * vary;
      const i = (y * S + x) * 4;
      d[i] *= 1 - 0.4 * k;
      d[i + 1] *= 1 - 0.5 * k;
      d[i + 2] *= 1 - 0.62 * k;
    }
  }
  g.putImageData(img, 0, 0);
  grain(g, S, S, 12, r);
  return tex(c, { repeat: true });
}

export function durumEndTex(seed = 41) {
  const r = rng(seed);
  const S = 256;
  const m = S / 2;
  const [c, g] = mk(S, S);
  g.fillStyle = '#e9c993';
  g.beginPath();
  g.arc(m, m, m, 0, Math.PI * 2);
  g.fill();
  g.save();
  g.beginPath();
  g.arc(m, m, m * 0.8, 0, Math.PI * 2);
  g.clip();
  g.fillStyle = '#7b3a1a';
  g.fillRect(0, 0, S, S);
  const blob = (col, n, rmin, rmax) => {
    for (let i = 0; i < n; i++) {
      g.fillStyle = col;
      g.beginPath();
      g.ellipse(r() * S, r() * S, rmin + r() * (rmax - rmin), rmin * 0.6 + r() * (rmax - rmin) * 0.6, r() * 3, 0, Math.PI * 2);
      g.fill();
    }
  };
  blob('#5a2610', 40, 6, 16);
  blob('#a65a2b', 34, 5, 12);
  blob('#c07a3e', 16, 4, 9);
  blob('#7fb648', 34, 6, 15);
  blob('#b4dc72', 22, 4, 10);
  blob('#d8331f', 16, 5, 10);
  // Rotkraut- und Zwiebelstreifen
  for (let i = 0; i < 70; i++) {
    const x = r() * S;
    const y = r() * S;
    const a = r() * Math.PI;
    const l = 6 + r() * 14;
    g.strokeStyle = r() < 0.55 ? '#6a1f70' : '#efe2ef';
    g.lineWidth = 1.5 + r() * 2;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + Math.cos(a + 0.6) * l * 0.6, y + Math.sin(a + 0.6) * l * 0.6, x + Math.cos(a) * l, y + Math.sin(a) * l);
    g.stroke();
  }
  blob('#f4efe4', 18, 3, 9);
  g.restore();
  g.strokeStyle = 'rgba(160,104,48,0.75)';
  g.lineWidth = 3;
  g.beginPath();
  for (let i = 0; i <= 200; i++) {
    const t = i / 200;
    const a = t * Math.PI * 2 * 2.2;
    const rr = m * (0.8 + 0.2 * t);
    const x = m + Math.cos(a) * rr;
    const y = m + Math.sin(a) * rr;
    i ? g.lineTo(x, y) : g.moveTo(x, y);
  }
  g.stroke();
  grain(g, S, S, 16, r);
  return tex(c);
}

export function paperTex(seed = 51) {
  const r = rng(seed);
  const W = 1024;
  const H = 256;
  const [c, g] = mk(W, H);
  const draw = () => {
    g.fillStyle = '#f6f3ec';
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < 60; i++) {
      const x = r() * W;
      const w = 6 + r() * 30;
      const lg = g.createLinearGradient(x, 0, x + w, 0);
      lg.addColorStop(0, 'rgba(0,0,0,0)');
      lg.addColorStop(0.5, `rgba(60,40,20,${0.04 + r() * 0.08})`);
      lg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = lg;
      g.fillRect(x, 0, w, H);
    }
    g.fillStyle = '#e4252c';
    g.fillRect(0, 96, W, 64);
    g.fillStyle = '#ffffff';
    g.font = "40px Anton, Impact, 'Arial Narrow', sans-serif";
    g.textBaseline = 'middle';
    for (const x of [40, 552]) g.fillText('KEBAPHAUS GRATWEIN', x, 130);
  };
  draw();
  const t = tex(c, { repeat: true });
  if (document.fonts && document.fonts.load) {
    document.fonts.load("40px Anton").then(() => {
      draw();
      t.needsUpdate = true;
    }).catch(() => {});
  }
  return t;
}
