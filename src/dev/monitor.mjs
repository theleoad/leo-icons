import { C } from '../kit.mjs';
// A desktop monitor showing a page layout
export function draw(o) {
  o.r(1, 2, 22, 15, C.Il); o.r(1, 2, 22, 1, C.Gd); o.r(2, 3, 20, 12, C.W); o.r(12, 16, 1, 1, C.Gr);
  o.r(2, 3, 20, 2, C.T); o.p(3, 3, C.R); o.p(5, 3, C.A); o.p(7, 3, C.Grl);
  o.r(3, 6, 9, 5, C.A); o.r(3, 6, 9, 1, C.Al); o.poly([[3, 11], [6, 8], [9, 11]], C.R); o.poly([[7, 11], [9.5, 9], [12, 11]], C.Rd);
  o.r(14, 6, 7, 1, C.Nd); o.r(14, 8, 5, 1, C.Gm); o.r(14, 10, 6, 1, C.Gm); o.r(3, 12, 5, 2, C.Tl); o.r(9, 12, 5, 2, C.Rl); o.r(15, 12, 6, 2, C.Nl);
  o.r(10, 17, 4, 3, C.Gm); o.r(13, 17, 1, 3, C.Gd); o.r(6, 20, 12, 2, C.Gm); o.r(6, 20, 12, 1, C.G);
}
