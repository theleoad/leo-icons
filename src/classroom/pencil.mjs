import { C } from '../kit.mjs';
// A sharp pencil with its eraser
export function draw(o) {
  for (let y = 1; y < 23; y++) for (let x = 1; x < 23; x++) {
    const X = x + .5 - 1.5, Y = y + .5 - 22.5, u = (X - Y) / Math.SQRT2, v = (X + Y) / Math.SQRT2; // u runs from the tip to the eraser
    if (u < 0 || u > 26 || Math.abs(v) > Math.min(3, u * .42 + .35)) continue;
    o.p(x, y, u < 3 ? C.I : u < 7 ? (v < 0 ? C.Cr : C.Crd) : u < 19 ? (v < -1 ? C.Tl : v < 1 ? C.T : C.Td) : u < 21.5 ? (v < 0 ? C.G : C.Gm) : v < 0 ? C.Rl : C.R);
  }
}
