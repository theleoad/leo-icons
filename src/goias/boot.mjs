import { C } from '../kit.mjs';
// A pair of work boots
export function draw(o) {
  const boot = (x, y, a, l, d) => { o.r(x, y, 8, 13, a); o.r(x, y, 2, 12, l); o.r(x + 6, y, 2, 9, d); o.poly([[x, y + 8], [x + 8, y + 8], [x + 13, y + 11], [x + 14, y + 14], [x, y + 14]], a); o.r(x + 7, y + 9, 3, 1, l); o.r(x + 3, y + 2, 3, 6, C.Il); o.r(x + 4, y + 2, 1, 6, C.Gd); o.r(x, y, 8, 1, C.Crd); o.r(x, y + 14, 14, 2, C.Crd); o.r(x, y + 15, 14, 1, C.Brd); o.r(x + 3, y + 15, 2, 1, C.Brd); };
  boot(8, 2, C.Br, C.Br, C.Brd);
  const s = o.g.map((r) => r.slice()); boot(1, 7, C.Brl, '#CC9260', C.Br);
  const on = (x, y) => (y >= 7 && y < 21 && x >= 1 && x < 9) || (y >= 15 && y < 23 && x >= 1 && x < 15);
  for (let y = 1; y < 23; y++) for (let x = 1; x < 23; x++) if (s[y][x] && !on(x, y) && (on(x - 1, y) || on(x, y + 1))) o.p(x, y, C.I);
}
