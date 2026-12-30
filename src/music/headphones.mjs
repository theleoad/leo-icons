import { C } from '../kit.mjs';
// Closed headphones
export function draw(o) {
  o.d(12, 12, 9.5, C.T, 9); o.d(12, 13, 7, null); o.r(0, 13, 24, 11, null); // band
  o.r(2, 11, 3, 3, C.T); o.r(19, 11, 3, 3, C.T); o.r(8, 3, 5, 1, C.Tl);
  o.r(2, 13, 5, 8, C.T); o.r(17, 13, 5, 8, C.T); o.r(2, 13, 1, 8, C.Tl); o.r(17, 13, 1, 8, C.Tl); o.r(5, 13, 2, 8, C.Td); o.r(20, 13, 2, 8, C.Td);
  o.r(7, 14, 1, 6, C.Il); o.r(16, 14, 1, 6, C.Il);
}
