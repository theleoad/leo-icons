import { C, SIZE } from '../kit.mjs';
// The winner: a meeple wearing a crown
const HALF = [4, 4, 4, 3, 4, 7, 9, 10, 10, 9, 6, 5, 6, 7, 8, 9];
export function draw(o) {
  HALF.forEach((w, i) => o.r(12 - w, i + 6, w * 2, 1, C.T));
  for (let y = 18; y < 22; y++) o.r(12 - (y - 17), y, (y - 17) * 2, 1, null);
  const s = o.g.map((r) => r.slice()), on = (x, y) => s[y]?.[x];
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) if (on(x, y)) { if (!on(x + 1, y) || !on(x + 2, y) || !on(x, y + 1)) o.p(x, y, C.Td); else if (!on(x - 1, y)) o.p(x, y, C.Tl); }
  o.r(8, 5, 8, 1, C.I); o.r(8, 3, 8, 2, C.A); o.r(8, 4, 8, 1, C.Ad); for (const x of [8, 11, 12, 15]) o.r(x, 1, 1, 2, C.A); o.p(8, 1, C.Al); o.p(11, 1, C.R); o.p(12, 1, C.R); o.p(8, 3, C.Al); o.p(10, 3, C.W); o.p(13, 3, C.W);
}
