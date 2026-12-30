import { C } from '../kit.mjs';
// A code file
export function draw(o) {
  o.poly([[4, 1], [15, 1], [20, 6], [20, 23], [4, 23]], C.W); o.r(19, 7, 1, 16, C.G); o.r(4, 22, 16, 1, C.G); o.poly([[15, 1], [20, 6], [15, 6]], C.Gm); o.r(4, 1, 1, 22, C.W);
  for (const [x, y, w, c] of [[6, 5, 5, C.V], [6, 8, 3, C.T], [10, 8, 6, C.A], [8, 11, 7, C.R], [8, 14, 4, C.Gr], [13, 14, 4, C.Nl], [6, 17, 5, C.T], [6, 20, 2, C.V]]) o.r(x, y, w, 1, c);
}
