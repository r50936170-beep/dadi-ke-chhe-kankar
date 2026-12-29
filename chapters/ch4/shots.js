// Chapter 4: Chauthi Raat Ka Khel (28 lines + end attack = 29 widescreen shots)
import { closeUp, pebblesShot, wideSetShot, attackEnd, rohan, dadi, chachi, chacha, chhalawaDadi, lit, mudHouse, put, raat, neeche } from '../../shared/shot-helpers.js';

// Dedicated widescreen two-Dadis shot (left real vs right mimic)
const twoDadisShot = (name, line, { cam = [0, 0.25, 11.4], cam2 = [0, 0.1, 9.8], talkLeft = false, talkRight = false, hideRight = false, flash = false, sfx = [] } = {}) => ({
  name, line, cam, cam2, at: [0, -0.4, 0], fov: 38, capY: 935, ...(flash ? { flash } : {}), sfx,
  anim({ S, t }) {
    const r = S.getObjectByName('chhalawaDadi');
    if (r && hideRight) r.visible = t < 1.2;
  },
  build(S) {
    lit(S, 'crimson', 1.1);
    neeche(S, '#ff9a50', 10, 0, 3.0);
    mudHouse(S, { noDoor: true, lamp: 0 });
    S.add(put(dadi({ brow: -0.8, open: 1.25, gaze: [0.3, 0] }, { talk: talkLeft }), -2.35, -0.1, 0, 0.25));
    S.add(put(dadi({ brow: -0.75, open: 1.25, smile: 0.2, gaze: [-0.3, 0] }, { talk: talkRight, name: 'chhalawaDadi' }), 2.35, -0.1, 0, -0.25));
  }
});

