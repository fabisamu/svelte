// Alle 3D-Modelle, vollständig aus Code gebaut (keine Fremddateien).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { fit, shade } from './screen.js';

export function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
const cache = new Map();
export function mat(color, rough = 0.75, metal = 0, extra) {
  const key = extra ? null : `${color}|${rough}|${metal}`;
  if (key && cache.has(key)) return cache.get(key);
  const m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  if (key) cache.set(key, m);
  return m;
}
export const accent = new THREE.MeshStandardMaterial({ color: '#c2402a', roughness: 0.7 });
export const glow = { // Materialien, die abends leuchten
  innen: new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#ffffff', emissiveIntensity: 0.25 }),
  fenster: new THREE.MeshPhysicalMaterial({ color: '#7f9fb8', roughness: 0.12, metalness: 0.1, emissive: '#ffb65c', emissiveIntensity: 0 }),
  lampe: new THREE.MeshStandardMaterial({ color: '#fff3d8', roughness: 0.4, emissive: '#ffc879', emissiveIntensity: 0.2 }),
};
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const canvasTex = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };

export function mesh(geo, m, x = 0, y = 0, z = 0, o = {}) {
  const k = new THREE.Mesh(geo, m); k.position.set(x, y, z); k.castShadow = o.cast !== false; k.receiveShadow = true;
  if (o.rot) k.rotation.set(...o.rot); if (o.scale) k.scale.set(...[].concat(o.scale)); return k;
}
const box = (w, h, d, m, x, y, z, r = 0.03, o) => mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, y, z, o);
const cyl = (r1, r2, h, m, x, y, z, seg = 24, o) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m, x, y, z, o);
const ball = (r, m, x, y, z, o) => mesh(new THREE.SphereGeometry(r, 24, 18), m, x, y, z, o);
const lathe = (pts, m, x, y, z, seg = 40) => mesh(new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), seg), m, x, y, z);
const group = (...kids) => { const g = new THREE.Group(); kids.flat().forEach((k) => k && g.add(k)); return g; };
function tube(pts, r, m, closed = false, seg = 40) { return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V(...p)), closed), seg, r, 10, closed), m); }
function roundRectShape(w, h, r) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; }
function planeUV(geo, w, h) { const p = geo.attributes.position, u = geo.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); return geo; }
const bark = '#6d4a32';

