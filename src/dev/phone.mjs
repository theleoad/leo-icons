import { C } from '../kit.mjs';
// A phone with its apps
export function draw(o) {
  o.r(6, 1, 12, 22, C.Il); o.r(6, 1, 12, 1, C.Gd); o.r(6, 1, 1, 22, C.Gd); o.r(17, 2, 1, 21, C.I); o.r(7, 3, 10, 17, C.Nd); o.r(10, 2, 4, 1, C.I);
  o.r(8, 4, 8, 3, C.T); o.r(8, 4, 8, 1, C.Tl); o.r(9, 5, 4, 1, C.W);
  [[C.R, C.Rl], [C.A, C.Al], [C.Gr, C.Grl], [C.Nl, C.Tl], [C.V, '#9A8BC4'], [C.Rl, C.Cr], [C.Al, C.W], [C.Gm, C.W], [C.T, C.Tl]].forEach(([c, l], i) => { const x = 8 + (i % 3) * 3, y = 9 + (i / 3 | 0) * 3; o.r(x, y, 2, 2, c); o.p(x, y, l); });
  o.r(9, 18, 6, 1, C.Gd); o.r(11, 21, 2, 1, C.Gm);
}
