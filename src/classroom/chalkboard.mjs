import { C } from '../kit.mjs';
// A chalkboard on its stand
export function draw(o) {
  for (const [a, b, c] of [[7, 4, C.Br], [8, 5, C.Brd], [16, 19, C.Br], [15, 18, C.Brd]]) o.l(a, 17, b, 22, c);
  o.r(1, 2, 22, 15, C.Br); o.r(1, 2, 22, 1, C.Brl); o.r(3, 4, 18, 11, '#2F5A4A'); o.r(3, 4, 18, 1, '#24483B');
  o.m(['..w', '.w.', 'w..', '.w.', '..w'], 5, 6, { w: C.W }); o.m(['w..', '.w.', '..w', '.w.', 'w..'], 16, 6, { w: C.W }); o.m(['...a', '..a.', '..a.', '.a..', 'a...'], 10, 6, { a: C.A });
  o.r(6, 13, 5, 1, C.Tl); o.r(12, 13, 3, 1, C.Rl); o.r(1, 16, 22, 1, C.Brl); o.r(15, 15, 3, 1, C.W);
}
