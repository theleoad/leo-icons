import { C } from '../kit.mjs';
// A French press, plunger up
export function draw(o) {
  o.r(9, 1, 4, 2, C.R); o.p(9, 1, C.Rl); o.r(10, 3, 2, 3, C.Gm);
  o.r(4, 6, 14, 2, C.Gm); o.r(4, 6, 7, 1, C.G); o.p(3, 6, C.G);
  o.r(5, 8, 12, 13, C.Glass); o.r(5, 12, 12, 9, C.Br); o.r(5, 12, 12, 1, C.Brl); o.r(15, 13, 2, 8, C.Brd); o.r(10, 8, 2, 4, C.Gm); o.r(7, 9, 1, 2, C.W); o.r(7, 14, 1, 4, C.Brl);
  o.r(4, 18, 14, 1, C.Gm); o.r(4, 21, 14, 1, C.Gd); o.r(4, 8, 1, 13, C.Gm); o.r(17, 8, 1, 13, C.Gm);
  o.r(18, 9, 4, 2, C.R); o.r(21, 10, 2, 8, C.R); o.r(22, 11, 1, 7, C.Rd); o.r(18, 17, 4, 2, C.Rd);
}
