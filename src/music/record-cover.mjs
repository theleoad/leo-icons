import { C } from '../kit.mjs';
// A record cover: light through a prism, under a crescent moon. A nod to a classic, with its own scene
const RAINBOW = [C.R, C.A, C.Al, C.Gr, C.T, C.V];
export function draw(o) {
  o.r(2, 2, 20, 20, C.Nd); o.r(2, 2, 1, 20, C.Gd); o.r(3, 2, 19, 1, C.Il); o.r(21, 3, 1, 19, C.I); // sleeve, with its spine
  for (const [x, y] of [[5, 5], [7, 8], [5, 19], [13, 20]]) o.p(x, y, C.Gm);
  o.m(['.cc.', '..cc', '...c', '..cc', '.cc.'], 16, 4, { c: C.Cr });
  for (let x = 13; x < 21; x++) { // the fan of colors opens towards the right
    const h = 4 + (x - 13) * .75, top = 12 - (x - 13) * .1;
    for (let y = Math.round(top); y < Math.round(top + h); y++) o.p(x, y, RAINBOW[Math.min(5, Math.max(0, Math.floor((y - top + .3) / h * 6)))]);
  }
  o.l(3, 15, 8, 13, C.W);
  [1, 1, 2, 2, 3, 4, 4, 5, 5, 6].forEach((w, i) => { for (let x = 11 - w; x < 11 + w; x++) o.p(x, 8 + i, x === 11 - w || x === 10 + w ? C.W : C.N); });
  o.r(5, 17, 12, 1, C.W); o.l(8, 13, 12, 12, C.Nl);
}
