import { C } from '../kit.mjs';
// A pocket tape player with its buttons on top
export function draw(o) {
  o.r(6, 2, 3, 2, C.A); o.r(10, 2, 3, 2, C.G); o.r(14, 2, 3, 2, C.R); o.p(6, 2, C.Al); o.p(14, 2, C.Rl);
  o.r(4, 4, 16, 18, C.T); o.r(4, 4, 2, 18, C.Tl); o.r(18, 4, 2, 18, C.Td); o.r(4, 21, 16, 1, C.Td);
  o.r(7, 6, 10, 10, C.G); o.r(8, 7, 8, 8, C.I); o.r(9, 8, 6, 2, C.Cr); o.r(9, 9, 6, 1, C.R);
  o.r(9, 11, 2, 2, C.W); o.r(13, 11, 2, 2, C.W); o.r(11, 11, 2, 2, C.Br); o.r(8, 7, 2, 1, C.Gd);
  o.r(7, 18, 6, 1, C.W); o.r(7, 19, 4, 1, C.Tl); o.r(15, 18, 2, 2, C.A);
}
