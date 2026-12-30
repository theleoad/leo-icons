import { C } from '../kit.mjs';
// A house from the old town of Goias
export function draw(o) {
  o.poly([[4, 3], [20, 3], [23, 9], [1, 9]], C.R); for (let x = 2; x < 23; x += 3) o.l(x < 12 ? x + 2 : x - 1, 3, x, 8, C.Rd); o.r(1, 8, 22, 2, C.Rd); for (let x = 1; x < 23; x += 2) o.p(x, 9, C.Rl); o.r(4, 3, 16, 1, C.Rl);
  o.r(2, 10, 20, 11, C.W); o.r(20, 10, 2, 11, C.G); o.r(2, 10, 20, 1, C.G); o.r(1, 20, 22, 3, C.Gm); for (const [x, y] of [[3, 20], [8, 21], [14, 20], [19, 21], [5, 22], [16, 22]]) o.r(x, y, 2, 1, C.Gd);
  const win = (x) => { o.r(x, 12, 5, 6, C.A); o.r(x + 1, 13, 3, 4, C.Nl); o.r(x + 2, 13, 1, 4, C.N); o.r(x + 1, 13, 1, 1, C.Tl); o.r(x, 17, 5, 1, C.Ad); };
  win(3); win(16); o.r(9, 11, 6, 9, C.A); o.r(10, 12, 4, 8, C.Nl); o.r(12, 12, 1, 8, C.N); o.p(11, 16, C.Al); o.p(13, 16, C.Al);
}
