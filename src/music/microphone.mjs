import { C } from '../kit.mjs';
// A vintage stage microphone
export function draw(o) {
  o.r(8, 1, 8, 1, C.Gm); o.r(7, 2, 10, 14, C.Gm); o.r(8, 16, 8, 1, C.Gd); o.r(7, 2, 2, 13, C.G); o.r(15, 2, 2, 14, C.Gd); o.r(8, 1, 4, 1, C.G);
  for (const x of [9, 11, 13]) { o.r(x, 3, 1, 5, C.I); o.r(x, 11, 1, 4, C.I); } o.r(10, 3, 1, 5, C.W); o.r(10, 11, 1, 4, C.W);
  o.r(6, 8, 12, 3, C.R); o.r(6, 8, 12, 1, C.Rl); o.r(16, 9, 2, 2, C.Rd); o.r(9, 9, 5, 1, C.W);
  o.r(11, 17, 2, 4, C.Gd); o.r(11, 17, 1, 4, C.Gm);
  o.r(6, 21, 12, 2, C.Il); o.r(6, 21, 12, 1, C.Gd);
}
