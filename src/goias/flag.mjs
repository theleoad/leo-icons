import { C } from '../kit.mjs';
// The flag of Goias: eight stripes, and five stars on the blue corner
export function draw(o) {
  o.r(1, 2, 2, 21, C.Brl); o.r(2, 3, 1, 20, C.Br); o.r(1, 1, 2, 1, C.A);
  for (let x = 3; x < 23; x++) {
    const dip = x > 13 && x < 20 ? 1 : 0; // a light wave in the wind
    for (let y = 0; y < 16; y++) o.p(x, 2 + dip + y, x < 11 && y < 6 ? C.N : (y >> 1) % 2 ? (x > 19 ? C.A : '#FFD93B') : (x > 19 ? C.Grd : C.Gr));
  }
  for (const [x, y] of [[4, 3], [4, 6], [9, 3], [9, 6], [7, 5]]) o.p(x, y, C.W);
}
