import { C } from '../kit.mjs';
// A mahjong tile, the red dragon
export function draw(o) {
  o.poly([[5, 4], [8, 1], [22, 1], [22, 19], [19, 22], [5, 22]], C.Grd); o.poly([[5, 4], [8, 1], [22, 1], [19, 4]], C.Gr); o.r(8, 1, 13, 1, C.Grl);
  o.r(2, 4, 16, 19, C.Cr); o.r(2, 4, 16, 1, C.W); o.r(2, 4, 1, 19, C.W); o.r(17, 5, 1, 18, C.Crd); o.r(2, 22, 16, 1, C.Crd);
  o.r(18, 4, 1, 18, C.Crd);
  o.r(9, 6, 2, 15, C.R); o.r(5, 9, 10, 1, C.R); o.r(5, 14, 10, 1, C.R); o.r(5, 9, 1, 6, C.R); o.r(14, 9, 1, 6, C.R); o.r(6, 9, 1, 1, C.R);
}
