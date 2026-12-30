import { C } from '../kit.mjs';
// A globe on its stand
export function draw(o) {
  for (let a = -70; a <= 110; a += 3) { const t = a * Math.PI / 180; o.r(Math.round(11 + 10.2 * Math.cos(t) - .5), Math.round(10.5 + 9.6 * Math.sin(t) - .5), 2, 1, C.Ad); }
  o.d(11, 10, 8.2, C.Nl); o.d(10, 9, 6.6, C.T); o.d(11, 10, 8.2, C.Nl); o.d(10.2, 9.2, 7, '#5C86BE');
  o.poly([[5, 5], [9, 3], [12, 4], [11, 7], [8, 8], [9, 10], [6, 9]], C.Gr); o.poly([[8, 10], [12, 11], [12, 14], [10, 17], [8, 13]], C.Gr); o.poly([[14, 6], [18, 6], [19, 11], [16, 13], [14, 10]], C.Gr);
  o.r(6, 5, 4, 1, C.Grl); o.r(9, 11, 2, 1, C.Grl); o.r(15, 7, 2, 1, C.Grl); o.r(5, 7, 1, 2, C.W);
  o.r(10, 19, 3, 2, C.Ad); o.r(5, 21, 13, 2, C.Br); o.r(5, 21, 13, 1, C.Brl);
}
