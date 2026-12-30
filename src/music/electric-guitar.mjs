import { C } from '../kit.mjs';
// An electric guitar with two horns
export function draw(o) {
  const on = (x, y, cu, cv, r) => { const X = x + .5 - 7.5, Y = y + .5 - 16.5; return Math.hypot((X - Y) / Math.SQRT2 - cu, (X + Y) / Math.SQRT2 - cv) < r; };
  for (let y = 1; y < 23; y++) for (let x = 1; x < 23; x++) {
    const X = x + .5 - 7.5, Y = y + .5 - 16.5, u = (X - Y) / Math.SQRT2, v = (X + Y) / Math.SQRT2, a = Math.abs(v);
    if (on(x, y, -.6, 0, 6) || on(x, y, 4, 0, 4.4) || on(x, y, 6.6, -3.6, 2) || on(x, y, 6.4, 3.6, 2)) o.p(x, y, v > 2.8 ? C.Rd : v < -3.2 ? C.Rl : C.R);
    if (u > -3 && u < 5.5 && v > -.9 && v < 3) o.p(x, y, C.W);
    if (u > 4.6 && u < 16.6 && a < 1.3) o.p(x, y, v < 0 ? C.Brl : C.Br);
    if (u >= 16.6 && u < 20.6 && v > -2.6 && v < 1.6) o.p(x, y, v < -1.2 ? C.Cr : C.Crd);
    if ((Math.abs(u - 2.6) < .75 || Math.abs(u + .2) < .75) && a < 1.9) o.p(x, y, C.I);
    if (Math.abs(u + 3.2) < .75 && a < 1.9) o.p(x, y, C.Gm);
  }
  o.p(8, 20, C.Al); o.p(6, 21, C.Al); for (const [x, y] of [[13, 10], [15, 8], [17, 6]]) o.p(x, y, C.W);
}
