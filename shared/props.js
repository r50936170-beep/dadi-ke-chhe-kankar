// Dadi Ke Chhe Kankar: core props (strict 6-pebble continuity, diary, brass pot, charpai)
import * as K from '../engine/horror.js';
const T = K.T, PI = Math.PI;

function pebbleGeo(seed = 1, r = 0.34) {
  const g = new T.SphereGeometry(r, 20, 14);
  const P = g.attributes.position, rn = K.rng(seed);
  const sx = 0.92 + rn() * 0.28, sy = 0.52 + rn() * 0.18, sz = 0.8 + rn() * 0.3;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    const n = 1 + 0.08 * Math.sin(x * 11 + seed) * Math.cos(z * 9 + seed);
    P.setXYZ(i, x * sx * n, y * sy * n, z * sz * n);
  }
  g.computeVertexNormals();
  return g;
}

function pebbleTex(isRed, seed = 1) {
  const [c, x] = K.cv(256, 256), r = K.rng(seed);
  x.fillStyle = isRed ? '#7c1718' : '#dbd6cb';
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 180; i++) {
    x.fillStyle = isRed
      ? `rgba(${r() < 0.5 ? '40,4,6' : '185,48,38'},${0.18 + r() * 0.35})`
      : `rgba(${r() < 0.5 ? '145,140,130' : '248,244,236'},${0.16 + r() * 0.3})`;
    x.beginPath(); x.ellipse(r() * 256, r() * 256, 3 + r() * 14, 2 + r() * 9, r() * 3, 0, PI * 2); x.fill();
  }
  return K.tex(c, [1, 1]);
}

// Strict invariant: white + red + missing must always equal 6!
export function kankarSet({ white = 6, red = 0, missing = 0, spread = 0.72, size = 1.0, row = true } = {}) {
  if (white + red + missing !== 6 || white < 0 || red < 0 || missing < 0) {
    throw new Error(`kankarSet invariant violated: white(${white}) + red(${red}) + missing(${missing}) must equal 6`);
  }
  const G = new T.Group();
  G.name = 'kankarSet';
  const wMat = new T.MeshStandardMaterial({ map: pebbleTex(false, 11), roughness: 0.55, metalness: 0.05 });
  const rMat = new T.MeshStandardMaterial({ map: pebbleTex(true, 23), roughness: 0.25, metalness: 0.08, emissive: '#300405', emissiveIntensity: 0.35 });
  const slotMat = new T.MeshBasicMaterial({ color: '#140f0c', transparent: true, opacity: 0.55 });
  for (let i = 0; i < 6; i++) {
    const x = row ? (i - 2.5) * spread : Math.cos((i / 6) * PI * 2) * spread * 1.45;
    const z = row ? (i % 2 ? 0.14 : -0.14) : Math.sin((i / 6) * PI * 2) * spread * 0.85;
    if (i < white) {
      const m = new T.Mesh(pebbleGeo(i + 3, 0.32 * size), wMat);
      m.position.set(x, 0.16 * size, z); m.rotation.y = i * 0.9; m.castShadow = true; m.name = `kankar_${i}`;
      G.add(m);
    } else if (i < white + red) {
      const m = new T.Mesh(pebbleGeo(i + 3, 0.32 * size), rMat);
      m.position.set(x, 0.16 * size, z); m.rotation.y = i * 0.9; m.castShadow = true; m.name = `kankar_${i}`;
      G.add(m);
    } else {
      // subtle dark empty dust ring showing where the missing 6th pebble used to sit
      const ring = new T.Mesh(new T.RingGeometry(0.18 * size, 0.28 * size, 24), slotMat);
      ring.rotation.x = -PI / 2; ring.position.set(x, 0.02, z);
      G.add(ring);
    }
  }
  return G;
}

// Woven dark cloth mat / slate strip underneath the 6 pebbles for crisp figure-ground contrast
export function pebbleMat(w = 6.2, d = 2.6) {
  const m = K.mesh(new T.BoxGeometry(w, 0.08, d), K.cloth('#2a221c', { rep: [3, 2], motif: 'rgba(180,150,110,0.16)', seam: true }), [0, -0.04, 0]);
  m.castShadow = false; m.receiveShadow = true;
  return m;
}

