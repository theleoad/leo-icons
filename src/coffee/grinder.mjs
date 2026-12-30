import { C } from '../kit.mjs';
// A wooden box grinder with its crank
export function draw(o) {
  o.r(4, 13, 16, 8, C.Br); o.r(4, 13, 2, 8, C.Brl); o.r(18, 13, 2, 8, C.Brd); o.r(3, 21, 18, 2 - 1, C.Brd);
  o.r(8, 15, 8, 5, C.Brl); o.r(8, 19, 8, 1, C.Brd); o.r(11, 16, 2, 2, C.A);
  o.r(5, 12, 14, 1, C.Gd); o.poly([[7, 7], [17, 7], [19, 12], [5, 12]], C.Gm); o.poly([[8, 7], [11, 7], [10, 12], [6, 12]], C.G); o.r(15, 9, 2, 3, C.Gd);
  o.r(11, 4, 2, 3, C.Gd); o.r(11, 3, 8, 2, C.Gm); o.r(11, 3, 6, 1, C.G); o.r(19, 1, 3, 4, C.R); o.r(21, 1, 1, 4, C.Rd); o.p(19, 1, C.Rl);
}
