import { C } from '../kit.mjs';
// An ear of corn
export function draw(o) {
  o.r(8, 2, 8, 17, C.A); o.r(9, 1, 6, 1, C.A);
  for (let y = 2; y < 18; y++) for (let x = 8; x < 16; x++) o.p(x, y, (x + (y >> 1)) % 2 ? (x < 11 ? C.Al : C.A) : (x > 13 ? C.Ad : x < 10 ? C.A : C.Ad));
  for (let y = 3; y < 18; y += 2) for (let x = 8; x < 16; x += 2) { o.r(x, y - 1, 2, 2, x < 10 ? C.Al : C.A); o.p(x + 1, y, C.Ad); }
  o.poly([[2, 5], [7, 9], [11, 16], [12, 23], [8, 22], [4, 16]], C.Gr); o.poly([[22, 5], [17, 9], [13, 16], [12, 23], [16, 22], [20, 16]], C.Grd); o.l(3, 7, 8, 18, C.Grl); o.l(20, 8, 16, 18, C.Gr); o.r(11, 19, 2, 4, C.Grd);
}
