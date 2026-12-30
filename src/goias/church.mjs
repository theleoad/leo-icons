import { C } from '../kit.mjs';
// The mother church of Pirenopolis, with its two towers
export function draw(o) {
  o.r(8, 10, 8, 12, C.W); o.poly([[12, 5], [16, 10], [8, 10]], C.W); o.l(8, 9, 11, 5, C.Rd); o.l(15, 9, 12, 5, C.Rd); o.r(8, 11, 8, 1, C.Crd); o.r(11, 8, 2, 2, C.Nl);
  for (const x of [1, 16]) {
    o.r(x, 7, 7, 15, C.W); o.r(x + 6, 7, 1, 15, C.G); o.poly([[x + 3.5, 2.5], [x + 7, 6], [x, 6]], C.R); o.r(x, 6, 7, 1, C.Rd); o.r(x + 2, 4, 2, 1, C.Rl); o.r(x + 3, 2, 1, 2, C.Rd);
    o.r(x + 2, 9, 3, 4, C.Il); o.r(x + 2, 11, 3, 1, C.A); o.r(x + 3, 10, 1, 2, C.A); o.r(x, 14, 7, 1, C.Crd); o.r(x + 2, 16, 3, 3, C.Nl); o.r(x + 2, 16, 3, 1, C.N);
  }
  o.r(11, 1, 2, 4, C.Ad); o.r(10, 2, 4, 1, C.Ad); o.r(9, 13, 2, 3, C.Nl); o.r(13, 13, 2, 3, C.Nl); o.r(10, 17, 4, 5, C.Br); o.r(12, 17, 1, 5, C.Brd); o.r(10, 17, 4, 1, C.Brl);
  o.r(1, 21, 22, 2, C.Crd); o.r(1, 22, 22, 1, C.Brl);
}
