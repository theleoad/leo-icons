import { C } from '../kit.mjs';
// A sealed coffee pouch: crimped top, valve and a bean on the label
export function draw(o) {
  o.poly([[4, 2], [20, 2], [19, 8], [21, 23], [3, 23], [5, 8]], C.T);
  o.poly([[4, 2], [6, 2], [7, 8], [5, 23], [3, 23], [5, 8]], C.Tl); o.poly([[18, 2], [20, 2], [19, 8], [21, 23], [18, 23], [17, 8]], C.Td);
  for (let x = 4; x < 20; x += 2) o.p(x, 1, x < 6 ? C.Tl : x > 17 ? C.Td : C.T); // pinking-shear edge
  o.r(5, 4, 14, 1, C.Td); o.r(11, 6, 2, 2, C.G); o.p(12, 7, C.Gm);
  o.r(6, 10, 12, 9, C.Cr); o.r(6, 10, 12, 1, C.W); o.r(16, 11, 2, 8, C.Crd); o.r(6, 18, 12, 1, C.R);
  o.m(['..bb.', '.bbab', 'bbabb', 'babb.', '.bb..'], 9, 12, { a: C.Cr, b: C.Br });
  o.l(6, 21, 17, 21, C.Td);
}
