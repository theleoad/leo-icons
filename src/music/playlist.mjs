import { C } from '../kit.mjs';
// A playlist, with the song that is playing now
export function draw(o) {
  o.r(3, 1, 18, 22, C.N); o.r(2, 2, 20, 20, C.N); o.r(2, 2, 1, 20, C.Nl); o.r(3, 1, 18, 1, C.Nl); o.r(21, 3, 1, 19, C.Nd); o.r(3, 22, 18, 1, C.Nd);
  o.r(4, 9, 16, 6, C.T);
  for (const [y, c, l, w] of [[4, C.A, C.Al, 8], [10, C.R, C.Rl, 6], [16, C.Gr, C.Grl, 7]]) { o.r(5, y, 4, 4, c); o.r(5, y, 2, 2, l); o.r(11, y, w, 1, C.W); o.r(11, y + 2, w - 3, 1, y === 10 ? C.Tl : C.Gm); }
  o.r(18, 10, 1, 4, C.W); o.r(16, 12, 1, 2, C.W);
}
