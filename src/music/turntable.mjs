import { C } from '../kit.mjs';
// A turntable with the arm on the record
export function draw(o) {
  o.r(1, 11, 22, 10, C.Br); o.r(1, 11, 22, 1, C.Brl); o.r(1, 19, 22, 2, C.Brd);
  o.d(10, 11, 8.6, C.I, 6.4); o.d(10, 11, 6.6, C.Il, 4.8); o.d(10, 11, 6, C.I, 4.2); o.d(10, 11, 2.8, C.T, 2); o.p(10, 11, C.W); o.p(9, 11, C.W);
  o.r(19, 5, 2, 3, C.Gm); o.l(19, 8, 16, 13, C.G); o.l(20, 8, 17, 13, C.G); o.r(15, 13, 3, 1, C.A);
  o.p(3, 17, C.A); o.r(18, 16, 3, 1, C.A); o.r(2, 21, 3, 1, C.I); o.r(19, 21, 3, 1, C.I);
}
