import { C } from '../kit.mjs';
// The masked rider of the Cavalhadas: an ox head covered with paper flowers
export function draw(o) {
  o.poly([[1, 1], [3, 1], [4, 6], [8, 8], [7, 11], [2, 9]], C.Cr); o.poly([[23, 1], [21, 1], [20, 6], [16, 8], [17, 11], [22, 9]], C.Crd); o.r(1, 1, 2, 2, C.Gd); o.r(21, 1, 2, 2, C.Gd);
  o.poly([[2, 11], [7, 10], [7, 14]], C.Br); o.poly([[22, 11], [17, 10], [17, 14]], C.Brd);
  o.poly([[6, 8], [18, 8], [18, 14], [16, 20], [8, 20], [6, 14]], C.Brl); o.poly([[15, 8], [18, 8], [18, 14], [16, 20], [14, 20]], C.Br); o.r(11, 11, 2, 6, C.W);
  o.r(7, 12, 3, 3, C.W); o.r(14, 12, 3, 3, C.W); o.r(8, 13, 2, 2, C.I); o.r(14, 13, 2, 2, C.I);
  o.r(7, 17, 10, 5, C.Rl); o.r(8, 22, 8, 1, C.R); o.r(9, 18, 2, 2, C.Rd); o.r(13, 18, 2, 2, C.Rd); o.r(9, 21, 6, 1, C.Rd);
  const flower = (x, y, c, m) => { o.r(x, y - 1, 2, 4, c); o.r(x - 1, y, 4, 2, c); o.r(x, y, 2, 2, m); };
  flower(7, 7, C.A, C.R); flower(15, 7, C.Nl, C.Al); flower(9, 3, C.V, C.Al); flower(14, 3, C.Gr, C.W); flower(11, 6, C.R, C.Al);
}
