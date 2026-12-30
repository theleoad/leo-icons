import { C } from '../kit.mjs';
// An opening bracket, a slash and a closing bracket
export function draw(o) {
  const L = ['....tt', '...ttt', '..ttt.', '.ttt..', 'ttt...', 'ttt...', '.ttt..', '..ttt.', '...ttt', '....tt'];
  L.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') { o.p(1 + x, 7 + y, y < 5 ? C.Tl : C.T); o.p(22 - x, 7 + y, y < 5 ? C.T : C.Td); } }));
  for (let y = 0; y < 18; y++) { const x = Math.round(12 - y * 3 / 17); o.r(x, 3 + y, 3, 1, C.A); o.p(x, 3 + y, C.Al); o.p(x + 2, 3 + y, C.Ad); }
}
