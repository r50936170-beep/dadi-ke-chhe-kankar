// Dadi Ke Chhe Kankar: shared cast & fear helpers (used by all 5 chapters and preview)
import * as K from '../engine/horror.js';
const T = K.T, PI = Math.PI;
export const FL = -5;

export const put = (o, x = 0, y = 0, z = 0, ry = 0, s = 1) => {
  o.position.set(x, y, z);
  o.rotation.y = ry;
  o.scale.setScalar(s);
  return o;
};

const mk = (base, bf) => (f = {}, o = {}) => K.person({ ...base, ...o, f: { ...bf, ...f } });

function hairTex(col = '#141110', grey = 0, seed = 17) {
  const [c, x] = K.cv(512, 256);
  const r = K.rng(seed);
  x.fillStyle = col;
  x.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 650; i++) {
    const px = r() * 512;
    const isGrey = grey && r() < grey;
    x.strokeStyle = isGrey
      ? `rgba(170,174,178,${0.35 + r() * 0.42})`
      : `rgba(${r() < 0.5 ? '0,0,0' : '50,42,38'},${0.28 + r() * 0.36})`;
    x.lineWidth = 1.2 + r() * 2.2;
    x.beginPath();
    x.moveTo(px, 0);
    x.quadraticCurveTo(px + (r() - 0.5) * 26, 128, px + (r() - 0.5) * 18, 256);
    x.stroke();
  }
  return K.tex(c, [1, 1]);
}

// Clean sculpted hair dome covering underlying bald dome completely (zero skin poke-through)
function sculptedHair(p, col = '#141110', grey = 0, seed = 17) {
  const mat = new T.MeshStandardMaterial({ map: hairTex(col, grey, seed), roughness: 0.72, metalness: 0.04 });
  const cap = K.mesh(new T.SphereGeometry(1.13, 44, 28, 0, PI * 2, 0, 1.54), mat, [0, 0.48, -0.18]);
  cap.scale.set(1.06, 1.18, 1.08);
  cap.rotation.x = -0.06;
  p.userData.head.add(cap);
  for (const s of [-1, 1]) {
    const sb = K.mesh(new T.SphereGeometry(0.28, 16, 14), mat, [0.92 * s, 0.36, 0.08]);
    sb.scale.set(0.36, 1.45, 0.92);
    p.userData.head.add(sb);
  }
  return p;
}

// Rohan (~24, narrator returned from city)
export const ROHAN_C = { dress: '#2d453b', veil: '#365246', trim: '#c4b08a', skin: '#c78c66' };
const rohan0 = mk(
  { name: 'rohan', head: 'bald', dress: ROHAN_C.dress, veil: ROHAN_C.veil, trim: ROHAN_C.trim, motif: null, scarf: false, seed: 14 },
  { skin: ROHAN_C.skin, jaw: 0.96, age: 0.08, brow: -0.35, seed: 31 }
);
export const rohan = (f = {}, o = {}) => sculptedHair(rohan0(f, o), '#120f0e', 0, 19);

// Dadi (~72, off-white cotton saree with maroon border, silver-grey hair)
export const DADI_C = { dress: '#c9c2b2', veil: '#b8b09e', trim: '#7a2224', skin: '#b58160' };
export const dadi = mk(
  { name: 'dadi', dress: DADI_C.dress, veil: DADI_C.veil, trim: DADI_C.trim, hair: '#8c8f94', motif: 'rgba(122,34,36,0.22)', seed: 7 },
  { skin: DADI_C.skin, age: 0.85, bindi: true, pin: true, freckle: 0.45, jaw: 1.08, brow: -0.25, seed: 47 }
);

