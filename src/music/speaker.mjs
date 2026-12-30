import { C } from '../kit.mjs';
// A wooden bookshelf speaker
export function draw(o) {
  o.r(4, 1, 16, 22, C.Br); o.r(4, 1, 2, 22, C.Brl); o.r(18, 1, 2, 22, C.Brd); o.r(4, 1, 16, 1, C.Brl);
  o.r(6, 3, 12, 18, C.Il);
  o.d(12, 6.5, 2.9, C.Gm, 2.9); o.d(12, 6.5, 1.9, C.I); o.p(11, 5, C.G); o.r(12, 6, 1, 1, C.Gd);
  o.d(12, 15, 5.4, C.Gm); o.d(12, 15, 4.4, C.I); o.d(12, 15, 3.7, C.Gd); o.d(12, 15, 1.9, C.I); o.p(11, 14, C.G); o.p(9, 13, C.Gm); o.p(10, 12, C.Gm);
  o.r(7, 4, 1, 1, C.Gd); o.r(16, 4, 1, 1, C.Gd); o.r(16, 20, 1, 1, C.R);
}
