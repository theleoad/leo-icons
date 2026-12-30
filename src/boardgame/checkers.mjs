import { C } from '../kit.mjs';
// A corner of a checkers board in the middle of a game
export function draw(o) {
  o.r(1, 1, 22, 22, C.Br); o.r(1, 1, 22, 1, C.Brl); o.r(1, 1, 1, 22, C.Brl); o.r(1, 22, 22, 1, C.Brd); o.r(22, 2, 1, 21, C.Brd);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = 2 + i * 5, y = 2 + j * 5; o.r(x, y, 5, 5, (i + j) % 2 ? C.Brd : C.Crd);
    const piece = { 1: [C.R, C.Rl, C.Rd], 2: [C.W, C.W, C.Gm] }[['0102', '1000', '0201', '2020'][j][i]];
    if (piece && (i + j) % 2) { o.r(x + 1, y, 3, 5, piece[0]); o.r(x, y + 1, 5, 3, piece[0]); o.r(x + 1, y, 2, 1, piece[1]); o.r(x + 1, y + 4, 3, 1, piece[2]); o.p(x + 4, y + 3, piece[2]); o.r(x + 2, y + 2, 1, 1, piece[2]); }
  }
}
