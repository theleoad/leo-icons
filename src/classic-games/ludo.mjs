import { C } from '../kit.mjs';
// A ludo board
export function draw(o) {
  o.r(1, 1, 22, 22, C.W);
  for (const [x, y, c, l, d] of [[1, 1, C.R, C.Rl, C.Rd], [15, 1, C.Nl, C.Tl, C.N], [1, 15, C.Gr, C.Grl, C.Grd], [15, 15, C.A, C.Al, C.Ad]]) {
    o.r(x, y, 8, 8, c); o.r(x, y, 8, 1, l); o.r(x, y + 7, 8, 1, d); o.r(x + 1, y + 2, 6, 4, C.W); o.r(x + 2, y + 1, 4, 6, C.W); o.r(x + 3, y + 3, 2, 2, c);
  }
  for (const k of [2, 4, 6, 16, 18, 20]) { for (const q of [9, 14]) { o.p(k, q, C.G); o.p(q, k, C.G); } }
  o.r(3, 11, 6, 2, C.R); o.r(11, 3, 2, 6, C.Nl); o.r(11, 15, 2, 6, C.Gr); o.r(15, 11, 6, 2, C.A);
  o.poly([[9, 9], [9, 15], [12, 12]], C.R); o.poly([[9, 9], [15, 9], [12, 12]], C.Nl); o.poly([[9, 15], [15, 15], [12, 12]], C.Gr); o.poly([[15, 9], [15, 15], [12, 12]], C.A); o.r(11, 11, 2, 2, C.W);
}
