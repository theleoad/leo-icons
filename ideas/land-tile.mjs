import { C } from '../src/kit.mjs';
// A square of land: a walled town, a road and fields
export function draw(o) {
  o.r(1, 1, 22, 21, C.Gr); o.r(1, 22, 22, 1, C.Grd); o.r(1, 1, 1, 21, C.Grl);
  o.poly([[1, 1], [23, 1], [19, 8], [13, 10], [6, 9]], C.Crd); // town
  o.poly([[1, 1], [4, 1], [8, 8], [13, 8.6], [18, 7], [21, 1], [23, 1], [19, 9], [13, 11], [6, 10]], C.Gd); for (const [x, y] of [[4, 5], [7, 9], [11, 9], [15, 9], [19, 6]]) { o.r(x, y - 1, 2, 2, C.Gm); }
  for (const [x, y] of [[6, 3], [11, 2], [15, 4], [10, 5]]) { o.r(x, y + 1, 3, 2, C.W); o.r(x, y, 3, 1, C.R); o.p(x + 1, y + 2, C.Br); }
  o.poly([[11, 10], [13, 10], [14, 15], [23, 16], [23, 19], [12, 18]], C.Cr); o.l(14, 18, 22, 19, C.Crd); // road
  for (const [x, y] of [[4, 13], [7, 16], [3, 18], [18, 12]]) { o.r(x, y, 3, 2, C.Grd); o.r(x + 1, y - 1, 1, 1, C.Grd); o.p(x, y, C.Grl); o.p(x + 1, y + 2, C.Br); }
}
