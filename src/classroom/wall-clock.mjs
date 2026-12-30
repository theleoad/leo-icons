import { C } from '../kit.mjs';
// The clock every student watches
export function draw(o) {
  o.d(12, 12, 10.9, C.Rd); o.d(11.5, 11.5, 10.2, C.R); o.l(4, 6, 7, 3, C.Rl); o.d(12, 12, 8.4, C.G); o.d(12.4, 12.4, 7.8, C.W);
  o.r(11, 5, 2, 2, C.Nd); o.r(11, 17, 2, 2, C.Nd); o.r(5, 11, 2, 2, C.Nd); o.r(17, 11, 2, 2, C.Nd); for (const [x, y] of [[8, 6], [15, 6], [6, 8], [17, 8], [6, 15], [17, 15], [8, 17], [15, 17]]) o.p(x, y, C.Gm);
  o.r(11, 8, 2, 5, C.Nd); o.l(12, 12, 15, 14, C.Nd); o.l(12, 13, 15, 15, C.Nd); o.l(11, 13, 8, 16, C.R); o.r(11, 11, 2, 2, C.R);
}
