import { C } from '../kit.mjs';
// A stack of chips and one standing in front
export function draw(o) {
  for (let i = 3; i >= 0; i--) { const y = 5 + i * 4; o.r(1, y, 13, 3, C.T); o.r(1, y, 1, 3, C.Tl); o.r(12, y, 2, 3, C.Td); for (const k of [3, 7, 11]) o.r(k - i % 2, y, 2, 3, C.W); if (i < 3) o.r(1, y + 3, 13, 1, C.I); }
  o.r(3, 1, 9, 1, C.Tl); o.r(1, 2, 13, 3, C.T); o.r(2, 1, 11, 1, C.Tl); o.r(4, 2, 7, 2, C.W); o.r(5, 3, 5, 1, C.Tl); o.r(1, 4, 13, 1, C.I);
  o.d(15, 15, 8.4, C.I); o.d(15, 15, 7.5, C.Rd); o.d(14.7, 14.7, 7, C.R);
  for (const [x, y] of [[14, 8], [14, 21], [8, 14], [21, 14]]) o.r(x, y, 2, x === 14 ? 1 : 2, C.W);
  o.r(14, 8, 2, 2, C.W); o.r(14, 20, 2, 2, C.W); o.r(8, 14, 2, 2, C.W); o.r(20, 14, 2, 2, C.W); for (const [x, y] of [[10, 10], [19, 10], [10, 19], [19, 19]]) o.p(x, y, C.W);
  o.d(15, 15, 4.3, C.W); o.d(15, 15, 3.3, C.R); o.m(['.a.a.', 'aaaaa', '.aaa.', '..a..'], 12, 13, { a: C.W }); o.p(12, 14, null);
  o.p(12, 14, C.W);
}
