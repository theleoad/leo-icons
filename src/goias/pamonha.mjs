import { C } from '../kit.mjs';
// Pamonha: sweet corn dough wrapped in its own husk
export function draw(o) {
  o.r(7, 2, 10, 10, C.A); o.r(6, 3, 12, 9, C.A); o.r(7, 2, 9, 1, C.Al); o.r(6, 3, 2, 8, C.Al); o.r(16, 4, 2, 8, C.Ad); o.p(11, 5, C.Ad); o.p(13, 7, C.Ad); o.p(10, 8, C.Ad);
  o.poly([[2, 5], [7, 9], [12, 13], [12, 23], [6, 23], [4, 20]], C.Grl); o.poly([[22, 5], [17, 9], [12, 13], [12, 23], [18, 23], [20, 20]], C.Gr);
  o.poly([[9, 8], [12, 11], [15, 8], [15, 23], [9, 23]], '#C9DE9A'); o.l(12, 11, 12, 22, C.Grl);
  o.l(4, 8, 7, 21, C.Gr); o.l(19, 8, 16, 21, C.Grd); 
  o.r(4, 16, 16, 2, C.Crd); o.r(4, 17, 16, 1, C.Brl); o.r(10, 15, 4, 4, C.Crd); o.r(11, 16, 2, 2, C.Brl); o.l(10, 19, 8, 21, C.Crd); o.l(13, 19, 15, 21, C.Crd);
}
