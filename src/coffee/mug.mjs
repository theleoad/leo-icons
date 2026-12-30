import { C } from '../kit.mjs';
// A steaming mug
export function draw(o) {
  o.r(4, 9, 12, 12, C.T); o.r(4, 9, 2, 12, C.Tl); o.r(14, 9, 2, 12, C.Td); o.r(4, 9, 12, 2, C.Brd); o.r(5, 9, 10, 1, C.Br);
  o.r(17, 11, 4, 2, C.T); o.r(20, 12, 2, 5, C.T); o.r(17, 16, 4, 2, C.Td);
}
export function after(o) {
  for (const x of [7, 12]) for (const [dx, y] of [[0, 6], [0, 5], [1, 4], [1, 3], [0, 2]]) o.p(x + dx, y, C.Gm);
}
