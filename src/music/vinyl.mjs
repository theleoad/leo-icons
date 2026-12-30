import { C } from '../kit.mjs';
// A vinyl record: grooves, light across them and the label
export function draw(o) {
  for (let y = 1; y < 23; y++) for (let x = 1; x < 23; x++) {
    const X = x + .5 - 12, Y = y + .5 - 12, r = Math.hypot(X, Y), t = Math.atan2(Y, X);
    if (r > 11) continue;
    const groove = Math.abs(r - 9.4) < .45 || Math.abs(r - 6.9) < .45;
    const light = r < 10.4 && ((t > -1.15 && t < -.5) || (t > 1.99 && t < 2.64)); // two opposite beams
    o.p(x, y, light ? (groove ? C.Gm : C.Gd) : groove ? C.Il : C.I);
  }
  o.d(12, 12, 5.2, C.I); o.d(12, 12, 4.1, C.A); o.r(10, 8, 4, 1, C.Al); o.r(9, 9, 2, 1, C.Al); o.r(8, 13, 8, 1, C.R); o.r(9, 14, 6, 1, C.Ad); o.r(10, 15, 4, 1, C.Ad);
  o.r(11, 11, 2, 2, C.I);
}
