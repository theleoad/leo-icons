import { C } from '../kit.mjs';
// The mouse pointer
const ROWS = ['w', 'ww', 'wWw', 'wWWw', 'wWWWw', 'wWWWWw', 'wWWWWWw', 'wWWWWWWw', 'wWWWWWWWw', 'wWWWWWWWWw', 'wWWWWWWWWWw', 'wWWWWWWWWWWg', 'wWWWWWWWgggg', 'wWWWgWWWg', 'wWWg.gWWWg', 'wWg...WWWg', 'wg....gWWWg', 'g......WWWg', '.......gWWWg', '........WWg', '.........g'];
export function draw(o) { o.m(ROWS, 6, 1, { w: C.W, W: C.W, g: C.Gm }); }
