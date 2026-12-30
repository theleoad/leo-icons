import { C } from '../kit.mjs';
// Two dice in a dice cup
export function draw(o) {
  const die = (x, y, c, l, d, pips, p) => { o.r(x, y, 8, 9, c); o.r(x, y, 8, 1, l); o.r(x + 7, y + 1, 1, 8, d); for (const [a, b] of pips) o.r(x + a, y + b, 2, 2, p); };
  die(4, 3, C.W, C.W, C.G, [[1, 1], [5, 1], [3, 4]], C.Nd); o.r(12, 2, 1, 9, C.I); die(13, 1, C.R, C.Rl, C.Rd, [[1, 1], [5, 5], [3, 3]], C.W);
  o.r(3, 10, 18, 2, C.Brl); o.r(3, 10, 12, 1, C.Crd); o.r(17, 11, 4, 1, C.Br);
  o.poly([[4, 12], [20, 12], [18, 23], [6, 23]], C.Br); o.poly([[4, 12], [7, 12], [8, 23], [6, 23]], C.Brl); o.poly([[16, 12], [20, 12], [18, 23], [15, 23]], C.Brd);
  o.r(5, 15, 14, 1, C.A); o.r(16, 15, 3, 1, C.Ad); o.r(6, 20, 12, 1, C.A); o.r(16, 20, 2, 1, C.Ad);
}
