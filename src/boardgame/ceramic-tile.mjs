import { C } from '../kit.mjs';
// A painted ceramic tile
export function draw(o) {
  o.r(1, 1, 22, 22, C.W); o.r(1, 22, 22, 1, C.G); o.r(22, 1, 1, 22, C.G);
  const at = (x, y, c) => { for (const [a, b] of [[x, y], [23 - x, y], [x, 23 - y], [23 - x, 23 - y], [y, x], [23 - y, x], [y, 23 - x], [23 - y, 23 - x]]) o.p(a, b, c); };
  for (let i = 2; i < 12; i++) at(i, 2, C.N);
  for (const [x, y] of [[3, 3], [4, 3], [5, 3], [4, 4], [5, 4], [6, 4], [5, 5], [6, 5], [6, 6]]) at(x, y, C.Nl);
  for (const [x, y] of [[11, 4], [10, 5], [11, 5], [10, 6], [11, 6], [9, 7], [10, 7], [11, 7], [10, 8], [11, 8], [11, 9]]) at(x, y, C.N);
  for (const [x, y] of [[11, 6], [11, 7]]) at(x, y, C.Tl); for (const [x, y] of [[8, 8], [9, 9], [8, 9]]) at(x, y, C.T);
  o.r(10, 10, 4, 4, C.A); o.r(11, 11, 2, 2, C.Al); at(8, 3, C.A);
}
