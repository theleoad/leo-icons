import { C } from '../kit.mjs';
// A pour-over dripper sitting on its glass server
export function draw(o) {
  o.poly([[4, 2], [20, 2], [14, 11], [10, 11]], C.W); o.poly([[15, 2], [20, 2], [14, 11], [12, 11]], C.G);
  o.r(4, 2, 16, 1, C.Br); o.r(5, 3, 14, 1, C.Br); o.r(5, 2, 6, 1, C.Brl); o.r(5, 11, 14, 1, C.Gm); o.r(11, 12, 2, 2, C.Br);
  o.poly([[7, 14], [17, 14], [20, 22], [4, 22]], C.Glass); o.poly([[6, 17], [18, 17], [20, 22], [4, 22]], C.Br);
  o.r(6, 19, 2, 2, C.Brl); o.r(7, 13, 10, 1, C.Gm); o.r(19, 15, 2, 1, C.Gd); o.r(21, 15, 1, 5, C.Gd);
}
