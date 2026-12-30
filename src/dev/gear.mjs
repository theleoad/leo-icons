import { C } from '../kit.mjs';
// A gear
export function draw(o) {
  o.d(12, 12, 8.2, C.Gm);
  for (const [x, y, w, h] of [[10, 1, 4, 5], [10, 18, 4, 5], [1, 10, 5, 4], [18, 10, 5, 4], [3, 4, 4, 3], [4, 3, 3, 4], [17, 4, 4, 3], [17, 3, 3, 4], [3, 17, 4, 3], [4, 17, 3, 4], [17, 17, 4, 3], [17, 17, 3, 4]]) o.r(x, y, w, h, C.Gm);
  for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) if (o.g[y][x]) { const k = x + y - 23; if (k < -7) o.p(x, y, C.G); else if (k > 6) o.p(x, y, C.Gd); }
  o.d(12, 12, 5, C.Gd); o.d(12.4, 12.4, 4.2, C.Gm); o.d(12, 12, 3, null);
}
