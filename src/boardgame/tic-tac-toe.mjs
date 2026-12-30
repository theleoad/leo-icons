import { C } from '../kit.mjs';
// Tic-tac-toe on a scrap of paper
export function draw(o) {
  o.r(1, 1, 22, 22, C.Cr); o.r(1, 1, 22, 1, C.W); o.r(1, 1, 1, 22, C.W); o.r(1, 22, 22, 1, C.Crd); o.r(22, 2, 1, 21, C.Crd);
  for (const k of [8, 15]) { o.r(k, 2, 1, 20, C.Nl); o.r(2, k, 20, 1, C.Nl); }
  const X = (x, y) => o.m(['a..a', '.aa.', '.aa.', 'a..a'], x, y, { a: C.T }), O = (x, y) => o.m(['.aa.', 'a..a', 'a..a', '.aa.'], x, y, { a: C.R });
  X(3, 3); O(10, 3); X(17, 3); O(3, 10); X(10, 10); O(17, 10); O(3, 17); X(17, 17); X(10, 17); 
}
