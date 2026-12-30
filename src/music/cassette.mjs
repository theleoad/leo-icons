import { C } from '../kit.mjs';
// A cassette tape
export function draw(o) {
  o.r(1, 4, 22, 16, C.Gd); o.r(1, 4, 22, 1, C.Gm); o.r(1, 4, 1, 16, C.Gm); o.r(22, 5, 1, 15, C.Il); o.r(1, 19, 22, 1, C.Il);
  o.r(3, 6, 18, 10, C.Cr); o.r(3, 6, 18, 1, C.W); o.r(5, 7, 9, 1, C.Gm);
  o.r(3, 9, 18, 1, C.R); o.r(3, 10, 18, 1, C.A); o.r(3, 14, 18, 1, C.T); o.r(3, 15, 18, 1, C.Td);
  o.r(5, 9, 14, 5, C.I); o.r(10, 10, 4, 3, C.Br); o.r(6, 10, 3, 3, C.W); o.p(7, 11, C.I); o.r(15, 10, 3, 3, C.W); o.p(16, 11, C.I);
  o.poly([[6, 17], [18, 17], [19, 20], [5, 20]], C.Gm); o.p(8, 18, C.I); o.p(15, 18, C.I); o.p(2, 5, C.I); o.p(21, 5, C.I); o.p(2, 18, C.I); o.p(21, 18, C.I);
}
