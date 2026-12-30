import { C } from '../kit.mjs';
// A cappuccino from above, with a heart poured in the foam
export function draw(o) {
  o.d(12, 12, 11, C.T); o.d(12.6, 12.6, 10.2, C.Td); o.d(11.6, 11.6, 10, C.T); o.l(3, 8, 6, 4, C.Tl); o.l(4, 8, 7, 4, C.Tl);
  o.r(17, 11, 5, 3, C.W); o.r(17, 13, 5, 1, C.G);
  o.d(11.5, 12, 8, C.G); o.d(11.2, 11.7, 7.6, C.W); o.d(11.5, 12, 6.3, C.Br); o.d(11.5, 12.3, 5.8, C.Brl);
  o.m(['.cc.cc.', 'ccccccc', 'ccccccd', '.ccccd.', '..ccd..', '...d...'], 8, 9, { c: C.Cr, d: C.Crd });
}
