import { C } from '../kit.mjs';
// A terminal waiting for a command
export function draw(o) {
  o.r(1, 3, 22, 18, C.I); o.r(1, 3, 22, 4, C.Gd); o.r(1, 3, 22, 1, C.Gm); o.r(3, 4, 2, 2, C.R); o.r(6, 4, 2, 2, C.A); o.r(9, 4, 2, 2, C.Grl);
  o.m(['a...', 'aa..', '.aa.', '..aa', '.aa.', 'aa..', 'a...'], 4, 9, { a: C.Grl }); o.r(10, 14, 6, 2, C.W);
  o.r(4, 18, 5, 1, C.T); o.r(10, 18, 8, 1, C.Gd);
}
