// Reusable 16:9 widescreen horror shot builders for all 5 chapters
import * as K from '../engine/horror.js';
import { put, rohan, dadi, chachi, chacha, chhalawa, chhalawaChachi, chhalawaDadi, lit, glow, neeche, bijli, chamak, raat, chhaya, panja, rohanHaath, dadiHaath, FL } from './people.js';
import { kankarSet, pebbleMat, oldDiary, brassPot } from './props.js';
import { mudHouse, rasoi, aangan, stormyGali, peepalTree } from './sets.js';

const T = K.T, PI = Math.PI, ez = K.ss;
const isOutdoor = (set) => set === 'peepal' || set === 'aangan' || set === 'gali';

export function closeUp(name, line, whoFn, { mood = 'warm', set = 'room', door = false, ajar = 0.45, cam = null, cam2 = null, at = null, at2 = null, fov = 32, talk = false, talkFrom = '', ghost = null, ghostPos = null, dip = null, flash = false, shake = null, rain = false, below = null, sfx = [], titleCard = null, tag = null, blink = true } = {}) {
  const outdoor = isOutdoor(set);
  const offY = outdoor ? 9.0 : 0;
  const subjZ = outdoor ? -4.5 : 0;
  const useCam = cam || (outdoor ? [0, offY + 0.08, 5.1] : [0, 0.08, 9.6]);
  const useAt = at || (outdoor ? [0, offY - 0.45, subjZ] : [0, -0.45, 0]);
  const useGhostPos = ghostPos || (outdoor ? [2.6, offY + 0.65, -8.0] : [2.6, 0.65, -3.5]);
  return {
    name, line, cam: useCam, at: useAt, ...(cam2 ? { cam2 } : {}), ...(at2 ? { at2 } : {}), fov,
    push: cam2 ? 0 : 0.1, capY: 935, ...(dip ? { dip } : {}), ...(flash ? { flash } : {}),
    ...(shake ? { shake } : {}), ...(titleCard ? { titleCard } : {}), ...(tag ? { tag } : {}),
    blink, talkFrom, sfx,
    anim({ S, t }) {
      if (dip && ghost) {
        const g = S.getObjectByName('chhaya');
        if (g) g.visible = t > dip[0][0] + 0.06;
      }
      if (ghost && !dip) {
        const g = S.getObjectByName('chhaya');
        if (g) g.position.x = useGhostPos[0] - 0.18 * Math.sin(t * 1.4);
      }
    },
    build(S) {
      lit(S, mood, mood === 'dawn' ? 1.1 : 0.9);
      if (below) {
        const nl = neeche(S, below, 10, 0, outdoor ? subjZ + 2.5 : 2.5);
        if (outdoor) nl.position.y = offY - 3.1;
      }
      if (set === 'rasoi') rasoi(S, { noDoor: !door, ajar });
      else if (set === 'gali') stormyGali(S, { rainN: 240 });
      else if (set === 'peepal') peepalTree(S, { lamp: 50, rainN: 260 });
      else if (set === 'aangan') aangan(S, { rainN: rain ? 240 : 0 });
      else mudHouse(S, { noDoor: !door, ajar, lamp: mood === 'cold' ? 0 : 42, lx: -5.4, ly: 1.6 });
      if (rain && set === 'room') raat(S, -12, 260);
      if (ghost) {
        const g = put(chhaya(0.5, ghost, { mouth: 0.45, open: 1.2 }, { name: 'g' }), ...useGhostPos, -0.25, 0.96);
        g.visible = !dip;
        S.add(g);
      }
      if (outdoor) {
        S.add(put(whoFn({ talk }), ghost ? -0.9 : 0, offY, subjZ, ghost ? 0.12 : 0.04, 1.0));
      } else {
        S.add(put(whoFn({ talk }), ghost ? -0.85 : 0, -0.1, 0, ghost ? 0.14 : 0.06, 1.0));
      }
    }
  };
}

