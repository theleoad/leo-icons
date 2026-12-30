import { C } from '../kit.mjs';
// A magnifying glass
export function draw(o) {
  for (let i = 0; i < 7; i++) { o.r(14 + i, 15 + i, 3, 2, C.Br); o.r(15 + i, 14 + i, 2, 2, C.Brl); }
  o.d(9.5, 9.5, 8.5, C.N); o.d(9, 9, 7.6, C.Nl); o.d(9.5, 9.5, 6, C.Glass); o.r(6, 6, 4, 1, C.W); o.r(5, 7, 2, 4, C.W); o.r(12, 12, 1, 2, C.Tl); o.r(13, 10, 1, 2, C.Tl);
}
