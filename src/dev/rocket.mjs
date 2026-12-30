import { C } from '../kit.mjs';
// Deploy day
export function draw(o) {
  const HALF = [1, 2, 3, 3, 4, 4, 5, 5, 5, 5, 5, 5, 5, 4, 4];
  o.poly([[7, 10], [2, 15], [2, 20], [8, 17]], C.R); o.poly([[17, 10], [22, 15], [22, 20], [16, 17]], C.Rd); o.l(2, 15, 6, 11, C.Rl);
  HALF.forEach((h, i) => { o.r(12 - h, 1 + i, h * 2, 1, C.W); o.r(12 + h - Math.min(2, h), 1 + i, Math.min(2, h), 1, C.G); if (i < 4) { o.r(12 - h, 1 + i, h * 2, 1, C.R); o.r(12 + h - 1, 1 + i, 1, 1, C.Rd); o.p(12 - h, 1 + i, C.Rl); } });
  o.r(10, 7, 4, 4, C.Gd); o.r(9, 8, 6, 2, C.Gd); o.r(10, 8, 4, 2, C.Tl); o.r(11, 7, 2, 4, C.Tl); o.p(10, 8, C.W);
  o.r(8, 13, 8, 1, C.R); o.r(8, 16, 8, 1, C.Gd); o.r(11, 12, 2, 5, C.Rd);
  o.r(9, 17, 6, 2, C.A); o.r(10, 19, 4, 2, C.A); o.r(11, 21, 2, 2, C.Ad); o.r(11, 17, 2, 3, C.Al);
}