export function pebblesShot(name, line, { white = 6, red = 0, missing = 0, mood = 'warm', hand = false, redGlow = false, sfx = [], tag = null, cam = [0, 3.0, 6.2], cam2 = [0, 2.35, 5.1], animExtra = null } = {}) {
  return {
    name, line, cam, cam2, at: [0, 0.05, 0], fov: 35, capY: 935, ...(tag ? { tag } : {}), sfx,
    anim({ S, t }) {
      const h = S.getObjectByName('pHand');
      if (h) {
        const k = ez(0.3, 1.6, t);
        h.position.set(1.6 * (1 - k), 0.15 * Math.sin(t * 6), -0.9 * (1 - k));
      }
      if (animExtra) animExtra(S, t);
    },
    build(S) {
      lit(S, mood, mood === 'dawn' ? 1.15 : 1.0);
      glow(S, 2.2, 2.5, 2.6, redGlow ? '#ff7c68' : '#ffbe82', 32, 14);
      glow(S, -2.5, 1.5, -2.0, '#3a72ff', 22, 12);
      S.add(K.mesh(new T.BoxGeometry(16, 0.2, 12), K.woodMat('#261a13', [4, 2], 7), [0, -0.14, 0]));
      S.add(pebbleMat(7.2, 2.8));
      S.add(kankarSet({ white, red, missing, spread: 0.88, size: 1.05 }));
      if (hand) {
        const arm = panja([4.2, 0.5, -2.2], [2.9, 0.4, -1.2], [1.6, 0.22, -0.3], [PI / 2 + 0.1, 0, 0.4], { side: -1, curl: 0.55 });
        arm.name = 'pHand';
        S.add(arm);
      }
    }
  };
}

export function wideSetShot(name, line, setKind, { actors = [], mood = 'night', lightning = [], dip = null, cam = null, cam2 = null, at = null, fov = 46, titleCard = null, tag = null, sfx = [], rainN = 280 } = {}) {
  const indoor = setKind === 'room' || setKind === 'rasoi';
  const useCam = cam || (indoor ? [0, 1.2, 10.5] : [0, 6.4, 15.0]);
  const useCam2 = cam2 || (indoor ? [0, 0.7, 9.2] : [0, 5.8, 12.6]);
  const useAt = at || (indoor ? [0, -0.6, -3.5] : [0, 5.2, -9.0]);
  return {
    name, line, cam: useCam, cam2: useCam2, at: useAt, fov, fog: [20, 64], capY: 935,
    ...(dip ? { dip } : {}), ...(titleCard ? { titleCard } : {}), ...(tag ? { tag } : {}), sfx,
    anim({ S, t }) {
      if (lightning.length) chamak(S, t, lightning);
      const g = S.getObjectByName('chhaya');
      if (g && lightning.length) g.visible = t > lightning[0] - 0.08;
    },
    build(S) {
      lit(S, mood, mood === 'dawn' ? 1.05 : 0.88);
      if (lightning.length) bijli(S, -4, -10);
      if (setKind === 'gali') stormyGali(S, { rainN });
      else if (setKind === 'peepal') peepalTree(S, { rainN, lamp: 55 });
      else if (setKind === 'rasoi') rasoi(S, { lamp: 48, ajar: 0.4 });
      else if (setKind === 'room') mudHouse(S, { bed: true, lamp: 44, ajar: 0.45 });
      else aangan(S, { rainN });
      for (const a of actors) {
        const obj = a.ghost ? chhaya(0.5, a.fn, a.f || {}, { name: 'g' }) : a.fn(a.f || {}, a.o || {});
        if (a.ghost && lightning.length) obj.visible = false;
        S.add(put(obj, a.x, a.y ?? (indoor ? 0 : 9.0), a.z, a.ry ?? 0, a.s ?? 1));
      }
    }
  };
}

export function diaryShot(name, line, sfx = []) {
  return {
    name, line, cam: [0, 3.6, 4.6], cam2: [0, 2.75, 3.6], at: [0, 0.15, 0], fov: 36, capY: 935, sfx,
    build(S) {
      lit(S, 'warm', 1.15);
      glow(S, 1.8, 2.8, 2.4, '#ffbe82', 30, 12);
      S.add(K.mesh(new T.BoxGeometry(14, 0.2, 10), K.woodMat('#302016', [3, 2], 6), [0, -0.1, 0]));
      S.add(oldDiary({ open: true }));
    }
  };
}

