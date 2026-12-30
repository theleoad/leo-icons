import { C } from '../kit.mjs';
// An open pencil case
export function draw(o) {
  const stick = (x, y, c, l, tip) => { o.r(x, y + 3, 3, 9, c); o.r(x, y + 3, 1, 9, l); o.r(x, y + 1, 3, 2, C.Cr); o.p(x + 1, y, tip); };
  stick(4, 3, C.R, C.Rl, C.R); stick(8, 1, C.A, C.Al, C.I); stick(12, 4, C.Gr, C.Grl, C.Gr);
  o.r(17, 3, 4, 10, C.Tl); o.r(17, 3, 1, 10, C.W); for (let y = 4; y < 12; y += 2) o.r(19, y, 2, 1, C.Td);
  o.r(1, 12, 22, 11, C.N); o.r(1, 12, 1, 11, C.Nl); o.r(21, 13, 2, 10, C.Nd); o.r(1, 21, 22, 2, C.Nd); for (let x = 1; x < 23; x++) o.p(x, 12, x % 2 ? C.G : C.Gd); o.r(1, 13, 22, 1, C.Nd);
  o.r(19, 13, 2, 4, C.A); o.r(5, 16, 9, 3, C.T); o.r(5, 16, 9, 1, C.Tl);
}
