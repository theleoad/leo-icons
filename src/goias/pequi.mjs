import { C } from '../kit.mjs';
// Pequi: the green fruit cut open, with its golden pits. Never bite them, there are thorns inside
export function draw(o) {
  o.r(11, 1, 2, 3, C.Br); o.poly([[13, 3], [16, 1], [22, 1], [18, 5]], C.Grd); o.l(14, 3, 19, 2, C.Gr);
  o.d(12, 13.5, 10.9, C.Grd, 9.4); o.d(11.4, 13, 10.2, C.Gr, 8.8); o.l(2, 12, 5, 7, C.Grl); o.l(3, 12, 6, 7, C.Grl);
  o.d(12, 13.5, 8.8, C.Cr, 7.5);
  const pit = (x, y, rx, ry) => { o.d(x, y, rx, C.Brl, ry); o.d(x - .2, y - .3, rx - .7, C.Ad, ry - .6); o.d(x - .6, y - .8, rx - 1.2, C.A, ry - 1.2); o.r(Math.floor(x - rx / 2), Math.floor(y - ry / 2), 2, 1, C.Al); };
  pit(12, 10, 4.6, 3.9); pit(8, 16, 4.2, 4); pit(16, 16, 4.2, 4);
}
