// 3D-Szene: Drehspieß, Messer, Kebap-Aufbau. Alles wird über einen "story"-Wert (0..3) gesteuert:
// 0..1 = Hero (Spieß -> Schneiden -> Salate -> Sauce -> fertig), 1..2 = Öffnungszeiten, 2..3 = Kebap fliegt zur Kamera.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import * as TX from './textures.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const range = (a, b, v) => clamp((v - a) / (b - a));
const sstep = (a, b, v) => {
  const t = range(a, b, v);
  return t * t * (3 - 2 * t);
};
const eInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const eOut = (t) => 1 - Math.pow(1 - t, 3);

function hash(i, j) {
  let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function makeNoise(seed) {
  const r = TX.rng(seed);
  const perm = new Uint8Array(512);
  const p = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const vals = new Float32Array(256).map(() => r() * 2 - 1);
  const f = (t) => t * t * (3 - 2 * t);
  const hsh = (x, y, z) => perm[(perm[(perm[x & 255] + y) & 255] + z) & 255];
  return (x, y, z) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const zi = Math.floor(z);
    const u = f(x - xi);
    const v = f(y - yi);
    const w = f(z - zi);
    const c = (dx, dy, dz) => vals[hsh(xi + dx, yi + dy, zi + dz)];
    return lerp(
      lerp(lerp(c(0, 0, 0), c(1, 0, 0), u), lerp(c(0, 1, 0), c(1, 1, 0), u), v),
      lerp(lerp(c(0, 0, 1), c(1, 0, 1), u), lerp(c(0, 1, 1), c(1, 1, 1), u), v),
      w
    );
  };
}

// Glatte Normalen für nicht-indizierte Geometrie (ExtrudeGeometry)
function smoothNormals(geo) {
  const pos = geo.attributes.position;
  const n = pos.count;
  const key = (i) => `${Math.round(pos.getX(i) * 1e4)},${Math.round(pos.getY(i) * 1e4)},${Math.round(pos.getZ(i) * 1e4)}`;
  const acc = new Map();
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const keys = new Array(n);
  for (let i = 0; i < n; i++) keys[i] = key(i);
  for (let i = 0; i < n; i += 3) {
    a.fromBufferAttribute(pos, i);
    b.fromBufferAttribute(pos, i + 1);
    c.fromBufferAttribute(pos, i + 2);
    const fn = new THREE.Vector3().subVectors(c, b).cross(new THREE.Vector3().subVectors(a, b));
    for (let k = 0; k < 3; k++) {
      let v = acc.get(keys[i + k]);
      if (!v) acc.set(keys[i + k], (v = new THREE.Vector3()));
      v.add(fn);
    }
  }
  const nrm = new Float32Array(n * 3);
  const t = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    t.copy(acc.get(keys[i])).normalize();
    nrm[i * 3] = t.x;
    nrm[i * 3 + 1] = t.y;
    nrm[i * 3 + 2] = t.z;
  }
  geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
}

// Viertel eines runden Fladenbrots (Keil), Ecke vorne links. Gruppen: 0 = unten, 1 = oben, 2 = Rand
const BR = 1.0;
const CX = -0.424 * BR;
const CZ = 0.424 * BR;
function breadGeometry() {
  const f = 0.16;
  const rc = 0.1;
  const s = new THREE.Shape();
  s.moveTo(rc, 0);
  s.lineTo(BR - f, 0);
  const d = f / BR;
  s.quadraticCurveTo(BR, 0, BR * Math.cos(d), BR * Math.sin(d));
  s.absarc(0, 0, BR, d, Math.PI / 2 - d, false);
  s.quadraticCurveTo(0, BR, 0, BR - f);
  s.lineTo(0, rc);
  s.quadraticCurveTo(0, 0, rc, 0);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.065, bevelSize: 0.06, bevelSegments: 6, curveSegments: 44 });
  const g0 = geo.groups[0];
  const g1 = geo.groups[1];
  const half = g0.count / 2;
  const uv = geo.attributes.uv;
  for (let i = g0.start; i < g0.start + g0.count; i++) uv.setXY(i, uv.getX(i) / BR, uv.getY(i) / BR);
  geo.clearGroups();
  geo.addGroup(g0.start, half, 0);
  geo.addGroup(g0.start + half, half, 1);
  geo.addGroup(g1.start, g1.count, 2);
  geo.rotateX(-Math.PI / 2);
  geo.translate(CX, 0.065, CZ);
  smoothNormals(geo);
  return geo;
}
const BREAD_TOP = 0.19;

function shavingGeometry(r) {
  const g = new THREE.PlaneGeometry(0.2, 0.085, 10, 3);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const edge = Math.abs(y) > 0.04 || Math.abs(x) > 0.099;
    if (edge) p.setY(i, y + (r() - 0.3) * 0.02 * Math.sign(y || 1));
    p.setZ(i, 0.05 * (x / 0.1) ** 2 - 0.02 + Math.sin(x * 40) * 0.004);
  }
  g.computeVertexNormals();
  return g;
}

function leafGeometry(r) {
  const g = new THREE.PlaneGeometry(0.4, 0.33, 16, 12);
  const p = g.attributes.position;
  const ph = r() * 6;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const rr = Math.hypot(x / 0.2, y / 0.165);
    p.setZ(i, Math.sin(x * 38 + ph) * Math.sin(y * 31) * 0.018 * rr + 0.06 * rr * rr - 0.03 + Math.sin(Math.atan2(y, x) * 9 + ph) * 0.012 * rr * rr);
  }
  g.computeVertexNormals();
  return g;
}

// Hilfsklasse: ein Teil fällt / fliegt deterministisch von A nach B (abhängig vom Fortschritt)
const _q = new THREE.Quaternion();
const _qt = new THREE.Quaternion();
class Drop {
  constructor(o) {
    Object.assign(this, o);
    this.from = o.from.clone();
    this.to = o.to.clone();
  }
  sample(p, out) {
    const u = range(this.t0, this.t1, p);
    out.visible = u > 0;
    if (!out.visible) return out;
    const k = this.arc ? eOut(u) : u;
    out.position.set(lerp(this.from.x, this.to.x, k), lerp(this.from.y, this.to.y, this.arc ? u * u : eInOut(u)), lerp(this.from.z, this.to.z, k));
    if (this.arc) out.position.y += Math.sin(u * Math.PI) * this.arc;
    _q.copy(this.q0).slerp(this.q1, eOut(u));
    _qt.setFromAxisAngle(this.axis, (1 - eOut(u)) * this.spin);
    out.quaternion.copy(_qt).multiply(_q);
    const sc = this.scale * lerp(0.55, 1, Math.min(1, u * 4));
    out.scale.copy(this.scaleV || new THREE.Vector3(1, 1, 1)).multiplyScalar(sc);
    return out;
  }
}

