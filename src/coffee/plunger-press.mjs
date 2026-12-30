import { C } from '../kit.mjs';
// A plunger press: tube going down the chamber, wide flange, black filter cap and the last drop
export function draw(o) {
  o.r(6, 1, 12, 2, C.Gm); o.r(6, 1, 6, 1, C.G); o.r(16, 2, 2, 1, C.Gd); // plunger
  o.r(8, 3, 8, 5, C.Gm); o.r(8, 3, 2, 5, C.G); o.r(14, 3, 2, 5, C.Gd);
  o.r(5, 7, 14, 1, C.Gd); o.r(5, 7, 7, 1, C.Gm); // chamber, see-through
  o.r(6, 8, 12, 10, C.Glass); o.r(8, 8, 8, 2, C.Gm); o.r(8, 8, 2, 2, C.G); o.r(14, 8, 2, 2, C.Gd);
  o.r(6, 10, 12, 2, C.Il); o.r(6, 12, 12, 6, C.Br); o.r(6, 12, 12, 1, C.Brl); o.r(16, 13, 2, 5, C.Brd);
  for (const y of [13, 15, 17]) o.r(8, y, 2, 1, C.Al); // the numbers on the side
  o.r(3, 18, 18, 1, C.Gm); o.r(3, 18, 9, 1, C.G); o.r(6, 19, 12, 2, C.Il); for (const x of [8, 11, 14]) o.r(x, 19, 1, 2, C.Gd);
  o.r(11, 22, 2, 1, C.Br);
}
