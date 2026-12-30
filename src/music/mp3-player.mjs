import { C } from '../kit.mjs';
// A pocket music player from the 2000s
export function draw(o) {
  o.r(6, 1, 12, 22, C.R); o.r(5, 2, 14, 20, C.R); o.r(5, 2, 2, 20, C.Rl); o.r(17, 2, 2, 20, C.Rd); o.r(6, 22, 12, 1, C.Rd);
  o.r(7, 3, 10, 8, C.Nd); o.r(8, 4, 8, 6, C.Glass); o.r(8, 4, 8, 1, C.T); o.r(9, 6, 5, 1, C.N); o.r(9, 8, 3, 1, C.Nl); o.p(14, 8, C.R);
  o.d(12, 16.5, 4.7, C.W); o.d(12.4, 17, 4.2, C.G); o.d(11.8, 16.2, 4, C.W); o.d(12, 16.5, 1.7, C.Rd);
  o.r(12, 13, 1, 1, C.Gd); o.r(8, 16, 1, 1, C.Gd); o.r(15, 16, 1, 1, C.Gd); o.r(12, 19, 1, 1, C.Gd);
}
