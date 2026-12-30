import { C } from '../kit.mjs';
// A hand of cards: ace, king and queen
const LETTER = { A: ['.a.', 'a.a', 'aaa', 'a.a', 'a.a'], K: ['a.a', 'a.a', 'aa.', 'a.a', 'a.a'], Q: ['aaa', 'a.a', 'a.a', 'aaa', '..a'] };
export function draw(o) {
  for (const [x, y, k, c, suit] of [[1, 4, 'A', C.R, ['a.a', 'aaa', '.a.']], [6, 2, 'K', C.Nd, ['.a.', 'aaa', '.a.']], [11, 3, 'Q', C.R, ['.a.', 'aaa', '.a.']]]) {
    for (let j = y - 1; j < y + 19; j++) for (let i = x - 1; i < x + 12; i++) if (o.g[j]?.[i]) o.p(i, j, C.I);
    o.r(x, y, 12, 18, C.W); o.r(x, y + 17, 12, 1, C.G);
    o.m(LETTER[k], x + 1, y + 1, { a: c }); o.m(suit, x + 1, y + 7, { a: c });
  }
  o.r(22, 4, 1, 17, C.G); o.m(['...a...', '..aaa..', '.aaaaa.', 'aaaaaaa', '.aaaaa.', '..aaa..', '...a...'], 15, 11, { a: C.R });
}
