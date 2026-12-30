import { C } from '../kit.mjs';
// The four of clubs, the strongest card in Brazilian truco
const CLUB = ['..aaa..', '..aaa..', 'aa.a.aa', 'aaaaaaa', 'aa.a.aa', '...a...', '..aaa..'];
export function draw(o) {
  o.r(3, 1, 18, 22, C.W); o.r(20, 2, 1, 21, C.G); o.r(3, 22, 18, 1, C.G);
  for (const x of [4, 12]) { o.m(CLUB, x, 6, { a: C.Nd }); o.m([...CLUB].reverse(), x, 14, { a: C.Nd }); }
  o.m(['a.a', 'aaa', '..a'], 4, 2, { a: C.R });
}
