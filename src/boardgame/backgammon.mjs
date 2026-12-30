import { C } from '../kit.mjs';
// A backgammon board: two halves, the bar and a few checkers on the points
export function draw(o) {
  o.r(1, 1, 22, 22, C.Br); o.r(1, 1, 22, 1, C.Brl); o.r(1, 1, 1, 22, C.Brl); o.r(1, 22, 22, 1, C.Brd); o.r(22, 2, 1, 21, C.Brd);
  o.r(2, 3, 9, 18, C.Cr); o.r(13, 3, 9, 18, C.Cr); o.r(11, 2, 2, 20, C.Brd); o.r(11, 11, 2, 2, C.A);
  [2, 5, 8, 13, 16, 19].forEach((x, i) => { for (const top of [0, 1]) { const c = (i + top) % 2 ? C.R : C.T; for (let k = 0; k < 8; k++) k < 4 ? o.r(x, top ? 3 + k : 20 - k, 3, 1, c) : o.p(x + 1, top ? 3 + k : 20 - k, c); } });
  const chip = (x, y, dark) => { o.r(x, y + 1, 3, 1, dark ? C.I : C.W); o.r(x + 1, y, 1, 3, dark ? C.I : C.W); o.p(x + 1, y + 1, dark ? C.Gd : C.G); };
  chip(2, 3, 0); chip(2, 6, 0); chip(19, 3, 1); chip(19, 6, 1); chip(19, 9, 1); chip(8, 18, 1); chip(8, 15, 1); chip(13, 18, 0); chip(13, 15, 0); chip(13, 12, 0);
}
