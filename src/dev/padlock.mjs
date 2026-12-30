import { C } from '../kit.mjs';
// A closed padlock
export function draw(o) {
  o.r(7, 2, 10, 9, C.Gm); o.r(6, 4, 12, 7, C.Gm); o.r(9, 4, 6, 7, null); o.r(7, 3, 2, 8, C.G); o.r(8, 2, 7, 1, C.G); o.r(6, 4, 1, 7, C.G); o.r(16, 4, 2, 7, C.Gd);
  o.r(9, 5, 6, 5, null);
  o.r(3, 10, 18, 12, C.A); o.r(4, 22, 16, 1, C.Ad); o.r(3, 10, 18, 1, C.Al); o.r(3, 10, 1, 11, C.Al); o.r(19, 11, 2, 11, C.Ad); o.r(4, 21, 17, 1, C.Ad);
  o.r(10, 13, 4, 4, C.Brd); o.r(11, 17, 2, 3, C.Brd);
}
