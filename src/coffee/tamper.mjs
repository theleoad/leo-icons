import { C } from '../kit.mjs';
// A tamper pressed on a puck of ground coffee
export function draw(o) {
  o.r(8, 1, 8, 1, C.R); o.r(7, 2, 10, 4, C.R); o.poly([[8, 6], [16, 6], [14, 10], [10, 10]], C.R);
  o.r(8, 1, 4, 1, C.Rl); o.r(7, 2, 2, 3, C.Rl); o.r(15, 2, 2, 4, C.Rd); o.poly([[14, 6], [16, 6], [14, 10], [13, 10]], C.Rd);
  o.r(10, 10, 4, 5, C.Gm); o.r(10, 10, 1, 5, C.G); o.r(13, 10, 1, 5, C.Gd); // steel neck
  o.r(4, 15, 16, 4, C.Gm); o.r(4, 15, 3, 4, C.G); o.r(5, 15, 1, 4, C.W); o.r(17, 15, 3, 4, C.Gd); o.r(4, 17, 16, 1, C.Gd);
  o.r(3, 19, 18, 3, C.Br); o.r(17, 19, 4, 3, C.Brd); for (const [x, y] of [[4, 20], [7, 21], [9, 20], [12, 21], [15, 20]]) o.p(x, y, C.Brl);
}
