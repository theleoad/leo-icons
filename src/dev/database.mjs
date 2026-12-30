import { C } from '../kit.mjs';
// A database: three stacked disks
const EDGE = [2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2]; // how much the round front rises at each side
export function draw(o) {
  EDGE.forEach((e, i) => {
    const x = 2 + i, base = i < 3 ? C.Tl : i > 15 ? C.Td : C.T;
    for (let y = 4; y < 23 - e; y++) o.p(x, y, base);
    for (const y of [10, 16]) o.p(x, y - e, C.I);
    for (const y of [11, 17]) o.p(x, y - e, i > 15 ? C.T : C.Tl);
  });
  o.d(12, 4.5, 10, C.Tl, 3.5); o.d(12, 4.5, 7, C.T, 1.6);
  for (const y of [8, 13, 19]) { o.r(14, y, 2, 1, C.A); o.r(11, y, 2, 1, C.Al); }
}
