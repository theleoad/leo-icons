import { C } from '../kit.mjs';
// A tall iced coffee with milk settling at the bottom
export function draw(o) {
  o.l(13, 8, 16, 1, C.R); o.l(14, 8, 17, 1, C.R); o.r(17, 1, 4, 2, C.R); o.p(17, 1, C.Rl); o.r(19, 2, 2, 1, C.Rd);
  o.poly([[4, 5], [19, 5], [17, 23], [6, 23]], C.Glass);
  o.poly([[5, 8], [18, 8], [17, 22], [6, 22]], C.Br); o.poly([[5, 15], [18, 15], [17, 22], [6, 22]], C.Brl); o.poly([[5, 18], [18, 18], [17, 22], [6, 22]], C.Crd);
  for (const x of [7, 9, 13, 15]) o.p(x, 14, C.Brl); for (const x of [8, 11, 14]) o.p(x, 17, C.Crd);
  o.r(6, 6, 4, 4, C.W); o.r(9, 7, 1, 3, C.G); o.r(7, 9, 3, 1, C.G); o.r(11, 9, 4, 4, C.W); o.r(14, 10, 1, 3, C.G); o.r(12, 12, 3, 1, C.G); o.r(7, 11, 3, 3, C.G); o.p(7, 11, C.W);
  o.l(13, 7, 14, 5, C.Rl); o.r(6, 15, 1, 5, C.Cr); o.r(6, 22, 11, 1, C.Gm);
}
