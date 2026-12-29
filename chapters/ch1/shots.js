// Chapter 1: Chhe Safed Kankar (27 lines + end attack = 28 widescreen shots)
import { closeUp, pebblesShot, wideSetShot, attackEnd, rohan, dadi, chhalawa, chhalawaDadi } from '../../shared/shot-helpers.js';

export const shots = [
  wideSetShot('ch1 open peepal', 0, 'peepal', {
    titleCard: { title: 'DADI KE CHHE KANKAR', sub: 'CHAPTER 1  ·  CHHE SAFED KANKAR', dur: 3.4 },
    actors: [{ fn: chhalawa, x: 2.5, z: -8.0, ry: -0.25, ghost: true }],
    lightning: [1.8],
    sfx: [[0, 'crickets', 0.65, 'shot'], [0, 'wind', 0.55, 'shot'], [1.8, 'thunder', 0.6], [1.85, 'growl', 0.35, 1.4]]
  }),
  wideSetShot('rohan gali', 1, 'gali', {
    actors: [{ fn: rohan, x: -0.6, z: -8.5, ry: 0.1 }],
    cam: [-1.4, 6.6, 14.8], cam2: [0.4, 6.0, 11.8],
    sfx: [[0, 'crickets', 0.6, 'shot'], [0, 'wind', 0.5, 'shot'], [1.2, 'howl', 0.35]]
  }),
  wideSetShot('sannata gali', 2, 'gali', {
    actors: [{ fn: chhalawa, x: 3.4, z: -13.5, ry: -0.2, ghost: true }],
    lightning: [2.0],
    sfx: [[0, 'wind', 0.65, 'shot'], [2.0, 'thunder', 0.55], [0, 'heart', 0.45, 'shot']]
  }),
  wideSetShot('band darwaza', 3, 'aangan', {
    rainN: 0,
    actors: [],
    cam: [0, 5.8, 12.2], cam2: [0, 5.2, 8.8],
    sfx: [[0, 'crickets', 0.55, 'shot'], [1.4, 'creak', 0.5, 0.9]]
  }),
  closeUp('dastak rohan', 4, (o) => rohan({ brow: -0.5, open: 1.1, ...o }), {
    set: 'aangan', mood: 'night', talk: true, talkFrom: 'दादी',
    sfx: [[0.5, 'knock', 0.72], [0, 'crickets', 0.5, 'shot'], [0, 'heart', 0.45, 'shot']]
  }),
  wideSetShot('laalten bujhi', 5, 'aangan', {
    dip: [[2.1, 0.35]],
    sfx: [[0, 'wind', 0.7, 'shot'], [2.0, 'whoosh', 0.65], [2.2, 'suck', 0.5, 0.6]]
  }),
  closeUp('dadi khuli', 6, (o) => dadi({ brow: -0.15, smile: 0.25, open: 0.95 }), {
    door: true, ajar: 0.6, mood: 'warm', below: '#ffb878',
    sfx: [[0.1, 'creak', 0.55, 0.9], [0, 'box', 0.5]]
  }),
  closeUp('dadi welcome', 7, (o) => dadi({ brow: -0.1, smile: 0.35, open: 1.0, ...o }), {
    talk: true, mood: 'warm',
    sfx: [[0, 'box', 0.45], [0, 'wind', 0.35, 'shot']]
  }),
  wideSetShot('band khidki', 8, 'room', {
    mood: 'warm', cam: [-2.2, 1.4, 10.5], cam2: [1.6, 1.0, 9.2], at: [0, -0.8, -4.5],
    actors: [{ fn: dadi, x: -2.4, y: 0, z: -2.2, ry: 0.35 }, { fn: rohan, x: 2.2, y: 0, z: -1.8, ry: -0.35 }],
    sfx: [[0, 'crickets', 0.45, 'shot'], [1.5, 'creak', 0.5, 0.7]]
  }),
  wideSetShot('dadi charpai', 9, 'room', {
    mood: 'warm', cam: [1.8, 0.2, 10.2], cam2: [0.4, -0.8, 8.6], at: [0, -2.5, -2.2],
    actors: [{ fn: dadi, x: -1.0, y: -1.2, z: -2.0, ry: 0.2 }],
    sfx: [[0, 'creak', 0.45, 0.8], [0, 'crickets', 0.5, 'shot']]
  }),
  pebblesShot('chhe haath mein', 10, {
    white: 6, red: 0, missing: 0, mood: 'warm',
    sfx: [[0.4, 'pebble', 0.7], [0, 'crickets', 0.4, 'shot']]
  }),
  pebblesShot('kataar 6 safed', 11, {
    white: 6, red: 0, missing: 0, mood: 'warm', tag: '6 SAFED · 0 LAAL',
    sfx: [[0.5, 'pebble', 0.75], [1.6, 'pebble', 0.6], [2.8, 'pebble', 0.7], [0, 'heart', 0.42, 'shot']]
  }),
  closeUp('dadi rule 0', 12, (o) => dadi({ brow: -0.65, open: 1.15, ...o }), {
    talk: true, mood: 'warm', below: '#ffaa62',
    sfx: [[0, 'heart', 0.55, 'shot'], [0, 'wind', 0.35, 'shot']]
  }),
  closeUp('dadi rule 1', 13, (o) => dadi({ brow: -0.75, open: 1.22, ...o }), {
    talk: true, mood: 'cold', below: '#7ea8ff', ghost: chhalawa, ghostPos: [2.7, 0.7, -3.8], dip: [[2.4, 0.16]],
    sfx: [[0, 'riser', 0.42, 2.8], [2.5, 'whisper', 0.5, 1.4]]
  }),
  closeUp('dadi rule 2', 14, (o) => dadi({ brow: -0.85, open: 1.28, ...o }), {
    talk: true, mood: 'cold', below: '#ff9668', blink: false,
    sfx: [[0, 'heart', 0.65, 'shot'], [1.5, 'growl', 0.35, 1.4]]
  }),
  closeUp('rohan waham', 15, (o) => rohan({ smile: 0.3, brow: -0.1, open: 0.92 }), {
    mood: 'warm',
    sfx: [[0, 'box', 0.5], [0, 'crickets', 0.45, 'shot']]
  }),
  wideSetShot('aadhi raat peepal', 16, 'peepal', {
    actors: [{ fn: chhalawa, x: -2.6, z: -8.5, ry: 0.25, ghost: true }],
    lightning: [1.6],
    sfx: [[0, 'wind', 0.7, 'shot'], [1.6, 'thunder', 0.55], [0, 'heart', 0.5, 'shot']]
  }),
  pebblesShot('khat khat', 17, {
    white: 6, red: 0, missing: 0, mood: 'cold',
    sfx: [[0.5, 'pebble', 0.85], [1.4, 'pebble', 0.9], [0, 'heart', 0.65, 'shot']]
  }),
  pebblesShot('andhere mein haath', 18, {
    white: 6, red: 0, missing: 0, mood: 'cold', hand: true,
    sfx: [[0.2, 'suck', 0.5, 0.6], [0.8, 'scrape', 0.6, 1.1], [0, 'heart', 0.7, 'shot']]
  }),
  closeUp('rohan dark shock', 19, (o) => rohan({ brow: -0.9, open: 1.32, mouth: 0.25 }), {
    mood: 'cold', below: '#5f9bff', blink: false,
    sfx: [[0.2, 'breath', 0.65], [0, 'heart', 0.72, 'shot'], [1.1, 'creak', 0.5, 0.8]]
  }),
  wideSetShot('subah aangan', 20, 'aangan', {
    mood: 'dawn', rainN: 0,
    actors: [{ fn: rohan, x: 0.8, z: -9.5, ry: -0.15 }],
    sfx: [[0, 'wind', 0.35, 'shot']]
  }),
  closeUp('rasoi khaali', 21, (o) => rohan({ brow: -0.55, open: 1.05 }), {
    set: 'rasoi', mood: 'dawn',
    sfx: [[0, 'heart', 0.5, 'shot'], [0.8, 'creak', 0.45, 0.7]]
  }),
  pebblesShot('subah ginna 6', 22, {
    white: 5, red: 1, missing: 0, mood: 'dawn',
    sfx: [[0.4, 'pebble', 0.6], [0, 'heart', 0.55, 'shot']]
  }),
  pebblesShot('chhatha safed nahi', 23, {
    white: 5, red: 1, missing: 0, mood: 'cold', redGlow: true,
    sfx: [[0.1, 'riser', 0.5, 2.2], [0, 'heart', 0.7, 'shot']]
  }),
  pebblesShot('laal daag', 24, {
    white: 5, red: 1, missing: 0, mood: 'cold', redGlow: true, cam: [1.6, 1.9, 3.6], cam2: [2.1, 1.4, 2.8],
    sfx: [[0.05, 'sting', 0.78], [0.5, 'drip', 0.65], [0, 'heart', 0.8, 'shot']]
  }),
  closeUp('barf thanda dastak', 25, (o) => rohan({ brow: -0.95, open: 1.32, tears: true }), {
    door: true, ajar: 0.25, mood: 'cold', shake: [[2.4, 0.06, 0.4]],
    sfx: [[0.2, 'breath', 0.6], [2.2, 'knock', 0.82], [0, 'heart', 0.75, 'shot']]
  }),
  pebblesShot('5 safed 1 laal', 26, {
    white: 5, red: 1, missing: 0, mood: 'cold', redGlow: true, tag: '5 SAFED · 1 LAAL',
    sfx: [[0.2, 'boom', 0.65], [0.4, 'pebble', 0.75], [0, 'wind', 0.55, 'shot']]
  }),
  attackEnd('ch1 end', 'end', chhalawa)
];