export function createStory(canvas, opts = {}) {
  const capture = !!opts.capture;
  const low = !!opts.lowPower;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: capture });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.maxDpr || 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  const BG = new THREE.Color('#0a0605');
  scene.background = BG;
  scene.fog = new THREE.Fog(BG, 7.5, 18);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.3;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 60);

  // ---------- Licht ----------
  const hemi = new THREE.HemisphereLight('#ffd6b0', '#140a05', 0.5);
  const key = new THREE.DirectionalLight('#ffe6cf', 1.9);
  key.position.set(2.6, 3.8, 4.4);
  const rim = new THREE.DirectionalLight('#8fb0ff', 0.6);
  rim.position.set(-3.5, 2.4, -2.5);
  const fire = new THREE.PointLight('#ff5c1c', 28, 5.5, 1.3);
  fire.position.set(0, 1.1, -0.9);
  const under = new THREE.PointLight('#ff8a3a', 5, 4, 1.6);
  under.position.set(1.0, 0.2, 0.9);
  scene.add(hemi, key, rim, fire, under);

  // ---------- Drehspieß ----------
  const noise = makeNoise(9);
  const fbm = (x, y, z) => noise(x, y, z) * 0.6 + noise(x * 2.03, y * 2.03, z * 2.03) * 0.3 + noise(x * 4.1, y * 4.1, z * 4.1) * 0.15;
  const prof = [[0.0, 0.26], [0.03, 0.42], [0.22, 0.52], [0.6, 0.615], [1.0, 0.695], [1.4, 0.755], [1.75, 0.79], [1.93, 0.78], [2.03, 0.72], [2.09, 0.56], [2.115, 0.3], [2.125, 0.02]];
  const spline = new THREE.SplineCurve(prof.map(([y, r]) => new THREE.Vector2(r, y)));
  const pts = spline.getPoints(low ? 110 : 160);
  const rAt = (y) => {
    for (let i = 1; i < pts.length; i++) {
      if (pts[i].y >= y) {
        const a = pts[i - 1];
        const b = pts[i];
        return lerp(a.x, b.x, (y - a.y) / Math.max(1e-6, b.y - a.y));
      }
    }
    return pts[pts.length - 1].x;
  };
  const SEG = low ? 72 : 112;
  const meatGeo = new THREE.LatheGeometry(pts, SEG);
  {
    const pos = meatGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const r = Math.hypot(x, z);
      if (r < 0.05) continue;
      const nx = x / r;
      const nz = z / r;
      const k = sstep(0.0, 0.14, y) * (1 - sstep(1.98, 2.11, y));
      const n = fbm(nx * 1.6, y * 1.3, nz * 1.6) * 0.05 + fbm(nx * 3.2, y * 7, nz * 3.2) * 0.028 + Math.sin(y * 46 + fbm(nx * 5, y * 4, nz * 5) * 9) * 0.0028 + fbm(nx * 9, y * 14, nz * 9) * 0.01;
      const rr = r + n * k;
      pos.setXYZ(i, nx * rr, y, nz * rr);
    }
    meatGeo.computeVertexNormals();
    // Naht schließen
    const nrm = meatGeo.attributes.normal;
    const L = pts.length;
    const v = new THREE.Vector3();
    for (let j = 0; j < L; j++) {
      const a = j;
      const b = SEG * L + j;
      v.set(nrm.getX(a) + nrm.getX(b), nrm.getY(a) + nrm.getY(b), nrm.getZ(a) + nrm.getZ(b)).normalize();
      nrm.setXYZ(a, v.x, v.y, v.z);
      nrm.setXYZ(b, v.x, v.y, v.z);
    }
  }
  const meatTex = TX.meatMaps();
  const meatMat = new THREE.MeshPhysicalMaterial({ map: meatTex.map, bumpMap: meatTex.bump, bumpScale: 1.6, roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.45 });
  const steel = new THREE.MeshStandardMaterial({ color: '#c9ccd1', metalness: 1, roughness: 0.26 });
  const darkSteel = new THREE.MeshStandardMaterial({ color: '#4a4c50', metalness: 1, roughness: 0.38 });

  const spit = new THREE.Group();
  const spin = new THREE.Group();
  spit.add(spin);
  spin.add(new THREE.Mesh(meatGeo, meatMat));
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 3.25, 20), steel);
  rod.position.y = 1.02;
  const topPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.03, 64), steel);
  topPlate.position.y = 2.15;
  const botPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.03, 48), steel);
  botPlate.position.y = -0.02;
  spin.add(rod, topPlate, botPlate);
  // statische Teile der Grillmaschine
  const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.66, 0.1, 64, 1, true), steel);
  tray.position.y = -0.2;
  const trayBottom = new THREE.Mesh(new THREE.CircleGeometry(0.66, 48), darkSteel);
  trayBottom.rotation.x = -Math.PI / 2;
  trayBottom.position.y = -0.24;
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 0.36, 24), darkSteel);
  stand.position.y = -0.42;
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 2.6, 64, 1, true, Math.PI - 1.15, 2.3), new THREE.MeshStandardMaterial({ color: '#8d9096', metalness: 1, roughness: 0.32, side: THREE.DoubleSide }));
  shell.position.y = 1.05;
  const burnerMap = TX.burnerTex();
  const burner = new THREE.Mesh(
    new THREE.CylinderGeometry(1.36, 1.36, 2.25, 64, 1, true, Math.PI - 0.98, 1.96),
    new THREE.MeshStandardMaterial({ color: '#1a0c06', emissive: '#ffffff', emissiveMap: burnerMap, emissiveIntensity: 2.2, roughness: 0.8, side: THREE.DoubleSide })
  );
  burner.position.y = 1.06;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, 1.45), steel);
  arm.position.set(0, 2.72, -0.72);
  const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.22, 24), darkSteel);
  motor.position.set(0, 2.72, 0);
  spit.add(tray, trayBottom, stand, shell, burner, arm, motor);
  scene.add(spit);

  // Glühen, Funken, Bokeh
  const glowTex = TX.radialTex(256, [[0, 'rgba(255,190,110,1)'], [0.25, 'rgba(255,110,30,0.55)'], [1, 'rgba(255,60,0,0)']]);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ff6a20', blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.55, fog: false }));
  glow.position.set(0, 1.1, -1.25);
  glow.scale.set(5.2, 5.2, 1);
  scene.add(glow);

  const emberTex = TX.radialTex(64, [[0, 'rgba(255,255,230,1)'], [0.25, 'rgba(255,190,90,0.9)'], [1, 'rgba(255,90,10,0)']]);
  const EMB = low ? 140 : 260;
  const ePos = new Float32Array(EMB * 3);
  const eCol = new Float32Array(EMB * 3);
  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute('position', new THREE.BufferAttribute(ePos, 3));
  emberGeo.setAttribute('color', new THREE.BufferAttribute(eCol, 3));
  const embers = new THREE.Points(emberGeo, new THREE.PointsMaterial({ size: 0.045, map: emberTex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  embers.frustumCulled = false;
  scene.add(embers);
  const er = TX.rng(44);
  const eSeeds = Array.from({ length: EMB }, () => ({ L: 2.2 + er() * 3.6, ph: er() * 20, vy: 0.25 + er() * 0.5, sw: 0.04 + er() * 0.14, fr: 0.7 + er() * 2.2, hot: er() }));

  const bokeh = new THREE.Group();
  const br = TX.rng(77);
  for (let i = 0; i < 16; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: br() < 0.6 ? '#ff7a2a' : '#ff3b2a', blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.12 + br() * 0.22, fog: false }));
    s.position.set((br() - 0.5) * 12, -0.5 + br() * 4.5, -5 - br() * 4);
    const sc = 0.4 + br() * 1.1;
    s.scale.set(sc, sc, 1);
    bokeh.add(s);
  }
  scene.add(bokeh);

  const counter = new THREE.Mesh(new THREE.PlaneGeometry(16, 9), new THREE.MeshStandardMaterial({ color: '#1a120d', roughness: 0.34, metalness: 0.2 }));
  counter.rotation.x = -Math.PI / 2;
  counter.position.set(0, -0.6, 1.8);
  scene.add(counter);

  // ---------- Messer ----------
  const knife = new THREE.Group();
  {
    const bs = new THREE.Shape();
    bs.moveTo(0, 0);
    bs.lineTo(-0.84, 0);
    bs.quadraticCurveTo(-0.97, 0.015, -1.0, 0.1);
    bs.lineTo(-0.88, 0.118);
    bs.lineTo(0, 0.125);
    bs.lineTo(0, 0);
    const blade = new THREE.Mesh(new THREE.ExtrudeGeometry(bs, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 1 }), new THREE.MeshStandardMaterial({ color: '#e1e4e8', metalness: 1, roughness: 0.16 }));
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.078, 0.05), new THREE.MeshStandardMaterial({ color: '#141210', roughness: 0.42 }));
    handle.position.set(0.17, 0.068, 0.004);
    const bolster = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.09, 0.054), steel);
    bolster.position.set(0.012, 0.068, 0.004);
    knife.add(blade, handle, bolster);
    for (const x of [0.09, 0.2, 0.29]) {
      const rv = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.056, 10), steel);
      rv.rotation.x = Math.PI / 2;
      rv.position.set(x, 0.068, 0.004);
      knife.add(rv);
    }
  }
  scene.add(knife);

  // ---------- Kebap ----------
  const KEB_REST = new THREE.Vector3(0, -0.6, 1.42);
  const kebap = new THREE.Group();
  kebap.position.copy(KEB_REST);
  scene.add(kebap);
  const sandwich = new THREE.Group();
  kebap.add(sandwich);
  const bread = TX.breadMaps();
  const crustMat = new THREE.MeshStandardMaterial({ map: bread.crust, roughness: 0.72 });
  const crumbMat = new THREE.MeshStandardMaterial({ map: bread.crumb, roughness: 0.92 });
  const sideMat = new THREE.MeshStandardMaterial({ map: bread.side, roughness: 0.76 });
  const bGeo = breadGeometry();
  const bottomBread = new THREE.Mesh(bGeo, [crustMat, crumbMat, sideMat]);
  sandwich.add(bottomBread);

  const shadowTex = TX.radialTex(128, [[0, 'rgba(0,0,0,0.75)'], [0.55, 'rgba(0,0,0,0.35)'], [1, 'rgba(0,0,0,0)']]);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);

  const pileH = (x, z) => 0.13 * Math.max(0, 1 - (x * x + z * z) / 0.4);
  const inWedge = (rho, phi) => new THREE.Vector3(CX + rho * Math.cos(phi), 0, CZ - rho * Math.sin(phi));
  const r = TX.rng(123);
  const UP = new THREE.Vector3(0, 1, 0);
  const randAxis = () => new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize();
  const qFlat = (tilt = 0.5) => new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2 + (r() - 0.5) * tilt, (r() - 0.5) * 6.28, (r() - 0.5) * tilt, 'YXZ'));

  // Fleischscheiben (fallen vom Spieß ins Brot)
  const NS = low ? 60 : 78;
  const NX = 26; // Extra Fleisch (De Luxe)
  const sliceMat = new THREE.MeshStandardMaterial({ map: TX.sliceTex(), roughness: 0.5, side: THREE.DoubleSide });
  const slices = new THREE.InstancedMesh(shavingGeometry(r), sliceMat, NS + NX);
  slices.frustumCulled = false;
  sandwich.add(slices);
  const knifeY = (p) => lerp(1.92, 0.32, range(0.2, 0.42, p));
  const sliceDrops = [];
  for (let i = 0; i < NS + NX; i++) {
    const extra = i >= NS;
    const rho = extra ? 0.15 + 0.7 * Math.sqrt(r()) : 0.1 + 0.78 * Math.sqrt(r());
    const phi = extra ? 0.04 + r() * 1.1 : 0.05 + r() * (Math.PI / 2 - 0.1);
    const to = inWedge(rho, phi);
    const layer = i / NS;
    to.y = extra ? BREAD_TOP + pileH(to.x, to.z) + 0.12 + r() * 0.045 : BREAD_TOP + 0.015 + pileH(to.x, to.z) * (0.35 + 0.65 * layer) + r() * 0.015;
    const pr = extra ? 2 : 0.21 + (i / NS) * 0.19;
    const h = extra ? 1 : knifeY(pr) + 0.03;
    const xs = (r() - 0.5) * 0.36;
    const rs = rAt(h);
    const from = new THREE.Vector3(xs, h, Math.sqrt(Math.max(0, rs * rs - xs * xs)) + 0.02).sub(KEB_REST);
    sliceDrops.push(
      new Drop({
        from, to, t0: pr, t1: pr + 0.075 + r() * 0.03, arc: 0.12 + r() * 0.15,
        q0: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, (r() - 0.5) * 0.6)),
        q1: qFlat(0.9), axis: randAxis(), spin: 2 + r() * 3, scale: 1,
        scaleV: new THREE.Vector3(0.8 + r() * 0.5, 0.8 + r() * 0.45, 1), extra,
      })
    );
  }
  // De Luxe: das Extra-Fleisch hängt vorne über beide Brotränder und liegt oben drauf (eigener Zufall, damit der Rest gleich bleibt)
  {
    const rx = TX.rng(321);
    let n = 0;
    for (const d of sliceDrops) {
      if (!d.extra) continue;
      const kind = n++ % 3;
      const u = rx();
      if (kind < 2) {
        const along = 0.1 + u * 0.74;
        const out = 0.005 + rx() * 0.03;
        d.to.set(kind === 0 ? CX + along : CX - out, BREAD_TOP + 0.045 + rx() * 0.03, kind === 0 ? CZ + out : CZ - along);
        d.q1.setFromEuler(new THREE.Euler(-Math.PI / 2 + 0.45 + rx() * 0.35, (kind === 0 ? 0 : -Math.PI / 2) + (rx() - 0.5) * 0.6, (rx() - 0.5) * 0.3, 'YXZ'));
      } else {
        const v = inWedge(0.12 + 0.5 * Math.sqrt(u), 0.15 + rx() * 1.25);
        v.y = BREAD_TOP + pileH(v.x, v.z) + 0.14 + rx() * 0.04;
        d.to.copy(v);
        d.q1.setFromEuler(new THREE.Euler(-Math.PI / 2 + (rx() - 0.5) * 0.9, rx() * 6.28, (rx() - 0.5) * 0.9, 'YXZ'));
      }
      d.scaleV.multiplyScalar(1.12);
    }
  }

  // Salate: Blätter, Rotkraut, Tomaten, Gurken, Zwiebeln
  const leafTexA = TX.lettuceTex(21);
  const leafTexB = TX.lettuceTex(57);
  const leafMats = [leafTexA, leafTexB].map((m) => new THREE.MeshStandardMaterial({ map: m, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.55 }));
  const leafGeos = [leafGeometry(r), leafGeometry(r)];
  const drops = [];
  const addDrop = (mesh, cfg) => {
    sandwich.add(mesh);
    drops.push({ mesh, d: new Drop(cfg) });
  };
  const fallFrom = (to, hgt = 1.5) => new THREE.Vector3(to.x + (r() - 0.5) * 0.6, to.y + hgt + r() * 0.5, to.z + (r() - 0.5) * 0.4);
  const leafSpots = [
    [0.28, 0.06, 'f'], [0.55, 0.05, 'f'], [0.8, 0.12, 'f'], [0.3, 1.45, 'l'], [0.62, 1.5, 'l'], [0.45, 0.75, 'c'], [0.18, 0.7, 'c'],
  ];
  leafSpots.forEach(([rho, phi, kind], i) => {
    const to = inWedge(rho, phi);
    const q = new THREE.Quaternion();
    if (kind === 'f') {
      to.z += 0.1;
      to.y = BREAD_TOP + 0.05 + r() * 0.03;
      q.setFromEuler(new THREE.Euler(-Math.PI / 2 + 0.45, (r() - 0.5) * 0.8, 0, 'YXZ'));
    } else if (kind === 'l') {
      to.x -= 0.1;
      to.y = BREAD_TOP + 0.05 + r() * 0.03;
      q.setFromEuler(new THREE.Euler(-Math.PI / 2 + 0.45, Math.PI / 2 + (r() - 0.5) * 0.8, 0, 'YXZ'));
    } else {
      to.y = BREAD_TOP + pileH(to.x, to.z) + 0.06;
      q.copy(qFlat(0.5));
    }
    const t0 = 0.47 + i * 0.012;
    addDrop(new THREE.Mesh(leafGeos[i % 2], leafMats[i % 2]), { from: fallFrom(to), to, t0, t1: t0 + 0.07, q0: qFlat(2), q1: q, axis: randAxis(), spin: 3, scale: 1 });
  });

  const NC = low ? 40 : 60;
  const cabbage = new THREE.InstancedMesh(new THREE.BoxGeometry(0.17, 0.007, 0.018), new THREE.MeshStandardMaterial({ color: '#58195c', roughness: 0.5 }), NC);
  cabbage.frustumCulled = false;
  sandwich.add(cabbage);
  const cabbageDrops = [];
  for (let i = 0; i < NC; i++) {
    const to = inWedge(0.12 + 0.74 * Math.sqrt(r()), 0.06 + r() * 1.45);
    to.y = BREAD_TOP + pileH(to.x, to.z) + 0.06 + r() * 0.03;
    const t0 = 0.5 + r() * 0.06;
    cabbageDrops.push(new Drop({ from: fallFrom(to, 1.3), to, t0, t1: t0 + 0.06, q0: qFlat(3), q1: new THREE.Quaternion().setFromEuler(new THREE.Euler((r() - 0.5) * 0.5, r() * 6.28, (r() - 0.5) * 0.5)), axis: randAxis(), spin: 4, scale: 1, scaleV: new THREE.Vector3(0.7 + r() * 0.6, 1, 1) }));
  }

  const tomatoMat = new THREE.MeshStandardMaterial({ map: TX.tomatoTex(), roughness: 0.3 });
  const tomatoSkin = new THREE.MeshStandardMaterial({ color: '#b5160c', roughness: 0.25 });
  const tomGeo = new THREE.CylinderGeometry(0.105, 0.105, 0.024, 28);
  const tomSpots = [[0.35, 0.18, 0.05], [0.66, 0.25, 0.03], [0.4, 0.8, 0], [0.62, 0.95, 0], [0.25, 1.3, 0], [0.8, 0.55, 0]];
  tomSpots.forEach(([rho, phi, out], i) => {
    const to = inWedge(rho, phi);
    to.z += out;
    to.y = BREAD_TOP + pileH(to.x, to.z) + 0.09 + r() * 0.02;
    const t0 = 0.53 + i * 0.01;
    addDrop(new THREE.Mesh(tomGeo, [tomatoSkin, tomatoMat, tomatoMat]), {
      from: fallFrom(to), to, t0, t1: t0 + 0.06, q0: qFlat(3),
      q1: new THREE.Quaternion().setFromEuler(new THREE.Euler((r() - 0.5) * 0.45, r() * 6.28, (r() - 0.5) * 0.45)), axis: randAxis(), spin: 5, scale: 1,
    });
  });

  const cucMat = new THREE.MeshStandardMaterial({ map: TX.cucumberTex(), roughness: 0.35 });
  const cucSkin = new THREE.MeshStandardMaterial({ color: '#2d5a19', roughness: 0.4 });
  const cucGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.018, 24);
  for (let i = 0; i < 6; i++) {
    const to = inWedge(0.2 + r() * 0.62, 0.15 + r() * 1.25);
    to.y = BREAD_TOP + pileH(to.x, to.z) + 0.1 + r() * 0.02;
    const t0 = 0.55 + i * 0.009;
    addDrop(new THREE.Mesh(cucGeo, [cucSkin, cucMat, cucMat]), { from: fallFrom(to), to, t0, t1: t0 + 0.06, q0: qFlat(3), q1: new THREE.Quaternion().setFromEuler(new THREE.Euler((r() - 0.5) * 0.5, r() * 6.28, (r() - 0.5) * 0.5)), axis: randAxis(), spin: 5, scale: 1 });
  }

  const onionMat = new THREE.MeshStandardMaterial({ color: '#b874aa', emissive: '#1c0716', roughness: 0.3 });
  for (let i = 0; i < 8; i++) {
    const R = 0.05 + r() * 0.04;
    const to = inWedge(0.18 + r() * 0.66, 0.1 + r() * 1.35);
    to.y = BREAD_TOP + pileH(to.x, to.z) + 0.12 + r() * 0.02;
    const t0 = 0.57 + i * 0.008;
    addDrop(new THREE.Mesh(new THREE.TorusGeometry(R, 0.0065, 8, 36), onionMat), {
      from: fallFrom(to), to, t0, t1: t0 + 0.06, q0: qFlat(3),
      q1: new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2 + (r() - 0.5) * 0.5, 0, (r() - 0.5) * 0.5)), axis: randAxis(), spin: 4, scale: 1,
    });
  }

  // Schafkäse-Würfel (nur Kebap mit Käse)
  const NCH = 34;
  const cheese = new THREE.InstancedMesh(new THREE.BoxGeometry(0.056, 0.05, 0.056), new THREE.MeshStandardMaterial({ color: '#fbf7ee', roughness: 0.7 }), NCH);
  cheese.frustumCulled = false;
  sandwich.add(cheese);
  const cheeseSpots = Array.from({ length: NCH }, () => {
    const to = inWedge(0.15 + 0.7 * Math.sqrt(r()), 0.05 + r() * 1.25);
    to.y = BREAD_TOP + pileH(to.x, to.z) + 0.165 + r() * 0.03;
    return { to, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 0.6, r() * 6.28, r() * 0.6)), s: 0.7 + r() * 0.6, d: r() * 0.3 };
  });
  {
    // ein Teil der Würfel liegt vorne an den Rändern, damit man den Käse sofort sieht
    const rc = TX.rng(654);
    for (let i = 0; i < 14; i++) {
      const c = cheeseSpots[i];
      const along = 0.12 + rc() * 0.7;
      const inset = 0.05 + rc() * 0.06;
      if (i % 2) c.to.set(CX + along, BREAD_TOP + 0.075 + rc() * 0.03, CZ - inset);
      else c.to.set(CX + inset, BREAD_TOP + 0.075 + rc() * 0.03, CZ - along);
    }
  }

  // Saucen
  const sauceCurve = (amp, phase, lift) => {
    const P = [];
    for (let i = 0; i <= 40; i++) {
      const s = i / 40;
      const rho = 0.16 + 0.66 * s;
      const phi = Math.PI / 4 + amp * Math.sin(s * Math.PI * 6 + phase);
      const v = inWedge(rho, clamp(phi, 0.08, Math.PI / 2 - 0.08));
      v.y = BREAD_TOP + pileH(v.x, v.z) + lift;
      P.push(v);
    }
    return new THREE.CatmullRomCurve3(P);
  };
  const sauceW = new THREE.Mesh(new THREE.TubeGeometry(sauceCurve(0.6, 0, 0.165), 260, 0.016, 10), new THREE.MeshPhysicalMaterial({ color: '#f5f0e6', roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.15 }));
  const sauceR = new THREE.Mesh(new THREE.TubeGeometry(sauceCurve(0.45, 1.7, 0.18), 260, 0.0115, 10), new THREE.MeshPhysicalMaterial({ color: '#c7351a', roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.2 }));
  sandwich.add(sauceW, sauceR);
  const sauceCount = (m) => m.geometry.index.count;

  // Oberes Brot – Scharnier entlang der Sehne (hinten), Öffnung zeigt zur Ecke vorne links
  const hingeAxis = new THREE.Vector3(1, 0, 1).normalize();
  const hingeP = new THREE.Vector3((CX + BR + CX) / 2 + 0.0, 0, (CZ + CZ - BR) / 2);
  const lidPivot = new THREE.Group();
  const lid = new THREE.Mesh(bGeo, [crumbMat, crustMat, sideMat]);
  lid.position.set(-hingeP.x, 0, -hingeP.z);
  lidPivot.add(lid);
  sandwich.add(lidPivot);
  const LID_Y = BREAD_TOP + 0.215;

  // Dürüm (Variante K4): getoasteter, gerollter Fladen in Papier-Manschette, oben quillt die Füllung heraus
  const durum = new THREE.Group(); // Lage und Neigung
  const durumSpin = new THREE.Group(); // dreht sich langsam um die eigene Achse
  durum.add(durumSpin);
  {
    const WR = 0.25;
    const WL = 1.2;
    const H2 = WL / 2;
    const nz = makeNoise(77);
    const wrap = new THREE.Group();
    wrap.scale.set(1, 1, 0.93); // leicht oval gedrückt
    durumSpin.add(wrap);

    // Fladen: die äußere Lage endet in einer Spiralkante, oben weitet er sich und franst aus
    const bodyGeo = new THREE.CylinderGeometry(WR, WR * 0.94, WL, 96, 60, true);
    const bp = bodyGeo.attributes.position;
    for (let i = 0; i < bp.count; i++) {
      const x = bp.getX(i);
      const y = bp.getY(i);
      const z = bp.getZ(i);
      const a = Math.atan2(z, x);
      const top = range(H2 - 0.2, H2, y);
      let ph = (a + y * 3.4) / (Math.PI * 2);
      ph -= Math.floor(ph);
      const layer = ph < 0.86 ? ph / 0.86 : (1 - ph) / 0.14;
      const k = 1 + 0.024 * layer + 0.018 * Math.sin(a * 3 + y * 5) + 0.014 * nz(x * 7, y * 7, z * 7) + top * top * (0.13 + 0.05 * Math.sin(a * 5 + 1));
      const dy = -top * top * (0.04 + 0.035 * Math.sin(a * 4 + 0.6) + 0.018 * Math.sin(a * 11));
      bp.setXYZ(i, x * k, y + dy, z * k);
    }
    const bodyG = bodyGeo.toNonIndexed();
    smoothNormals(bodyG);
    const lav = TX.lavashTex();
    lav.repeat.set(2, 2);
    const body = new THREE.Mesh(bodyG, new THREE.MeshStandardMaterial({ map: lav, roughness: 0.78, side: THREE.DoubleSide }));

    // Füllung: Kuppel aus Fleisch und Salat, dazu Fleischstreifen, Blätter, Tomate, Zwiebel, Sauce
    const DR = WR * 0.96;
    const domeGeo = new THREE.SphereGeometry(DR, 48, 14, 0, Math.PI * 2, 0, Math.PI / 2);
    const dp = domeGeo.attributes.position;
    const duv = domeGeo.attributes.uv;
    for (let i = 0; i < dp.count; i++) {
      const x = dp.getX(i);
      const y = dp.getY(i);
      const z = dp.getZ(i);
      const n = 1 + 0.16 * nz(x * 16 + 3, y * 16, z * 16);
      dp.setXYZ(i, x, y * 0.55 * n, z);
      duv.setXY(i, 0.5 + (x / DR) * 0.38, 0.5 + (z / DR) * 0.38);
    }
    domeGeo.computeVertexNormals();
    const DOME_Y = H2 - 0.075;
    const domeH = (x, z) => DOME_Y + 0.55 * Math.sqrt(Math.max(0, DR * DR - x * x - z * z));
    const dome = new THREE.Mesh(domeGeo, new THREE.MeshStandardMaterial({ map: TX.durumEndTex(), roughness: 0.5 }));
    dome.position.y = DOME_Y;
    wrap.add(body, dome);

    const o = new THREE.Object3D();
    const NSH = 12;
    const shav = new THREE.InstancedMesh(shavingGeometry(r), sliceMat, NSH);
    for (let i = 0; i < NSH; i++) {
      const a = (i / NSH) * Math.PI * 2 + r() * 0.4;
      const rr = DR * (0.12 + 0.62 * Math.sqrt(r()));
      const x = Math.cos(a) * rr;
      const z = Math.sin(a) * rr;
      o.position.set(x, domeH(x, z) + 0.012, z);
      o.rotation.set((r() - 0.5) * 0.9, Math.PI / 2 - a + (r() - 0.5) * 1.2, (r() - 0.5) * 0.6, 'YXZ');
      o.scale.setScalar(0.62 + r() * 0.25);
      o.updateMatrix();
      shav.setMatrixAt(i, o.matrix);
    }
    wrap.add(shav);
    for (let i = 0; i < 6; i++) {
      const leaf = new THREE.Mesh(leafGeos[i % 2], leafMats[i % 2]);
      const a = (i / 6) * Math.PI * 2 + 0.5 + r() * 0.4;
      leaf.position.set(Math.cos(a) * DR * 0.66, H2 + 0.025, Math.sin(a) * DR * 0.66);
      leaf.rotation.set(-0.45 - r() * 0.25, Math.PI / 2 - a, (r() - 0.5) * 0.4, 'YXZ');
      leaf.scale.setScalar(0.44 + r() * 0.1);
      wrap.add(leaf);
    }
    const tomA = new THREE.Mesh(tomGeo, [tomatoSkin, tomatoMat, tomatoMat]);
    tomA.position.set(0.06, domeH(0.06, 0.04) + 0.035, 0.04);
    tomA.rotation.set(0.85, 0.3, 0.35);
    tomA.scale.setScalar(0.72);
    const tomB = new THREE.Mesh(tomGeo, [tomatoSkin, tomatoMat, tomatoMat]);
    tomB.position.set(-0.09, domeH(-0.09, -0.05) + 0.03, -0.05);
    tomB.rotation.set(-0.6, 0, -0.5);
    tomB.scale.setScalar(0.62);
    const onion = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.0065, 8, 32), onionMat);
    onion.position.set(-0.03, domeH(-0.03, 0.08) + 0.03, 0.08);
    onion.rotation.set(Math.PI / 2 + 0.5, 0, 0.3);
    wrap.add(tomA, tomB, onion);
    const drizzle = (amp, ph, lift, w) => {
      const P = [];
      for (let i = 0; i <= 34; i++) {
        const s = i / 34;
        const x = (s - 0.5) * DR * 1.55;
        const z = Math.sin(s * Math.PI * 4 + ph) * DR * amp;
        P.push(new THREE.Vector3(x, domeH(x, z) + lift, z));
      }
      return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 140, w, 8), w > 0.011 ? sauceW.material : sauceR.material);
    };
    wrap.add(drizzle(0.34, 0, 0.05, 0.0125), drizzle(0.28, 1.9, 0.058, 0.009));

    // Papier-Manschette mit Logo, leicht zerknittert
    const slGeo = new THREE.CylinderGeometry(WR * 1.075, WR * 1.04, WL * 0.56, 96, 8, true);
    const sp = slGeo.attributes.position;
    const SL_TOP = WL * 0.27;
    for (let i = 0; i < sp.count; i++) {
      const x = sp.getX(i);
      const y = sp.getY(i);
      const z = sp.getZ(i);
      const a = Math.atan2(z, x);
      const k = 1 + 0.011 * Math.sin(a * 17 + y * 6) + 0.006 * Math.sin(a * 29 - y * 9) + 0.007 * nz(x * 9, y * 9, z * 9);
      const edge = y > SL_TOP ? 0.028 * Math.sin(a * 2 + 0.5) + 0.01 * Math.sin(a * 7) : 0;
      sp.setXYZ(i, x * k, y + edge, z * k);
    }
    const slG = slGeo.toNonIndexed();
    smoothNormals(slG);
    const sleeve = new THREE.Mesh(slG, new THREE.MeshStandardMaterial({ map: TX.paperTex(), roughness: 0.9, side: THREE.DoubleSide }));
    sleeve.position.y = -WL * 0.24;
    const cap = new THREE.Mesh(new THREE.CircleGeometry(WR * 1.04, 48), new THREE.MeshStandardMaterial({ color: '#efece5', roughness: 0.95 }));
    cap.rotation.x = Math.PI / 2;
    cap.position.y = -WL * 0.52;
    wrap.add(sleeve, cap);
  }
  durum.position.set(0, 0.42, 0);
  durum.visible = false;
  kebap.add(durum);

  // ---------- Kamera-Keyframes ----------
  // t: Ziel, d: Richtung zur Kamera, h/w: zu zeigende Höhe/Breite, L/P: Bildverschiebung (quer/hoch)
  const KF = [
    { s: 0.0, t: [0, 1.02, 0.1], d: [0.0, 0.14, 1], h: 3.3, w: 2.25, L: [0.17, 0], P: [0, 0.13] },
    { s: 0.15, t: [0, 1.06, 0.15], d: [0.18, 0.12, 1], h: 2.9, w: 2.05, L: [0.17, 0], P: [0, 0.12] },
    { s: 0.3, t: [0.08, 1.12, 0.55], d: [0.5, 0.1, 1], h: 2.05, w: 1.6, L: [0.16, 0], P: [0, 0.1] },
    { s: 0.42, t: [0.05, 0.45, 0.95], d: [0.35, 0.4, 1], h: 2.4, w: 1.8, L: [0.15, 0], P: [0, 0.1], zl: 1.1 },
    { s: 0.52, t: [0, -0.3, 1.42], d: [0.12, 0.95, 1], h: 1.75, w: 1.7, L: [0.15, 0], P: [0, 0.12], zl: 1.3 },
    { s: 0.66, t: [0, -0.32, 1.42], d: [-0.12, 0.78, 1], h: 1.6, w: 1.6, L: [0.15, 0], P: [0, 0.12], zl: 1.35 },
    { s: 0.8, t: [0, -0.24, 1.42], d: [0, 0.5, 1], h: 1.75, w: 1.6, L: [0.15, 0], P: [0, 0.08], zl: 1.42 },
    { s: 1.0, t: [0, 0.08, 1.42], d: [0, 0.3, 1], h: 1.95, w: 1.5, L: [0.17, 0], P: [0, 0.0], zl: 1.3 },
    { s: 1.5, t: [0, 0.1, 1.42], d: [0.25, 0.25, 1], h: 2.3, w: 2.0, L: [0, 0], P: [0, 0] },
    { s: 2.0, t: [0, 0.1, 1.42], d: [0, 0.18, 1], h: 3.3, w: 2.7, L: [0, 0], P: [0, 0] },
    { s: 3.0, t: [0, 0.1, 1.42], d: [0, 0.18, 1], h: 3.3, w: 2.7, L: [0, 0], P: [0, 0] },
  ];
  const tgt = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const va = new THREE.Vector3();
  const vb = new THREE.Vector3();
  let W = 1;
  let H = 1;
  function placeCamera(s, t) {
    let i = 0;
    while (i < KF.length - 2 && s > KF[i + 1].s) i++;
    const a = KF[i];
    const b = KF[i + 1];
    const u = eInOut(range(a.s, b.s, s));
    tgt.fromArray(a.t).lerp(vb.fromArray(b.t), u);
    dir.copy(va.fromArray(a.d).normalize()).lerp(vb.fromArray(b.d).normalize(), u).normalize();
    const aspect = W / H;
    const portrait = aspect < 1;
    const zoomL = portrait ? 1 : lerp(a.zl || 1, b.zl || 1, u);
    const fh = lerp(a.h, b.h, u) * zoomL;
    const fw = lerp(a.w, b.w, u);
    const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const dist = Math.max(fh / 2 / tanH, fw / 2 / (tanH * aspect));
    tgt.x += Math.sin(t * 0.31) * 0.02;
    tgt.y += Math.sin(t * 0.23) * 0.015;
    camera.position.copy(tgt).addScaledVector(dir, dist);
    camera.lookAt(tgt);
    const oa = portrait ? a.P : a.L;
    const ob = portrait ? b.P : b.L;
    const ox = lerp(oa[0], ob[0], u);
    const oy = lerp(oa[1], ob[1], u);
    camera.setViewOffset(W, H, -ox * W, -oy * H, W, H);
  }

  const dummy = new THREE.Object3D();
  const variant = { k2: 0, k3: 0, k4: 0, want: 'k1' };

  function update(story, t, dt) {
    const p = Math.min(story, 1);
    // Varianten (Bestellkarte)
    if (!variant.fixed) {
      const step = capture ? 1 : 1 - Math.exp(-(dt || 0.016) * 7);
      variant.k2 += ((variant.want === 'k2' ? 1 : 0) - variant.k2) * step;
      variant.k3 += ((variant.want === 'k3' ? 1 : 0) - variant.k3) * step;
      variant.k4 += ((variant.want === 'k4' ? 1 : 0) - variant.k4) * step;
    }
    const gate = sstep(0.8, 0.86, p);
    const k2 = variant.k2 * gate;
    const k3 = variant.k3 * gate;
    const k4 = variant.k4 * gate;
    const sOut = 1 - eInOut(clamp(k4 * 1.7));
    const sIn = eOut(clamp(k4 * 1.7 - 0.7));
    sandwich.scale.setScalar(Math.max(1e-4, sOut));
    sandwich.visible = sOut > 0.002;
    durum.visible = sIn > 0.002;
    // Gruppen-Drehung des Kebaps (pres) ausgleichen
    // Schräg aufsteigend, die offene Seite mit der Füllung zeigt zur Kamera
    durum.scale.setScalar(Math.max(1e-4, sIn * (camera.aspect > 1 ? 1.1 : 0.85)));
    durum.rotation.set(0.32 - (1 - sIn) * 0.8, -0.75 - Math.PI / 4 - Math.sin(t * 0.6) * 0.12 + Math.sin(t * 0.5) * 0.15 + (1 - sIn) * 2, -0.85, 'YXZ');
    durumSpin.rotation.y = t * 0.45;

    // Spieß dreht sich
    spin.rotation.y = t * 0.32 + story * 1.4;
    const flick = 1 + Math.sin(t * 9.1) * 0.07 + Math.sin(t * 17.3) * 0.05 + Math.sin(t * 3.7) * 0.04;
    fire.intensity = 28 * flick;
    glow.material.opacity = 0.5 * flick;
    burner.material.emissiveIntensity = 2.2 * (0.96 + (flick - 1) * 0.6);

    // Funken
    for (let i = 0; i < EMB; i++) {
      const e = eSeeds[i];
      const tt = t + e.ph;
      const cyc = Math.floor(tt / e.L);
      const age = (tt - cyc * e.L) / e.L;
      const h1 = hash(i, cyc);
      const h2 = hash(i + 991, cyc);
      const h3 = hash(i + 4513, cyc);
      const x = (h1 - 0.5) * 2.4 + Math.sin(tt * e.fr) * e.sw;
      const z = -0.35 - h2 * 0.9 + Math.cos(tt * e.fr * 0.7) * e.sw * 0.5;
      const y = -0.1 + h3 * 2.0 + age * e.vy * e.L;
      ePos[i * 3] = x;
      ePos[i * 3 + 1] = y;
      ePos[i * 3 + 2] = z;
      const f = Math.sin(Math.PI * age) * (0.55 + 0.45 * Math.sin(tt * 13 + i));
      eCol[i * 3] = f;
      eCol[i * 3 + 1] = f * (0.45 + e.hot * 0.4);
      eCol[i * 3 + 2] = f * 0.12 * e.hot;
    }
    emberGeo.attributes.position.needsUpdate = true;
    emberGeo.attributes.color.needsUpdate = true;

    // Messer
    const kin = sstep(0.15, 0.21, p);
    const kout = sstep(0.42, 0.48, p);
    knife.visible = kin > 0 && kout < 1;
    if (knife.visible) {
      const ky = knifeY(p);
      knife.position.set(0.48 + Math.sin(p * 220) * 0.06 + (1 - kin) * 2.6 + kout * 2.6, ky - 0.02, rAt(ky) + 0.025);
      knife.rotation.set(0, 0, -0.06 + Math.sin(p * 220) * 0.02);
    }

    // Brot gleitet ins Bild, bevor geschnitten wird
    const bin = eOut(range(0.13, 0.2, p));
    bottomBread.position.x = -(1 - bin) * 2.8;
    bottomBread.rotation.y = (1 - bin) * 0.6;

    // Fleischscheiben
    for (let i = 0; i < sliceDrops.length; i++) {
      const d = sliceDrops[i];
      if (d.extra) {
        const k = k3;
        dummy.visible = k > 0.01;
        if (dummy.visible) {
          dummy.position.copy(d.to);
          dummy.position.y += (1 - k) * 0.6;
          dummy.quaternion.copy(d.q1);
          dummy.scale.copy(d.scaleV).multiplyScalar(k);
        }
      } else d.sample(p, dummy);
      if (!dummy.visible) dummy.scale.setScalar(0);
      dummy.updateMatrix();
      slices.setMatrixAt(i, dummy.matrix);
    }
    slices.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < cabbageDrops.length; i++) {
      cabbageDrops[i].sample(p, dummy);
      if (!dummy.visible) dummy.scale.setScalar(0);
      dummy.updateMatrix();
      cabbage.setMatrixAt(i, dummy.matrix);
    }
    cabbage.instanceMatrix.needsUpdate = true;
    for (const { mesh, d } of drops) d.sample(p, mesh);

    // Käse (Variante)
    for (let i = 0; i < NCH; i++) {
      const c = cheeseSpots[i];
      const k = clamp(k2 * 1.3 - c.d);
      dummy.position.copy(c.to);
      dummy.position.y += (1 - k) * 0.5;
      dummy.quaternion.copy(c.q);
      dummy.scale.setScalar(k > 0.001 ? c.s * k : 0);
      dummy.updateMatrix();
      cheese.setMatrixAt(i, dummy.matrix);
    }
    cheese.instanceMatrix.needsUpdate = true;

    // Saucen
    const sw = range(0.62, 0.69, p);
    const sr = range(0.665, 0.72, p);
    sauceW.visible = sw > 0;
    sauceR.visible = sr > 0;
    sauceW.geometry.setDrawRange(0, Math.floor((sauceCount(sauceW) / 6) * sw) * 6);
    sauceR.geometry.setDrawRange(0, Math.floor((sauceCount(sauceR) / 6) * sr) * 6);

    // Deckel
    const lu = range(0.72, 0.8, p);
    lidPivot.visible = lu > 0;
    if (lidPivot.visible) {
      // mehr Füllung (Käse / De Luxe) hebt den Deckel etwas an
      const open = 0.3 + k3 * 0.1 + k2 * 0.04;
      lidPivot.position.set(hingeP.x + (1 - lu) * 0.3, LID_Y + k3 * 0.07 + k2 * 0.03 + (1 - lu * lu) * 1.7, hingeP.z - (1 - lu) * 0.2);
      lidPivot.quaternion.setFromAxisAngle(hingeAxis, -lerp(1.3, open, eOut(lu)));
      _q.setFromAxisAngle(UP, (1 - eOut(lu)) * 1.2);
      lidPivot.quaternion.premultiply(_q);
    }

    // Kebap präsentieren / fliegen
    const pres = sstep(0.8, 1.0, story);
    const fly = range(2.2, 2.92, story);
    kebap.position.set(KEB_REST.x, lerp(KEB_REST.y, -0.12, pres), KEB_REST.z);
    let yaw = pres * (Math.PI / 4 + Math.sin(t * 0.6) * 0.12) + range(1, 2, story) * 1.6;
    let pitch = pres * 0.18;
    let sc = 1;
    if (fly > 0) {
      const f = fly * fly;
      kebap.position.lerp(vb.copy(camera.position).addScaledVector(dir, -0.25), f);
      yaw += f * 3.2;
      pitch += f * 0.7;
      sc = 1 + f * 0.4;
    }
    kebap.visible = fly < 0.995;
    kebap.rotation.set(pitch, yaw, 0, 'YXZ');
    kebap.scale.setScalar(sc);
    shadow.position.set(kebap.position.x + bottomBread.position.x * (1 - pres), -0.598, kebap.position.z);
    shadow.material.opacity = (1 - pres * 0.65) * (1 - fly);
    shadow.scale.setScalar(1 + pres * 0.4);

    // Spieß tritt am Ende etwas zurück
    const back = sstep(0.82, 1.0, story) * 0.6 + range(2, 3, story) * 0.4;
    spit.position.set(0, -back * 0.2, -back * 0.8);
  }

  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    if (w === W && h === H) return;
    W = w;
    H = h;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
  }

  return {
    render(story, t, dt) {
      resize();
      placeCamera(story, t);
      update(story, t, dt);
      renderer.render(scene, camera);
    },
    setVariant(v) {
      variant.want = v;
    },
    // nur für die Vorschau-Aufnahme: Überblendung der Varianten direkt vorgeben (Bild für Bild reproduzierbar)
    setVariantMix(m) {
      variant.fixed = !!m;
      if (m) Object.assign(variant, { k2: m.k2 || 0, k3: m.k3 || 0, k4: m.k4 || 0 });
    },
    resize,
    renderer,
  };
}