export const shots = [
  wideSetShot('ch4 open storm', 0, 'gali', {
    rainN: 340, lightning: [1.3],
    sfx: [[0, 'rain', 0.65, 'shot'], [0, 'wind', 0.65, 'shot'], [1.3, 'thunder', 0.65]]
  }),
  wideSetShot('dark village', 1, 'gali', {
    rainN: 300, cam: [1.5, 7.0, 16.0], cam2: [0, 6.2, 13.5],
    sfx: [[0, 'wind', 0.6, 'shot'], [0, 'rain', 0.6, 'shot']]
  }),
  wideSetShot('last lit house', 2, 'aangan', {
    rainN: 280, lightning: [1.8],
    sfx: [[0, 'rain', 0.6, 'shot'], [1.8, 'thunder', 0.52]]
  }),
  wideSetShot('aandhi walls', 3, 'room', {
    mood: 'warm', actors: [{ fn: dadi, x: -2.0, y: 0, z: -2.2 }, { fn: rohan, x: 2.0, y: 0, z: -2.0 }],
    sfx: [[0, 'wind', 0.72, 'shot'], [0.6, 'creak', 0.55, 0.9]]
  }),
  pebblesShot('3w3r lantern', 4, {
    white: 3, red: 3, missing: 0, mood: 'warm', tag: '3 SAFED · 3 LAAL',
    sfx: [[0.3, 'pebble', 0.68], [0, 'rain', 0.5, 'shot']]
  }),
  closeUp('dadi warn ch4', 5, (o) => dadi({ brow: -0.9, open: 1.28, ...o }), {
    talk: true, mood: 'warm', below: '#ffaa62',
    sfx: [[0, 'heart', 0.6, 'shot'], [0, 'wind', 0.5, 'shot']]
  }),
  wideSetShot('roof footsteps', 6, 'room', {
    mood: 'cold', actors: [{ fn: rohan, x: 0, y: 0, z: -2.0 }],
    sfx: [[0.3, 'boom', 0.62], [0.85, 'boom', 0.68], [1.4, 'crack', 0.55, 0.7], [0, 'rain', 0.55, 'shot']]
  }),
  closeUp('chachi cry outside', 7, (o) => rohan({ brow: -0.9, open: 1.25 }), {
    door: true, ajar: 0.2, mood: 'cold', rain: true,
    sfx: [[0, 'rain', 0.6, 'shot'], [0.3, 'knock', 0.72], [0, 'heart', 0.68, 'shot']]
  }),
  closeUp('chachi screams', 8, (o) => chachi({ brow: -1.0, open: 1.38, tears: true, ...o }), {
    door: true, ajar: 0.45, mood: 'cold', rain: true, talk: true,
    sfx: [[0, 'rain', 0.6, 'shot'], [0.4, 'whisper', 0.52, 1.5], [0, 'heart', 0.7, 'shot']]
  }),
  closeUp('chacha both sides', 9, (o) => chacha({ brow: -0.9, open: 1.3 }), {
    set: 'aangan', mood: 'cold', rain: true,
    sfx: [[0.1, 'knock', 0.72], [0.8, 'growl', 0.42, 1.2], [0, 'rain', 0.6, 'shot']]
  }),
  closeUp('dadi cold hand', 10, (o) => rohan({ brow: -0.88, open: 1.28 }), {
    mood: 'cold', below: '#5f9aff',
    sfx: [[0, 'heart', 0.75, 'shot'], [0.3, 'breath', 0.6]]
  }),
  wideSetShot('lantern dies', 11, 'room', {
    mood: 'night', dip: [[0.9, 0.65]],
    sfx: [[0.8, 'whoosh', 0.7], [1.0, 'suck', 0.6, 0.7], [0, 'wind', 0.65, 'shot']]
  }),
  closeUp('match strike', 12, (o) => rohan({ brow: -0.95, open: 1.35 }), {
    mood: 'warm', below: '#ffbb66', flash: true,
    sfx: [[0.4, 'snap', 0.8], [0.8, 'snap', 0.85], [1.2, 'fire', 0.55, 'shot']]
  }),
  closeUp('breath stops', 13, (o) => rohan({ brow: -1.0, open: 1.4, mouth: 0.3 }), {
    mood: 'crimson', below: '#ff8a45', blink: false,
    sfx: [[0.1, 'sting', 0.72], [0, 'heart', 0.82, 'shot']]
  }),
  twoDadisShot('do dadiyan', 14, { flash: true, sfx: [[0.05, 'sting', 0.75], [0, 'heart', 0.78, 'shot'], [0.5, 'growl', 0.4, 1.2]] }),
  twoDadisShot('same face', 15, { cam: [0, 0.1, 10.2], cam2: [0, 0.0, 9.2], sfx: [[0, 'riser', 0.5, 2.5], [0, 'heart', 0.8, 'shot']] }),
  twoDadisShot('left claims real', 16, { talkLeft: true, sfx: [[0, 'fire', 0.4, 'shot'], [0, 'heart', 0.75, 'shot']] }),
  twoDadisShot('right claims real', 17, { talkRight: true, sfx: [[0, 'whisper', 0.45, 1.5], [0, 'heart', 0.78, 'shot']] }),
  closeUp('rohan must decide', 18, (o) => rohan({ brow: -1.0, open: 1.38, tears: true }), {
    mood: 'crimson', below: '#ff8845',
    sfx: [[0, 'heart', 0.85, 'shot'], [0, 'riser', 0.55, 2.2]]
  }),
  closeUp('rohan asks count', 19, (o) => rohan({ brow: -0.95, open: 1.32, ...o }), {
    talk: true, mood: 'crimson', below: '#ffaa62',
    sfx: [[0, 'heart', 0.8, 'shot'], [0, 'fire', 0.38, 'shot']]
  }),
  twoDadisShot('left answers 3', 20, { talkLeft: true, sfx: [[0.2, 'pebble', 0.75], [0, 'heart', 0.7, 'shot']] }),
  twoDadisShot('right answers 2', 21, { talkRight: true, sfx: [[0.2, 'sting', 0.68], [0.3, 'growl', 0.45, 1.2]] }),
  twoDadisShot('right vanishes', 22, { hideRight: true, flash: true, sfx: [[0.1, 'scream', 0.72], [0.2, 'whoosh', 0.75], [0, 'rain', 0.5, 'shot']] }),
  closeUp('held until dawn', 23, (o) => rohan({ brow: -0.75, open: 1.1, tears: true }), {
    mood: 'dawn',
    sfx: [[0, 'wind', 0.4, 'shot'], [0, 'heart', 0.5, 'shot']]
  }),
  closeUp('rohan looks under bed', 24, (o) => rohan({ brow: -0.8, open: 1.2 }), {
    mood: 'dawn',
    sfx: [[0.3, 'creak', 0.5, 0.8], [0, 'heart', 0.6, 'shot']]
  }),
  pebblesShot('1w 4r 1 missing', 25, {
    white: 1, red: 4, missing: 1, mood: 'cold', redGlow: true, tag: '1 SAFED · 4 LAAL · 1 GAYAB',
    sfx: [[0.15, 'sting', 0.78], [0.5, 'pebble', 0.8], [0, 'heart', 0.75, 'shot']]
  }),
  pebblesShot('slot khaali', 26, {
    white: 1, red: 4, missing: 1, mood: 'cold', redGlow: true, cam: [1.8, 1.9, 3.6], cam2: [2.2, 1.35, 2.8],
    sfx: [[0, 'riser', 0.55, 2.4], [0, 'heart', 0.8, 'shot']]
  }),
  closeUp('rule 2 recalled', 27, (o) => rohan({ brow: -1.0, open: 1.4, tears: true }), {
    mood: 'cold', below: '#5f9aff', blink: false,
    sfx: [[0.2, 'whisper', 0.6, 1.6], [0, 'heart', 0.85, 'shot']]
  }),
  attackEnd('ch4 end', 'end', chhalawaDadi)
];
