import { C } from '../kit.mjs';
// A buriti palm by the water
export function draw(o) {
  o.r(11, 9, 3, 12, C.Brl); o.r(13, 9, 1, 12, C.Br); for (let y = 11; y < 20; y += 3) o.r(11, y, 3, 1, C.Br);
  const cx = 12, cy = 8;
  for (const [a, r, c] of [[200, 9, C.Grd], [340, 9, C.Grd], [160, 9, C.Grd], [20, 9, C.Grd], [225, 8, C.Gr], [315, 8, C.Gr], [180, 9, C.Gr], [0, 9, C.Gr], [250, 7, C.Grl], [290, 7, C.Gr], [270, 7, C.Grl]]) {
    const t = a * Math.PI / 180, x = cx + r * Math.cos(t), y = cy + r * Math.sin(t); o.l(cx, cy, Math.round(x), Math.round(y), c);
    for (const k of [-24, 24]) { const u = (a + k) * Math.PI / 180, m = r * .55; o.l(Math.round(cx + m * Math.cos(t)), Math.round(cy + m * Math.sin(t)), Math.round(cx + r * .95 * Math.cos(u)), Math.round(cy + r * .95 * Math.sin(u)), c); }
  }
  o.r(8, 10, 2, 3, C.R); o.r(15, 10, 2, 3, C.R); o.p(8, 10, C.Rl); o.p(15, 10, C.Rl);
  o.r(2, 20, 20, 1, C.Gr); o.r(1, 21, 22, 2, C.Nl); o.r(4, 21, 5, 1, C.Tl); o.r(15, 22, 4, 1, C.Tl);
}
