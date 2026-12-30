import { C } from '../kit.mjs';
// Two notes tied by a beam
export function draw(o) {
  o.poly([[8, 4], [21, 1], [21, 6], [8, 9]], C.T); o.poly([[8, 4], [21, 1], [21, 2.5], [8, 5.5]], C.Tl);
  o.r(8, 6, 2, 13, C.T); o.r(19, 4, 2, 12, C.T); o.r(9, 9, 1, 9, C.Td); o.r(20, 6, 1, 9, C.Td);
  o.d(6, 19, 4.4, C.Td, 3.3); o.d(5.6, 18.6, 3.8, C.T, 2.7); o.r(4, 17, 2, 1, C.Tl); o.p(3, 18, C.Tl);
  o.d(17, 16, 4.4, C.Td, 3.3); o.d(16.6, 15.6, 3.8, C.T, 2.7); o.r(15, 14, 2, 1, C.Tl); o.p(14, 15, C.Tl);
}
