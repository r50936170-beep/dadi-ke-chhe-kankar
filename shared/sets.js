// Dadi Ke Chhe Kankar: native 16:9 widescreen village sets
import * as K from '../engine/horror.js';
import { FL } from './people.js';
import { charpai } from './props.js';
const T = K.T, PI = Math.PI;

function hideKnockers(obj) {
  obj.traverse((o) => { if (o.isMesh && o.geometry?.type === 'TorusGeometry') o.visible = false; });
}

// Mud-house bedroom / Dadi's room (widescreen, head at y=0, floor at y=FL)
export function mudHouse(S, { tint = '#184a94', lamp = 45, lx = -5.6, ly = 1.5, lz = -3.8, noKnocker = true, bed = false, ...o } = {}) {
  const r = K.room({ z: -6.5, wall: '#5e4936', tint, ...o });
  if (noKnocker) hideKnockers(r);
  r.scale.set(1.65, 1.18, 1.15);
  r.position.set(0, FL, 0);
  S.add(r);
  if (lamp) {
    const l = K.lantern(lamp);
    l.position.set(lx, ly, lz);
    S.add(l);
  }
  if (bed) {
    const ch = charpai();
    ch.position.set(0, FL, -1.8);
    S.add(ch);
  }
}

// Village rasoi with warm clay stove glow
export function rasoi(S, { lamp = 50, noKnocker = true, ...o } = {}) {
  mudHouse(S, { tint: '#163d7a', lamp, lx: 5.2, ly: 1.6, lz: -3.5, noKnocker, ...o });
  const chulha = K.mesh(new T.BoxGeometry(2.6, 1.1, 1.6), K.wallMat('#6e4c36', [1, 1], 4), [4.2, FL + 0.55, -3.2]);
  S.add(chulha);
  const f = K.flame(0.65, 28); f.position.set(4.2, FL + 1.15, -3.0); S.add(f);
}

// Moonlit courtyard (aangan): floor at y=0, mud walls left/right/back, misty sky
export function aangan(S, { moon = [7, 16], rainN = 200 } = {}) {
  K.sky(S, { moon, top: '#050914', low: '#1a2f4d' });
  S.add(K.ground('#423428'));
  const wm = K.wallMat('#644e3b', [3, 1], 8);
  S.add(K.mesh(new T.BoxGeometry(40, 8.5, 0.8), wm, [0, 4.25, -14]));
  S.add(K.mesh(new T.BoxGeometry(0.8, 8.5, 28), wm, [-14, 4.25, -2]));
  S.add(K.mesh(new T.BoxGeometry(0.8, 8.5, 28), wm, [14, 4.25, -2]));
  const d = K.door({ w: 3.2, h: 6.2, ajar: 0.45, tint: '#3d2418' });
  hideKnockers(d);
  d.position.set(0, 0, -13.5);
  S.add(d);
  const l = K.lantern(48); l.position.set(2.4, 5.2, -12.6); S.add(l);
  S.add(K.mist(8, 0.7, '#7ca2cc', 0.1));
  if (rainN > 0) { const r = K.rain(rainN); r.position.set(0, 4, -5); S.add(r); }
}

// Stormy village lane (gali) for Ch 1 arrival & Ch 2 Chacha entry
export function stormyGali(S, { rainN = 340 } = {}) {
  K.SETS.gali(S, { moon: [6, 16], low: '#172e4c' });
  S.add(K.mist(10, 0.8, '#80a8d4', 0.12));
  if (rainN > 0) { const r = K.rain(rainN); r.position.set(0, 5, -6); S.add(r); }
}

// Haunted ancient peepal tree at the edge of the village (ground y=0)
export function peepalTree(S, { rainN = 280, lamp = 45 } = {}) {
  K.sky(S, { moon: [-5, 16], top: '#040812', low: '#172f42' });
  S.add(K.ground('#2e2820'));
  const big = K.tree({ seed: 11, h: 19, spread: 1.45 });
  big.position.set(0, 0, -9);
  S.add(big);
  // side silhouettes framing 16:9 widescreen
  const tL = K.tree({ seed: 4, h: 14, spread: 1.1 }); tL.position.set(-12, 0, -12); S.add(tL);
  const tR = K.tree({ seed: 7, h: 15, spread: 1.1 }); tR.position.set(12.5, 0, -13); S.add(tR);
  // hanging red-stained shrine thread / lantern from branch
  if (lamp) {
    const pm = K.woodMat('#2c1d13', [1, 2], 7);
    S.add(K.mesh(new T.CylinderGeometry(0.11, 0.14, 7.6, 8), pm, [-4.05, 3.8, -6.5]));
    S.add(K.mesh(new T.BoxGeometry(1.0, 0.12, 0.12), pm, [-3.6, 7.52, -6.5]));
    const l = K.lantern(lamp); l.position.set(-3.2, 6.2, -6.5); S.add(l);
  }
  S.add(K.mist(12, 0.9, '#8cb8cc', 0.13));
  if (rainN > 0) { const r = K.rain(rainN); r.position.set(0, 6, -6); S.add(r); }
}
