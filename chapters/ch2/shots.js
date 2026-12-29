// Chapter 2: Pehli Laal Nishani (27 lines + end attack = 28 widescreen shots)
import { closeUp, pebblesShot, wideSetShot, attackEnd, rohan, dadi, chacha, chachi, chhalawa } from '../../shared/shot-helpers.js';

export const shots = [
  pebblesShot('ch2 open 5w1r', 0, {
    white: 5, red: 1, missing: 0, mood: 'cold', redGlow: true,
    sfx: [[0, 'boom', 0.55], [0.8, 'knock', 0.75], [0, 'rain', 0.5, 'shot']]
  }),
  closeUp('chacha baahar', 1, (o) => chacha({ brow: -0.3, open: 1.05, ...o }), {
    set: 'aangan', mood: 'night', rain: true, talk: true,
    sfx: [[0, 'rain', 0.65, 'shot'], [0, 'wind', 0.5, 'shot']]
  }),
  closeUp('rohan doubt', 2, (o) => rohan({ brow: -0.75, open: 1.15 }), {
    door: true, ajar: 0.15, mood: 'warm',
    sfx: [[0, 'heart', 0.6, 'shot'], [0, 'rain', 0.45, 'shot']]
  }),
  wideSetShot('baarish chacha', 3, 'gali', {
    actors: [{ fn: chacha, x: -0.3, z: -8.6, ry: 0.08 }],
    lightning: [1.5],
    sfx: [[0, 'rain', 0.7, 'shot'], [1.5, 'thunder', 0.55]]
  }),
  closeUp('kundi kholi', 4, (o) => rohan({ brow: -0.5, open: 1.1 }), {
    door: true, ajar: 0.72, mood: 'cold', rain: true,
    sfx: [[0.3, 'creak', 0.75, 1.0], [0, 'rain', 0.6, 'shot'], [0, 'heart', 0.55, 'shot']]
  }),
  closeUp('chacha keechad', 5, (o) => chacha({ brow: 0.1, open: 1.05, gaze: [0.05, -0.1] }), {
    door: true, ajar: 0.65, mood: 'cold', rain: true, below: '#72a2ff', blink: false,
    sfx: [[0, 'drip', 0.8], [0, 'rain', 0.55, 'shot'], [1.2, 'growl', 0.35, 1.1]]
  }),
  closeUp('chacha line', 6, (o) => chacha({ brow: 0.05, smile: 0.2, open: 1.02, ...o }), {
    talk: true, mood: 'cold', blink: false,
    sfx: [[0, 'rain', 0.5, 'shot'], [0, 'heart', 0.5, 'shot']]
  }),
  closeUp('rohan tense', 7, (o) => rohan({ brow: -0.7, open: 1.12 }), {
    mood: 'cold',
    sfx: [[0, 'breath', 0.55], [0, 'wind', 0.45, 'shot']]
  }),
  closeUp('dadi shocked', 8, (o) => dadi({ brow: -0.95, open: 1.35, mouth: 0.35 }), {
    set: 'rasoi', mood: 'warm', shake: [[1.1, 0.05, 0.35]],
    sfx: [[1.1, 'plate', 0.7], [0, 'heart', 0.6, 'shot']]
  }),
  closeUp('dadi scolds', 9, (o) => dadi({ brow: -0.9, open: 1.32, tears: true, ...o }), {
    talk: true, mood: 'crimson', below: '#ff8a54',
    sfx: [[0, 'riser', 0.45, 2.2], [0, 'heart', 0.65, 'shot']]
  }),
  closeUp('chacha unblinking', 10, (o) => chacha({ brow: 0.15, open: 1.18, smile: 0.3 }), {
    mood: 'cold', blink: false,
    sfx: [[0, 'wind', 0.55, 'shot'], [0.6, 'crack', 0.45, 0.7]]
  }),
  closeUp('chacha smile', 11, (o) => chacha({ smile: 0.45, open: 1.1, ...o }), {
    talk: true, mood: 'cold', blink: false,
    sfx: [[0, 'rain', 0.5, 'shot'], [0, 'box', 0.42]]
  }),
  wideSetShot('chacha aangan', 12, 'aangan', {
    rainN: 260,
    actors: [{ fn: chacha, x: -1.4, z: -9.8, ry: 0.25 }, { fn: chhalawa, x: 3.2, z: -12.0, ry: -0.35, ghost: true }],
    lightning: [2.2],
    sfx: [[0, 'rain', 0.65, 'shot'], [2.2, 'thunder', 0.5]]
  }),
  wideSetShot('sookhi dhool', 13, 'aangan', {
    rainN: 220, cam: [0.6, 2.2, 6.2], cam2: [0, 1.4, 4.2], at: [-0.8, 0.5, -5.0],
    actors: [{ fn: chacha, x: -0.8, z: -5.0, ry: 0.1 }],
    sfx: [[0, 'heart', 0.6, 'shot'], [0, 'rain', 0.5, 'shot']]
  }),
  closeUp('rohan chills', 14, (o) => rohan({ brow: -0.85, open: 1.26 }), {
    mood: 'cold', below: '#689aff',
    sfx: [[0.1, 'sting', 0.65], [0, 'rain', 0.5, 'shot']]
  }),
  wideSetShot('kamra band', 15, 'room', {
    mood: 'warm', actors: [{ fn: dadi, x: -2.0, y: 0, z: -2.5, ry: 0.35 }, { fn: rohan, x: 1.9, y: 0, z: -2.0, ry: -0.3 }],
    sfx: [[0.6, 'creak', 0.6, 0.9], [0, 'rain', 0.5, 'shot']]
  }),
  closeUp('dadi warn', 16, (o) => dadi({ brow: -0.85, open: 1.26, ...o }), {
    talk: true, mood: 'warm', below: '#ffaa62',
    sfx: [[0, 'heart', 0.65, 'shot'], [0, 'wind', 0.45, 'shot']]
  }),
  wideSetShot('raat 2 baje', 17, 'room', {
    mood: 'night', actors: [{ fn: rohan, x: 0, y: 0, z: -2.2, ry: 0 }],
    sfx: [[0, 'crickets', 0.5, 'shot'], [0.9, 'scrape', 0.6, 1.3], [0, 'rain', 0.55, 'shot']]
  }),
  closeUp('ghaseetne ki aawaz', 18, (o) => rohan({ brow: -0.95, open: 1.35, tears: true }), {
    door: true, ajar: 0.25, mood: 'cold', rain: true,
    sfx: [[0.2, 'scrape', 0.65, 1.4], [1.2, 'whisper', 0.55, 1.5], [0, 'heart', 0.7, 'shot']]
  }),
  closeUp('chacha whisper', 19, (o) => chacha({ smile: 0.4, open: 1.2, ...o }), {
    door: true, ajar: 0.45, mood: 'cold', rain: true, talk: true, blink: false, below: '#5f9aff',
    sfx: [[0, 'whisper', 0.5, 1.6], [0, 'rain', 0.55, 'shot'], [0, 'heart', 0.68, 'shot']]
  }),
  pebblesShot('khat khat ch2', 20, {
    white: 4, red: 2, missing: 0, mood: 'cold', hand: true,
    sfx: [[0.4, 'pebble', 0.85], [1.2, 'pebble', 0.9], [0, 'heart', 0.72, 'shot']]
  }),
  closeUp('bijli daraar aankhein', 21, (o) => chhalawa({ open: 1.35, smile: 0.85 }), {
    door: true, ajar: 0.3, mood: 'cold', rain: true, blink: false, flash: true,
    sfx: [[0.1, 'thunder', 0.62], [0.15, 'sting', 0.7], [0, 'rain', 0.55, 'shot']]
  }),
  wideSetShot('subah khaali ch2', 22, 'aangan', {
    mood: 'dawn', rainN: 0, actors: [{ fn: rohan, x: 0, z: -8.5 }],
    sfx: [[0, 'wind', 0.4, 'shot'], [0.6, 'creak', 0.45, 0.8]]
  }),
  closeUp('rohan counting', 23, (o) => rohan({ brow: -0.78, open: 1.2 }), {
    mood: 'dawn',
    sfx: [[0, 'heart', 0.68, 'shot'], [0.5, 'breath', 0.55]]
  }),
  pebblesShot('4 safed 2 laal', 24, {
    white: 4, red: 2, missing: 0, mood: 'cold', redGlow: true, tag: '4 SAFED · 2 LAAL',
    sfx: [[0.1, 'boom', 0.62], [0.4, 'pebble', 0.8], [0, 'heart', 0.72, 'shot']]
  }),
  closeUp('chachi panic', 25, (o) => chachi({ brow: -0.95, open: 1.35, tears: true, ...o }), {
    set: 'aangan', mood: 'dawn', talk: true, talkFrom: 'तेरे',
    sfx: [[0, 'heart', 0.72, 'shot'], [0.4, 'breath', 0.6]]
  }),
  closeUp('kiske liye darwaza', 26, (o) => rohan({ brow: -1.0, open: 1.4, tears: true }), {
    mood: 'cold', below: '#5f9aff', blink: false,
    sfx: [[0.1, 'sting', 0.8], [0.2, 'growl', 0.45, 1.4], [0, 'heart', 0.85, 'shot']]
  }),
  attackEnd('ch2 end', 'end', chhalawa)
];
