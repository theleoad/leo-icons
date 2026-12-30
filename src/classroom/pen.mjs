import { C } from '../kit.mjs';
// A clear ballpoint pen with a blue cap
export function draw(o) {
  for (let y = 1; y < 23; y++) for (let x = 1; x < 23; x++) {
    const X = x + .5 - 1.5, Y = y + .5 - 22.5, u = (X - Y) / Math.SQRT2, v = (X + Y) / Math.SQRT2;
    if (u < 0 || u > 27 || Math.abs(v) > (u < 5 ? u * .4 + .4 : u < 16 ? 2.2 : 2.9)) continue;
    o.p(x, y, u < 2 ? C.Gd : u < 5 ? C.A : u < 16 ? (Math.abs(v) < .8 ? C.N : v < 0 ? C.W : C.Glass) : u < 17.5 ? C.Nd : v < -1 ? C.Nl : v < 1.4 ? C.N : C.Nd);
  }
  o.l(15, 12, 20, 7, C.Nl); o.l(16, 12, 21, 7, C.Nd); // clip
}
