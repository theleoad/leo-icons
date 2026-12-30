import { C } from '../kit.mjs';
// Espetinho, the grilled skewer of every jantinha, with cassava on the side
const MEAT = '#A9512F', LIGHT = '#D3835A', DARK = '#74321D';
export function draw(o) {
  o.l(1, 22, 21, 2, C.Brl); o.l(2, 22, 22, 2, C.Crd);
  const chunk = (x, y) => {
    o.r(x, y - 1, 5, 7, C.I); o.r(x - 1, y, 7, 5, C.I); o.r(x, y, 5, 5, MEAT); o.r(x, y, 5, 1, LIGHT); o.r(x, y, 1, 4, LIGHT); o.r(x + 4, y + 1, 1, 4, DARK); o.r(x, y + 4, 5, 1, DARK);
    o.l(x + 1, y + 3, x + 3, y + 1, DARK); o.p(x, y, C.Cr); o.p(x + 1, y, C.Cr); // grill mark and fat
  };
  chunk(15, 3); chunk(10, 8); chunk(5, 13); o.p(9, 13, C.Crd); o.p(14, 8, C.Crd);
  for (const [x, y] of [[15, 15], [13, 19]]) { o.r(x, y, 7, 3, C.Al); o.r(x, y, 7, 1, C.Cr); o.r(x, y + 2, 7, 1, C.A); }
}
