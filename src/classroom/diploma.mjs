import { C } from '../kit.mjs';
// A rolled diploma with its ribbon
export function draw(o) {
  o.r(2, 7, 20, 9, C.Cr); o.r(2, 7, 20, 1, C.W); o.r(2, 14, 20, 2, C.Crd); 
  o.r(1, 6, 3, 11, C.Crd); o.r(1, 6, 3, 1, C.Cr); o.r(2, 9, 1, 5, C.Brl); o.r(20, 6, 3, 11, C.Crd); o.r(20, 6, 3, 1, C.Cr); o.r(21, 9, 1, 5, C.Brl);
  o.r(10, 7, 4, 9, C.R); o.r(10, 7, 1, 9, C.Rl); o.r(13, 7, 1, 9, C.Rd);
  o.m(['.rrrr', '.rrrr', 'rrrr.', 'rrrr.', 'rrrr.', 'r..r.'], 7, 15, { r: C.R }); o.m(['dddd.', 'dddd.', '.dddd', '.dddd', '.dddd', '.d..d'], 12, 15, { d: C.Rd });
  o.d(12, 12, 3.9, C.Ad); o.d(11.6, 11.6, 3.3, C.A); o.r(11, 11, 2, 2, C.Al);
}
