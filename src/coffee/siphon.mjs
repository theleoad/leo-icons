import { C } from '../kit.mjs';
// A siphon brewer: coffee up in the top globe, the bottom one over the flame
export function draw(o) {
  o.r(19, 3, 2, 18, C.Br); o.r(19, 3, 1, 18, C.Brl); o.r(18, 2, 4, 2, C.A); o.r(18, 2, 2, 1, C.Al); // stand
  o.r(11, 10, 8, 2, C.Gd); o.r(11, 10, 8, 1, C.Gm);
  o.r(3, 1, 13, 1, C.W); o.r(4, 2, 11, 5, C.Glass); o.r(5, 7, 9, 1, C.Glass); o.r(6, 8, 7, 1, C.Glass); // top globe
  o.r(4, 4, 11, 3, C.Br); o.r(5, 7, 9, 1, C.Br); o.r(6, 8, 7, 1, C.Br); o.r(4, 4, 11, 1, C.Brl); o.r(13, 5, 2, 2, C.Brd); o.r(12, 7, 2, 1, C.Brd); o.r(11, 8, 2, 1, C.Brd); o.r(5, 2, 1, 2, C.W); o.p(5, 5, C.Brl);
  o.r(8, 9, 3, 3, C.Gm); o.r(8, 9, 1, 3, C.G); o.r(10, 9, 1, 3, C.Gd);
  o.d(9.5, 15.5, 4.9, C.Glass, 4); o.r(9, 12, 1, 6, C.Gm); // bottom globe with the tube
  for (let y = 16; y < 20; y++) for (let x = 4; x < 15; x++) if (o.g[y][x] === C.Glass) o.p(x, y, y === 16 ? C.Tl : C.T);
  o.r(6, 13, 1, 2, C.W); o.p(9, 11, C.Gm);
  o.r(3, 21, 18, 2, C.Br); o.r(3, 21, 18, 1, C.Brl); o.r(18, 22, 3, 1, C.Brd);
}
export function after(o) {
  o.r(8, 19, 3, 2, C.A); o.p(9, 19, C.Al); o.p(9, 20, C.R); o.p(8, 20, C.R); o.p(10, 20, C.R); // flame, over the outline
}
