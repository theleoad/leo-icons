import { C } from '../kit.mjs';
// A school desk with its chair
export function draw(o) {
  o.r(17, 3, 5, 6, C.T); o.r(17, 3, 5, 1, C.Tl); o.r(21, 4, 1, 5, C.Td); o.r(19, 9, 2, 5, C.Gd);
  o.r(13, 14, 9, 2, C.T); o.r(13, 14, 9, 1, C.Tl); o.r(14, 16, 2, 7, C.Gm); o.r(20, 16, 2, 7, C.Gd);
  o.r(1, 9, 15, 3, C.Brl); o.r(1, 9, 15, 1, C.Crd); o.r(1, 11, 15, 1, C.Br); o.r(2, 12, 12, 3, C.Br); o.r(2, 14, 12, 1, C.Brd); o.r(2, 15, 2, 8, C.Gm); o.r(10, 15, 2, 8, C.Gd); 
  o.r(3, 6, 7, 3, C.R); o.r(3, 6, 7, 1, C.Rl); o.r(4, 8, 6, 1, C.Cr); o.r(11, 8, 4, 1, C.A);
}
