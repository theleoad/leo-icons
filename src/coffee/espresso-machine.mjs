import { C } from '../kit.mjs';
// A home espresso machine pulling a shot
export function draw(o) {
  o.r(3, 2, 18, 1, C.G); o.r(2, 3, 20, 7, C.R); o.r(2, 3, 20, 1, C.Rl); o.r(20, 4, 2, 6, C.Rd); o.r(2, 9, 20, 1, C.Rd);
  o.r(4, 5, 4, 3, C.W); o.r(5, 4, 2, 5, C.W); o.p(6, 5, C.Nd); o.p(6, 6, C.Nd); o.p(5, 6, C.Nd); // gauge
  o.r(15, 5, 2, 2, C.Al); o.r(18, 5, 2, 2, C.Tl);
  o.r(3, 10, 18, 9, C.Il); o.r(3, 10, 18, 1, C.I);
  o.r(8, 10, 7, 2, C.Gm); o.r(8, 10, 3, 1, C.G); o.r(7, 12, 9, 1, C.Gd); o.r(16, 12, 5, 1, C.Brl); // group and portafilter
  o.r(10, 13, 1, 2, C.Brl); o.r(12, 13, 1, 2, C.Brl);
  o.r(8, 15, 7, 4, C.W); o.r(13, 16, 2, 3, C.G); o.r(8, 15, 7, 1, C.Br); o.r(15, 16, 2, 1, C.W); o.r(16, 17, 1, 1, C.G);
  o.r(5, 10, 1, 6, C.Gm); o.p(4, 16, C.Gm);
  o.r(2, 19, 20, 3, C.Gm); o.r(2, 19, 10, 1, C.G); o.r(2, 21, 20, 1, C.Gd);
}
