import { C } from '../kit.mjs';
// Four colored cards behind a plus four
export function draw(o) {
  const card = (x, y, w, h, c) => { for (let j = y - 1; j < y + h; j++) for (let i = x - 1; i < x + w; i++) if (o.g[j]?.[i]) o.p(i, j, C.I); o.r(x, y, w, h, c); };
  for (const [x, y, c, l] of [[1, 9, C.R, C.Rl], [4, 6, C.A, C.Al], [7, 3, C.Gr, C.Grl], [10, 1, C.Nl, C.Tl]]) { card(x, y, 11, 13, c); o.r(x, y, 11, 1, l); o.r(x, y, 1, 13, l); }
  card(11, 5, 12, 18, C.W); o.r(12, 6, 10, 16, C.I);
  o.m(['....a.a', '.a..a.a', 'aaa.aaa', '.a....a', '......a'], 13, 8, { a: C.W });
  o.r(14, 15, 3, 3, C.R); o.r(17, 15, 3, 3, C.A); o.r(14, 18, 3, 3, C.Gr); o.r(17, 18, 3, 3, C.Nl);
}
