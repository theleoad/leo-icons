import { C } from '../kit.mjs';
// A small espresso cup on its saucer
export function draw(o) {
  o.poly([[4, 9], [17, 9], [16, 16], [13, 19], [8, 19], [5, 16]], C.W); o.poly([[14, 9], [17, 9], [16, 16], [13, 19], [11, 19], [13, 16]], C.G);
  o.r(4, 8, 13, 2, C.Br); o.r(5, 8, 8, 1, C.Brl); o.r(5, 12, 12, 1, C.R); o.r(14, 12, 3, 1, C.Rd);
  o.r(17, 10, 3, 1, C.W); o.r(20, 11, 1, 3, C.W); o.r(16, 14, 4, 1, C.G);
  o.r(2, 19, 18, 2, C.W); o.r(2, 19, 18, 1, C.G); o.r(5, 21, 12, 1, C.Gm); o.r(2, 20, 2, 1, C.W); o.r(16, 20, 4, 1, C.G);
}
export function after(o) {
  for (const x of [8, 12]) for (const [dx, y] of [[0, 5], [0, 4], [1, 3], [1, 2], [0, 1]]) o.p(x + dx, y, C.Gm);
}
