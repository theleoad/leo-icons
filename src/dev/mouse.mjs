import { C } from '../kit.mjs';
// A computer mouse
export function draw(o) {
  o.r(11, 1, 2, 4, C.Gd); 
  o.d(12, 13.5, 8, C.Gm, 9.4); o.d(11.4, 13, 7.2, C.G, 8.8); o.d(10.4, 12, 5.6, C.W, 7.4);
  for (let y = 4; y < 12; y++) { o.p(11, y, C.Gd); o.p(12, y, C.Gd); } for (let x = 4; x < 20; x++) if (o.g[12][x]) o.p(x, 12, C.Gd);
  o.r(10, 6, 4, 5, C.Gd); o.r(11, 7, 2, 3, C.R); o.p(11, 7, C.Rl);
}
