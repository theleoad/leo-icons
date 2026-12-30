import { C } from '../kit.mjs';
// A test with full marks
export function draw(o) {
  o.r(3, 1, 18, 22, C.W); o.r(20, 2, 1, 21, C.G); o.r(3, 22, 18, 1, C.G); o.poly([[16, 1], [21, 1], [21, 6]], null); o.poly([[16, 1], [21, 6], [16, 6]], C.G);
  o.r(5, 3, 7, 1, C.Gm); o.r(5, 5, 5, 1, C.Gm);
  o.m(['.a..aaaa', 'aa..a..a', '.a..a..a', '.a..a..a', '.a..a..a', 'aaa.aaaa'], 7, 9, { a: C.R }); o.l(6, 16, 16, 16, C.R); o.l(8, 17, 17, 17, C.R);
  for (const y of [19, 21]) { o.r(8, y, 9, 1, C.Gm); o.p(5, y, C.Gr); o.p(6, y, C.Gr); }
}
