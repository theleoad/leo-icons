import { C } from '../src/kit.mjs';
// Rice with pequi, straight from the iron pot
export function draw(o) {
  o.d(12, 9, 9, '#FFF0C4', 5.5); o.d(11, 8, 7.5, C.W, 4.2);
  for (const [x, y] of [[6, 7], [11, 5], [15, 8], [9, 9]]) { o.r(x, y, 4, 3, C.A); o.r(x, y, 2, 1, C.Al); o.r(x, y + 2, 4, 1, C.Ad); }
  for (const [x, y] of [[9, 4], [14, 5], [5, 10], [18, 8], [14, 11]]) o.p(x, y, C.Gr);
  o.r(3, 11, 18, 8, C.Il); o.r(4, 19, 16, 2, C.Il); o.r(6, 21, 12, 1, C.I); o.r(2, 11, 20, 2, C.Gd); o.r(2, 11, 20, 1, C.Gm); o.r(4, 13, 2, 6, C.Gd); o.r(18, 13, 3, 6, C.I); o.r(1, 13, 2, 3, C.Gd); o.r(21, 13, 2, 3, C.Gd); 
}
