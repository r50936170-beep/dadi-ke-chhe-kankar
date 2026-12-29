// Chapter 3: Peepal Aur Purani Diary (26 lines + end attack = 27 widescreen shots)
import { closeUp, pebblesShot, wideSetShot, diaryShot, attackEnd, rohan, dadi, chachi, chhalawa, chhalawaChachi } from '../../shared/shot-helpers.js';

export const shots = [
  closeUp('ch3 open rohan', 0, (o) => rohan({ brow: -0.85, open: 1.25 }), {
    mood: 'cold', door: true, ajar: 0.4,
    sfx: [[0, 'boom', 0.55], [0, 'wind', 0.5, 'shot'], [0, 'heart', 0.6, 'shot']]
  }),
  closeUp('chachi leaves', 1, (o) => chachi({ brow: -0.9, open: 1.2, tears: true }), {
    set: 'aangan', mood: 'dawn',
    sfx: [[0, 'wind', 0.45, 'shot'], [0.6, 'creak', 0.5, 0.8]]
  }),
  diaryShot('almaari diary', 2, [[0.2, 'creak', 0.55, 0.8], [0.9, 'whoosh', 0.45], [0, 'heart', 0.5, 'shot']]),
  diaryShot('chhe kankar page', 3, [[0.1, 'sting', 0.62], [0.4, 'pebble', 0.7], [0, 'heart', 0.62, 'shot']]),
  diaryShot('paanch naam', 4, [[0, 'riser', 0.48, 2.8], [0, 'heart', 0.68, 'shot'], [1.0, 'whisper', 0.5, 1.4]]),
  diaryShot('chhe bindu', 5, [[0.2, 'boom', 0.55], [0.5, 'pebble', 0.75], [0, 'wind', 0.5, 'shot']]),
  closeUp('rohan asks', 6, (o) => rohan({ brow: -0.8, open: 1.2 }), {
    mood: 'warm',
    sfx: [[0, 'heart', 0.65, 'shot'], [0, 'crickets', 0.4, 'shot']]
  }),
  closeUp('rohan confronts', 7, (o) => rohan({ brow: -0.9, open: 1.26, ...o }), {
    talk: true, mood: 'warm',
    sfx: [[0, 'heart', 0.65, 'shot'], [0, 'wind', 0.4, 'shot']]
  }),
  closeUp('dadi grabs diary', 8, (o) => dadi({ brow: -0.9, open: 1.32, tears: true }), {
    mood: 'crimson', below: '#ff8a54', shake: [[0.8, 0.05, 0.3]],
    sfx: [[0.2, 'whoosh', 0.55], [0.5, 'breath', 0.65], [0, 'heart', 0.7, 'shot']]
  }),
  closeUp('dadi peepal secret', 9, (o) => dadi({ brow: -0.85, open: 1.28, ...o }), {
    talk: true, mood: 'cold', below: '#72a2ff', ghost: chhalawa, ghostPos: [2.8, 0.65, -3.8],
    sfx: [[0, 'wind', 0.55, 'shot'], [0, 'riser', 0.42, 2.8]]
  }),
  closeUp('dadi face mimic', 10, (o) => dadi({ brow: -0.95, open: 1.34, ...o }), {
    talk: true, mood: 'cold', ghost: chhalawaChachi, ghostPos: [2.6, 0.6, -3.4], dip: [[2.1, 0.14]],
    sfx: [[0, 'heart', 0.68, 'shot'], [2.2, 'whisper', 0.5, 1.4]]
  }),
  closeUp('rohan lantern', 11, (o) => rohan({ brow: -0.75, open: 1.15 }), {
    set: 'aangan', mood: 'night',
    sfx: [[0, 'crickets', 0.55, 'shot'], [0, 'wind', 0.5, 'shot']]
  }),
  wideSetShot('walk to peepal', 12, 'peepal', {
    actors: [{ fn: rohan, x: -2.2, z: -6.8, ry: 0.35 }],
    cam: [-1.8, 6.4, 15.6], cam2: [0.4, 5.8, 12.6],
    sfx: [[0, 'crickets', 0.65, 'shot'], [0, 'wind', 0.55, 'shot'], [1.4, 'howl', 0.4]]
  }),
  wideSetShot('silence at peepal', 13, 'peepal', {
    rainN: 0, actors: [{ fn: rohan, x: -0.8, z: -6.2, ry: 0.15 }],
    sfx: [[0, 'heart', 0.65, 'shot'], [0.4, 'suck', 0.55, 0.8]]
  }),
  wideSetShot('laal chunri', 14, 'peepal', {
    rainN: 0, cam: [0, 2.4, 6.0], cam2: [0, 1.7, 4.2], at: [0, 0.8, -6.5],
    actors: [{ fn: chhalawaChachi, x: 0.4, z: -9.5, ghost: true }],
    sfx: [[0.2, 'creak', 0.5, 0.8], [0, 'wind', 0.55, 'shot']]
  }),
  closeUp('thandi saans', 15, (o) => rohan({ brow: -0.95, open: 1.35 }), {
    set: 'peepal', mood: 'cold', blink: false,
    sfx: [[0.15, 'breath', 0.85], [0, 'heart', 0.78, 'shot']]
  }),
  closeUp('chachi peepal', 16, (o) => chachi({ brow: 0.1, smile: 0.35, open: 1.12, ...o }), {
    set: 'peepal', mood: 'cold', talk: true, blink: false,
    sfx: [[0, 'wind', 0.5, 'shot'], [0, 'heart', 0.65, 'shot']]
  }),
  closeUp('head tilted', 17, (o) => chachi({ brow: 0.25, smile: 0.55, open: 1.25 }, { tilt: [0.05, 0, 0.28] }), {
    set: 'peepal', mood: 'cold', blink: false,
    sfx: [[0.2, 'crack', 0.8, 0.9], [0, 'riser', 0.55, 2.5]]
  }),
  wideSetShot('bijli chamki peepal', 18, 'peepal', {
    actors: [{ fn: rohan, x: -2.0, z: -6.5, ry: 0.3 }, { fn: chhalawaChachi, x: 1.8, z: -8.0, ry: -0.25, ghost: true }],
    lightning: [0.85],
    sfx: [[0.85, 'thunder', 0.72], [0.88, 'sting', 0.75], [0, 'rain', 0.55, 'shot']]
  }),
  closeUp('chhalawa chachi reveal', 19, (o) => chhalawaChachi({ open: 1.35, mouth: 0.9, smile: 1.0 }), {
    set: 'peepal', mood: 'crimson', blink: false, flash: true, below: '#ffbb52', shake: [[0.1, 0.08, 0.6]],
    sfx: [[0.05, 'scream', 0.8], [0.1, 'growl', 0.55, 1.5], [0, 'rain', 0.55, 'shot']]
  }),
  wideSetShot('rohan runs peepal', 20, 'peepal', {
    actors: [{ fn: rohan, x: -0.5, z: -6.5, ry: -0.45 }],
    lightning: [1.1],
    sfx: [[0, 'whoosh', 0.65], [1.1, 'thunder', 0.6], [0, 'heart', 0.8, 'shot'], [0, 'rain', 0.6, 'shot']]
  }),
  closeUp('dadi pulls inside', 21, (o) => dadi({ brow: -0.95, open: 1.32 }), {
    door: true, ajar: 0.5, mood: 'warm', rain: true,
    sfx: [[0.2, 'boom', 0.55], [0.4, 'knock', 0.65], [0, 'rain', 0.55, 'shot']]
  }),
  closeUp('subah no sleep', 22, (o) => rohan({ brow: -0.8, open: 1.2, tears: true }), {
    mood: 'dawn',
    sfx: [[0, 'heart', 0.6, 'shot'], [0, 'wind', 0.4, 'shot']]
  }),
  pebblesShot('3 safed 3 laal', 23, {
    white: 3, red: 3, missing: 0, mood: 'cold', redGlow: true, tag: '3 SAFED · 3 LAAL',
    sfx: [[0.15, 'boom', 0.6], [0.45, 'pebble', 0.8], [0, 'heart', 0.72, 'shot']]
  }),
  pebblesShot('aadha parivaar', 24, {
    white: 3, red: 3, missing: 0, mood: 'cold', redGlow: true, cam: [0, 2.2, 4.4], cam2: [0, 1.8, 3.6],
    sfx: [[0.2, 'riser', 0.5, 2.4], [0, 'wind', 0.5, 'shot']]
  }),
  closeUp('asli khel shuru', 25, (o) => rohan({ brow: -0.95, open: 1.35 }), {
    mood: 'cold', below: '#689aff', ghost: chhalawaChachi, ghostPos: [2.6, 0.7, -3.5], dip: [[1.6, 0.14]],
    sfx: [[1.7, 'sting', 0.72], [0, 'heart', 0.75, 'shot']]
  }),
  attackEnd('ch3 end', 'end', chhalawaChachi)
];
