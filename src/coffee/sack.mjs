import { C } from '../kit.mjs';
// A burlap sack with a wide belly, open and full of beans
export function draw(o) {
  o.poly([[6, 8], [18, 8], [21, 13], [22, 19], [20, 23], [4, 23], [2, 19], [3, 13]], C.Crd);
  o.poly([[15, 8], [18, 8], [21, 13], [22, 19], [20, 23], [16, 23], [18, 18], [17, 13]], C.Brl);
  o.poly([[6, 8], [8, 8], [5, 14], [5, 20], [6, 23], [4, 23], [2, 19], [3, 13]], C.Cr);
  o.r(6, 2, 12, 5, C.Brd);
  for (const [x, y] of [[8, 2], [12, 1], [6, 4], [10, 3], [14, 3], [8, 5], [12, 5], [15, 5]]) { o.r(x, y, 3, 2, C.Br); o.r(x, y, 2, 1, C.Brl); o.p(x + 2, y + 1, C.Brd); }
  o.r(4, 6, 16, 3, C.Cr); o.r(4, 6, 16, 1, C.W); o.r(16, 7, 4, 2, C.Crd); o.r(5, 9, 14, 1, C.Br); // rolled rim
  for (const x of [6, 10, 14]) o.p(x, 7, C.Crd);
  o.r(3, 5, 2, 1, C.Cr); o.r(19, 5, 2, 1, C.Crd); // corners
  o.m(['..bb.', '.bbab', 'bbabb', 'babb.', '.bb..'], 9, 13, { a: C.Crd, b: C.Br }); o.r(8, 20, 8, 1, C.R);
}
