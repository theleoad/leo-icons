import { C, SIZE } from '../kit.mjs';
// One meeple. Half of the body, row by row, mirrored around the center
const HALF = [3, 4, 4, 4, 4, 3, 4, 7, 9, 10, 10, 9, 6, 5, 5, 6, 7, 8, 9, 9];
export function draw(o) {
  HALF.forEach((w, i) => o.r(12 - w, i + 2, w * 2, 1, C.A));
  for (let y = 18; y < 22; y++) o.r(12 - (y - 17), y, (y - 17) * 2, 1, null); // gap between the legs
  const s = o.g.map((r) => r.slice()), on = (x, y) => s[y]?.[x];
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) if (on(x, y)) {
    if (!on(x + 1, y) || !on(x + 2, y) || !on(x, y + 1)) o.p(x, y, C.Ad);
    else if (!on(x - 1, y) || !on(x, y - 1)) o.p(x, y, C.Al);
  }
}
