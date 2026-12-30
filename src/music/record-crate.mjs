import { C } from '../kit.mjs';
// A crate full of records to dig through
export function draw(o) {
  const covers = [[3, 5, C.T, C.Tl], [6, 3, C.A, C.Al], [9, 6, C.Cr, C.W], [11, 2, C.R, C.Rl], [14, 5, C.V, C.Gm], [17, 4, C.Gr, C.Grl]];
  for (const [x, y, c, l] of covers) { o.r(x, y, 4, 9, c); o.r(x, y, 1, 9, l); o.r(x, y, 4, 1, l); o.r(x + 3, y + 1, 1, 9, C.I); }
  o.r(1, 11, 22, 11, C.Brd); for (const y of [11, 15, 19]) { o.r(1, y, 22, 3, C.Brl); o.r(1, y + 2, 22, 1, C.Br); }
  o.r(1, 11, 2, 11, C.Br); o.r(21, 11, 2, 11, C.Br); o.r(8, 15, 8, 2, C.Brd); for (const y of [12, 16, 20]) { o.p(1, y, C.Crd); o.p(22, y, C.Crd); }
}
