import { C } from '../src/kit.mjs';
// A red planet turning green: ice on top, the first forests, a lake and the lights of a few towns
export function draw(o) {
  o.d(12, 12, 10.9, C.Rd); o.d(11.2, 11.2, 9.9, C.R); o.d(9.6, 9.6, 7.6, C.Rl); o.d(10.6, 10.6, 8, C.R);
  for (let y = 1; y < 4; y++) for (let x = 0; x < 24; x++) if (o.g[y][x] && (y < 3 || x % 3)) o.p(x, y, x > 13 ? C.G : C.W); // ice cap
  o.r(4, 7, 3, 2, C.Rd); o.r(4, 9, 3, 1, C.Rl); o.r(17, 6, 2, 1, C.Rd); o.r(7, 20, 3, 1, C.Rd); o.r(18, 18, 2, 1, C.Br);
  o.poly([[3, 13], [7, 11], [11, 13], [12, 17], [8, 19], [4, 17]], C.Gr); o.r(5, 12, 4, 1, C.Grl); o.r(9, 17, 2, 1, C.Grd); o.r(5, 15, 3, 2, C.Nl); o.r(5, 15, 2, 1, C.Tl);
  o.poly([[14, 8], [18, 7], [21, 10], [20, 13], [16, 12]], C.Gr); o.r(15, 8, 3, 1, C.Grl); o.r(18, 12, 2, 1, C.Grd);
  o.r(14, 15, 4, 3, C.Rd); o.r(15, 14, 2, 1, C.Rd); o.r(14, 18, 4, 1, C.Rl); o.r(11, 8, 1, 1, C.Rd); // crater
  o.p(16, 10, C.Al); o.p(7, 13, C.Al); o.p(18, 10, C.Al); // first lights
}
export function after(o) { for (const [x, y] of [[1, 3], [22, 2], [1, 21], [22, 21]]) o.p(x, y, C.Ad); }
