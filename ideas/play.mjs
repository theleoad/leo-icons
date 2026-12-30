import { C } from '../src/kit.mjs';
// Not in any pack yet: a play button
export function draw(o) {
  o.d(12, 12, 11, C.Ad); o.d(12, 11.4, 10.4, C.A); o.d(11.6, 11, 9.6, C.Al); o.d(12, 11.8, 9.6, C.A);
  for (let y = 8; y < 23; y++) for (let x = 0; x < 24; x++) if (o.g[y][x] === C.Al) o.p(x, y, C.A); // light only at the top
  o.poly([[9, 6], [11, 6], [18, 12], [11, 18], [9, 18]], C.W); o.l(9, 17, 11, 17, C.G); o.l(12, 16, 16, 12, C.G);
}
