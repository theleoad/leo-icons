import { C } from '../kit.mjs';
// A pandeiro, the Brazilian tambourine: the skin and the jingles set inside the wooden rim
export function draw(o) {
  o.d(12, 12, 10.9, C.Brd); o.d(11.7, 11.7, 10.4, C.Br); o.d(11.4, 11.4, 9.9, C.Brl);
  for (const [x, y, w, h] of [[10, 1, 4, 3], [10, 20, 4, 3], [1, 10, 3, 4], [20, 10, 3, 4], [3, 4, 4, 3], [17, 4, 4, 3], [3, 17, 4, 3], [17, 17, 4, 3]]) {
    o.r(x, y, w, h, C.I);
    if (w > h) { o.r(x, y + 1, w, 1, C.A); o.r(x + 1, y + 1, 1, 1, C.Al); } else { o.r(x + 1, y, 1, h, C.A); o.p(x + 1, y + 1, C.Al); }
  }
  o.d(12, 12, 7.9, C.I); o.d(12, 12, 7.2, C.Crd); o.d(11.6, 11.6, 6.6, C.Cr); o.r(8, 7, 3, 1, C.W); o.r(7, 8, 1, 2, C.W);
}
