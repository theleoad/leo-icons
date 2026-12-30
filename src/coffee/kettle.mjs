import { C } from '../kit.mjs';
// A gooseneck kettle
export function draw(o) {
  o.l(6, 18, 4, 16, C.Td); o.l(6, 17, 4, 15, C.T); o.r(3, 9, 2, 7, C.T); o.r(3, 9, 1, 7, C.Tl); o.r(2, 7, 2, 2, C.T); o.r(1, 6, 2, 2, C.Tl);
  o.poly([[8, 9], [17, 9], [19, 22], [6, 22]], C.T); o.poly([[15, 9], [17, 9], [19, 22], [16, 22]], C.Td); o.l(9, 10, 8, 19, C.Tl);
  o.r(9, 7, 7, 2, C.Gm); o.r(9, 7, 4, 1, C.G); o.r(11, 4, 3, 2, C.Br); o.r(12, 6, 1, 1, C.Gd);
  o.r(17, 8, 4, 2, C.Br); o.r(20, 9, 2, 7, C.Br); o.r(21, 10, 1, 6, C.Brd); o.r(19, 15, 2, 2, C.Brd);
}
