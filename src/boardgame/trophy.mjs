import { C } from '../kit.mjs';
// The winner's trophy
export function draw(o) {
  o.r(6, 2, 12, 3, C.A); o.d(12, 6, 6, C.A, 8); o.r(0, 0, 24, 2, null);
  o.r(2, 4, 4, 1, C.A); o.r(2, 4, 1, 4, C.A); o.l(3, 8, 6, 10, C.A); o.r(18, 4, 4, 1, C.Ad); o.r(21, 4, 1, 4, C.Ad); o.l(20, 8, 17, 10, C.Ad);
  o.r(8, 3, 2, 7, C.Al); o.r(15, 3, 2, 8, C.Ad); o.r(11, 13, 2, 4, C.Ad); o.r(8, 17, 8, 2, C.A); o.r(7, 19, 10, 3, C.Br); o.r(8, 20, 8, 1, C.Brl);
  o.m(['..a..', 'aaaaa', '.aaa.', '.a.a.'], 10, 5, { a: C.W });
}
