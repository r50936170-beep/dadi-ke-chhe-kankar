// 16:9 visual cast & location preview sheet for Dadi Ke Chhe Kankar
import * as K from '../engine/horror.js';
import { put, rohan, dadi, chachi, chacha, chhalawa, chhalawaDadi, lit, glow, chhaya } from '../shared/people.js';
import { kankarSet, pebbleMat, brassPot, oldDiary } from '../shared/props.js';
import { mudHouse, aangan, stormyGali, peepalTree } from '../shared/sets.js';

const P = (cap, mk, m = 'warm') => ({
  name: cap,
  cam: [0, 0.1, 10.6],
  at: [0, -0.5, 0],
  fov: 32,
  cap,
  capY: 940,
  build(S) {
    lit(S, m);
    mudHouse(S, { noDoor: true, lamp: 45, lx: -5.5, ly: 1.8 });
    S.add(mk());
  }
});

export const shots = [
  P('*Rohan  (narrator)', () => rohan({ brow: -0.6, open: 1.05, mouth: 0.1 }), 'warm'),
  P('*Dadi', () => dadi({ brow: -0.25, open: 0.98, smile: 0.15 }), 'warm'),
  P('Chachi', () => chachi({ brow: 0.05, open: 0.95 }), 'warm'),
  P('Chacha', () => chacha({ brow: -0.2, open: 0.95 }), 'warm'),
  P('*Chhalawa  (Dadi roop)', () => chhalawaDadi({ open: 1.25, mouth: 0.6, smile: 0.9 }), 'cold'),
  {
    name: 'kankar progression',
    cap: 'Chhe safed *kankar  (5 white + 1 laal)',
    capY: 940,
    cam: [0, 2.8, 5.8],
    at: [0, -0.1, 0],
    fov: 36,
    build(S) {
      lit(S, 'warm', 1.15);
      glow(S, 2.2, 2.4, 2.5, '#ffbe82', 30, 14);
      glow(S, -2.5, 1.5, -1.5, '#3b74ff', 20, 12);
      S.add(pebbleMat(6.8, 2.6));
      S.add(kankarSet({ white: 5, red: 1, missing: 0, spread: 0.86, size: 1.05 }));
    }
  },
  {
    name: 'peetal matka',
    cap: 'Dadi ka *peetal matka  (6th kankar)',
    capY: 940,
    cam: [0, 2.4, 5.6],
    at: [0, 0.85, 0],
    fov: 36,
    build(S) {
      lit(S, 'cold', 1.25);
      glow(S, 2.4, 2.6, 2.8, '#ffbe7a', 32, 14);
      S.add(K.mesh(new K.T.BoxGeometry(14, 0.2, 10), K.woodMat('#2d1e15', [3, 2], 7), [0, -0.1, 0]));
      S.add(brassPot({ open: true, size: 1.05 }));
      const ks = kankarSet({ white: 0, red: 6, missing: 0, spread: 0.65, size: 0.82, row: false });
      ks.position.set(0, 0.02, 1.45);
      S.add(ks);
    }
  },
  {
    name: 'peepal tree',
    cap: 'Gaon ka *peepal ped  (16:9 widescreen)',
    capY: 940,
    cam: [0, 6.2, 14.5],
    at: [0, 6.8, -8.5],
    fov: 46,
    fog: [22, 65],
    build(S) {
      lit(S, 'night', 0.9);
      peepalTree(S, { lamp: 60, rainN: 260 });
      S.add(put(chhaya(0.55, chhalawa, { mouth: 0.5 }, { name: 'g' }), 2.2, 9.0, -7.8, -0.2, 1.0));
    }
  },
  {
    name: 'aangan wide',
    cap: 'Mitti ka *ghar aur aangan',
    capY: 940,
    cam: [0, 6.8, 12.5],
    at: [0, 5.2, -10],
    fov: 46,
    fog: [20, 60],
    build(S) {
      lit(S, 'night', 0.95);
      aangan(S, { rainN: 220 });
      S.add(put(dadi({ brow: -0.35 }), -1.8, 9.0, -9.5, 0.25, 1.0));
      S.add(put(rohan({ brow: -0.5 }), 1.8, 9.0, -8.5, -0.3, 1.0));
    }
  },
  {
    name: 'gali wide',
    cap: 'Sunsaan *gali  (raat ka toofan)',
    capY: 940,
    cam: [0, 6.4, 14.0],
    at: [0, 5.0, -10],
    fov: 46,
    fog: [20, 58],
    build(S) {
      lit(S, 'night', 0.85);
      stormyGali(S, { rainN: 280 });
      S.add(put(chacha({ brow: -0.3 }), -0.4, 9.0, -9.2, 0.1, 1.0));
    }
  }
];
