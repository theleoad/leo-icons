import { C } from '../kit.mjs';
// A closed book lying at an angle
export function draw(o) {
  o.poly([[3, 4], [17, 2], [21, 5], [21, 20], [7, 22], [3, 19]], C.T); o.poly([[17, 2], [21, 5], [21, 20], [18, 20], [17, 17]], C.Cr); o.l(19, 5, 19, 19, C.Crd);
  o.poly([[3, 19], [17, 17], [21, 20], [7, 22]], C.Cr); o.l(5, 20, 18, 18, C.Crd); o.r(3, 4, 2, 15, C.Td); o.r(8, 7, 6, 1, C.W); o.r(8, 9, 4, 1, C.W); o.r(12, 13, 2, 3, C.A);
}
