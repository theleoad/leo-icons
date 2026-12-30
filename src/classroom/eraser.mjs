import { C } from '../kit.mjs';
// A two-colored rubber eraser
export function draw(o) {
  o.poly([[2, 13], [13, 3], [22, 8], [11, 18]], C.Rl);
  o.poly([[2, 13], [11, 18], [11, 22], [2, 17]], C.R); o.poly([[11, 18], [22, 8], [22, 12], [11, 22]], C.Rd);
  o.poly([[8.5, 7], [13, 3], [22, 8], [17.5, 12]], C.Nl); o.poly([[17.5, 12], [22, 8], [22, 12], [17.5, 16]], C.N);
  o.l(8, 8, 16, 12, C.W); o.l(9, 7, 17, 11, C.W); o.r(16, 12, 1, 5, C.G); o.r(17, 12, 1, 4, C.G); o.l(4, 12, 7, 9, '#FBC4B4');
}
export function after(o) { for (const [x, y] of [[3, 21], [5, 22], [1, 20], [7, 23], [17, 21], [19, 20]]) if (!o.g[y][x]) o.p(x, y, C.R); }
