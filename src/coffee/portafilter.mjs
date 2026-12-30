import { C } from '../kit.mjs';
// A portafilter loaded with ground coffee
export function draw(o) {
  o.poly([[14, 6], [16, 6], [23, 11], [23, 14], [21, 15], [13, 10]], C.Br); o.l(16, 7, 21, 10, C.Brl); o.l(16, 11, 20, 14, C.Brd);
  o.poly([[2, 9], [14, 9], [11, 16], [5, 16]], C.Gm); o.poly([[11, 9], [14, 9], [11, 16], [9, 16]], C.Gd); o.l(4, 11, 5, 14, C.G);
  o.d(8, 8, 7, C.G, 4); o.d(8.5, 8.4, 6.4, C.Gm, 3.6); o.d(8, 7.8, 5.6, C.Br, 2.8);
  for (const [x, y] of [[5, 7], [8, 6], [10, 8], [7, 9]]) o.p(x, y, C.Brl);
  o.p(9, 7, C.Brd); o.p(6, 8, C.Brd);
  o.r(6, 16, 4, 1, C.Gd); o.r(5, 17, 2, 3, C.Gm); o.r(9, 17, 2, 3, C.Gd); o.p(5, 17, C.G);
}
