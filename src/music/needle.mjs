import { C } from '../kit.mjs';
// The needle touching the groove
export function draw(o) {
  for (let y = 14; y < 23; y++) for (let x = 1; x < 23; x++) { // the edge of the record, with its label
    const r = Math.hypot(x + .5 - 9, (y + .5 - 27) * 1.05);
    if (r < 13.4) o.p(x, y, r < 5.4 ? C.A : Math.abs(r - 11) < .5 || Math.abs(r - 8) < .5 ? C.Gd : C.I);
  }
  o.r(12, 3, 11, 3, C.Gm); o.r(12, 3, 11, 1, C.W); o.r(12, 5, 11, 1, C.Gd); o.r(20, 2, 3, 5, C.Gm); o.r(20, 2, 3, 1, C.G); o.r(22, 3, 1, 4, C.Gd); // arm
  o.r(3, 2, 11, 4, C.G); o.r(3, 2, 11, 1, C.W); o.r(3, 5, 11, 1, C.Gm); o.p(6, 3, C.Gd); o.p(10, 3, C.Gd); o.r(1, 3, 2, 1, C.G); // headshell
  o.r(4, 6, 9, 4, C.R); o.r(4, 6, 9, 1, C.Rl); o.r(11, 7, 2, 3, C.Rd); o.r(5, 10, 6, 1, C.Rd); // cartridge
  o.l(8, 11, 7, 12, C.G); o.p(7, 13, C.W); o.p(9, 11, C.Gm);
}
