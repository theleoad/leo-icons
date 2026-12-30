import { C } from '../src/kit.mjs';
// A small bird watching over its eggs
export function draw(o) {
  o.poly([[14, 7], [21, 2], [23, 5], [16, 11]], C.Td); o.d(11, 9.5, 6.2, C.T, 5.8); o.d(7.5, 6.5, 4.4, C.T); // tail, body, head
  o.poly([[4, 8], [9, 10], [13, 15], [8, 15], [5, 12]], C.A); o.r(5, 9, 3, 3, C.Al);
  o.poly([[10, 7], [17, 9], [18, 13], [12, 12]], C.N); o.l(11, 8, 16, 10, C.Nl);
  o.r(6, 3, 3, 1, C.Tl); o.r(5, 4, 1, 2, C.Tl); o.r(6, 5, 2, 2, C.W); o.p(6, 6, C.I); o.p(6, 5, C.I); o.r(1, 6, 3, 2, C.Ad); o.p(2, 6, C.Al);
  for (const x of [12, 17]) { // eggs
    for (let y = 10; y < 17; y++) for (let i = x - 1; i < x + 6; i++) if (o.g[y][i]) o.p(i, y, C.I);
    o.r(x + 1, 11, 2, 1, C.Cr); o.r(x, 12, 4, 5, C.Cr); o.r(x + 3, 13, 1, 4, C.Crd); o.p(x, 12, C.W); o.p(x + 2, 13, C.Brl); o.p(x + 1, 15, C.Brl);
  }
  o.r(2, 16, 20, 3, C.Br); o.r(4, 19, 16, 3, C.Br); o.r(6, 22, 12, 1, C.Brd); // nest
  for (const [x, y, w] of [[2, 16, 6], [10, 17, 5], [17, 16, 5], [5, 19, 4], [12, 20, 5], [4, 18, 3], [15, 18, 4]]) o.r(x, y, w, 1, C.Brl); for (const [x, y, w] of [[7, 18, 4], [8, 21, 5], [18, 18, 3]]) o.r(x, y, w, 1, C.Brd);
}
