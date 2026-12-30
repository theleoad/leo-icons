import { C } from '../kit.mjs';
// A mechanical keyboard with colored keys
export function draw(o) {
  o.r(1, 7, 22, 12, C.Il); o.r(1, 7, 22, 1, C.Gd); o.r(1, 18, 22, 1, C.I);
  const key = (x, y, w, c, d) => { o.r(x, y, w, 2, c); o.r(x, y + 1, w, 1, d); };
  for (let i = 0; i < 7; i++) key(2 + i * 3, 9, 2, i ? C.W : C.R, i ? C.Gm : C.Rd);
  for (let i = 0; i < 5; i++) key(3 + i * 3, 12, 2, C.W, C.Gm); key(18, 12, 4, C.T, C.Td);
  key(2, 15, 3, C.A, C.Ad); key(6, 15, 11, C.W, C.Gm); key(18, 15, 4, C.A, C.Ad);
  o.r(11, 4, 1, 3, C.Gd); o.r(12, 3, 4, 1, C.Gd); o.r(16, 1, 1, 3, C.Gd);
}
