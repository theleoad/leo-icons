import { C } from '../kit.mjs';
// A key
export function draw(o) {
  o.d(7.5, 7.5, 6.4, C.Ad); o.d(7, 7, 5.8, C.A); o.d(7.5, 7.5, 2.4, null); o.r(3, 4, 2, 3, C.Al); o.r(4, 3, 3, 1, C.Al);
  for (let i = 0; i < 11; i++) { o.r(11 + i, 10 + i, 2, 2, C.A); o.p(10 + i, 12 + i > 22 ? 22 : 11 + i, C.Ad); }
  o.r(14, 17, 2, 2, C.Ad); o.r(13, 18, 2, 2, C.A); o.r(17, 20, 2, 2, C.Ad); o.r(16, 21, 2, 2, C.A);
}
