import { C } from '../kit.mjs';
// A pawn
export function draw(o) {
  o.poly([[9, 10], [15, 10], [18, 18], [6, 18]], C.Cr); o.poly([[13, 10], [15, 10], [18, 18], [14, 18]], C.Crd);
  o.d(12, 6, 5, C.Crd); o.d(11.4, 5.6, 4.2, C.Cr); o.r(9, 3, 2, 2, C.W);
  o.r(7, 10, 10, 2, C.Crd); o.r(7, 10, 6, 1, C.Cr); o.r(7, 12, 10, 1, C.Brl);
  o.r(5, 18, 14, 2, C.Crd); o.r(5, 18, 8, 1, C.W); o.r(3, 20, 18, 3, C.Cr); o.r(15, 20, 6, 3, C.Crd); o.r(3, 22, 18, 1, C.Brl);
}
