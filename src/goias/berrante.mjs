import { C } from '../kit.mjs';
// The berrante, the horn that calls the cattle
export function draw(o) {
  for (let i = 0; i <= 160; i++) {
    const k = i / 160, a = (205 - 200 * k) * Math.PI / 180, x = 10 + 7.6 * Math.cos(a), y = 9 + 10 * Math.sin(a), r = 1 + 3.2 * k;
    const [c, d, l] = k < .12 ? [C.Gm, C.Gd, C.G] : k < .42 ? [C.Il, C.I, C.Gd] : k < .7 ? [C.Brl, C.Br, '#CC9260'] : [C.Cr, C.Crd, C.W];
    o.d(x, y, r, c); if (r > 1.7) { o.d(x + r * .4, y + r * .5, r * .55, d); o.p(Math.round(x - r * .5), Math.round(y - r * .5), l); }
  }
  o.d(17.4, 7.5, 5.2, C.A, 2.8); o.d(17.4, 7.2, 5.2, C.Al, 2.4); o.d(17.4, 7.4, 3.8, C.Brd, 1.5);
}
export function after(o) { for (const [x, y] of [[13, 1], [14, 2], [17, 0], [17, 1], [17, 2], [21, 1], [20, 2]]) o.p(x, y, C.Ad); }
