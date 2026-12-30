import { C } from '../kit.mjs';
// An apple for the teacher
const HALF = [4, 7, 8, 9, 9, 9, 9, 9, 8, 8, 7, 7, 6, 5, 4]; // half width of each row, from the shoulders down
export function draw(o) {
  HALF.forEach((w, i) => { const y = 8 + i; o.r(12 - w, y, w * 2, 1, C.R); o.r(12 + w - (i > 8 ? 3 : 2), y, i > 8 ? 3 : 2, 1, C.Rd); });
  o.r(11, 8, 2, 1, null); o.r(10, 9, 4, 1, C.Rd); o.r(11, 22, 2, 1, null);
  o.r(5, 10, 2, 5, C.Rl); o.r(6, 9, 2, 1, C.Rl); o.r(5, 11, 1, 2, C.W);
  o.r(11, 3, 2, 7, C.Br); o.r(11, 3, 1, 5, C.Brl); o.poly([[13, 6], [15, 2], [21, 1.5], [18, 6]], C.Gr); o.l(14, 5, 18, 2, C.Grl);
}
