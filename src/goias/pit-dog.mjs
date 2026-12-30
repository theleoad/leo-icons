import { C } from '../kit.mjs';
// The pit dog sandwich from Goiania, with everything in it
export function draw(o) {
  o.r(4, 3, 16, 5, C.Ad); o.r(6, 1, 12, 2, C.A); o.r(5, 2, 14, 2, C.A); o.r(3, 5, 18, 3, C.Ad); o.r(4, 4, 14, 2, C.A); o.r(6, 2, 6, 1, C.Al); for (const [x, y] of [[8, 3], [12, 2], [15, 4], [10, 5], [6, 5]]) o.p(x, y, C.Cr);
  o.r(2, 8, 20, 2, C.Gr); for (let x = 2; x < 22; x += 3) { o.p(x, 9, C.Grd); o.p(x + 1, 8, C.Grl); }
  o.r(3, 10, 18, 1, C.R); o.r(4, 11, 16, 2, C.W); o.r(10, 11, 5, 2, C.A); o.r(2, 13, 20, 3, C.Br); o.r(2, 13, 20, 1, C.Brl); o.r(3, 16, 18, 1, C.Al);
  o.r(3, 17, 18, 2, C.Al); for (let x = 4; x < 20; x += 3) o.r(x, 17, 2, 2, C.A);
  o.r(3, 19, 18, 3, C.A); o.r(4, 22, 16, 1, C.Ad); o.r(3, 21, 18, 1, C.Ad);
}
