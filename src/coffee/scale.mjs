import { C } from '../kit.mjs';
// A brewing scale reading 30, the dose of the recipe that started this pack
export function draw(o) {
  o.r(6, 3, 8, 8, C.T); o.r(6, 3, 2, 8, C.Tl); o.r(12, 3, 2, 8, C.Td); o.r(6, 3, 8, 1, C.Brd); o.r(14, 4, 4, 1, C.T); o.r(17, 5, 1, 3, C.T); o.r(14, 8, 4, 1, C.Td);
  o.r(2, 12, 20, 2, C.G); o.r(2, 12, 12, 1, C.W); o.r(1, 14, 22, 8, C.Gd); o.r(1, 21, 22, 1, C.N);
  o.r(6, 15, 12, 6, C.Nd);
  o.m(['aaa.aaa', '..a.a.a', '.aa.a.a', '..a.a.a', 'aaa.aaa'], 8, 15, { a: C.Al });
  o.p(3, 17, C.R); o.p(20, 17, C.Tl);
}
