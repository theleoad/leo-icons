import { C } from '../kit.mjs';
// A wood stove with the fire going
export function draw(o) {
  o.r(17, 1, 4, 10, C.Gd); o.r(17, 1, 1, 10, C.Gm); o.r(16, 1, 6, 1, C.Gm);
  o.r(1, 10, 22, 2, C.R); o.r(1, 10, 22, 1, C.Rl); o.r(2, 12, 20, 11, C.Cr); o.r(20, 12, 2, 11, C.Crd); o.r(2, 21, 20, 2, C.R); o.r(2, 22, 20, 1, C.Rd);
  o.r(5, 14, 10, 7, C.I); o.r(6, 13, 8, 1, C.I); o.r(8, 16, 4, 5, C.R); o.r(7, 18, 6, 3, C.R); o.r(9, 15, 1, 1, C.R); o.r(8, 18, 4, 3, C.A); o.r(9, 19, 2, 2, C.Al); o.r(4, 20, 12, 1, C.Br); o.r(13, 19, 5, 1, C.Brl);
  o.r(4, 5, 9, 5, C.Il); o.r(3, 5, 11, 1, C.Gd); o.r(4, 6, 2, 3, C.Gd); o.r(5, 4, 7, 1, C.Gm); o.r(8, 3, 1, 1, C.Gm);
}
export function after(o) { for (const [x, y] of [[6, 1], [7, 0], [10, 1], [11, 0]]) if (!o.g[y][x]) o.p(x, y, C.Gm); }
