import { C } from '../kit.mjs';
// A laptop with code on the screen
export function draw(o) {
  o.r(4, 3, 16, 12, C.Il); o.r(5, 4, 14, 10, C.Nd);
  for (const [x, y, w, c] of [[7, 6, 4, C.T], [7, 8, 7, C.A], [9, 10, 5, C.Rl], [7, 12, 3, C.Tl]]) o.r(x, y, w, 1, c);
  o.poly([[4, 15], [20, 15], [23, 20], [1, 20]], C.Gm); o.r(1, 20, 22, 1, C.Gd);
  for (const [x, y] of [[5, 16], [7, 16], [9, 16], [11, 16], [13, 16], [15, 16], [17, 16], [4, 18], [6, 18], [17, 18], [19, 18]]) o.p(x, y, C.I);
  o.r(8, 18, 8, 1, C.I);
}
