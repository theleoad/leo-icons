import { C } from '../kit.mjs';
// The milk can waiting at the farm gate
export function draw(o) {
  o.r(8, 1, 8, 1, C.G); o.r(7, 2, 10, 2, C.Gm); o.r(7, 2, 3, 2, C.G); o.r(15, 2, 2, 2, C.Gd);
  o.r(8, 4, 8, 3, C.Gm); o.r(8, 4, 2, 3, C.G); o.r(14, 4, 2, 3, C.Gd); o.r(8, 4, 8, 1, C.Gd);
  o.poly([[8, 7], [16, 7], [20, 11], [4, 11]], C.Gm); o.poly([[8, 7], [11, 7], [8, 11], [4, 11]], C.G); o.poly([[14, 7], [16, 7], [20, 11], [17, 11]], C.Gd);
  o.r(4, 11, 16, 11, C.Gm); o.r(4, 11, 4, 11, C.G); o.r(5, 11, 1, 10, C.W); o.r(17, 11, 3, 11, C.Gd); o.r(5, 22, 14, 1, C.Gd);
  o.r(4, 12, 16, 1, C.Gd); o.r(4, 19, 16, 1, C.Gd);
  o.r(2, 7, 2, 1, C.Gd); o.r(1, 8, 2, 4, C.Gd); o.r(2, 12, 2, 1, C.Gd); o.r(3, 6, 3, 1, C.Gd); o.r(20, 7, 2, 1, C.Gd); o.r(21, 8, 2, 4, C.Gd); o.r(20, 12, 2, 1, C.Gd); o.r(18, 6, 3, 1, C.Gd);
}
