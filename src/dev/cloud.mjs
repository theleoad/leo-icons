import { C } from '../kit.mjs';
// A cloud sending and receiving data
const UP = ['..aa..', '.aaaa.', 'aaaaaa', '..aa..', '..aa..', '..aa..'];
export function draw(o) {
  o.d(5.5, 10, 4.5, C.W); o.d(11, 6.5, 5.5, C.W); o.d(17.5, 9, 5, C.W); o.r(5, 9, 13, 5, C.W); o.r(0, 14, 24, 10, null);
  const s = o.g.map((r) => r.slice());
  s.forEach((r, y) => r.forEach((c, x) => { if (c && (!s[y + 1][x] || !s[y + 2][x] || !s[y][x + 1])) o.p(x, y, C.G); }));
  o.l(14, 7, 15, 6, C.G); o.r(14, 8, 1, 2, C.G); o.r(4, 9, 3, 1, C.G);
  o.m(UP, 4, 17, { a: C.T }); o.m([...UP].reverse(), 14, 17, { a: C.A });
}
