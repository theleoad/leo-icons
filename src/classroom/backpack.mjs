import { C } from '../kit.mjs';
// A school backpack
export function draw(o) {
  o.r(9, 1, 6, 1, C.Rd); o.r(8, 2, 2, 3, C.Rd); o.r(14, 2, 2, 3, C.Rd); // handle
  o.r(2, 12, 3, 8, C.Td); o.r(19, 12, 3, 8, C.Td); o.r(2, 12, 3, 1, C.T); o.r(19, 12, 3, 1, C.T); // side pockets
  o.r(5, 5, 14, 17, C.R); o.r(6, 4, 12, 1, C.R); o.r(4, 7, 16, 14, C.R); o.r(17, 5, 2, 17, C.Rd); o.r(19, 7, 1, 14, C.Rd); o.r(4, 8, 1, 12, C.Rl); o.r(6, 4, 9, 1, C.Rl); o.r(5, 5, 1, 3, C.Rl);
  o.r(6, 9, 12, 1, C.Rd); o.r(15, 9, 1, 3, C.A); // zip
  o.r(6, 13, 12, 8, C.T); o.r(6, 13, 12, 2, C.Tl); o.r(17, 15, 1, 6, C.Td); o.r(6, 20, 12, 1, C.Td); o.r(11, 14, 2, 3, C.A); o.p(11, 14, C.Al);
}
