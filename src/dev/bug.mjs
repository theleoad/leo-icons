import { C } from '../kit.mjs';
// The bug: a ladybird
export function draw(o) {
  for (const [y, d] of [[10, -2], [14, 0], [18, 2]]) { o.l(4, y, 2, y + d, C.I); o.l(19, y, 21, y + d, C.I); o.p(1, y + d, C.I); o.p(22, y + d, C.I); }
  o.l(9, 4, 7, 1, C.I); o.l(14, 4, 16, 1, C.I);
  o.d(12, 6.5, 5, C.Il, 3.8); o.r(8, 5, 2, 2, C.W); o.r(14, 5, 2, 2, C.W); o.p(9, 6, C.I); o.p(14, 6, C.I);
  o.d(12, 15, 8, C.Rd, 7.6); o.d(11.4, 14.6, 7.3, C.R, 7); o.r(6, 11, 2, 3, C.Rl); o.r(7, 10, 2, 1, C.Rl); o.r(11, 8, 2, 15, C.I); o.r(8, 8, 8, 1, C.I); o.r(9, 7, 6, 1, C.Il);
  for (const [x, y] of [[7, 15], [14, 11], [15, 16], [9, 19], [8, 11]]) o.r(x, y, 2, 2, C.I);
}