// ---------- Lokal ----------
function interior() {
  const [c, g] = canvas(1024, 512), r = rng(7);
  const bg = g.createLinearGradient(0, 0, 0, 512); bg.addColorStop(0, '#d98b45'); bg.addColorStop(.5, '#f3c27c'); bg.addColorStop(1, '#8a4f2c'); g.fillStyle = bg; g.fillRect(0, 0, 1024, 512);
  for (let s = 0; s < 3; s++) { const y = 120 + s * 82; g.fillStyle = '#6b3d22'; g.fillRect(60, y, 620, 9);
    for (let x = 74; x < 660;) { const w = 13 + r() * 20, h = 26 + r() * 34; g.fillStyle = ['#c2402a', '#f6e7cd', '#5b7f5a', '#a8612c', '#e0a13d', '#7b2f27', '#fff4df'][Math.floor(r() * 7)]; g.beginPath(); g.roundRect(x, y - h, w, h, 5); g.fill(); x += w + 7 + r() * 12; } }
  g.fillStyle = '#5a331e'; g.fillRect(0, 388, 1024, 124); g.fillStyle = '#7b4a2b'; for (let x = 0; x < 1024; x += 64) g.fillRect(x + 4, 398, 54, 114); g.fillStyle = '#f7ddb1'; g.fillRect(0, 372, 1024, 18);
  g.fillStyle = '#3f2a20'; g.beginPath(); g.roundRect(716, 66, 250, 190, 12); g.fill(); g.fillStyle = '#ffeccd'; for (let i = 0; i < 5; i++) { g.fillRect(742, 100 + i * 30, 110 - (i % 2) * 24, 8); g.fillRect(906, 100 + i * 30, 34, 8); }
  g.fillStyle = '#4a2d20'; g.beginPath(); g.arc(560, 262, 34, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(516, 296, 88, 82, 26); g.fill(); g.fillStyle = '#e8b48c'; g.beginPath(); g.arc(560, 272, 27, 0, 7); g.fill();
  for (const x of [190, 420, 840]) { const l = g.createRadialGradient(x, 40, 4, x, 40, 190); l.addColorStop(0, 'rgba(255,244,205,.95)'); l.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = l; g.fillRect(x - 200, 0, 400, 260); }
  return canvasTex(c);
}
function windowUnit(w, h, shutters = true) {
  const white = mat('#fbf6ea', .6), g = group(box(w + .16, h + .16, .1, white, 0, 0, 0), mesh(new THREE.BoxGeometry(w, h, .06), glow.fenster, 0, 0, .04, { cast: false }), box(.045, h, .05, white, 0, 0, .075, .01), box(w, .045, .05, white, 0, h * .12, .075, .01), box(w + .3, .07, .2, white, 0, -h / 2 - .1, .08));
  if (shutters) for (const s of [-1, 1]) { const sh = group(box(w * .5, h + .12, .06, accent, 0, 0, 0, .02)); for (let i = 0; i < 7; i++) sh.add(box(w * .4, .03, .03, accent, 0, -h / 2 + .14 + i * (h - .22) / 6, .035, .01, { cast: false })); sh.position.set(s * (w * .77 + .08), 0, .03); g.add(sh); }
  return g;
}
function flowerBox(w, r) {
  const g = group(box(w, .16, .18, mat('#7a4a2e', .8), 0, 0, 0)), leaf = new THREE.InstancedMesh(new THREE.SphereGeometry(.075, 8, 6), mat('#4f8a4a', .9), 26), bl = new THREE.InstancedMesh(new THREE.SphereGeometry(.045, 8, 6), mat('#e8503a', .7), 18), m = new THREE.Matrix4();
  for (let i = 0; i < 26; i++) leaf.setMatrixAt(i, m.makeTranslation((r() - .5) * w * .95, .1 + r() * .09, (r() - .3) * .2));
  for (let i = 0; i < 18; i++) bl.setMatrixAt(i, m.makeTranslation((r() - .5) * w * .95, .15 + r() * .1, .02 + r() * .13));
  leaf.castShadow = true; g.add(leaf, bl); return g;
}
function awning(w, attachY, z0) {
  const n = 15, sw = w / n, prof = []; for (let i = 0; i <= 7; i++) { const t = i / 7; prof.push([attachY - .5 * t - .1 * Math.sin(t * Math.PI) * -1, z0 + 1.12 * t]); }
  const parts = [[], []];
  for (let s = 0; s < n; s++) {
    const x0 = -w / 2 + s * sw, x1 = x0 + sw, pos = [], idx = [];
    prof.forEach(([y, z]) => pos.push(x0, y, z, x1, y, z));
    for (let i = 0; i < prof.length - 1; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); parts[s % 2].push(g.toNonIndexed());
    const [ey, ez] = prof[prof.length - 1], sh = new THREE.Shape(); sh.moveTo(x0, ey); sh.lineTo(x1, ey); sh.lineTo(x1, ey - .12); sh.absarc((x0 + x1) / 2, ey - .12, sw / 2, 0, Math.PI, true); sh.lineTo(x0, ey);
    const v = new THREE.ShapeGeometry(sh, 8); v.deleteAttribute('uv'); v.translate(0, 0, ez); parts[s % 2].push(v.toNonIndexed());
  }
  const a = accent.clone(); a.side = THREE.DoubleSide; const b = mat('#fff8ec', .8, 0, { side: THREE.DoubleSide });
  const g = group(mesh(mergeGeometries(parts[0]), a), mesh(mergeGeometries(parts[1]), b)); g.userData.accent = a;
  for (const s of [-1, 1]) g.add(tube([[s * w / 2, attachY - .55, z0], [s * w / 2, attachY - .5, z0 + 1.1]], .022, mat('#3c4250', .4, .6), false, 4));
  return g;
}
function roof(w, d, y) {
  const g = new THREE.Group(), over = .34, run = d / 2 + over, rise = 1.75, len = Math.hypot(run, rise), ang = Math.atan2(rise, run), r = rng(31);
  const rows = 11, cols = 32, tw = (w + .5) / cols, th = len / rows, geo = new THREE.CylinderGeometry(tw * .56, tw * .5, th * 1.22, 8, 1, true, -Math.PI / 2, Math.PI);
  const inst = new THREE.InstancedMesh(geo, mat('#ffffff', .82, 0, { side: THREE.DoubleSide }), rows * cols * 2), m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(); let i = 0;
  for (const s of [1, -1]) for (let a = 0; a < rows; a++) for (let b = 0; b < cols; b++) {
    const t = (a + .5) / rows, px = -(w + .5) / 2 + (b + .5) * tw, py = y + rise * (1 - t) + .05 + (a % 1) , pz = s * run * t;
    q.setFromEuler(new THREE.Euler(s * (Math.PI / 2 - ang) * 1 , s < 0 ? Math.PI : 0, 0, 'YXZ')); if (s < 0) q.setFromEuler(new THREE.Euler(Math.PI / 2 - ang, Math.PI, 0, 'YXZ'));
    m.compose(V(px, py, pz), q, V(1, 1, 1)); inst.setMatrixAt(i, m); inst.setColorAt(i, c.set('#c4553a').offsetHSL((r() - .5) * .018, (r() - .5) * .1, (r() - .5) * .09)); i++;
  }
  inst.castShadow = inst.receiveShadow = true; g.add(inst);
  for (const s of [1, -1]) g.add(mesh(new THREE.BoxGeometry(w + .46, .08, len + .02), mat('#8c3d2b', .9), 0, y + rise / 2 - .02, s * run / 2, { rot: [s * ang, 0, 0] }));
  for (let k = 0; k < 14; k++) g.add(mesh(new THREE.CylinderGeometry(.12, .1, (w + .5) / 13, 10, 1, false), mat(k % 2 ? '#bb4f36' : '#b04a32', .8), -(w + .5) / 2 + (k + .5) * (w + .5) / 14, y + rise + .07, 0, { rot: [0, 0, Math.PI / 2] }));
  const gab = new THREE.Shape(); gab.moveTo(-d / 2, 0); gab.lineTo(d / 2, 0); gab.lineTo(0, rise * (d / 2) / run); g.userData.gable = gab; g.userData.rise = rise; return g;
}
function lamp3() { const m = mat('#2d3340', .4, .6); return group(tube([[0, .1, 0], [0, .34, .06], [0, .38, .3], [0, .22, .42]], .018, m, false, 16), mesh(new THREE.ConeGeometry(.13, .15, 20, 1, true), mat('#2d3340', .5, .5, { side: THREE.DoubleSide }), 0, .17, .42), ball(.055, glow.lampe, 0, .12, .42, { cast: false })); }

export function buildHouse() {
  const g = new THREE.Group(), wall = mat('#f4cf7c', .9), trim = mat('#fdf6e6', .75), wood = mat('#4b2f22', .6), r = rng(11), Wd = 5.2, D = 3.4, GH = 2.15, WH = 4.55;
  // Erdgeschoss: hinterer Block, Rahmen vorne, dazwischen der beleuchtete Raum
  g.add(box(Wd, GH, D - .75, wall, 0, GH / 2, -.375, .02));
  const f = D / 2, fz = f - .2;
  const tex = interior(); glow.innen.map = tex; glow.innen.emissiveMap = tex;
  g.add(mesh(new THREE.PlaneGeometry(4.6, 1.72), glow.innen, 0, 1.02, f - .73, { cast: false }));
  g.add(box(.42, GH, .42, wall, -Wd / 2 + .21, GH / 2, fz, .02), box(.34, GH, .42, wall, .98, GH / 2, fz, .02), box(.42, GH, .42, wall, Wd / 2 - .21, GH / 2, fz, .02), box(Wd, .34, .42, wall, 0, GH - .17, fz, .02), box(3.2, .5, .44, mat('#d9b264', .9), -.79, .25, fz, .02), box(Wd + .12, .2, D + .12, mat('#b9a78c', .95), 0, .1, -.0, .02));
  g.add(box(4.6, .06, .7, mat('#8b5a3a', .7), 0, .22, f - .5, .01));
  for (const x of [-1.7, -.8, .1]) g.add(tube([[x, 1.85, f - .5], [x, 1.52, f - .5]], .012, wood, false, 2), ball(.1, glow.lampe, x, 1.44, f - .5, { cast: false }));
  // Schaufenster und Tür
  const glas = new THREE.MeshPhysicalMaterial({ color: '#dff1ff', roughness: .05, transparent: true, opacity: .14, depthWrite: false });
  g.add(box(3, .08, .14, wood, -.8, .54, f - .1), box(3, .08, .14, wood, -.8, 1.8, f - .1)); for (const x of [-2.25, -.8, .68]) g.add(box(.08, 1.3, .14, wood, x, 1.17, f - .1));
  g.add(mesh(new THREE.PlaneGeometry(2.9, 1.24), glas, -.8, 1.17, f - .06, { cast: false }));
  const tuer = group(box(.1, 1.78, .1, accent, -.46, .89, 0), box(.1, 1.78, .1, accent, .46, .89, 0), box(1.02, .1, .1, accent, 0, 1.75, 0), box(.84, .5, .08, accent, 0, .3, 0), box(.84, .07, .08, accent, 0, .62, 0), mesh(new THREE.PlaneGeometry(.84, 1.1), glas, 0, 1.18, 0, { cast: false }), tube([[-.33, .85, .06], [-.33, .85, .13], [-.33, 1.2, .13], [-.33, 1.2, .06]], .018, mat('#d8b46a', .3, .8), false, 10));
  tuer.position.set(1.66, .2, f - .12); g.add(tuer, box(1.4, .2, .5, mat('#cbbda5', .95), 1.66, .1, f + .2, .03));
  const [oc, og] = canvas(256, 128); og.fillStyle = '#fff8ea'; og.beginPath(); og.roundRect(0, 0, 256, 128, 22); og.fill(); og.fillStyle = '#1f7a46'; og.font = '800 62px Gabarito, sans-serif'; og.textAlign = 'center'; og.fillText('Offen', 128, 86);
  g.add(mesh(new RoundedBoxGeometry(.42, .21, .02, 2, .01), mat('#fff8ea'), 1.72, 1.52, f - .02), mesh(new THREE.PlaneGeometry(.4, .2), new THREE.MeshStandardMaterial({ map: canvasTex(oc), transparent: true }), 1.72, 1.52, f - .005, { cast: false }));
  // Obergeschoss
  g.add(box(Wd, WH - GH, D, wall, 0, GH + (WH - GH) / 2, 0, .02), box(Wd + .16, .13, D + .16, trim, 0, 3.02, 0), box(Wd + .3, .2, D + .3, trim, 0, WH, 0, .05));
  for (const x of [-1.72, 0, 1.72]) { const w = windowUnit(.62, .86); w.position.set(x, 3.78, f + .02); const b = flowerBox(.82, r); b.position.set(x, 3.24, f + .17); g.add(w, b); }
  for (const s of [-1, 1]) { for (const z of [-.8, .75]) { const w = windowUnit(.56, .82, false); w.position.set(s * (Wd / 2 + .02), 3.78, z); w.rotation.y = s * Math.PI / 2; g.add(w); } const w = windowUnit(.7, .9, false); w.position.set(s * (Wd / 2 + .02), 1.25, -.45); w.rotation.y = s * Math.PI / 2; g.add(w); for (const z of [-D / 2 + .1, D / 2 - .1]) g.add(box(.05, WH - .2, .26, trim, s * (Wd / 2 + .01), WH / 2, z, .01)); }
  for (const [x, y] of [[-1.5, 3.78], [0, 3.78], [1.5, 3.78], [-1.5, 1.25], [1.5, 1.25]]) { const w = windowUnit(.62, .84, false); w.position.set(x, y, -D / 2 - .02); w.rotation.y = Math.PI; g.add(w); }
  g.add(box(.86, 1.75, .1, wood, 0, .95, -D / 2 - .02));
  const rf = roof(Wd, D, WH + .08); g.add(rf);
  const gb = new THREE.ExtrudeGeometry(rf.userData.gable, { depth: .1, bevelEnabled: false }); for (const s of [-1, 1]) g.add(mesh(gb, wall, s * (Wd / 2 - .06) - .05 * 0, WH + .08, 0, { rot: [0, Math.PI / 2, 0] }), mesh(new THREE.CylinderGeometry(.2, .2, .08, 28), glow.fenster, s * (Wd / 2 + .03), WH + .68, 0, { rot: [0, 0, Math.PI / 2], cast: false }), mesh(new THREE.TorusGeometry(.21, .035, 8, 28), trim, s * (Wd / 2 + .07), WH + .68, 0, { rot: [0, Math.PI / 2, 0] }));
  g.add(box(.44, 1.1, .44, mat('#e6c281', .9), 1.5, WH + 1.45, -.55), box(.56, .1, .56, mat('#b04a32'), 1.5, WH + 2.02, -.55), cyl(.1, .12, .2, mat('#8c3d2b'), 1.5, WH + 2.14, -.55));
  // Markise, Schild, Lampen
  const aw = awning(4.95, 2.52, f); g.add(aw); g.userData.awning = aw.userData.accent;
  const [sc, sg] = canvas(1280, 220), st = canvasTex(sc), sm = new THREE.MeshStandardMaterial({ map: st, roughness: .6, emissive: '#ffffff', emissiveMap: st, emissiveIntensity: .12 });
  g.add(box(4.1, .62, .1, mat('#2b2320', .6), 0, 2.76, f + .08, .04), mesh(new THREE.PlaneGeometry(3.98, .52), sm, 0, 2.76, f + .135, { cast: false }));
  for (const x of [-1.45, 0, 1.45]) { const l = lamp3(); l.position.set(x, 3.02, f + .05); l.scale.setScalar(.8); g.add(l); }
  g.userData.sign = (name, farbe) => { sg.fillStyle = shade(farbe, -.3); sg.fillRect(0, 0, 1280, 220); sg.strokeStyle = 'rgba(255,240,214,.75)'; sg.lineWidth = 5; sg.beginPath(); sg.roundRect(16, 16, 1248, 188, 16); sg.stroke(); sg.fillStyle = '#fff3dc'; sg.textAlign = 'center'; const s = fit(sg, name, 1130, 142, 800, 'Gabarito, sans-serif'); sg.fillText(name, 640, 112 + s * .34); st.needsUpdate = true; };
  g.userData.signMat = sm; return g;
}

// ---------- Umgebung ----------
export function buildGround() {
  const [c, g] = canvas(1024, 1024), r = rng(5); g.fillStyle = '#e4d8c5'; g.fillRect(0, 0, 1024, 1024);
  const n = 22, s = 1024 / n; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { const v = 214 + r() * 22; g.fillStyle = `rgb(${v + 8},${v - 4},${v - 24})`; g.beginPath(); g.roundRect(b * s + (a % 2) * s / 2 - s / 2 + 2, a * s + 2, s - 4, s - 4, 6); g.fill(); }
  const t = canvasTex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(.16, .16);
  const slab = (w, d, rad, h, m, side) => { const e = new THREE.ExtrudeGeometry(roundRectShape(w, d, rad), { depth: h, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 3, curveSegments: 16 }); e.rotateX(-Math.PI / 2); return mesh(e, side ? [m, side] : m); };
  const G = new THREE.Group(), base = slab(13.2, 10.7, 1.1, .5, mat('#9b8a78', .95)); base.position.set(.8, -.72, .95); G.add(base);
  const walk = slab(13, 8.4, .8, .16, new THREE.MeshStandardMaterial({ map: t, roughness: .95 }), mat('#cbbda5', .95)); walk.position.set(.8, -.21, -.1); G.add(walk);
  const road = slab(13, 1.95, .8, .1, mat('#5f6270', .95)); road.position.set(.8, -.24, 5.15); G.add(road);
  for (let i = 0; i < 7; i++) G.add(mesh(new THREE.BoxGeometry(.85, .012, .1), mat('#f7f1e4', .9), -4.3 + i * 1.7, -.084, 5.15, { cast: false }));
  const lawn = slab(12.6, 1.5, .6, .06, mat('#7fae5e', 1)); lawn.position.set(.8, -.05, -3.4); G.add(lawn);
  const [bc, bg] = canvas(256, 256), rg = bg.createRadialGradient(128, 128, 30, 128, 128, 128); rg.addColorStop(0, 'rgba(8,20,70,.5)'); rg.addColorStop(1, 'rgba(8,20,70,0)'); bg.fillStyle = rg; bg.fillRect(0, 0, 256, 256);
  const sh = mesh(new THREE.PlaneGeometry(19, 15), new THREE.MeshBasicMaterial({ map: canvasTex(bc), transparent: true, depthWrite: false }), .6, -1.5, .7, { rot: [-Math.PI / 2, 0, 0], cast: false }); sh.receiveShadow = false; G.add(sh);
  return G;
}
export function tree(s, seed) {
  const r = rng(seed), g = group(cyl(.07, .11, 1.1, mat(bark, .9), 0, .55, 0, 10));
  for (let i = 0; i < 6; i++) { const ic = new THREE.IcosahedronGeometry(.46 + r() * .16, 5); ic.deleteAttribute('uv'); ic.deleteAttribute('normal'); const e = mergeVertices(ic, 1e-4), p = e.attributes.position, v = new THREE.Vector3(); for (let k = 0; k < p.count; k++) { v.fromBufferAttribute(p, k); const f = 1 + .07 * Math.sin(v.x * 17 + i) * Math.sin(v.y * 15) + .05 * Math.sin(v.z * 23); p.setXYZ(k, v.x * f, v.y * f, v.z * f); } e.computeVertexNormals(); const a = i / 5 * 6.28; g.add(mesh(e, mat(['#5f9a4e', '#6da955', '#548d48'][i % 3], .95), i ? Math.cos(a) * .36 : 0, 1.45 + (i ? (i % 2) * .34 : .62), i ? Math.sin(a) * .36 : 0)); }
  g.scale.setScalar(s); return g;
}
function busch(x, z) { const g = group(lathe([[0, 0], [.2, 0], [.27, .42], [.24, .42], [.22, .36], [0, .36]], mat('#b8623f', .85))), t = tree(.62, 9); t.position.y = .1; g.add(t); g.position.set(x, 0, z); return g; }
function laterne(x, z) { const m = mat('#28303f', .45, .5), g = group(cyl(.05, .07, 2.9, m, 0, 1.45, 0, 14), cyl(.13, .17, .22, m, 0, .11, 0, 18), lathe([[0, 0], [.09, 0], [.19, .42], [0, .42]], glow.lampe, 0, 2.92, 0), mesh(new THREE.ConeGeometry(.27, .22, 20), m, 0, 3.44, 0), ball(.04, m, 0, 3.58, 0)); g.position.set(x, 0, z); return g; }
export function person({ shirt = '#3f6fb5', skin = '#e6b28f', hair = '#4a3022', apron, bag, phone } = {}) {
  const g = group(lathe([[0, 0], [.25, 0], [.26, .06], [.2, .55], [.17, .82], [.1, .94], [0, .96]], mat(shirt, .8)), ball(.19, mat(skin, .6), 0, 1.12, 0), mesh(new THREE.SphereGeometry(.205, 24, 16, 0, 6.29, 0, 1.55), mat(hair, .85), 0, 1.14, -.015, { rot: [-.35, 0, 0] }));
  const eye = mat('#2a211d', .4); g.add(ball(.02, eye, -.065, 1.12, .178, { cast: false }), ball(.02, eye, .065, 1.12, .178, { cast: false }), mesh(new THREE.TorusGeometry(.055, .008, 6, 16, 2.1), eye, 0, 1.075, .176, { rot: [.25, 0, -Math.PI / 2 - 1.05], cast: false }));
  for (const s of [-1, 1]) { const a = mesh(new THREE.CapsuleGeometry(.055, .34, 6, 12), mat(shirt, .8), s * .235, .62, .04, { rot: [phone && s > 0 ? -.9 : -.15, 0, s * .22] }); g.add(a, ball(.055, mat(skin, .6), s * (phone && s > 0 ? .25 : .28), phone && s > 0 ? .55 : .39, phone && s > 0 ? .24 : .08)); }
  if (apron) g.add(mesh(new THREE.CylinderGeometry(.205, .262, .6, 20, 1, true, -.9, 1.8), mat('#fff8ea', .8, 0, { side: THREE.DoubleSide }), 0, .38, .008));
  if (bag) g.add(box(.2, .24, .1, accent, -.32, .3, .06)); if (phone) g.add(box(.1, .18, .015, mat('#1b1e2a', .3), .25, .64, .28, .01, { rot: [-.5, 0, 0] }), box(.085, .15, .01, glow.lampe, .25, .643, .29, .005, { rot: [-.5, 0, 0], cast: false }));
  return g;
}
function stuhl(rot) { const w = mat('#3f4a5f', .5, .3), s = mat('#c98f58', .7), g = group(box(.4, .045, .4, s, 0, .46, 0), box(.4, .26, .04, s, 0, .83, -.19)); for (const x of [-.16, .16]) { g.add(cyl(.018, .018, .46, w, x, .23, .16, 8), cyl(.018, .018, .95, w, x, .47, -.18, 8)); } g.rotation.y = rot; return g; }
function tisch(x, z, schirm) {
  const m = mat('#3f4a5f', .5, .3), g = group(cyl(.46, .46, .05, mat('#f6efe2', .5), 0, .76, 0, 36), cyl(.03, .03, .74, m, 0, .38, 0, 10), cyl(.24, .27, .04, m, 0, .02, 0, 24));
  for (const a of [.7, 2.8, 4.75]) { const s = stuhl(-a - Math.PI / 2); s.position.set(Math.cos(a) * .72, 0, Math.sin(a) * .72); g.add(s); }
  g.add(cupSmall(.2, .8, .16), cupSmall(-.18, .8, -.14));
  if (schirm) { const parts = [[], []]; for (let i = 0; i < 8; i++) { const c = new THREE.ConeGeometry(1.18, .42, 1, 1, true, i * Math.PI / 4, Math.PI / 4); parts[i % 2].push(c.toNonIndexed()); } const a = accent; const w = mat('#fff8ec', .8, 0, { side: THREE.DoubleSide }); g.add(mesh(mergeGeometries(parts[0]), a, 0, 2.42, 0), mesh(mergeGeometries(parts[1]), w, 0, 2.42, 0), cyl(.025, .025, 2.6, mat('#d9c39b', .6), 0, 1.35, 0, 10), ball(.05, mat('#d9c39b', .6), 0, 2.68, 0)); }
  g.position.set(x, 0, z); return g;
}
const cupSmall = (x, y, z) => { const g = group(cyl(.1, .1, .012, mat('#fff', .4), 0, 0, 0, 20), cyl(.055, .04, .08, mat('#fff', .4), 0, .045, 0, 18), cyl(.048, .048, .005, mat('#6b3f22', .3), 0, .083, 0, 18)); g.position.set(x, y, z); return g; };
function fahrrad(x, z) { const f = accent, d = mat('#23262f', .6), g = new THREE.Group(); for (const w of [-.5, .5]) { g.add(mesh(new THREE.TorusGeometry(.33, .025, 8, 36), d, w, .35, 0)); for (let i = 0; i < 6; i++) g.add(mesh(new THREE.CylinderGeometry(.005, .005, .64, 4), mat('#c9ced8', .3, .8), w, .35, 0, { rot: [0, 0, i * Math.PI / 6], cast: false })); } const L = (a, b, m = f, r = .022) => g.add(tube([a, b], r, m, false, 2)); L([-.5, .35, 0], [-.08, .33, 0]); L([-.5, .35, 0], [-.2, .78, 0]); L([-.08, .33, 0], [-.24, .88, 0]); L([-.08, .33, 0], [.36, .78, 0]); L([-.2, .76, 0], [.35, .82, 0]); L([.5, .35, 0], [.33, .98, 0]); L([.33, .98, -.2], [.33, .98, .2], d, .016); g.add(box(.26, .06, .13, d, -.26, .91, 0), box(.3, .2, .26, mat('#b98a55', .9), .55, .82, 0, .04)); g.position.set(x, 0, z); return g; }
export function buildStreet() {
  const g = new THREE.Group(); g.add(tisch(-2.9, 2.65, true), tisch(-4.35, 1.25, false), busch(.62, 2.05), laterne(-5, 2.25));
  const t1 = tree(1.45, 3), t2 = tree(1.7, 21), t3 = tree(1.2, 8); t1.position.set(-4.4, 0, -2.6); t2.position.set(4.6, 0, -2.7); t3.position.set(5.7, 0, -1); g.add(t1, t2, t3, fahrrad(-3.45, -.0));
  g.children[g.children.length - 1].rotation.y = Math.PI / 2;
  const gast = person({ shirt: '#2f7d6b', hair: '#7a4b2a' }); gast.position.set(-2.33, .05, 3.1); gast.rotation.y = -2.2; gast.scale.setScalar(.92); const gast2 = person({ shirt: '#d98b3a', hair: '#26201d', skin: '#c98e66' }); gast2.position.set(-3.6, .05, 2.8); gast2.rotation.y = 1.5; gast2.scale.setScalar(.92); g.add(gast, gast2); return g;
}

// ---------- Handy ----------
export const PH = { w: 2.7, h: 5.7, d: .26, sw: 2.5, sh: 2.5 * 1688 / 780 };
export function buildPhone(screenTex) {
  const { w, h, d, sw, sh } = PH, g = new THREE.Group(), metal = mat('#20263a', .32, .75), shape = roundRectShape(w, h, .42), body = new THREE.ExtrudeGeometry(shape, { depth: d - .08, bevelEnabled: true, bevelSize: .04, bevelThickness: .04, bevelSegments: 4, curveSegments: 20 }); body.translate(0, 0, -(d - .08) / 2);
  g.add(mesh(body, metal), mesh(new THREE.ShapeGeometry(roundRectShape(w - .02, h - .02, .41), 20), mat('#05060a', .2), 0, 0, d / 2 + .002));
  const m = new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }); g.add(mesh(planeUV(new THREE.ShapeGeometry(roundRectShape(sw, sh, .34), 20), sw, sh), m, 0, 0, d / 2 + .014, { cast: false }));
  g.add(mesh(new THREE.ShapeGeometry(roundRectShape(.72, .19, .095), 12), new THREE.MeshBasicMaterial({ color: '#05060a' }), 0, sh / 2 - .2, d / 2 + .024, { cast: false }));
  const [c, x] = canvas(256, 512), gr = x.createLinearGradient(0, 0, 256, 300); gr.addColorStop(0, 'rgba(255,255,255,.2)'); gr.addColorStop(.42, 'rgba(255,255,255,.05)'); gr.addColorStop(.43, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 512);
  g.add(mesh(planeUV(new THREE.ShapeGeometry(roundRectShape(sw, sh, .34), 20), sw, sh), new THREE.MeshBasicMaterial({ map: canvasTex(c), transparent: true, depthWrite: false }), 0, 0, d / 2 + .034, { cast: false }));
  const cam = group(box(.95, .95, .07, mat('#2a3148', .35, .6), 0, 0, 0, .03)); for (const [a, b] of [[-.22, .22], [-.22, -.22], [.22, 0]]) cam.add(cyl(.17, .17, .08, mat('#0c0f18', .2, .5), a, b, -.04, 28, { rot: [Math.PI / 2, 0, 0] }), cyl(.09, .09, .09, mat('#1c3b66', .1, .4), a, b, -.045, 24, { rot: [Math.PI / 2, 0, 0] })); cam.position.set(.65, 2.1, -d / 2 - .03); g.add(cam);
  g.add(box(.04, .5, .1, metal, w / 2 + .045, .7, 0, .02), box(.04, .3, .1, metal, -w / 2 - .045, 1.2, 0, .02)); return g;
}

