import { C } from '../kit.mjs';
// A glue stick with its cap off
export function draw(o) {
  o.r(4, 3, 8, 6, C.W); o.r(5, 2, 6, 1, C.W); o.r(10, 3, 2, 6, C.G); o.r(5, 2, 4, 1, C.Cr); // the glue
  o.r(3, 8, 10, 2, C.Gm); o.r(3, 8, 10, 1, C.G);
  o.r(2, 10, 12, 10, C.A); o.r(2, 10, 2, 10, C.Al); o.r(12, 10, 2, 10, C.Ad); o.r(2, 12, 12, 5, C.R); o.r(2, 12, 2, 5, C.Rl); o.r(12, 12, 2, 5, C.Rd); o.r(5, 14, 6, 1, C.W);
  o.r(3, 20, 10, 3, C.Rd); for (let x = 4; x < 13; x += 2) o.r(x, 20, 1, 3, C.R); // the dial
  o.r(16, 13, 6, 10, C.R); o.r(16, 13, 6, 1, C.Rl); o.r(16, 13, 1, 10, C.Rl); o.r(20, 14, 2, 9, C.Rd); o.r(16, 22, 6, 1, C.Rd); // the cap
}
