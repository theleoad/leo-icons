import { C } from '../kit.mjs';
// A small drum kit seen from the front
export function draw(o) {
  o.r(3, 5, 1, 17, C.Gm); o.r(20, 5, 1, 17, C.Gm); o.r(1, 4, 7, 1, C.A); o.r(16, 4, 7, 1, C.A); o.r(1, 4, 3, 1, C.Al); o.r(16, 4, 3, 1, C.Al); o.p(3, 3, C.G); o.p(20, 3, C.G); // cymbals
  o.r(6, 7, 5, 5, C.R); o.r(6, 7, 5, 1, C.W); o.r(6, 11, 5, 1, C.G); o.r(6, 8, 1, 3, C.Rl); o.r(13, 7, 5, 5, C.R); o.r(13, 7, 5, 1, C.W); o.r(13, 11, 5, 1, C.G); o.r(17, 8, 1, 3, C.Rd); // toms
  o.d(12, 16.5, 6.4, C.I, 6.2); o.d(12, 16.5, 5.9, C.Rd, 5.7); o.d(11.6, 16.2, 5.4, C.R, 5.2); o.d(12, 16.5, 4.7, C.W, 4.5); o.d(12.4, 17, 4, C.G, 3.8); o.d(11.8, 16.2, 3.9, C.W, 3.7); // bass drum
  o.m(['..a..', 'aaaaa', '.aaa.', '.a.a.'], 10, 14, { a: C.A });
  o.r(1, 14, 5, 4, C.T); o.r(1, 14, 5, 1, C.W); o.r(1, 17, 5, 1, C.Td); o.r(18, 14, 5, 6, C.R); o.r(18, 14, 5, 1, C.W); o.r(22, 15, 1, 5, C.Rd); o.r(18, 19, 5, 1, C.G);
  o.p(2, 22, C.Gd); o.p(4, 22, C.Gd); o.p(19, 22, C.Gd); o.p(21, 22, C.Gd);
}
