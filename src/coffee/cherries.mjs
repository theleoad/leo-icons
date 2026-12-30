import { C } from '../kit.mjs';
// A coffee branch with ripe cherries
export function draw(o) {
  const leaf = (pts, a, b) => { o.poly(pts, C.Gr); o.l(...a, ...b, C.Grd); };
  leaf([[11, 8], [13, 3], [18, 1], [23, 2], [21, 7], [16, 10]], [12, 8], [20, 3]); o.l(14, 4, 18, 2, C.Grl);
  leaf([[10, 8], [8, 4], [4, 3], [1, 5], [3, 9], [7, 11]], [9, 8], [3, 5]); o.l(4, 4, 7, 5, C.Grl);
  o.r(11, 2, 2, 9, C.Br); o.r(11, 2, 1, 9, C.Brl);
  for (const [x, y, c, d, l] of [[7, 13, C.R, C.Rd, C.Rl], [17, 13, C.R, C.Rd, C.Rl], [12, 12, C.A, C.Ad, C.Al], [9, 18.5, C.R, C.Rd, C.Rl], [15, 18.5, C.R, C.Rd, C.Rl]]) {
    for (let j = 0; j < 24; j++) for (let i = 0; i < 24; i++) if (o.g[j][i] && Math.hypot(i + .5 - x, j + .5 - y) < 4) o.p(i, j, C.I); // dark line only over what is behind
     o.d(x, y, 3.1, d); o.d(x - .5, y - .5, 2.5, c); o.p(Math.floor(x) - 2, Math.floor(y) - 1, l); o.p(Math.floor(x) - 1, Math.floor(y) - 2, l);
  }
}
