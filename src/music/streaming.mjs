import { C } from '../kit.mjs';
// A phone playing from the cloud: cover, progress bar and controls
export function draw(o) {
  o.r(5, 1, 12, 22, C.Il); o.r(5, 1, 1, 22, C.Gd); o.r(6, 3, 10, 18, C.N); o.r(9, 2, 4, 1, C.I);
  o.r(7, 4, 8, 8, C.A); o.r(7, 4, 8, 3, C.Al); o.poly([[7, 12], [7, 10], [10, 8], [13, 10], [15, 9], [15, 12]], C.R); o.r(12, 5, 2, 2, C.W); // cover
  o.r(7, 13, 6, 1, C.W); o.r(7, 15, 8, 1, C.Nl); o.r(7, 15, 5, 1, C.Tl);
  o.r(10, 16, 1, 5, C.W); o.r(11, 17, 1, 3, C.W); o.p(12, 18, C.W); o.p(8, 18, C.G); o.p(14, 18, C.G);
}
export function after(o) {
  for (const [x, y] of [[19, 8], [20, 9], [20, 10], [20, 11], [20, 12], [19, 13], [21, 5], [22, 6], [23, 7], [23, 8], [23, 9], [23, 10], [23, 11], [23, 12], [23, 13], [23, 14], [22, 15], [21, 16]]) o.p(x, y, C.T);
}
