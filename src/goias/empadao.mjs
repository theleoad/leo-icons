import { C } from '../kit.mjs';
// Empadao goiano seen from above, with one slice already gone
export function draw(o) {
  o.d(12, 12, 11, C.Rd); o.d(11.6, 11.6, 10.4, C.R); o.l(4, 6, 6, 4, C.Rl); o.l(3, 9, 4, 6, C.Rl);
  o.d(12, 12, 9, C.Ad);
  for (let a = 0; a < 360; a += 24) { const t = a * Math.PI / 180; o.r(Math.round(12 + 7.6 * Math.cos(t) - 1), Math.round(12 + 7.6 * Math.sin(t) - 1), 2, 2, C.Al); }
  o.d(12, 12, 6.8, C.A); o.r(7, 8, 4, 1, C.Al); o.r(7, 9, 1, 2, C.Al);
  o.r(13, 6, 2, 2, C.Gr); o.p(13, 6, C.Grl); // an olive on top
  for (let y = 12; y < 21; y++) for (let x = 12; x < 21; x++) if (Math.hypot(x + .5 - 12, y + .5 - 12) < 9) o.p(x, y, C.Brd);
  o.r(12, 12, 9, 1, C.Crd); o.r(12, 12, 1, 9, C.Crd);
  [C.W, C.W, C.R, C.R, C.Gr, C.W, C.A, C.R].forEach((c, i) => { if (i < 7) o.r(13 + i, 13, 1, 2, c); }); // chicken, sausage, olive and egg
  [C.R, C.R, C.W, C.W, C.Gr].forEach((c, i) => o.r(13, 15 + i, 1, 1, c));
}
