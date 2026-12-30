import { C } from '../kit.mjs';
// A compact disc catching the light
export function draw(o) {
  o.d(12, 12, 11, C.Gm); o.d(11.6, 11.6, 10.4, C.G);
  const beam = (a, b, c) => { for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) { const X = x + .5 - 12, Y = y + .5 - 12, r = Math.hypot(X, Y), t = Math.atan2(Y, X); if (r < 10 && r > 3 && t >= a && t < b) o.p(x, y, c); } };
  beam(-2.75, -2.45, C.Rl); beam(-2.45, -2.15, C.Al); beam(-2.15, -1.85, C.Tl);
  beam(.4, .7, C.Tl); beam(.7, 1, C.Al); beam(1, 1.3, C.Rl);
  beam(-.95, -.7, C.W); beam(2.2, 2.45, C.W);
  o.d(12, 12, 4, C.Gm); o.d(12, 12, 3.2, C.W); o.d(12, 12, 1.6, null);
}
