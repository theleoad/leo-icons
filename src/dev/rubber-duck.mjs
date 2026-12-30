import { C } from '../kit.mjs';
// The rubber duck that listens to your code
export function draw(o) {
  o.poly([[17, 14], [22.5, 10], [22, 16], [18, 19]], C.A); o.d(12, 17, 9.4, C.Ad, 5.8); o.d(11.6, 16.2, 8.8, C.A, 5.2);
  o.d(9, 7.5, 6, C.A, 6); o.r(13, 5, 2, 5, C.Ad); o.r(6, 2, 4, 1, C.Al); o.r(4, 4, 2, 2, C.Al);
  o.r(1, 8, 5, 2, C.R); o.r(1, 10, 4, 1, C.Rd); o.r(2, 7, 3, 1, C.Rl); o.r(7, 5, 2, 3, C.I); o.p(7, 5, C.W);
  o.poly([[12, 14], [19, 13], [17, 18], [13, 18]], C.Ad); o.r(12, 14, 6, 1, C.Al);
}
