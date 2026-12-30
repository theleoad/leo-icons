import { C } from '../kit.mjs';
// A small robot saying hello
export function draw(o) {
  o.r(11, 1, 2, 1, C.A); o.r(11, 2, 2, 2, C.Td);
  o.r(4, 4, 16, 10, C.T); o.r(4, 4, 16, 1, C.Tl); o.r(4, 4, 1, 10, C.Tl); o.r(18, 5, 2, 9, C.Td); o.r(2, 7, 2, 4, C.Td); o.r(20, 7, 2, 4, C.Td);
  o.r(6, 6, 11, 6, C.Nd); o.r(8, 7, 2, 3, C.Al); o.r(13, 7, 2, 3, C.Al); o.r(10, 10, 3, 1, C.W);
  o.r(6, 15, 12, 6, C.T); o.r(16, 15, 2, 6, C.Td); o.r(6, 15, 1, 6, C.Tl); o.r(10, 14, 4, 1, C.Td); o.r(9, 17, 2, 2, C.R); o.r(13, 17, 2, 2, C.A);
  o.r(3, 15, 2, 5, C.T); o.r(20, 12, 2, 5, C.T); o.r(18, 16, 3, 2, C.T); o.r(7, 21, 4, 2, C.Td); o.r(13, 21, 4, 2, C.Td);
}