export function matkaShot(name, line, { open = true, showAllSix = true, sfx = [], flash = false } = {}) {
  return {
    name, line, cam: [0, 2.8, 6.0], cam2: [0, 2.15, 4.8], at: [0, 0.9, 0], fov: 36, capY: 935, ...(flash ? { flash } : {}), sfx,
    anim({ S, t }) {
      const lid = S.getObjectByName('lid');
      if (lid && !open) {
        const k = ez(0.3, 1.4, t);
        lid.position.set(1.15 * k, 1.76 * (1 - k), 0.45 * k);
        lid.rotation.z = 0.22 * k;
      }
    },
    build(S) {
      lit(S, 'cold', 1.2);
      glow(S, 2.4, 2.8, 2.8, '#ffbe7a', 32, 14);
      glow(S, -2.6, 1.8, -1.5, '#ff4030', 22, 12);
      S.add(K.mesh(new T.BoxGeometry(14, 0.2, 10), K.woodMat('#2a1c13', [3, 2], 7), [0, -0.1, 0]));
      S.add(brassPot({ open, size: 1.05 }));
      if (showAllSix) {
        const ks = kankarSet({ white: 0, red: 6, missing: 0, spread: 0.65, size: 0.85, row: false });
        ks.position.set(0, 0.02, 1.45);
        S.add(ks);
      }
    }
  };
}

export function attackEnd(name, line, ghostFn = chhalawaDadi, sfx = [[0.04, 'breath', 0.85], [0.55, 'scream', 1.0], [0.55, 'sting', 1.0], [1.2, 'growl', 0.75, 1.6], [1.8, 'heart', 1.0, 1.5]]) {
  return {
    name, line, blink: false, push: 0.06, dip: [[0, 0.55]], shake: [[0.55, 0.16, 1.2]],
    cam: [0, 0.08, 7.8], at: [0, -0.45, 0], fov: 34, capY: 935, endY: 540, sfx,
    anim({ S, person, t }) {
      const d = Math.max(0, t - 0.54), k = ez(0, 0.22, d);
      const g = person.chhalawaDadi || person.chhalawa;
      if (g) {
        g.position.set(0.06 * Math.sin(t * 39) * (1 - ez(0.45, 1.4, d)), -0.75 * (1 - k), -3.4 * (1 - k) - 0.1 + 0.3 * ez(0.45, 2.3, d));
        g.userData.mouth = [0.25 + 0.75 * k + 0.04 * Math.sin(t * 25), 0, 0.2];
        g.userData.tilt = [0.1 * k, 0, 0.14 + 0.08 * Math.sin(t * 1.8)];
      }
      const h = S.getObjectByName('haathein');
      if (h) h.position.set(0, -2.5 * (1 - ez(0.05, 0.38, d)), 0.1 * Math.sin(t * 9));
    },
    build(S) {
      lit(S, 'crimson', 1.35);
      neeche(S, '#ff5024', 18);
      mudHouse(S, { noDoor: false, ajar: 0.85, lamp: 0 });
      raat(S, -12, 260);
      S.add(ghostFn({ mouth: 1, open: 1.28, smile: 0.85 }, { tilt: [0, 0, 0.14] }));
      const h = new T.Group(); h.name = 'haathein';
      h.add(
        panja([2.8, -4.4, 0.5], [1.9, -3.1, 1.0], [1.0, -1.6, 1.4], [-0.25, PI, 0.2], { side: 1, curl: 0.55 }),
        panja([-2.8, -4.4, 0.5], [-1.9, -3.0, 1.0], [-1.0, -1.5, 1.4], [-0.25, PI, -0.2], { side: -1, curl: 0.55 })
      );
      S.add(h);
    }
  };
}

export { put, rohan, dadi, chachi, chacha, chhalawa, chhalawaChachi, chhalawaDadi, rohanHaath, dadiHaath, panja, FL, mudHouse, rasoi, aangan, stormyGali, peepalTree, lit, glow, neeche, bijli, chamak, raat, chhaya };
