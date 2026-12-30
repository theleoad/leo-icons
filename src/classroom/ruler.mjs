import { C } from '../kit.mjs';
// A set square and a ruler
export function draw(o) {
  o.poly([[1, 1], [1, 17], [17, 17]], C.Tl); o.poly([[4, 8.5], [4, 14], [9.5, 14]], null); o.l(1, 1, 1, 16, C.W); for (let y = 5; y < 16; y += 2) o.p(2, y, C.Td);
  o.r(1, 16, 22, 7, C.I); o.r(1, 17, 22, 6, C.A); o.r(1, 17, 22, 1, C.Al); o.r(1, 22, 22, 1, C.Ad); for (let x = 3, i = 0; x < 22; x += 2, i++) o.r(x, 18, 1, i % 3 ? 2 : 3, C.Brd);
}
