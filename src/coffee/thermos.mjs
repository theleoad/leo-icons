import { C } from '../kit.mjs';
// The thermos that never leaves the kitchen table
export function draw(o) {
  o.r(6, 1, 9, 5, C.G); o.r(6, 1, 2, 5, C.W); o.r(13, 1, 2, 5, C.Gm); o.r(6, 4, 9, 1, C.Gm);
  o.r(7, 6, 7, 1, C.Gd); o.poly([[6, 7], [15, 7], [17, 9], [17, 23], [4, 23], [4, 9]], C.Gr);
  o.r(4, 9, 2, 13, C.Grl); o.poly([[13, 7], [15, 7], [17, 9], [17, 23], [14, 23], [14, 9]], C.Grd);
  o.r(4, 13, 13, 5, C.Cr); o.r(14, 13, 3, 5, C.Crd); o.r(4, 15, 13, 1, C.R); o.r(14, 15, 3, 1, C.Rd);
  o.r(17, 9, 3, 2, C.Gm); o.r(20, 10, 2, 9, C.Gm); o.r(21, 11, 1, 8, C.Gd); o.r(17, 18, 4, 2, C.Gd); o.r(4, 22, 13, 1, C.Gd);
}
