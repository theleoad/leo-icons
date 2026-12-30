import { C } from '../kit.mjs';
// An open cone filter seen slightly from above, with ground coffee, pleats and the crimped seam
export function draw(o) {
  o.poly([[1, 7], [23, 7], [13, 23], [11, 23]], C.W); o.poly([[16, 7], [23, 7], [13, 23], [12, 23]], C.G);
  o.d(12, 6.5, 11, C.W, 4.2); o.d(12, 6.2, 9.4, C.G, 2.8); o.d(12, 7, 8, C.Br, 1.8);
  for (const [x, y] of [[8, 6], [11, 7], [15, 6], [17, 7], [6, 7]]) o.p(x, y, C.Brl);
  for (const [x0, x1] of [[6, 10], [11, 12]]) o.l(x0, 12, x1, 19, C.G);
  for (let i = 0; i < 6; i++) o.p(19 - Math.round(i * 1.15), 11 + i * 2, C.Brl);
}
