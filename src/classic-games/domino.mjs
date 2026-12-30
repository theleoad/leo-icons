import { C } from '../kit.mjs';
// Two domino tiles
const PIPS = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]] };
function tile(o, x, y, top, bottom) {
  for (let j = y - 1; j < y + 20; j++) for (let i = x - 1; i < x + 11; i++) if (o.g[j]?.[i]) o.p(i, j, C.I); // dark line only over the tile behind
  o.r(x, y, 10, 19, C.Cr); o.r(x, y, 10, 1, C.W); o.r(x, y, 1, 19, C.W); o.r(x + 9, y + 1, 1, 18, C.Crd); o.r(x, y + 18, 10, 1, C.Crd);
  o.r(x + 1, y + 9, 8, 1, C.Brl);
  for (const [n, yy] of [[top, y + 1], [bottom, y + 10]]) for (const [i, j] of PIPS[n]) o.r(x + 1 + i * 3, yy + j * 3, 2, 2, C.Nd);
}
export function draw(o) {
  tile(o, 13, 4, 3, 1);
  tile(o, 1, 1, 5, 2);
}
