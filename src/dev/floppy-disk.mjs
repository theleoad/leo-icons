import { C } from '../kit.mjs';
// A floppy disk, still the icon for saving
export function draw(o) {
  o.poly([[2, 2], [19, 2], [22, 5], [22, 22], [2, 22]], C.N); o.r(2, 2, 17, 1, C.Nl); o.r(2, 2, 1, 20, C.Nl); o.r(21, 5, 1, 17, C.Nd); o.r(2, 21, 20, 1, C.Nd);
  o.r(6, 2, 11, 7, C.Gm); o.r(6, 2, 11, 1, C.G); o.r(6, 2, 1, 7, C.G); o.r(13, 3, 2, 5, C.Il);
  o.r(5, 12, 14, 9, C.W); o.r(5, 12, 14, 2, C.R); o.r(5, 12, 14, 1, C.Rl); o.r(7, 16, 10, 1, C.Gm); o.r(7, 18, 7, 1, C.Gm);
}
