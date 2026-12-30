import { C } from '../kit.mjs';
// An electric grinder: beans in the hopper, a dial, and the grounds in the cup below
export function draw(o) {
  o.r(4, 1, 16, 1, C.Gd); o.r(4, 1, 8, 1, C.Gm);
  o.poly([[5, 2], [19, 2], [16, 10], [8, 10]], C.Glass);
  o.poly([[6, 5], [18, 5], [16, 10], [8, 10]], C.Br);
  for (const [x, y] of [[7, 5], [10, 4], [13, 5], [15, 4], [9, 7], [12, 7], [15, 7], [11, 9], [14, 9]]) { o.r(x, y, 2, 1, C.Br); o.p(x, y, C.Brl); o.p(x + 1, y + 1, C.Brd); }
  o.r(6, 2, 1, 2, C.W);
  o.r(6, 10, 12, 1, C.Gm); o.r(6, 10, 6, 1, C.G);
  o.r(5, 11, 14, 10, C.R); o.r(5, 11, 2, 10, C.Rl); o.r(17, 11, 2, 10, C.Rd);
  o.r(10, 12, 4, 3, C.Al); o.r(10, 14, 4, 1, C.Ad); o.r(12, 12, 1, 2, C.Nd); o.p(8, 13, C.Rd); o.p(15, 13, C.Rd);
  o.r(8, 16, 8, 5, C.I); o.r(9, 17, 6, 4, C.Glass); o.r(9, 19, 6, 2, C.Br); o.r(9, 19, 3, 1, C.Brl); o.r(11, 16, 2, 1, C.Gm);
  o.r(3, 21, 18, 1, C.Gd); o.r(3, 21, 9, 1, C.Gm);
}
