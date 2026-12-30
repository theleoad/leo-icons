import { C } from '../kit.mjs';
// A sanfona: bass buttons, open bellows and keys
export function draw(o) {
  o.r(1, 4, 6, 16, C.R); o.r(1, 4, 6, 1, C.Rl); o.r(1, 4, 1, 16, C.Rl); o.r(1, 19, 6, 1, C.Rd);
  for (let y = 6; y < 18; y += 2) { o.p(3, y, C.W); o.p(5, y, C.W); }
  for (let x = 7; x < 16; x++) { const odd = x % 2; o.r(x, odd ? 4 : 5, 1, odd ? 16 : 14, odd ? C.Cr : C.Il); if (odd) { o.p(x, 4, C.A); o.p(x, 19, C.A); o.r(x, 12, 1, 7, C.Crd); } }
  o.r(16, 3, 7, 18, C.R); o.r(16, 3, 7, 1, C.Rl); o.r(16, 20, 7, 1, C.Rd); o.r(16, 5, 2, 14, C.A); o.r(16, 7, 2, 1, C.Rd); o.r(16, 11, 2, 1, C.Rd); o.r(16, 15, 2, 1, C.Rd);
  o.r(19, 4, 4, 16, C.W); for (let y = 6; y < 20; y += 2) o.r(19, y, 4, 1, C.G); for (const y of [5, 7, 11, 13, 17]) o.r(19, y, 2, 1, C.I);
}
