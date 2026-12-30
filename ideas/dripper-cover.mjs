import { C } from '../src/kit.mjs';
// Not in any pack yet: a record cover where the light goes through a coffee dripper
const RAINBOW = [C.R, C.A, C.Al, C.Gr, C.T, C.V];
export function draw(o) {
  o.r(2, 2, 20, 20, C.I); o.r(2, 2, 1, 20, C.Gd); o.r(3, 2, 19, 1, C.Il);
  for (let x = 13; x < 21; x++) {
    const h = 4 + (x - 13) * .7, top = 8 - (x - 13) * .1;
    for (let y = Math.round(top); y < Math.round(top + h); y++) o.p(x, y, RAINBOW[Math.min(5, Math.max(0, Math.floor((y - top + .3) / h * 6)))]);
  }
  o.l(3, 7, 7, 9, C.W);
  [6, 6, 5, 5, 4, 3, 3, 2].forEach((w, i) => { for (let x = 11 - w; x < 11 + w; x++) o.p(x, 7 + i, x === 11 - w || x === 10 + w ? C.W : C.Br); });
  o.r(5, 6, 12, 1, C.W); o.r(6, 7, 10, 1, C.Brl); o.r(8, 15, 6, 1, C.W);
  o.r(10, 17, 2, 1, C.Brl); o.r(10, 18, 2, 2, C.Br); o.p(10, 18, C.Brl);
}
