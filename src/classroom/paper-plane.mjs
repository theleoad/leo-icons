import { C } from '../kit.mjs';
// A paper plane crossing the classroom
export function draw(o) {
  o.poly([[1.5, 11], [23, 2], [10, 15]], C.W); o.poly([[23, 2], [12, 16], [18, 21]], C.G); o.poly([[23, 2], [8.5, 14], [9, 22], [13, 16.5]], C.Gm);
  o.l(2, 11, 8, 14, C.G);
}
export function after(o) { for (const [x, y] of [[6, 18], [5, 19], [3, 21], [2, 22], [4, 15], [3, 16], [1, 18]]) if (!o.g[y][x]) o.p(x, y, C.T); }
