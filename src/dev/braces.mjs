import { C } from '../kit.mjs';
// Curly braces with something inside
export function draw(o) {
  const L = ['...rrr', '..rrrr', '..rr..', '..rr..', '..rr..', '..rr..', '.rrr..', 'rrr...', 'rrr...', '.rrr..', '..rr..', '..rr..', '..rr..', '..rr..', '..rrrr', '...rrr'];
  L.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') { o.p(1 + x, 4 + y, y < 7 ? C.Rl : C.R); o.p(22 - x, 4 + y, y < 7 ? C.R : C.Rd); } }));
  for (const [x, c, l] of [[8, C.A, C.Al], [11, C.A, C.Al], [14, C.A, C.Al]]) { o.r(x, 11, 2, 2, c); o.p(x, 11, l); }
}
