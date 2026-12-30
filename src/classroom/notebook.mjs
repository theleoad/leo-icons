import { C } from '../kit.mjs';
// A spiral notebook
export function draw(o) {
  o.r(5, 1, 17, 22, C.N); o.r(5, 1, 17, 1, C.Nl); o.r(21, 2, 1, 21, C.Nd); o.r(5, 22, 17, 1, C.Nd); o.r(20, 3, 1, 19, C.Cr);
  o.r(5, 2, 2, 20, C.Nd);
  for (let y = 3; y < 22; y += 3) { o.r(2, y, 5, 1, C.G); o.p(2, y + 1, C.Gm); o.r(3, y + 1, 3, 1, C.I); }
  o.r(9, 5, 9, 7, C.Cr); o.r(9, 11, 9, 1, C.Crd); o.r(10, 7, 7, 1, C.R); o.r(10, 9, 5, 1, C.Gm);
}
