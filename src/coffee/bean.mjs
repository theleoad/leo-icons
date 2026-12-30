import { C } from '../kit.mjs';
// One roasted bean, large, with its curved crease
export function draw(o) {
  const cos = Math.cos(-.85), sin = Math.sin(-.85);
  for (let y = 1; y < 23; y++) for (let x = 1; x < 23; x++) {
    const X = x + .5 - 12, Y = y + .5 - 12, u = (X * cos + Y * sin) / 11, v = (-X * sin + Y * cos) / 7.8;
    if (u * u + v * v > 1) continue;
    const mid = v - Math.sin(u * 3) * .3;
    o.p(x, y, Math.abs(mid) < .12 ? C.I : mid > 0 && mid < .26 ? C.Brl : v < -.5 && u < .5 && u > -.6 ? C.Brl : v > .66 ? C.Brd : C.Br);
  }
}
