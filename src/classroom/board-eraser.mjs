import { C } from '../kit.mjs';
// A board eraser wiping the lesson away
export function draw(o) {
  o.r(1, 1, 22, 22, '#2F5A4A'); o.r(1, 1, 22, 1, '#24483B'); o.r(1, 1, 1, 22, '#24483B');
  o.m(['.ww...w..', 'w..w.ww..', '...w..w..', '..w...w..', '.wwww.www'], 3, 3, { w: C.W }); // what is left of the lesson
  o.r(14, 4, 6, 1, C.Al); o.r(14, 6, 4, 1, C.Al);
  for (const [x, y, w] of [[2, 12, 6], [3, 14, 4], [2, 16, 5], [3, 18, 4]]) o.r(x, y, w, 1, '#5E8575'); // chalk smear
  o.r(7, 10, 15, 11, C.I); o.r(8, 11, 13, 5, C.Brl); o.r(8, 11, 13, 1, C.Crd); o.r(8, 15, 13, 1, C.Br); o.r(10, 13, 9, 1, C.Br);
  o.r(8, 16, 13, 4, C.Gm); o.r(8, 16, 13, 1, C.Gd); for (let x = 9; x < 21; x += 2) o.r(x, 17, 1, 2, C.Gd); o.r(8, 19, 13, 1, C.W);
}
