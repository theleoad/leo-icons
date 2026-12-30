import { C } from '../kit.mjs';
// A record sliding out of its sleeve
export function draw(o) {
  o.d(15, 12, 7.9, C.I); o.d(15, 12, 6.3, C.Il); o.d(15, 12, 5.4, C.I); o.l(20, 7, 21, 9, C.Gd); o.d(16, 12, 3, C.R);
  o.r(14, 3, 1, 18, C.I);
  o.r(1, 3, 13, 18, C.Nl); o.r(1, 3, 13, 5, C.N); o.d(8, 13, 4.7, C.Al); o.d(8, 13, 3.7, C.A); // the cover: a sun over the hills
  o.poly([[1, 16], [5, 13], [9, 16], [14, 12], [14, 21], [1, 21]], C.T); o.poly([[1, 18], [6, 16], [14, 18], [14, 21], [1, 21]], C.Td);
  o.r(3, 5, 6, 1, C.Cr); o.r(1, 3, 1, 18, C.Tl);
}
