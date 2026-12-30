import { C } from '../src/kit.mjs';
// A jar of pickled bode peppers
export function draw(o) {
  o.r(7, 1, 10, 4, C.Brl); o.r(7, 1, 10, 1, C.Crd); o.r(15, 2, 2, 3, C.Br); o.r(6, 5, 12, 1, C.W); o.r(6, 6, 12, 1, C.Glass);
  o.r(4, 7, 16, 15, C.Glass); o.r(5, 22, 14, 1, C.Tl);
  const dot = (x, y, [c, l, d]) => { o.r(x + 1, y, 2, 4, c); o.r(x, y + 1, 4, 2, c); o.p(x + 1, y + 1, l); o.p(x + 2, y + 3, d); o.p(x + 3, y + 2, d); };
  const K = [[C.R, C.Rl, C.Rd], [C.A, C.Al, C.Ad], [C.Gr, C.Grl, C.Grd]];
  [[5, 9, 1], [9, 10, 0], [13, 9, 1], [16, 11, 0], [5, 13, 0], [9, 14, 1], [13, 13, 2], [5, 17, 2], [9, 18, 0], [13, 17, 1], [16, 16, 0]].forEach(([x, y, k]) => dot(x, y, K[k]));
  o.r(4, 8, 1, 12, C.W); o.r(19, 8, 1, 13, C.Tl);
}
