import { C } from '../kit.mjs';
// The ox cart that sings on the road
export function draw(o) {
  for (const x of [8, 12, 16, 20]) { o.r(x, 2, 2, 8, C.Brl); o.r(x + 1, 2, 1, 8, C.Br); } o.r(7, 4, 16, 1, C.Crd);
  o.r(5, 9, 18, 3, C.Brl); o.r(5, 9, 18, 1, C.Crd); o.r(5, 11, 18, 1, C.Br); o.poly([[1, 12], [6, 9], [6, 12], [2, 14]], C.Brl); o.l(1, 13, 5, 11, C.Br);
  o.d(14, 15.5, 7.5, C.I); o.d(14, 15.5, 6.9, C.Gd); o.d(14, 15.5, 5.9, C.Br); o.d(13.6, 15, 5.2, C.Brl); o.r(13, 10, 1, 11, C.Br); o.r(16, 11, 1, 9, C.Br); 
  o.d(10.7, 15.5, 1.5, C.I); o.d(17.7, 15.5, 1.5, C.I); o.r(13, 14, 3, 3, C.Gd); o.p(14, 15, C.I); 
}
