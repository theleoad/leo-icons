import { C } from '../src/kit.mjs';
// A steam locomotive
export function draw(o) {
  o.r(4, 4, 4, 2, C.Il); o.r(5, 6, 2, 3, C.I); o.r(4, 4, 2, 1, C.Gd);
  o.r(2, 9, 13, 7, C.T); o.r(2, 9, 13, 1, C.Tl); o.r(2, 14, 13, 2, C.Td); o.r(1, 10, 1, 5, C.Gd); o.r(9, 7, 3, 2, C.A); o.p(9, 7, C.Al);
  o.r(6, 9, 1, 7, C.A); o.r(12, 9, 1, 7, C.A);
  o.r(14, 3, 9, 2, C.Rd); o.r(14, 3, 9, 1, C.R); o.r(15, 5, 7, 11, C.R); o.r(20, 5, 2, 11, C.Rd); o.r(16, 6, 4, 4, C.Glass); o.r(16, 6, 1, 2, C.W);
  o.r(1, 16, 22, 2, C.Il); o.poly([[1, 17], [4, 17], [4, 21], [1, 21]], C.Gd);
  for (const [x, r] of [[7, 2.6], [12, 2.6], [18.5, 3.2]]) { o.d(x, 19.5 - (r > 3 ? .5 : 0), r, C.I); o.d(x, 19.5 - (r > 3 ? .5 : 0), r - .9, C.A); o.p(Math.floor(x), 19, C.I); }
}
export function after(o) { for (const [x, y, w] of [[8, 2, 3], [9, 1, 3], [12, 3, 2], [7, 3, 2]]) o.r(x, y, w, 1, C.Gm); }
