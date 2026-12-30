import { C } from '../kit.mjs';
// A projector throwing light to the left
export function draw(o) {
  o.r(6, 9, 17, 9, C.G); o.r(6, 9, 17, 1, C.W); o.r(6, 16, 17, 2, C.Gm); o.r(22, 10, 1, 8, C.Gm); o.r(8, 18, 3, 2, C.Gd); o.r(18, 18, 3, 2, C.Gd);
  o.d(10, 13, 4.3, C.Gd); o.d(10, 13, 3.4, C.Nd); o.d(10, 13, 2.2, C.Nl); o.r(8, 11, 2, 2, C.Glass);
  for (const y of [12, 14]) o.r(16, y, 5, 1, C.Gd); o.p(20, 10, C.R); o.p(18, 10, C.Gr);
  o.r(12, 7, 5, 2, C.Gm); o.r(12, 7, 5, 1, C.G);
}
export function after(o) { for (const [x, y] of [[4, 8], [3, 7], [2, 6], [1, 5], [4, 18], [3, 19], [2, 20], [1, 21], [3, 13], [2, 13], [1, 13], [0, 13], [3, 10], [2, 10], [1, 9], [3, 16], [2, 16], [1, 17]]) if (!o.g[y][x]) o.p(x, y, C.A); }
