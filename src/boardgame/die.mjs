import { C } from '../kit.mjs';
// A six-sided die
export function draw(o) {
  o.poly([[12, 1], [22, 6], [12, 11], [2, 6]], C.W); o.poly([[2, 6], [12, 11], [12, 23], [2, 17]], C.G); o.poly([[22, 6], [12, 11], [12, 23], [22, 17]], C.Gm);
  o.r(11, 5, 3, 2, C.R);
  for (const [x, y] of [[4, 10], [8, 16], [14, 13], [18, 11], [14, 18], [18, 16]]) o.r(x, y, 2, 2, C.I);
}
