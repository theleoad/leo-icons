import { C } from '../kit.mjs';
// A yellow ipe in full bloom, with petals on the ground
export function draw(o) {
  o.r(11, 11, 2, 10, C.Br); o.r(11, 11, 1, 10, C.Brl); o.r(10, 20, 4, 1, C.Br);
  o.l(11, 16, 6, 11, C.Br); o.l(11, 15, 6, 10, C.Brl); o.l(12, 15, 17, 10, C.Br); o.l(12, 14, 17, 9, C.Br);
  const bloom = (x, y, r) => { o.d(x, y, r, C.Ad, r * .85); o.d(x - .4, y - .6, r - .8, C.A, (r - .8) * .85); o.r(Math.floor(x - r / 2), Math.floor(y - r / 2), 2, 1, C.Al); o.p(Math.floor(x + r / 3), Math.floor(y - r / 4), C.Al); };
  bloom(5, 10, 4); bloom(19, 9.5, 4); bloom(12, 10, 3.2); bloom(7, 5.5, 4.2); bloom(17, 5, 4.2); bloom(12, 4.5, 4);
  o.r(2, 21, 20, 2, C.Gr); o.r(2, 22, 20, 1, C.Grd); for (const x of [4, 7, 9, 15, 18, 20]) o.p(x, 21, C.A);
}
