import { C } from '../src/kit.mjs';
// Pao de queijo: three warm cheese breads on a plate, one of them torn open
export function draw(o) {
  const ball = (cx, cy, rx, ry, spots) => {
    for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) if (o.g[y][x] && ((x + .5 - cx) / (rx + 1)) ** 2 + ((y + .5 - cy) / (ry + 1)) ** 2 <= 1) o.p(x, y, C.I);
    o.d(cx, cy, rx, C.Ad, ry); o.d(cx - .7, cy - .7, rx - .9, C.A, ry - .9); o.d(cx - 1.3, cy - 1.4, rx - 2.4, C.Al, ry - 2.4);
    for (const [x, y] of spots) o.p(x, y, C.Brl);
  };
  o.r(3, 21, 18, 1, C.W); o.r(1, 19, 22, 2, C.W); o.r(1, 20, 22, 1, C.G); o.r(5, 21, 14, 1, C.Gm);
  ball(12, 6, 5.2, 4.8, [[14, 4], [15, 7], [9, 8]]);
  ball(7, 14, 5.2, 4.8, [[9, 12], [4, 15], [8, 17]]);
  ball(17, 14, 5.2, 4.8, []);
  // this one is torn open: soft and full of holes inside
  o.m(['.cccc..', 'cccwcc.', 'chcccwc', 'ccwchcc', 'wchcccc', '.cccwc.', '..ccc..'], 14, 11, { c: C.Cr, w: C.W, h: C.Ad });
}
