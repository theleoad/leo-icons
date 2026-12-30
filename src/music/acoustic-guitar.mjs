import { C } from '../kit.mjs';
// An acoustic guitar, drawn along its own axis: u runs from the body to the head, v goes across
export function draw(o) {
  for (let y = 1; y < 23; y++) for (let x = 1; x < 23; x++) {
    const X = x + .5 - 7.5, Y = y + .5 - 16.5, u = (X - Y) / Math.SQRT2, v = (X + Y) / Math.SQRT2, a = Math.abs(v);
    const low = Math.hypot(u + 1.8, v) / 5.7, high = Math.hypot(u - 5.2, v) / 4.2, body = Math.min(low, high);
    if (body < 1) o.p(x, y, body > .78 ? (v < 0 ? C.Al : C.Br) : C.Ad); // two bouts and the waist between them
    const hole = Math.hypot(u - 3.4, v); if (hole < 2.5) o.p(x, y, hole < 1.7 ? C.I : C.Brl);
    if (u > 5 && u < 16.6 && a < 1.3) o.p(x, y, v < 0 ? C.Br : C.Brd);
    if (u >= 16.6 && u < 20.6 && a < 2.2) o.p(x, y, v < -.6 ? C.Brl : C.Br);
    if (Math.abs(u + 3.2) < .8 && a < 2.6) o.p(x, y, C.Brd);
  }
  for (const [x, y] of [[13, 10], [15, 8], [17, 6], [19, 2], [21, 4]]) o.p(x, y, C.G);
}
