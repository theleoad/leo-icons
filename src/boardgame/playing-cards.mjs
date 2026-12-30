import { C } from '../kit.mjs';
// The ace of spades over a face-down card
export function draw(o) {
  o.r(2, 2, 13, 18, C.R); o.r(2, 2, 13, 1, C.Rl); o.r(2, 2, 1, 18, C.Rl); o.r(4, 4, 9, 14, C.Rd);
  for (let y = 5; y < 18; y += 2) for (let x = 5; x < 9; x += 2) o.p(x, y, C.Rl);
  o.r(8, 4, 15, 19, C.I); o.r(9, 5, 13, 17, C.W); o.r(21, 6, 1, 16, C.G); o.r(9, 21, 13, 1, C.G);
  o.m(['....a....', '...aaa...', '..aaaaa..', '.aaaaaaa.', '.aaaaaaa.', '.aa.a.aa.', '....a....', '...aaa...'], 11, 10, { a: C.Nd });
  o.m(['.a.', 'a.a', 'aaa', 'a.a'], 10, 6, { a: C.Nd }); o.m(['a.a', 'aaa', 'a.a', '.a.'], 18, 17, { a: C.Nd });
  o.r(22, 4, 1, 19, null); o.r(8, 22, 15, 1, null);
}
