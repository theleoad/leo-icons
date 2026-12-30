import { C } from '../kit.mjs';
// A synthesizer with its knobs and keys
export function draw(o) {
  o.r(1, 6, 22, 13, C.Il); o.r(1, 6, 22, 1, C.Gd); o.r(1, 6, 1, 13, C.Br); o.r(22, 6, 1, 13, C.Brd); o.r(1, 18, 22, 1, C.I);
  o.r(3, 8, 6, 2, C.T); o.r(3, 8, 4, 1, C.Tl); o.p(11, 8, C.A); o.p(13, 8, C.A); o.p(15, 8, C.R); o.r(17, 8, 1, 2, C.G); o.r(19, 8, 1, 2, C.G); o.p(17, 9, C.R); o.p(19, 8, C.R);
  o.r(2, 11, 20, 7, C.W); o.r(2, 17, 20, 1, C.G);
  for (let x = 4; x < 22; x += 3) o.r(x, 11, 1, 7, C.Gm);
  for (const x of [4, 7, 13, 16, 19]) { o.r(x, 11, 2, 4, C.I); }
}
