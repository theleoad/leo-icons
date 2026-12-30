import { C } from '../kit.mjs';
// A paper cup to go, with its lid and sleeve
export function draw(o) {
  o.r(6, 1, 12, 2, C.W); o.r(15, 1, 3, 2, C.G); o.r(8, 1, 2, 1, C.Gd); o.r(4, 3, 16, 3, C.W); o.r(17, 3, 3, 3, C.G); o.r(4, 5, 16, 1, C.Gm);
  o.poly([[5, 6], [19, 6], [17, 23], [7, 23]], C.Cr); o.poly([[16, 6], [19, 6], [17, 23], [14, 23]], C.Crd);
  o.poly([[5, 9], [19, 9], [18, 18], [6, 18]], C.Br); o.poly([[16, 9], [19, 9], [18, 18], [15, 18]], C.Brd); o.poly([[5, 9], [7, 9], [8, 18], [6, 18]], C.Brl);
  o.m(['..bb.', '.bbab', 'bbabb', 'babb.', '.bb..'], 9, 11, { a: C.Br, b: C.Cr });
}
