import { C } from '../kit.mjs';
// A hi-fi amplifier with its two needle meters lit
export function draw(o) {
  o.r(1, 6, 22, 13, C.Br); o.r(1, 6, 1, 13, C.Brl); o.r(22, 6, 1, 13, C.Brd); o.r(3, 6, 18, 13, C.Gm); o.r(3, 6, 18, 2, C.G); o.r(3, 6, 18, 1, C.W); o.r(3, 18, 18, 1, C.Gd);
  o.r(4, 8, 7, 5, C.I); o.r(5, 9, 5, 3, C.Al); o.l(7, 11, 8, 9, C.R); o.p(5, 9, C.Ad); o.p(9, 9, C.Ad);
  o.r(12, 8, 7, 5, C.I); o.r(13, 9, 5, 3, C.Al); o.l(15, 11, 14, 9, C.R); o.p(13, 9, C.Ad); o.p(17, 9, C.Ad);
  o.r(15, 14, 4, 4, C.Gd); o.r(15, 14, 4, 3, C.Nd); o.r(16, 14, 1, 2, C.W);
  o.r(4, 15, 2, 2, C.Nd); o.r(7, 15, 2, 2, C.Nd); o.r(10, 15, 2, 2, C.Nd); o.p(4, 15, C.W); o.p(8, 15, C.W); o.p(10, 16, C.W); o.r(13, 16, 1, 1, C.R);
  o.r(3, 19, 3, 2, C.I); o.r(18, 19, 3, 2, C.I);
}