// ---------- Speisen (als Foto im Handy und als 3D-Effekt) ----------
function brotTex() { const [c, g] = canvas(256, 256), r = rng(77); g.fillStyle = '#d99a4e'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 260; i++) { const x = r() * 256, y = r() * 256, q = 3 + r() * 16, l = g.createRadialGradient(x, y, 0, x, y, q); const d = r() > .45; l.addColorStop(0, d ? 'rgba(126,66,22,.34)' : 'rgba(255,222,160,.4)'); l.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = l; g.fillRect(x - q, y - q, q * 2, q * 2); } return canvasTex(c); }
export function food(kind) {
  const g = new THREE.Group(), r = rng(101), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const teller = (rad) => lathe([[0, 0], [rad * .62, 0], [rad * .7, .03], [rad, .13], [rad * .99, .16], [rad * .7, .07], [0, .055]], mat('#fdfaf4', .25), 0, 0, 0, 64);
  if (kind === 'cafe') {
    g.add(lathe([[0, 0], [.5, 0], [.62, .03], [1.02, .15], [1, .185], [.6, .075], [0, .06]], mat('#fbf7ef', .22), 0, 0, 0, 64), lathe([[0, .07], [.28, .07], [.34, .11], [.56, .5], [.62, .78], [.585, .79], [.52, .52], [.3, .16], [0, .14]], mat('#fbf7ef', .22), 0, 0, 0, 64));
    const [c, x] = canvas(512, 512); x.fillStyle = '#8a4f27'; x.fillRect(0, 0, 512, 512); const rg = x.createRadialGradient(256, 256, 90, 256, 256, 256); rg.addColorStop(0, '#c98a4e'); rg.addColorStop(.8, '#8f5226'); rg.addColorStop(1, '#5e3114'); x.fillStyle = rg; x.fillRect(0, 0, 512, 512);
    x.strokeStyle = x.fillStyle = '#fbeedb'; x.lineWidth = 15; x.lineCap = 'round'; for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse(256, 170 + i * 42, 128 - i * 20, 66 - i * 7, 0, .15, Math.PI - .15); x.stroke(); } x.beginPath(); x.moveTo(256, 150); x.bezierCurveTo(200, 92, 170, 170, 256, 214); x.bezierCurveTo(342, 170, 312, 92, 256, 150); x.fill(); x.lineWidth = 7; x.beginPath(); x.moveTo(256, 150); x.lineTo(256, 440); x.stroke();
    g.add(mesh(new THREE.CircleGeometry(.575, 48), new THREE.MeshStandardMaterial({ map: canvasTex(c), roughness: .5 }), 0, .7, 0, { rot: [-Math.PI / 2, 0, 0] }), mesh(new THREE.TorusGeometry(.2, .05, 12, 28, 4.2), mat('#fbf7ef', .22), .62, .45, 0, { rot: [0, 0, -2.1] }));
    const l = group(mesh(new THREE.SphereGeometry(.13, 20, 12), mat('#c9ced6', .2, .9), .0, 0, 0, { scale: [1.35, .25, .85] }), tube([[.12, .01, 0], [.45, .05, 0], [.8, .03, 0]], .022, mat('#c9ced6', .2, .9))); l.position.set(-.1, .16, .8); l.rotation.y = .25; g.add(l, box(.3, .09, .16, mat('#b87738', .8), -.72, .17, .32, .03, { rot: [0, .7, .1] }), box(.3, .09, .16, mat('#c4864a', .8), -.66, .2, .12, .03, { rot: [.1, .2, .2] }));
  } else if (kind === 'imbiss') {
    const bt = brotTex(); bt.wrapS = bt.wrapT = THREE.MirroredRepeatWrapping; const bm = new THREE.MeshStandardMaterial({ map: bt, roughness: .85 }), half = new THREE.Shape(); half.absarc(0, 0, 1, Math.PI, Math.PI * 2); half.lineTo(-1, 0);
    const br = () => { const x = new THREE.ExtrudeGeometry(half, { depth: .12, bevelEnabled: true, bevelSize: .07, bevelThickness: .1, bevelSegments: 6, curveSegments: 40 }); x.attributes.uv.needsUpdate = true; return x; };
    const a = mesh(br(), bm, 0, .95, .25, { rot: [.17, 0, 0] }), b = mesh(br(), bm, 0, .95, -.44, { rot: [-.12, 0, 0] }); g.add(a, b);
    const put = (geo, m, n, f) => { const I = new THREE.InstancedMesh(geo, m, n), s = V(1, 1, 1), p = V(0, 0, 0); for (let i = 0; i < n; i++) { f(p, e, s, i); m4.compose(p, q.setFromEuler(e), s); I.setMatrixAt(i, m4); } I.castShadow = I.receiveShadow = true; g.add(I); return I; };
    const leaf = new THREE.PlaneGeometry(.5, .4, 10, 6), lp = leaf.attributes.position; for (let i = 0; i < lp.count; i++) lp.setZ(i, .07 * Math.sin(lp.getX(i) * 22) * (lp.getY(i) + .2) * 3); leaf.computeVertexNormals();
    put(leaf, mat('#79ae3f', .7, 0, { side: THREE.DoubleSide }), 26, (p, e, s) => { p.set((r() - .5) * 1.75, 1.02 + r() * .1, (r() - .5) * .5); e.set((r() - .5) * 1.4, r() * 6, (r() - .5) * .9); });
    const fl = put(new RoundedBoxGeometry(.36, .055, .15, 2, .022), mat('#ffffff', .6), 84, (p, e, s) => { const x = (r() - .5) * 1.62; p.set(x, 1.05 + r() * .3 * (1 - x * x * .8), (r() - .5) * .46); e.set((r() - .5) * 1.1, r() * 3, (r() - .5) * 1.1); s.setScalar(.75 + r() * .5); }), cc = new THREE.Color(); for (let i = 0; i < 84; i++) fl.setColorAt(i, cc.set(['#8d4a22', '#a8602f', '#75391a', '#b8713a'][i % 4]));
    put(new THREE.CylinderGeometry(.19, .19, .05, 24), mat('#d93a26', .35), 7, (p, e) => { p.set((r() - .5) * 1.5, 1.27 + r() * .08, .08 + (r() - .5) * .3); e.set(1.1 + r() * .5, r(), (r() - .5) * .7); });
    put(new THREE.TorusGeometry(.14, .02, 8, 24), mat('#8b3a7c', .5), 9, (p, e) => { p.set((r() - .5) * 1.55, 1.3 + r() * .12, .1 + (r() - .5) * .34); e.set(r() * 3, r() * 3, 0); });
    g.add(tube([[-.72, 1.32, .16], [-.4, 1.45, .24], [-.15, 1.33, .1], [.12, 1.47, .22], [.4, 1.34, .12], [.7, 1.33, .2]], .04, mat('#fff6e4', .3), false, 60));
    const pap = new THREE.Shape(); pap.absarc(0, .02, 1.13, Math.PI * 1.1, Math.PI * 1.9); pap.quadraticCurveTo(.55, -.12, .2, -.3); pap.quadraticCurveTo(-.4, -.38, -1.07, -.32);
    const [pc, px] = canvas(128, 128); px.fillStyle = '#fffaf0'; px.fillRect(0, 0, 128, 128); px.fillStyle = '#d8402c'; px.globalAlpha = .55; px.fillRect(0, 0, 64, 128); px.fillRect(0, 0, 128, 64); const pt = canvasTex(pc); pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.repeat.set(5, 5);
    g.add(mesh(new THREE.ExtrudeGeometry(pap, { depth: .02, bevelEnabled: false, curveSegments: 30 }), new THREE.MeshStandardMaterial({ map: pt, roughness: .8 }), 0, .94, .5, { rot: [.17, 0, 0] })); g.children.forEach((k) => (k.position.y -= .1));
  } else if (kind === 'pizzeria') {
    const cr = new THREE.TorusGeometry(1, .125, 16, 90), p = cr.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getY(i), p.getX(i)), k = 1 + .03 * Math.sin(a * 9) + .02 * Math.sin(a * 23 + 1); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * (1 + .22 * Math.sin(a * 7 + 2))); } cr.computeVertexNormals(); const bt = brotTex(); bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.repeat.set(8, 1);
    g.add(cyl(1.32, 1.3, .07, mat('#a87443', .8), 0, .035, 0, 64), mesh(cr, new THREE.MeshStandardMaterial({ map: bt, roughness: .85 }), 0, .16, 0, { rot: [-Math.PI / 2, 0, 0] }), cyl(1, 1, .1, mat('#cf3f22', .55), 0, .14, 0, 64));
    for (let i = 0; i < 22; i++) { const a = i * 2.4, d = .2 + Math.sqrt(i / 22) * .68; g.add(ball(.13 + r() * .09, mat('#fff3d6', .45), Math.cos(a) * d, .19, Math.sin(a) * d, { scale: [1.2, .24, 1] })); }
    for (let i = 0; i < 9; i++) { const a = i * 2.4 + .8, d = .16 + Math.sqrt(i / 9) * .72; g.add(cyl(.17, .17, .035, mat('#b02c1e', .5), Math.cos(a) * d, .232, Math.sin(a) * d, 28, { rot: [(r() - .5) * .14, 0, (r() - .5) * .14] })); }
    for (let i = 0; i < 8; i++) { const a = i * 1.9 + .3, d = .22 + r() * .55; g.add(ball(.12, mat('#3f8a3a', .6), Math.cos(a) * d, .285, Math.sin(a) * d, { scale: [1.35, .16, .72], rot: [.15, a * 2, .2] })); }
  } else {
    g.add(teller(1.25)); const s = new THREE.SphereGeometry(.72, 60, 30), p = s.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .08 * Math.sin(Math.atan2(z, x) * 5) + .025 * Math.sin(x * 31) * Math.sin(z * 27); p.setXYZ(i, x * k * 1.22, y * .16 + .03 * Math.sin(x * 9) * Math.sin(z * 8), z * k * .86); } s.computeVertexNormals(); const bt = brotTex();
    g.add(mesh(s, new THREE.MeshStandardMaterial({ map: bt, color: '#ffd9a0', roughness: .8 }), -.14, .2, .1, { rot: [0, .3, 0] })); const s2 = mesh(s, new THREE.MeshStandardMaterial({ map: bt, color: '#ffcf8c', roughness: .8 }), .1, .31, .22, { rot: [.05, -.5, .05], scale: .82 }); g.add(s2);
    const z = group(cyl(.24, .24, .06, mat('#f7d640', .4), 0, 0, 0, 32), cyl(.2, .2, .065, mat('#fff0a0', .4), 0, 0, 0, 32)); for (let i = 0; i < 4; i++) z.add(box(.38, .068, .012, mat('#f7d640', .4), 0, 0, 0, .005, { rot: [0, i * Math.PI / 4, 0] })); z.position.set(.18, .5, .26); z.rotation.set(.3, 0, -.12); g.add(z);
    for (let i = 0; i < 13; i++) g.add(ball(.13 + r() * .04, mat('#f0cd6b', .6), .3 + r() * .55, .2 + r() * .15, -.72 + r() * .3, { scale: [1.2, .8, 1] })); for (let i = 0; i < 16; i++) g.add(ball(.05, mat('#3f8a3a', .7), .2 + r() * .7, .36 + r() * .06, -.72 + r() * .34, { scale: [1.3, .3, .8], rot: [r(), r() * 3, 0] }));
    for (let i = 0; i < 9; i++) g.add(ball(.055, mat('#a11d2f', .25), -.95 + r() * .24, .17 + r() * .05, .28 + r() * .34));
  }
  return g;
}

