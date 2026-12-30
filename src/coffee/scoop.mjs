import { C } from '../kit.mjs';
// A brass scoop heaped with ground coffee
export function draw(o) {
  o.poly([[12, 11], [20, 2], [23, 4], [15, 14]], C.A); o.l(13, 11, 20, 3, C.Al); o.l(16, 13, 22, 5, C.Ad); o.p(20, 4, C.Brd);
  o.d(9, 11, 6, C.Br, 4.2); for (const [x, y] of [[6, 8], [9, 7], [11, 9], [4, 10], [8, 9]]) o.p(x, y, C.Brl); o.p(10, 8, C.Brd); o.p(7, 10, C.Brd);
  for (let y = 12; y < 22; y++) for (let x = 1; x < 17; x++) if (((x + .5 - 8.5) / 7.6) ** 2 + ((y + .5 - 12) / 9.2) ** 2 <= 1 && y < 21) o.p(x, y, x < 4 ? C.Al : x > 12 || y > 18 ? C.Ad : C.A);
  o.r(1, 12, 15, 1, C.Al); o.r(4, 14, 1, 3, C.Al);
}
