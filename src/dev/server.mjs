import { C } from '../kit.mjs';
// A small server rack
export function draw(o) {
  for (let i = 0; i < 3; i++) {
    const y = 2 + i * 7; o.r(2, y, 20, 6, C.Gd); o.r(2, y, 20, 1, C.Gm); o.r(2, y + 5, 20, 1, C.Il); o.r(3, y + 2, 11, 2, C.I);
    for (let x = 4; x < 14; x += 2) o.r(x, y + 2, 1, 2, C.Gd);
    o.r(16, y + 2, 2, 2, i === 2 ? C.A : C.Grl); o.r(19, y + 2, 2, 2, i === 1 ? C.R : C.Tl); if (i < 2) { o.r(3, y + 6, 18, 1, C.I); }
  }
  o.r(4, 22, 3, 1, C.Il); o.r(17, 22, 3, 1, C.Il);
}
