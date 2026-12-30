import { C } from '../kit.mjs';
// A concert ticket
export function draw(o) {
  o.r(1, 6, 22, 13, C.A); o.r(1, 6, 22, 1, C.Al); o.r(1, 18, 22, 1, C.Ad); o.r(22, 7, 1, 11, C.Ad);
  o.r(1, 11, 2, 3, null); o.r(21, 11, 2, 3, null); o.p(3, 12, null); o.p(20, 12, null);
  for (let y = 7; y < 18; y += 2) o.p(16, y, C.Br);
  o.r(8, 8, 1, 7, C.N); o.r(12, 8, 1, 6, C.N); o.r(8, 8, 5, 2, C.N); o.r(6, 14, 3, 2, C.N); o.r(10, 13, 3, 2, C.N);
  o.r(18, 8, 2, 1, C.R); o.r(18, 10, 2, 1, C.R); o.r(18, 14, 2, 1, C.R); o.r(18, 16, 2, 1, C.R);
}
