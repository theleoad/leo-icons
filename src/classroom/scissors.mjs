import { C } from '../kit.mjs';
// Round-tipped school scissors, half open
const ROWS = [
  '...ww............gg...',
  '...wwg..........wgm...',
  '...wwgg........wwgm...',
  '....wwg........wgm....',
  '....wwgg......wwgm....',
  '.....wwg......wgm.....',
  '.....wwgg....wwgm.....',
  '......wwg....wgm......',
  '......wwgg..wwgm......',
  '.......wwg.wwgm.......',
  '........wwwwgm........',
  '.........wkkg.........',
  '........rrkkrd........',
  '..lrrrrrrd..lrrrrrr...',
  '.lrrrrrrd....lrrrrrd..',
  'lrr...rrd....lrr...rd.',
  'lr.....rd....lr.....rd',
  'lr.....rd....lr.....rd',
  'lr.....rd....lr.....rd',
  'lrr...rrd....lrr...rrd',
  '.rrrrrrd......rrrrrrd.',
  '..ddddd........ddddd..',
];
export function draw(o) { o.m(ROWS, 1, 1, { w: C.W, g: C.G, m: C.Gm, k: C.Gd, r: C.R, l: C.Rl, d: C.Rd }); }