// Chachi (~45, muted village green saree, calm eerie gaze)
export const CHACHI_C = { dress: '#265445', veil: '#2f6553', trim: '#cfa84e', skin: '#ba825e' };
export const chachi = mk(
  { name: 'chachi', dress: CHACHI_C.dress, veil: CHACHI_C.veil, trim: CHACHI_C.trim, seed: 9 },
  { skin: CHACHI_C.skin, age: 0.46, bindi: true, pin: true, jaw: 1.02, brow: 0.0, seed: 53 }
);

// Chacha (~48, weathered beige kurta, sturdy moustache)
export const CHACHA_C = { dress: '#9e8b6a', veil: '#8e7b5a', trim: '#5f4d35', skin: '#ab724c' };
const chacha0 = mk(
  { name: 'chacha', head: 'bald', dress: CHACHA_C.dress, veil: CHACHA_C.veil, trim: CHACHA_C.trim, motif: null, scarf: false, seed: 12 },
  { skin: CHACHA_C.skin, age: 0.56, stache: 1.3, beard: 0.3, brow: -0.1, jaw: 1.22, seed: 61 }
);
export const chacha = (f = {}, o = {}) => sculptedHair(chacha0(f, o), '#23201e', 0.38, 29);

// Chhalawa — village shapeshifting mimic spirit (pale cracked skin, glowing amber-white eyes, wide grin, parted wet strands)
function addWetStrands(p, count = 34, seed = 73) {
  const h = new T.Group(), r = K.rng(seed), m = K.flat('#0b0c10', { roughness: 0.28 });
  for (let i = 0; i < count; i++) {
    const side = i % 2 ? 1 : -1;
    const x = side * (0.44 + r() * 0.52);
    const z = 0.65 + r() * 0.32;
    const L = 0.6 + r() * 0.9;
    h.add(K.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([
      new T.Vector3(x * 0.92, 1.32, z * 0.78),
      new T.Vector3(x + side * 0.05, 0.95 - L * 0.4, z * 1.04),
      new T.Vector3(x + (r() - 0.5) * 0.14, 0.95 - L, z * 0.94)
    ]), 6, 0.018, 4), m));
  }
  p.userData.head.add(K.merge(h));
  return p;
}

export const chhalawa = (f = {}, o = {}) => {
  const p = K.person({
    name: 'chhalawa', dress: '#1b1d22', veil: '#14161b', trim: '#562020', motif: null,
    scarf: false, veiled: false, wild: 0.35, strands: 28, seed: 21,
    ...o,
    f: { skin: '#7c888c', age: 0.7, witch: true, glow: '#ffdf88', mouth: 0.55, smile: 0.85, open: 1.25, jaw: 0.96, seed: 67, ...f }
  });
  return addWetStrands(p, 30, 77);
};

export const chhalawaChachi = (f = {}, o = {}) => {
  const p = K.person({
    name: 'chhalawa', dress: '#1d352d', veil: '#223e34', trim: '#6b5324', seed: 9,
    ...o,
    f: { skin: '#848e8c', age: 0.52, bindi: true, witch: true, glow: '#ffe18c', mouth: 0.6, smile: 0.9, open: 1.22, jaw: 1.02, seed: 53, ...f }
  });
  return addWetStrands(p, 28, 79);
};

export const chhalawaDadi = (f = {}, o = {}) => {
  const p = K.person({
    name: 'chhalawaDadi', dress: '#807a6f', veil: '#6f695e', trim: '#4e1416', hair: '#5f6266', motif: null, seed: 7,
    ...o,
    f: { skin: '#80888a', age: 0.92, bindi: true, witch: true, glow: '#ffcf70', mouth: 0.55, smile: 0.92, open: 1.25, jaw: 1.08, seed: 47, ...f }
  });
  return addWetStrands(p, 26, 83);
};

// Hands & sleeves
export const panja = (a, e, w, rot, o = {}) =>
  K.arm(a, e, w, rot, K.cloth('#202226', { seam: false, rep: [2, 3] }), { skin: '#748084', old: true, claw: 1, curl: 0.5, side: 1, ...o }, 0);
