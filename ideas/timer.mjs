import { C } from '../src/kit.mjs';
// A stopwatch
export function draw(o) {
  o.r(9, 1, 6, 2, C.Gm); o.r(9, 1, 3, 1, C.G); o.r(11, 3, 2, 2, C.Gd); o.l(18, 5, 20, 7, C.Gm); o.l(19, 5, 20, 6, C.Gm);
  o.d(12, 13.5, 9, C.R); o.d(13, 14.5, 7.6, C.Rd); o.d(11.5, 13, 8, C.R); o.l(5, 9, 7, 7, C.Rl); o.d(12, 13.5, 6.4, C.W); o.d(12, 13.5, 6.4, C.W);
  o.poly([[12, 13.5], [12, 6.5], [19, 10], [19, 13.5]], C.Al);
  for (const [x, y] of [[11, 8], [12, 8], [17, 13], [6, 13], [11, 18], [12, 18]]) o.p(x, y, C.Gm);
  o.r(11, 9, 2, 5, C.Nd); o.r(12, 13, 4, 1, C.Nd);
}
