// High-CTR 16:9 YouTube thumbnail shot for Dadi Ke Chhe Kankar
import * as K from '../engine/horror.js';
import { put, rohan, chhalawaDadi, lit, glow, neeche } from '../shared/people.js';
import { kankarSet, pebbleMat } from '../shared/props.js';
import { mudHouse } from '../shared/sets.js';

export const shots = [
  {
    name: 'yt thumb',
    cam: [0, 0.35, 9.6],
    at: [0, -0.3, 0],
    fov: 38,
    dread: 0.95,
    thumbText: { line1: 'CHHE KANKAR', line2: '15 MIN HORROR FILM', y1: 185, y2: 325, s1: 150, s2: 88 },
    build(S) {
      lit(S, 'crimson', 1.35);
      neeche(S, '#ff5024', 18, 2.2, 2.8);
      glow(S, -3.5, 1.8, 3.0, '#629eff', 32, 16);
      mudHouse(S, { noDoor: false, ajar: 0.7, lamp: 0 });
      // Terrified Rohan on left, sinister glowing-eyed Chhalawa-Dadi looming on right
      S.add(put(rohan({ brow: -1.0, open: 1.4, tears: true, mouth: 0.25 }), -3.1, -0.35, 0.6, 0.35, 1.05));
      S.add(put(chhalawaDadi({ open: 1.35, mouth: 0.85, smile: 1.0 }), 2.8, -0.1, -0.4, -0.32, 1.15));
      // Glowing 5 white + 1 blood-red pebbles laid across bottom foreground
      const mat = pebbleMat(7.6, 2.2);
      mat.position.set(0, -2.55, 2.4);
      mat.rotation.x = 0.32;
      S.add(mat);
      const ks = kankarSet({ white: 5, red: 1, missing: 0, spread: 1.02, size: 1.32 });
      ks.position.set(0, -2.42, 2.4);
      ks.rotation.x = 0.32;
      S.add(ks);
    }
  }
];
