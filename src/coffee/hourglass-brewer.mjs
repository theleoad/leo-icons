import { C } from '../kit.mjs';
// A glass brewer shaped like an hourglass, with a wooden collar tied by a cord
export function draw(o) {
  o.poly([[4, 1], [20, 1], [15, 10], [9, 10]], C.Glass); o.r(4, 1, 1, 2, C.W);
  o.poly([[6, 1], [18, 1], [13, 10], [11, 10]], C.W); o.poly([[14, 1], [18, 1], [13, 10], [12, 10]], C.G); // paper
  o.poly([[8, 4], [16, 4], [13, 9], [11, 9]], C.Br); o.r(8, 4, 5, 1, C.Brl);
  o.poly([[9, 13], [15, 13], [21, 20], [20, 23], [4, 23], [3, 20]], C.Glass); // bottom
  for (let y = 17; y < 23; y++) for (let x = 0; x < 24; x++) if (o.g[y][x]) o.p(x, y, x > 16 ? C.Brd : y === 17 ? C.Brl : C.Br); // coffee fills the glass from here down
  o.l(8, 15, 7, 16, C.W); o.r(5, 19, 1, 3, C.Brl);
  o.r(8, 9, 8, 5, C.Brl); o.r(8, 9, 8, 1, C.Crd); o.r(14, 10, 2, 4, C.Br); // collar
  o.r(8, 11, 8, 1, C.Brd); o.r(11, 11, 2, 2, C.A); o.p(12, 12, C.Ad); o.p(10, 13, C.Brd); o.p(13, 13, C.Brd);
}
