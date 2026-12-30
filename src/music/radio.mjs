import { C } from '../kit.mjs';
// A kitchen radio with its antenna up
export function draw(o) {
  o.l(17, 7, 21, 1, C.Gm); o.l(16, 7, 20, 1, C.G); o.r(20, 1, 2, 1, C.R);
  o.r(4, 3, 9, 1, C.Gm); o.r(4, 3, 1, 5, C.Gm); o.r(12, 3, 1, 5, C.Gd);
  o.r(1, 8, 22, 13, C.Br); o.r(1, 8, 22, 1, C.Brl); o.r(1, 8, 1, 13, C.Brl); o.r(21, 9, 2, 12, C.Brd); o.r(1, 20, 22, 1, C.Brd);
  o.r(3, 10, 9, 9, C.Crd); for (let y = 11; y < 19; y += 2) for (let x = 4; x < 11; x += 2) o.p(x, y, C.Brd); o.r(3, 10, 9, 1, C.Cr);
  o.r(13, 10, 8, 3, C.Al); for (const x of [14, 16, 18, 20]) o.p(x, 11, C.Br); o.r(17, 10, 1, 3, C.R);
  o.r(14, 15, 3, 3, C.G); o.r(18, 15, 3, 3, C.G); o.p(15, 15, C.I); o.p(19, 16, C.I); o.r(14, 17, 3, 1, C.Gm); o.r(18, 17, 3, 1, C.Gm);
  o.r(3, 21, 3, 1, C.I); o.r(18, 21, 3, 1, C.I);
}
