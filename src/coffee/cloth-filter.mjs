import { C } from '../kit.mjs';
// The Brazilian cloth filter: a hoop with a handle and a stained bag
export function draw(o) {
  o.poly([[2, 6], [15, 6], [10, 20], [7, 20]], C.Cr); o.poly([[11, 6], [15, 6], [10, 20], [9, 20]], C.Crd);
  o.poly([[4, 13], [13, 13], [10, 20], [7, 20]], C.Br); o.poly([[10, 13], [13, 13], [10, 20], [9, 20]], C.Brd);
  o.p(5, 12, C.Br); o.p(8, 12, C.Br); o.p(11, 12, C.Brd);
  o.r(1, 4, 15, 2, C.Gm); o.r(2, 4, 9, 1, C.G); o.r(16, 4, 7, 2, C.Br); o.r(16, 4, 7, 1, C.Brl);
  o.p(8, 22, C.Br);
}