// Old weathered leather village diary with handwritten Devanagari-style lines
export function oldDiary({ open = true } = {}) {
  const G = new T.Group();
  const cover = K.cloth('#3d2216', { rep: [2, 2], seam: true });
  const [pc, px] = K.cv(512, 512);
  px.fillStyle = '#c8b48e'; px.fillRect(0, 0, 512, 512);
  px.strokeStyle = 'rgba(72,40,22,0.55)'; px.lineWidth = 3;
  for (let y = 55; y < 470; y += 36) { px.beginPath(); px.moveTo(40, y); px.lineTo(470, y); px.stroke(); }
  px.fillStyle = '#3c1412'; px.font = 'bold 54px serif';
  px.fillText('6  KANKAR', 90, 128);
  px.fillStyle = '#2c1812'; px.font = 'bold 34px serif';
  ['1. Dada  -  1978', '2. Bua   -  1989', '3. Tau   -  1998', '4. Maa   -  2009', '5. Papa  -  2018', '6. ......'].forEach((t, i) => px.fillText(t, 64, 210 + i * 44));
  const pageMat = new T.MeshStandardMaterial({ map: K.tex(pc, [1, 1]), roughness: 0.9 });
  if (open) {
    G.add(K.mesh(new T.BoxGeometry(3.4, 0.14, 2.3), cover, [0, 0.07, 0]));
    G.add(K.mesh(new T.BoxGeometry(1.56, 0.08, 2.08), pageMat, [-0.82, 0.17, 0]));
    G.add(K.mesh(new T.BoxGeometry(1.56, 0.08, 2.08), pageMat, [0.82, 0.17, 0]));
  } else {
    G.add(K.mesh(new T.BoxGeometry(1.9, 0.34, 2.5), cover, [0, 0.17, 0]));
  }
  return G;
}

// Dadi's hidden brass pot (peetal ka matka) with removable lid
export function brassPot({ open = false, size = 1.0 } = {}) {
  const G = new T.Group();
  const bm = new T.MeshStandardMaterial({ color: '#c49238', metalness: 0.78, roughness: 0.28, side: T.DoubleSide });
  const body = new T.Mesh(
    new T.LatheGeometry([[0.01, 0], [0.58, 0.04], [0.95, 0.55], [0.98, 1.0], [0.68, 1.48], [0.54, 1.65], [0.64, 1.78], [0.56, 1.8]].map((q) => new T.Vector2(...q)), 44),
    bm
  );
  body.castShadow = true; body.receiveShadow = true;
  G.add(body);
  // dark interior
  const inside = new T.Mesh(new T.CircleGeometry(0.54, 28), new T.MeshBasicMaterial({ color: '#0c0806' }));
  inside.rotation.x = -PI / 2; inside.position.y = 1.56;
  G.add(inside);
  const lid = new T.Group(); lid.name = 'lid';
  const lm = new T.Mesh(new T.CylinderGeometry(0.66, 0.58, 0.14, 32), bm);
  lm.position.y = 0.07;
  const knob = new T.Mesh(new T.SphereGeometry(0.14, 14, 12), bm);
  knob.position.y = 0.22;
  lid.add(lm, knob);
  lid.position.set(open ? 1.15 : 0, open ? 0.0 : 1.76, open ? 0.45 : 0);
  if (open) lid.rotation.z = 0.2;
  G.add(lid);
  G.scale.setScalar(size);
  return G;
}

// Wooden village charpai (floor at y=0)
export function charpai() {
  const G = new T.Group(), w = K.woodMat('#4a2f1c', [2, 1], 5);
  for (const x of [-2.4, 2.4]) for (const z of [-1.25, 1.25]) G.add(K.mesh(new T.CylinderGeometry(0.11, 0.09, 1.5, 10), w, [x, 0.75, z]));
  G.add(K.mesh(new T.BoxGeometry(5.1, 0.18, 0.16), w, [0, 1.38, 1.25]));
  G.add(K.mesh(new T.BoxGeometry(5.1, 0.18, 0.16), w, [0, 1.38, -1.25]));
  G.add(K.mesh(new T.BoxGeometry(0.16, 0.18, 2.6), w, [-2.45, 1.38, 0]));
  G.add(K.mesh(new T.BoxGeometry(0.16, 0.18, 2.6), w, [2.45, 1.38, 0]));
  // woven rope bed surface
  const [rc, rx] = K.cv(256, 256);
  rx.fillStyle = '#8b6d46'; rx.fillRect(0, 0, 256, 256);
  rx.strokeStyle = '#5c4327'; rx.lineWidth = 6;
  for (let i = 0; i < 256; i += 24) { rx.beginPath(); rx.moveTo(i, 0); rx.lineTo(i, 256); rx.stroke(); rx.beginPath(); rx.moveTo(0, i); rx.lineTo(256, i); rx.stroke(); }
  const top = K.mesh(new T.BoxGeometry(4.8, 0.1, 2.4), new T.MeshStandardMaterial({ map: K.tex(rc, [3, 2]), roughness: 0.92 }), [0, 1.44, 0]);
  G.add(top);
  return G;
}
