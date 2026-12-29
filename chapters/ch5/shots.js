// Chapter 5: Aakhiri Kankar — Ending A: Sinister Dadi Pact (28 lines + full-circle end attack = 29 widescreen shots)
import { closeUp, pebblesShot, wideSetShot, matkaShot, attackEnd, rohan, dadi, chhalawaDadi } from '../../shared/shot-helpers.js';

export const shots = [
  pebblesShot('ch5 open 1w4r1m', 0, {
    white: 1, red: 4, missing: 1, mood: 'cold', redGlow: true, tag: '1 SAFED · 4 LAAL · 1 GAYAB',
    sfx: [[0, 'boom', 0.6], [0.4, 'pebble', 0.72], [0, 'wind', 0.5, 'shot']]
  }),
  closeUp('rohan fears for dadi', 1, (o) => rohan({ brow: -0.9, open: 1.25 }), {
    mood: 'dawn',
    sfx: [[0, 'heart', 0.6, 'shot'], [0, 'wind', 0.4, 'shot']]
  }),
  closeUp('dadi acting strange', 2, (o) => dadi({ brow: 0.0, smile: 0.2, open: 1.0 }), {
    set: 'rasoi', mood: 'warm', blink: false,
    sfx: [[0, 'creak', 0.45, 0.8], [0, 'heart', 0.55, 'shot']]
  }),
  matkaShot('rasoi peetal matka', 3, {
    open: false, showAllSix: false,
    sfx: [[0.3, 'riser', 0.45, 2.4], [0, 'heart', 0.55, 'shot']]
  }),
  matkaShot('matka opened', 4, {
    open: false, showAllSix: false,
    sfx: [[0.3, 'plate', 0.72], [0.5, 'creak', 0.55, 0.8], [0, 'heart', 0.65, 'shot']]
  }),
  closeUp('iron smell', 5, (o) => rohan({ brow: -0.88, open: 1.28 }), {
    set: 'rasoi', mood: 'cold', below: '#ff7b62',
    sfx: [[0.2, 'breath', 0.65], [0, 'heart', 0.7, 'shot']]
  }),
  matkaShot('pulling 6th pebble', 6, {
    open: true, showAllSix: true,
    sfx: [[0.2, 'pebble', 0.8], [0.6, 'drip', 0.7], [0, 'heart', 0.72, 'shot']]
  }),
  pebblesShot('6th blood red', 7, {
    white: 0, red: 6, missing: 0, mood: 'crimson', redGlow: true, cam: [0, 2.0, 3.6], cam2: [0, 1.5, 2.9],
    sfx: [[0.08, 'sting', 0.8], [0.3, 'pebble', 0.85], [0, 'heart', 0.8, 'shot']]
  }),
  pebblesShot('charpai all red', 8, {
    white: 0, red: 6, missing: 0, mood: 'crimson', redGlow: true,
    sfx: [[0.2, 'boom', 0.65], [0, 'heart', 0.78, 'shot']]
  }),
  pebblesShot('chhehon laal', 9, {
    white: 0, red: 6, missing: 0, mood: 'crimson', redGlow: true, tag: '0 SAFED · 6 LAAL',
    sfx: [[0.3, 'pebble', 0.85], [1.1, 'pebble', 0.85], [0, 'riser', 0.55, 2.8]]
  }),
  matkaShot('hidden note', 10, {
    open: true, showAllSix: true, flash: true,
    sfx: [[0.2, 'whoosh', 0.55], [0, 'heart', 0.7, 'shot']]
  }),
  closeUp('rohan reads note', 11, (o) => rohan({ brow: -0.95, open: 1.35, tears: true }), {
    mood: 'cold', below: '#689aff',
    sfx: [[0, 'heart', 0.78, 'shot'], [0.4, 'breath', 0.6]]
  }),
  wideSetShot('peepal pact', 12, 'peepal', {
    actors: [{ fn: dadi, x: -2.0, z: -7.5, ry: 0.35 }, { fn: chhalawaDadi, x: 2.2, z: -8.5, ry: -0.3, ghost: true }],
    lightning: [1.0],
    sfx: [[1.0, 'thunder', 0.68], [1.05, 'growl', 0.45, 1.5], [0, 'wind', 0.6, 'shot']]
  }),
  closeUp('five names paid', 13, (o) => dadi({ brow: -0.2, smile: 0.35, open: 1.15 }), {
    mood: 'crimson', below: '#ff7048', blink: false,
    sfx: [[0, 'riser', 0.5, 2.6], [0, 'heart', 0.75, 'shot']]
  }),
  pebblesShot('sixth stayed white', 14, {
    white: 1, red: 5, missing: 0, mood: 'cold', redGlow: true,
    sfx: [[0.3, 'pebble', 0.75], [0, 'wind', 0.5, 'shot']]
  }),
  closeUp('dadi invited him', 15, (o) => dadi({ smile: 0.65, brow: 0.15, open: 1.2 }), {
    mood: 'crimson', below: '#ff6440', blink: false,
    sfx: [[0.1, 'sting', 0.75], [0, 'heart', 0.82, 'shot']]
  }),
  closeUp('door slams shut', 16, (o) => rohan({ brow: -1.0, open: 1.38, tears: true }), {
    door: true, ajar: 0.0, mood: 'cold', shake: [[1.3, 0.09, 0.4]],
    sfx: [[1.25, 'boom', 0.72], [1.3, 'creak', 0.6, 0.7], [0, 'heart', 0.8, 'shot']]
  }),
  wideSetShot('lights out', 17, 'room', {
    mood: 'night', dip: [[0.8, 0.6]],
    sfx: [[0.7, 'whoosh', 0.7], [0.9, 'suck', 0.65, 0.7], [0, 'wind', 0.6, 'shot']]
  }),
  closeUp('dadi beside ear', 18, (o) => rohan({ brow: -1.0, open: 1.4 }), {
    mood: 'cold', ghost: chhalawaDadi, ghostPos: [1.9, 0.35, -2.5], dip: [[0.9, 0.14]],
    sfx: [[0.2, 'breath', 0.8], [0, 'heart', 0.85, 'shot']]
  }),
  closeUp('apna naam bata', 19, (o) => dadi({ smile: 0.75, open: 1.25, ...o }), {
    talk: true, mood: 'crimson', below: '#ff6842', blink: false,
    sfx: [[0, 'whisper', 0.52, 1.5], [0, 'heart', 0.85, 'shot']]
  }),
  closeUp('rohan silent dadi laughs', 20, (o) => dadi({ smile: 1.0, mouth: 0.45, open: 1.28 }), {
    mood: 'crimson', below: '#ff5230', blink: false,
    sfx: [[0.6, 'crack', 0.7, 0.9], [0.8, 'growl', 0.5, 1.5], [0, 'heart', 0.85, 'shot']]
  }),
  closeUp('chup rehne se', 21, (o) => dadi({ smile: 1.0, open: 1.32, ...o }), {
    talk: true, mood: 'crimson', below: '#ff5028', blink: false,
    sfx: [[0, 'riser', 0.6, 2.5], [0, 'heart', 0.88, 'shot']]
  }),
  closeUp('pehli raat yaad', 22, (o) => chhalawaDadi({ smile: 0.95, open: 1.32, ...o }), {
    talk: true, mood: 'crimson', below: '#ff4e22', blink: false,
    sfx: [[0.1, 'sting', 0.78], [0, 'heart', 0.9, 'shot']]
  }),
  wideSetShot('flashback night 1', 23, 'aangan', {
    rainN: 240, actors: [{ fn: rohan, x: 0, z: -8.5 }],
    sfx: [[0.3, 'knock', 0.75], [0.5, 'whisper', 0.55, 1.5], [0, 'wind', 0.6, 'shot']]
  }),
  closeUp('main rohan hoon callback', 24, (o) => rohan({ brow: -0.95, open: 1.4, tears: true, ...o }), {
    set: 'aangan', mood: 'cold', talk: true, blink: false, flash: true,
    sfx: [[0.05, 'sting', 0.85], [0.2, 'boom', 0.7], [0, 'heart', 0.92, 'shot']]
  }),
  pebblesShot('six red lightning', 25, {
    white: 0, red: 6, missing: 0, mood: 'crimson', redGlow: true, hand: true,
    sfx: [[0.05, 'thunder', 0.72], [0.15, 'pebble', 0.9], [0, 'heart', 0.9, 'shot']]
  }),
  closeUp('eyes yellow maa face', 26, (o) => chhalawaDadi({ open: 1.4, mouth: 0.85, smile: 1.0 }), {
    mood: 'crimson', below: '#ff4820', blink: false,
    sfx: [[0.1, 'scream', 0.82], [0.3, 'growl', 0.6, 1.6]]
  }),
  pebblesShot('full circle closing', 27, {
    white: 0, red: 6, missing: 0, mood: 'crimson', redGlow: true, tag: '6 LAAL · SAMAAPT',
    sfx: [[0.2, 'boom', 0.72], [0.5, 'pebble', 0.88], [0, 'wind', 0.65, 'shot']]
  }),
  attackEnd('ch5 end', 'end', chhalawaDadi)
];
