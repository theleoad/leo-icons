import { C } from '../kit.mjs';
// A pocket calculator showing 10
export function draw(o) {
  o.r(4, 1, 16, 22, C.Il); o.r(4, 1, 16, 1, C.Gd); o.r(4, 1, 1, 22, C.Gd); o.r(19, 2, 1, 21, C.I);
  o.r(6, 3, 12, 6, '#B9D3A8'); o.r(6, 3, 12, 1, '#8FB07F'); o.m(['.a..aaa', 'aa..a.a', '.a..a.a', 'aaa.aaa'], 10, 4, { a: C.I });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const op = i === 3, eq = op && j === 3; o.r(6 + i * 3, 11 + j * 3, 2, 2, eq ? C.R : op ? C.A : C.W); o.r(6 + i * 3, 12 + j * 3, 2, 1, eq ? C.Rd : op ? C.Ad : C.G); }
}