// ---------- Was zu den Leistungen gehört ----------
const qrTex = (() => { let t; return () => { if (t) return t; const [c, g] = canvas(256, 256), r = rng(19); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#14204a'; const n = 21, s = 224 / n; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { const f = (a < 8 && b < 8) || (a < 8 && b > 12) || (a > 12 && b < 8); if (!f && r() > .52) g.fillRect(16 + b * s, 16 + a * s, s + .5, s + .5); } for (const [a, b] of [[0, 0], [14, 0], [0, 14]]) { g.fillRect(16 + a * s, 16 + b * s, 7 * s, 7 * s); g.fillStyle = '#fff'; g.fillRect(16 + (a + 1) * s, 16 + (b + 1) * s, 5 * s, 5 * s); g.fillStyle = '#14204a'; g.fillRect(16 + (a + 2) * s, 16 + (b + 2) * s, 3 * s, 3 * s); } return (t = canvasTex(c)); }; })();
function qrStand(s = 1) { const q = new THREE.MeshStandardMaterial({ map: qrTex(), roughness: .6 }), g = group(box(.34, .06, .16, mat('#8b5a3a', .7), 0, .03, 0), box(.36, .46, .03, mat('#fff', .5), 0, .28, 0, .02, { rot: [-.12, 0, 0] }), mesh(new THREE.PlaneGeometry(.29, .29), q, 0, .29, .018, { rot: [-.12, 0, 0], cast: false })); g.scale.setScalar(s); return g; }
function starShape(r1, r2) { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? r2 : r1; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); return s; }
const ex = (s, d, b = .03) => { const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 24 }); g.translate(0, 0, -d / 2); return g; };
const gold = () => mat('#ffc233', .35, .1);
function sprech(w, h, text, bg, fg, size = 58, tail = 1) {
  const s = roundRectShape(w, h, Math.min(.2, h / 2.2)), t = new THREE.Shape(); t.moveTo(tail * (w / 2 - .5), -h / 2 + .02); t.lineTo(tail * (w / 2 - .12), -h / 2 - .24); t.lineTo(tail * (w / 2 - .16), -h / 2 + .06); const k = 220, [c, g] = canvas(w * k, h * k); g.fillStyle = fg; g.font = `700 ${size}px Figtree, sans-serif`; g.textAlign = 'center'; const lines = text.split('\n'); lines.forEach((l, i) => g.fillText(l, w * k / 2, h * k / 2 + size * .34 + (i - (lines.length - 1) / 2) * size * 1.2));
  return group(mesh(ex(s, .06, .02), mat(bg, .6)), mesh(ex(t, .05, .01), mat(bg, .6)), mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: canvasTex(c), transparent: true, toneMapped: false }), 0, 0, .065, { cast: false }));
}
export const features = {
  qr() { const a = qrStand(), b = qrStand(); a.position.set(-2.92, .79, 2.68); a.rotation.y = .35; b.position.set(-4.35, .79, 1.3); b.rotation.y = .5; const w = mesh(new THREE.PlaneGeometry(.42, .42), new THREE.MeshStandardMaterial({ map: qrTex() }), .32, 1.05, 1.72, { cast: false }); const big = qrStand(3); big.position.set(-1.35, 0, 3.02); big.rotation.y = .32; return group(a, b, w, big); },
  pin() { const s = new THREE.Shape(); s.absarc(0, .62, .5, Math.PI * 1.2, -Math.PI * .2, true); s.quadraticCurveTo(.2, .02, 0, -.38); s.quadraticCurveTo(-.2, .02, -.41, .33); const g = group(mesh(ex(s, .2, .05), mat('#e8412c', .35)), cyl(.29, .29, .36, mat('#fff', .5), 0, .62, 0, 40, { rot: [Math.PI / 2, 0, 0] }), mesh(ex(starShape(.2, .09), .38, .015), gold(), 0, .62, 0)); g.position.set(-1.1, 7.35, .3); g.scale.setScalar(1.15); return g; },
  camera() { const d = mat('#262b38', .5, .3), g = group(box(.62, .42, .28, d, 0, 1.42, 0, .06), box(.24, .12, .2, d, 0, 1.67, 0, .03), cyl(.16, .18, .24, mat('#11141d', .3, .4), 0, 1.42, .24, 28, { rot: [Math.PI / 2, 0, 0] }), cyl(.11, .11, .02, mat('#31588f', .05, .5), 0, 1.42, .365, 28, { rot: [Math.PI / 2, 0, 0] })); for (const a of [0, 2.1, 4.2]) g.add(tube([[0, 1.24, 0], [Math.sin(a) * .42, 0, Math.cos(a) * .42]], .022, d, false, 2)); const f = ball(.1, new THREE.MeshBasicMaterial({ color: '#fff' }), .17, 1.72, .1, { cast: false }); g.add(f); g.userData.blitz = f; g.position.set(1.25, 0, 3.35); g.rotation.y = Math.PI + .5; return g; },
  fan(o) { const g = new THREE.Group(); ['mittag', 'catering', 'en'].forEach((k, i) => { const p = group(mesh(ex(roundRectShape(1.5, 3.05, .16), .06, .02), mat('#20263a', .35, .6)), mesh(planeUV(new THREE.ShapeGeometry(roundRectShape(1.42, 2.97, .13), 10), 1.42, 2.97), new THREE.MeshBasicMaterial({ toneMapped: false }), 0, 0, .06, { cast: false })); p.position.set(1.75 + i * .82, .35 - i * .28, -.5 - i * .32); p.rotation.set(0, -.12, -.09 * (i + 1)); p.userData.kind = k; g.add(p); }); return g; },
  heart() { const s = new THREE.Shape(); s.moveTo(0, -.3); s.bezierCurveTo(-.62, .08, -.36, .5, 0, .22); s.bezierCurveTo(.36, .5, .62, .08, 0, -.3); const g = group(mesh(ex(roundRectShape(1.25, 1.4, .13), .05, .02), mat('#fff', .5)), mesh(new THREE.PlaneGeometry(1.05, .95), new THREE.MeshBasicMaterial({ toneMapped: false }), 0, .14, .055, { cast: false })); const h = mesh(ex(s, .1, .04), mat('#ef3e56', .35), .5, -.5, .16); g.add(h); g.userData = { foto: g.children[1], herz: h }; g.position.set(-3.6, 4.45, 2.1); g.rotation.set(0, .25, .07); return g; },
  review() { const g = group(cyl(.3, .34, .06, mat('#28303f', .5, .4), 0, .03, 0, 30), cyl(.03, .03, 1.1, mat('#28303f', .5, .4), 0, .55, 0, 12), box(.82, .98, .05, mat('#fff', .5), 0, 1.5, 0, .02), mesh(new THREE.PlaneGeometry(.58, .58), new THREE.MeshStandardMaterial({ map: qrTex() }), 0, 1.39, .032, { cast: false })); for (let i = 0; i < 5; i++) g.add(mesh(ex(starShape(.07, .031), .02, .006), gold(), -.3 + i * .15, 1.83, .04, { cast: false })); g.position.set(2.3, 0, 3.2); g.rotation.y = .12; g.scale.setScalar(.98); return g; },
  coach1() { const ch = person({ apron: true, shirt: '#ffffff', hair: '#5d5a58' }), a = person({ shirt: '#2447c9', hair: '#3a2618', phone: true }); ch.position.set(-.55, 0, 0); ch.rotation.y = .75; a.position.set(.32, 0, .05); a.rotation.y = -.6; const g = group(ch, a); g.position.set(-.15, 0, 3.05); g.scale.setScalar(1.12); return g; },
  coach2() { const b = person({ shirt: '#2447c9', hair: '#b07a3c' }); b.position.set(1.12, 0, .1); b.rotation.y = -.7; const [c, x] = canvas(420, 520); x.fillStyle = '#fffdf7'; x.fillRect(0, 0, 420, 520); x.font = '800 54px Gabarito, sans-serif'; ['Google', 'Fotos', 'Instagram'].forEach((t, i) => { x.fillStyle = '#1f9d57'; x.beginPath(); x.arc(70, 120 + i * 140, 34, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 9; x.beginPath(); x.moveTo(54, 121 + i * 140); x.lineTo(66, 134 + i * 140); x.lineTo(88, 106 + i * 140); x.stroke(); x.fillStyle = '#14204a'; x.fillText(t, 128, 139 + i * 140); }); const leg = mat('#8b5a3a', .7), f = group(box(1.02, 1.26, .05, mat('#e9e2d4', .7), 0, 1.35, 0), mesh(new THREE.PlaneGeometry(.94, 1.16), new THREE.MeshStandardMaterial({ map: canvasTex(c) }), 0, 1.35, .03, { cast: false }), tube([[-.4, 1.9, -.03], [-.55, 0, .2]], .025, leg, false, 2), tube([[.4, 1.9, -.03], [.55, 0, .2]], .025, leg, false, 2), tube([[0, 1.9, -.05], [0, 0, -.5]], .025, leg, false, 2)); f.position.set(1.85, 0, -.35); f.rotation.y = -.25; const g = group(b, f); g.position.set(-.15, 0, 3.05); return g; },
  board() { const [c, x] = canvas(360, 560); x.fillStyle = '#26352f'; x.fillRect(0, 0, 360, 560); x.fillStyle = '#fff6e2'; x.textAlign = 'center'; x.font = '800 58px Gabarito, sans-serif'; x.fillText('Speise-', 180, 92); x.fillText('karte', 180, 150); x.fillStyle = 'rgba(255,246,226,.85)'; for (let i = 0; i < 6; i++) { x.fillRect(44, 208 + i * 52, 170 - (i % 3) * 32, 10); x.fillRect(262, 208 + i * 52, 54, 10); } const m = new THREE.MeshStandardMaterial({ map: canvasTex(c), roughness: .8 }), g = new THREE.Group(); for (const s of [1, -1]) { const p = group(box(.86, 1.3, .05, mat('#8b5a3a', .7), 0, .65, 0, .02), mesh(new THREE.PlaneGeometry(.76, 1.18), m, 0, .66, .03, { cast: false })); p.rotation.order = 'YXZ'; p.rotation.y = s < 0 ? Math.PI : 0; p.rotation.x = -.16; p.position.z = s * .22; g.add(p); } g.rotation.y = .4; g.position.set(-4.75, 0, 2.95); return g; },
  bunting() { const g = new THREE.Group(), pts = []; for (let i = 0; i <= 30; i++) { const t = i / 30; pts.push([-2.75 + 5.5 * t, 4.42 - .5 * Math.sin(t * Math.PI), 1.98]); } g.add(tube(pts, .012, mat('#fff', .8), false, 60)); const tri = new THREE.Shape(); tri.moveTo(-.15, 0); tri.lineTo(.15, 0); tri.lineTo(0, -.36); const tg = new THREE.ShapeGeometry(tri), cs = ['#e8412c', '#ffc233', '#ffffff', '#2f9e8f']; for (let i = 1; i < 30; i += 2) g.add(mesh(tg, mat(cs[(i >> 1) % 4], .8, 0, { side: THREE.DoubleSide }), ...pts[i])); return g; },
  sprache() { const a = sprech(.95, .72, 'DE', '#14204a', '#ffffff', 92, 1), b = sprech(.95, .72, 'EN', '#ffffff', '#14204a', 92, -1); a.position.set(-.55, 0, 0); b.position.set(.55, .32, .1); const g = group(a, b); g.position.set(3.4, 6.75, 2.2); g.rotation.y = -.1; return g; },
  chat(text = '…') { const a = sprech(2.5, .62, text, '#ffffff', '#14204a', 41, -1), b = sprech(1.75, .56, 'Ist online.', '#d5f5dc', '#14532d', 44, 1); a.position.set(-.2, .45, 0); b.position.set(.35, -.42, .12); const g = group(a, b); g.userData = { a, b }; return g; },
  domain() { const g = sprech(1.9, .56, 'ihr-lokal.at', '#ffffff', '#14204a', 58, 1); return g; },
};
