import { C } from '../kit.mjs';
// An armadillo
const SHELL = '#A08468', LIGHT = '#C7AC8C', DARK = '#6B533F';
export function draw(o) {
  o.l(19, 16, 22, 19, DARK); o.l(18, 16, 21, 19, SHELL); o.p(22, 20, DARK); // tail
  o.poly([[1, 17.5], [5, 13], [8, 12], [9, 18], [4, 19], [1, 19]], LIGHT); o.r(1, 17, 1, 2, C.Rl); o.p(5, 15, C.I); // long snout
  o.r(6, 9, 2, 4, LIGHT); o.p(6, 10, C.Rl); o.p(6, 11, C.Rl); o.r(8, 10, 1, 3, DARK);
  o.d(14, 15.5, 7.2, DARK, 8); o.d(13.5, 15, 6.6, SHELL, 7.4); o.r(9, 18, 15, 6, null); o.l(20, 17, 22, 19, DARK); o.l(20, 18, 21, 19, SHELL);
  for (const x of [11, 13, 15]) { for (let y = 7; y < 18; y++) if (o.g[y][x]) { o.p(x, y, DARK); o.p(x + 1, y, LIGHT); } }
  o.r(10, 9, 1, 3, LIGHT); o.r(12, 8, 1, 1, LIGHT); o.r(8, 18, 12, 1, DARK);
  for (const x of [9, 12, 16, 18]) { o.r(x, 19, 2, 2, LIGHT); o.p(x, 20, C.Cr); }
}
