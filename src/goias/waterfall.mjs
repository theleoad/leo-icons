import { C } from '../kit.mjs';
// A waterfall in the Chapada dos Veadeiros
export function draw(o) {
  o.poly([[1, 6], [8, 4], [9, 19], [1, 19]], C.Brl); o.poly([[16, 4], [23, 6], [23, 19], [15, 19]], C.Br);
  for (const [x, y, w] of [[2, 9, 4], [4, 12, 4], [1, 15, 4], [5, 17, 3]]) o.r(x, y, w, 1, C.Br); for (const [x, y, w] of [[17, 8, 4], [19, 12, 4], [16, 15, 4], [18, 17, 3]]) o.r(x, y, w, 1, C.Brd);
  o.r(1, 4, 8, 3, C.Gr); o.r(2, 3, 5, 1, C.Grl); o.r(15, 4, 8, 3, C.Gr); o.r(17, 3, 5, 1, C.Grl); o.r(1, 6, 7, 1, C.Grd); o.r(16, 6, 7, 1, C.Grd);
  o.r(8, 4, 8, 15, C.Tl); o.r(8, 4, 8, 1, C.W); for (const [x, a, b] of [[9, 6, 13], [11, 5, 17], [13, 8, 18], [14, 5, 10]]) o.r(x, a, 1, b - a, C.W); o.r(10, 7, 1, 9, C.Nl); o.r(12, 10, 1, 7, C.Nl);
  o.r(1, 18, 22, 5, C.Nl); o.r(1, 21, 22, 2, C.N); o.r(6, 17, 12, 2, C.W); o.r(5, 18, 2, 1, C.W); o.r(17, 18, 2, 1, C.W); o.r(3, 20, 5, 1, C.Tl); o.r(14, 20, 6, 1, C.Tl); o.r(9, 21, 4, 1, C.Nl);
}
