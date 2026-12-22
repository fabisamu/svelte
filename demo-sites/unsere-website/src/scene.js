// 3D-Bühne: Licht, Kamera, Bewegung. Die Seite sagt, welches Rechteck die Szene füllen soll.
import * as THREE from 'three';
import * as M from './models.js';
import { LOKALE } from './data.js';
import { W, H, drawPage, drawSub, compose, SPOTS } from './screen.js';

const lerp = (a, b, t) => a + (b - a) * t;
export const POSE = {
  hero: { t: [1.35, 2.75, .9], yaw: .3, pitch: .2, w: 13.4, h: 10.2 },
  heroSchmal: { t: [1.75, 2.85, 1], yaw: .42, pitch: .17, w: 9.9, h: 9 },
  tour: { t: [3.95, 3, 2.35], yaw: -.2, pitch: .015, w: 4.1, h: 6.7 },
  planer: { t: [1.05, 3.45, .9], yaw: .24, pitch: .17, w: 13, h: 11.4 },
  planerSchmal: { t: [1.4, 3.85, 1], yaw: .3, pitch: .16, w: 12.2, h: 11.5 },
};

export function createScene(cv, { small = false, still = false, dpr } = {}) {
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' });
  R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.02;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(25, 1, 1, 140);

  // Umgebungslicht aus einem kleinen Farbverlauf
  const env = new THREE.Scene(), eg = new THREE.SphereGeometry(20, 32, 24), ep = eg.attributes.position, ec = [], a = new THREE.Color('#9cc6f5'), b = new THREE.Color('#ffffff'), d = new THREE.Color('#d8b48c'), x = new THREE.Color();
  for (let i = 0; i < ep.count; i++) { const y = ep.getY(i) / 20; y > 0 ? x.copy(b).lerp(a, Math.min(1, y * 1.5)) : x.copy(b).lerp(d, Math.min(1, -y * 3)); ec.push(x.r, x.g, x.b); }
  eg.setAttribute('color', new THREE.Float32BufferAttribute(ec, 3)); env.add(new THREE.Mesh(eg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 4.8, 4.4) })); panel.position.set(9, 12, 9); panel.lookAt(0, 0, 0); env.add(panel);
  const pm = new THREE.PMREMGenerator(R); S.environment = pm.fromScene(env, .03).texture; S.environmentIntensity = .55;

  const sun = new THREE.DirectionalLight('#fff1d6', 2.7); sun.position.set(-6, 11, 9.5); sun.target.position.set(.8, 1, .5); sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small ? 1536 : 2048); Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -9, near: 1, far: 34 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .035; sun.shadow.radius = 5;
  const hemi = new THREE.HemisphereLight('#d9ecff', '#d9b48e', .85); S.add(sun, sun.target, hemi);
  const warm = new THREE.PointLight('#ffae55', 0, 9, 1.6), lat = new THREE.PointLight('#ffc37a', 0, 8, 1.7), schein = new THREE.PointLight('#cfe0ff', 0, 7, 1.7); warm.position.set(-.6, 1.5, 3); lat.position.set(-4.9, 3, 2.5); schein.position.set(3.4, 2.4, 4.6); S.add(warm, lat, schein);

  // Speisen fotografieren (für die Beispiel-Website im Handy) und Porträts
  const snapScene = new THREE.Scene(); snapScene.environment = S.environment; snapScene.environmentIntensity = .75; const sl = new THREE.DirectionalLight('#fff2dc', 2.6); sl.position.set(-2.5, 5, 4); snapScene.add(sl);
  function snap(obj, size, view) { const c = new THREE.PerspectiveCamera(24, 1, .1, 40), bx = new THREE.Box3().setFromObject(obj), s = bx.getBoundingSphere(new THREE.Sphere()), dist = s.radius * (view.zoom || 1) / Math.sin(.21); c.position.set(s.center.x + Math.sin(view.yaw) * Math.cos(view.pitch) * dist, s.center.y + Math.sin(view.pitch) * dist, s.center.z + Math.cos(view.yaw) * Math.cos(view.pitch) * dist); c.lookAt(s.center.x, s.center.y + (view.dy || 0), s.center.z); snapScene.add(obj); R.setPixelRatio(1); R.setSize(size, size, false); R.setClearColor(0, 0); R.render(snapScene, c); snapScene.remove(obj); const o = document.createElement('canvas'); o.width = o.height = size; o.getContext('2d').drawImage(cv, 0, 0); return o; }
  const foods = {}, photos = {}, VIEW = { cafe: { yaw: .3, pitch: .6, zoom: .92 }, imbiss: { yaw: -.28, pitch: .2, zoom: .9 }, pizzeria: { yaw: .2, pitch: .95, zoom: .9 }, gasthaus: { yaw: .15, pitch: .8, zoom: .9 } };
  for (const k in LOKALE) { foods[k] = M.food(k); photos[k] = snap(foods[k], 680, VIEW[k]); }
  const portraet = (i) => { const p = M.person(i ? { shirt: '#2447c9', hair: '#b07a3c' } : { shirt: '#2447c9', hair: '#3a2618' }); return snap(p, 480, { yaw: i ? -.35 : .35, pitch: .06, zoom: .6, dy: .3 }); };

  // Aufbau
  const house = M.buildHouse(), street = M.buildStreet(); S.add(M.buildGround(), house, street);
  const sc = document.createElement('canvas'); sc.width = W; sc.height = H; const sg = sc.getContext('2d'), st = M.canvasTex(sc);
  const phoneRoot = new THREE.Group(), phone = M.buildPhone(st); phoneRoot.position.set(3.95, 0, 2.35); phoneRoot.rotation.y = -.2; phone.position.y = 3; phone.rotation.x = -.025; phoneRoot.add(phone); S.add(phoneRoot);
  const clouds = [[-6.4, 7.4, -3.4, 1], [7.9, 8.1, -4, .8], [-2.6, 9.3, -5, .62]].map(([x, y, z, s], i) => { const g = new THREE.Group(), m = M.mat('#ffffff', 1, 0, { emissive: '#ffffff', emissiveIntensity: .25 }); [[0, 0, .8], [.85, -.12, .6], [-.85, -.15, .55], [.35, .4, .56], [1.45, -.28, .36], [-1.38, -.3, .34]].forEach(([a, b, r]) => { const k = M.mesh(new THREE.SphereGeometry(r, 26, 18), m, a, b, 0, { cast: false }); k.receiveShadow = false; g.add(k); }); g.position.set(x, y, z); g.scale.setScalar(s); g.userData = { x, m, i }; S.add(g); return g; });

  // Leistungen, die erscheinen und verschwinden
  const F = {}; for (const k in M.features) { const inner = M.features[k](), g = new THREE.Group(); g.add(inner); g.userData = { s: 0, v: 0, on: false, inner }; g.visible = false; F[k] = g; }
  F.effect = new THREE.Group(); F.effect.userData = { s: 0, v: 0, on: false }; F.effect.visible = false; const spin = new THREE.Group(); spin.position.set(0, .75, 1.15); F.effect.add(spin);
  F.phone = phone; phone.userData = { s: 1, v: 0, on: true };
  for (const k in F) if (k === 'fan' || k === 'effect') phone.add(F[k]); else if (k !== 'phone') S.add(F[k]);
  F.domain.children[0].position.set(4.05, 6.35, 2.3); F.sprache.children[0].position.set(6.2, 5.6, 2.9);
  const ANKER = { qr: [-1.35, 1.65, 3], pin: [-1.1, 9, .3], camera: [1.25, 2.05, 3.35], fan: [6.9, 1.1, 1.7], heart: [-3.6, 5.45, 2.1], review: [2.3, 2.1, 3.2], coach1: [-.3, 1.75, 3.05], coach2: [1.7, 2.35, 2.7], board: [-4.75, 1.5, 2.95], bunting: [-1.9, 4.35, 2], effect: [3.7, 5.1, 3.6] };

  // Passanten
  const walkers = [{ shirt: '#d9573a', hair: '#2b211c', bag: true, v: .55, z: 3.95, o: 0 }, { shirt: '#6a55a8', hair: '#8b5b34', phone: true, v: -.42, z: 4.12, o: 3 }, { shirt: '#e0a836', skin: '#9a6544', hair: '#1d1715', v: .4, z: 3.9, o: 5.5 }].map((w) => { const p = M.person(w); p.userData = w; S.add(p); return p; });

  // Zustand
  let page, scroll = 0, scrollZiel = 0, spot = null, puls = 0, eve = 0, dirty = true, uhr = '12:40', akt = {};
  const u = { yaw: 0, pitch: 0, vy: 0, drag: false };
  function setLokal({ name, typ, farbe }) {
    const L = LOKALE[typ], f = farbe || L.farbe, n = name.trim() || 'Ihr Lokal';
    if (akt.n === n && akt.typ === typ && akt.f === f) return; const wechsel = akt.typ !== typ; akt = { n, typ, f };
    M.accent.color.set(f); house.userData.awning.color.set(f); house.userData.sign(n, f);
    page = drawPage({ name: n, lokal: L, farbe: f, bild: photos[typ] }); dirty = true;
    const sub = { lokal: L, farbe: f, bild: photos[typ] };
    F.fan.children[0].children.forEach((p) => { const m = p.children[1].material; m.map?.dispose(); m.map = M.canvasTex(drawSub(p.userData.kind, sub)); m.needsUpdate = true; });
    if (wechsel) { F.chat.clear(); const neu = M.features.chat(L.chat); neu.position.set(1.75, 4.15, 3.7); F.chat.add(neu); F.chat.userData.inner = neu; const c = document.createElement('canvas'); c.width = 420; c.height = 380; const g = c.getContext('2d'); g.fillStyle = '#ffd9a8'; g.fillRect(0, 0, 420, 380); g.drawImage(photos[typ], 25, 5, 370, 370); const m = F.heart.children[0].userData.foto.material; m.map?.dispose(); m.map = M.canvasTex(c); m.needsUpdate = true; spin.clear(); const o = foods[typ]; o.scale.setScalar(typ === 'imbiss' ? .92 : .86); o.position.set(0, typ === 'imbiss' ? -.8 : -.15, 0); spin.rotation.x = { cafe: .5, imbiss: .05, pizzeria: .95, gasthaus: .8 }[typ]; const q = new THREE.Group(); q.add(o); spin.add(q); spin.userData.q = q; }
  }
  const setFeatures = (on) => { for (const k in F) F[k].userData.on = on.includes(k); };
  const setSpot = (k) => { spot = k ? SPOTS[k] : null; scrollZiel = spot ? spot.scroll : 0; puls = 0; };
  let vw = 0, vh = 0;
  function resize(w, h) { vw = w; vh = h; R.setPixelRatio(dpr || Math.min(devicePixelRatio || 1, small ? 1.75 : 2)); R.setSize(w, h, false); }

  const tgt = new THREE.Vector3();
  function view(p, r) { // p: Pose, r: Rechteck {x,y,w,h} in CSS-Pixeln (Mitte x,y)
    const f = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), vis = Math.max(p.h * vh / r.h, p.w * vh / r.w), dist = vis / (2 * f), yaw = p.yaw + u.yaw, pit = Math.max(-.02, Math.min(1.1, p.pitch + u.pitch));
    tgt.set(...p.t); cam.position.set(tgt.x + Math.sin(yaw) * Math.cos(pit) * dist, tgt.y + Math.sin(pit) * dist, tgt.z + Math.cos(yaw) * Math.cos(pit) * dist); cam.lookAt(tgt);
    cam.aspect = vw / vh; cam.near = Math.max(1, dist - 25); cam.far = dist + 40; cam.setViewOffset(vw, vh, vw / 2 - r.x, vh / 2 - r.y, vw, vh);
  }
  const cSun = [new THREE.Color('#fff1d6'), new THREE.Color('#6f8dff')], cSky = [new THREE.Color('#d9ecff'), new THREE.Color('#3f5fd0')], cGr = [new THREE.Color('#d9b48e'), new THREE.Color('#4a3f78')];
  function setEvening(e) { if (e === eve) return; eve = e; sun.color.copy(cSun[0]).lerp(cSun[1], e); sun.intensity = lerp(2.7, .75, e); hemi.color.copy(cSky[0]).lerp(cSky[1], e); hemi.groundColor.copy(cGr[0]).lerp(cGr[1], e); hemi.intensity = lerp(.85, .75, e); S.environmentIntensity = lerp(.55, .16, e); warm.intensity = 26 * e; lat.intensity = 16 * e; schein.intensity = 9 * e; M.glow.innen.emissiveIntensity = lerp(.28, 1.25, e); M.glow.fenster.emissiveIntensity = lerp(0, .95, e); M.glow.lampe.emissiveIntensity = lerp(.2, 2.6, e); house.userData.signMat.emissiveIntensity = lerp(.12, .62, e); clouds.forEach((c) => (c.userData.m.emissiveIntensity = lerp(.25, .02, e))); uhr = e > .5 ? '19:30' : '12:40'; dirty = true; }

  function step(dt, t) {
    for (const k in F) { const o = F[k].userData, z = o.on ? 1 : 0; if (still) o.s = z; else { o.v += ((z - o.s) * 130 - o.v * 15) * dt; o.s += o.v * dt; } const s = Math.max(0, o.s); F[k].visible = s > .012; if (F[k].visible) { if (k === 'phone') F[k].scale.setScalar(s); else { const i = o.inner || spin; if (!i.userData.s0) i.userData.s0 = i.scale.x; i.scale.setScalar(i.userData.s0 * s); } } }
    F.pin.children[0].rotation.y = Math.sin(t * .8) * .5; F.pin.children[0].position.y = 7.35 + Math.sin(t * 1.6) * .09; F.heart.children[0].position.y = 4.45 + Math.sin(t * 1.2) * .08; F.heart.children[0].userData.herz.scale.setScalar(1 + .12 * Math.max(0, Math.sin(t * 4)) ** 4);
    F.domain.children[0].position.y = 6.35 + Math.sin(t * 1.1) * .05; F.sprache.children[0].position.y = 5.6 + Math.sin(t * 1.3 + 1) * .06;
    const c = (t % 7) / 7, ch = F.chat.children[0].userData; ch.a.visible = still || c > .06; ch.b.visible = still || c > .36; ch.b.scale.setScalar(still ? 1 : Math.min(1, Math.max(.01, (c - .36) * 22)));
    F.camera.children[0].userData.blitz.scale.setScalar(!still && t % 3.4 < .13 ? 2.6 : .01); if (spin.userData.q) spin.userData.q.rotation.y = still ? .3 : Math.sin(t * .6) * .7 + .15; spin.position.y = .75 + Math.sin(t * 1.4) * .06;
    walkers.forEach((p) => { const w = p.userData, L = 8.1; let q = ((t * Math.abs(w.v) + w.o) % L) / L; const s = Math.min(1, Math.min(q, 1 - q) * 14); if (w.v < 0) q = 1 - q; p.position.set(-5.7 + q * L, Math.abs(Math.sin(t * 5 + w.o)) * .045, w.z); p.rotation.set(0, w.v > 0 ? Math.PI / 2 : -Math.PI / 2, Math.sin(t * 5 + w.o) * .045); p.scale.setScalar(Math.max(.001, s)); });
    clouds.forEach((g, i) => (g.position.x = g.userData.x + Math.sin(t * .08 + i * 2) * .9));
    if (!u.drag) { u.yaw += u.vy * dt; u.vy *= Math.exp(-dt * 2.6); u.pitch *= Math.exp(-dt * 1.6); }
    // Handy-Bildschirm nur neu zeichnen, wenn sich etwas ändert
    if (Math.abs(scrollZiel - scroll) > .5) { scroll = still ? scrollZiel : scroll + (scrollZiel - scroll) * (1 - Math.exp(-dt * 5.5)); dirty = true; } else if (spot && puls < 1) { puls = still ? 1 : Math.min(1, puls + dt * 3); dirty = true; }
    if (dirty || (spot && puls > 0 && !still)) { compose(sg, page, { scroll, farbe: akt.f, spot: spot && { x: spot.x, y: spot.y }, puls, welle: .5 + .5 * Math.sin(t * 4.5), uhr }); st.needsUpdate = true; dirty = false; }
  }
  const pv = new THREE.Vector3(); function project(k) { const q = ANKER[k]; if (!q || F[k].userData.s < .55) return null; pv.set(...q).project(cam); return { x: (pv.x * .5 + .5) * vw, y: (-pv.y * .5 + .5) * vh }; }
  return { R, S, cam, u, foods, photos, wolken: (an) => clouds.forEach((c) => (c.visible = an)), portraet, setLokal, setDpr: (d) => { dpr = d; }, setFeatures, setSpot, setEvening, view, resize, step, project, render: () => R.render(S, cam), redraw: () => { const a2 = akt; akt = {}; setLokal({ name: a2.n, typ: a2.typ, farbe: a2.f }); } };
}
