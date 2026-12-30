import { C } from '../kit.mjs';
// An open folder with a sheet inside
export function draw(o) {
  o.r(2, 4, 8, 3, C.Ad); o.r(2, 6, 19, 14, C.Ad); o.r(2, 4, 7, 1, C.A);
  o.r(5, 5, 14, 10, C.W); o.r(18, 6, 1, 9, C.G); o.r(7, 7, 8, 1, C.Gm); o.r(7, 9, 5, 1, C.Gm); o.r(4, 7, 1, 6, C.Ad);
  o.poly([[4, 11], [23, 11], [21, 21], [2, 21]], C.A); o.r(4, 11, 19, 1, C.Al); o.r(2, 20, 19, 1, C.Ad);
}