export const rohanHaath = (a, e, w, rot, o = {}) =>
  K.arm(a, e, w, rot, K.cloth(ROHAN_C.dress, { seam: false, rep: [2, 3] }), { skin: ROHAN_C.skin, curl: 0.3, side: -1, ...o }, 0);
export const dadiHaath = (a, e, w, rot, o = {}) =>
  K.arm(a, e, w, rot, K.cloth(DADI_C.dress, { seam: false, rep: [2, 3] }), { skin: DADI_C.skin, old: true, curl: 0.35, side: -1, ...o }, 2, null, '#8f3028');

// Lighting & fear helpers
export function lit(S, m = 'warm', k = 1) {
  const P = {
    warm: ['#ffbf86', 2.0, '#3a74ff', 3.2, 0.52],
    cold: ['#a2bff0', 1.35, '#2b66ff', 3.6, 0.45],
    back: ['#ffa260', 1.55, '#3b78ff', 3.8, 0.36],
    dawn: ['#cad9ec', 2.0, '#ffbd92', 1.15, 0.85],
    night: ['#86a8e8', 1.15, '#2254d0', 3.2, 0.38],
    crimson: ['#ff7a5e', 1.6, '#2f58d0', 2.8, 0.36]
  }[m];
  const l = new T.DirectionalLight(P[0], P[1] * k);
  l.position.set(6, 5.5, 9);
  l.castShadow = true;
  l.shadow.mapSize.set(1024, 1024);
  Object.assign(l.shadow.camera, { left: -14, right: 14, top: 12, bottom: -10, far: 60 });
  l.shadow.bias = -0.0008; l.shadow.normalBias = 0.03; l.shadow.intensity = 0.8;
  S.add(l);
  S.add(new T.HemisphereLight('#6f87be', '#2a1a12', P[4]));
  const r = new T.DirectionalLight(P[2], P[3]);
  r.position.set(-7, 3.8, -5);
  S.add(r);
}

export const glow = (S, x, y, z, c = '#ff9a50', i = 40, d = 20) => {
  const l = new T.PointLight(c, i, d); l.position.set(x, y, z); S.add(l); return l;
};
export const neeche = (S, c = '#ffb878', i = 12, x = 0, z = 3) => {
  const l = new T.PointLight(c, i, 10); l.position.set(x, -3.1, z); S.add(l); return l;
};
export const bijli = (S, x = 4, z = -12) => {
  const l = new T.DirectionalLight('#b0ceff', 0); l.name = 'bijli'; l.position.set(x, 12, z); S.add(l);
  const h = new T.HemisphereLight('#a9c8ff', '#1d2d44', 0); h.name = 'bijli2'; S.add(h);
};
export const chamak = (S, t, at) => {
  let k = 0;
  for (const a of at) {
    const d = t - a;
    if (d >= 0 && d < 0.55) k = Math.max(k, d < 0.06 ? 1 : d < 0.12 ? 0.15 : d < 0.2 ? 0.85 : 0.6 * (1 - (d - 0.2) / 0.35));
  }
  const b1 = S.getObjectByName('bijli'), b2 = S.getObjectByName('bijli2');
  if (b1) b1.intensity = 4.6 * k;
  if (b2) b2.intensity = 1.45 * k;
  return k;
};
export const raat = (S, z = -14, n = 340) => {
  const r = K.rain(n); r.position.z = z - 4; S.add(r);
  const l = new T.PointLight('#4f86ff', 65, 24); l.position.set(1, 2.5, z + 1); S.add(l);
};
const dhundla = (g, k) => {
  g.traverse((o) => { const m = o.material; if (m && !m.emissiveMap && m.color) m.color.multiplyScalar(k); });
  return g;
};
export const chhaya = (k = 0.24, mkFn = chhalawa, f = {}, o = {}) => {
  const g = dhundla(mkFn(f, o), k);
  g.name = 'chhaya';
  return g;
};
