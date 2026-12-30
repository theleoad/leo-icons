import { C } from '../kit.mjs';
// Three sticks of chalk in their box
export function draw(o) {
  for (const [x, y, c, l, d] of [[4, 3, C.W, C.W, C.G], [10, 1, C.Al, '#FFF0C4', C.A], [16, 4, C.Rl, '#FBC4B4', C.R]]) { o.r(x, y, 4, 12, c); o.r(x, y, 1, 12, l); o.r(x + 3, y + 1, 1, 11, d); o.r(x, y, 4, 1, l); }
  o.r(2, 10, 20, 13, C.T); o.r(2, 10, 20, 1, C.Tl); o.r(2, 10, 1, 13, C.Tl); o.r(20, 11, 2, 12, C.Td); o.r(2, 22, 20, 1, C.Td);
  o.r(5, 13, 13, 7, C.Cr); o.r(5, 19, 13, 1, C.Crd); o.m(['.ww..w..w', 'w....w.w.', 'w....ww..', '.ww..w.w.'], 7, 14, {}); o.l(7, 17, 9, 15, C.N); o.l(9, 15, 11, 17, C.N); o.l(11, 17, 13, 15, C.N); o.l(13, 15, 15, 17, C.N);
}
