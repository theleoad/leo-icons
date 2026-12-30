// Palette and drawing tools shared by every pack. All drawings use a 24 x 24 grid.
export const SIZE = 24;
export const OUTLINE = '#0E0814';
// A name alone is the base tone; d is darker, l is lighter
export const C = {
  T: '#3B9AA0',
  Td: '#23656B',
  Tl: '#7CCBCB',
  A: '#FAB334',
  Ad: '#D98A1E',
  Al: '#FFDB8A',
  R: '#D9604C',
  Rd: '#A53A36',
  Rl: '#F2957C',
  Cr: '#FBE9D2',
  Crd: '#E7C9A4',
  W: '#FFFFFF',
  G: '#DAD9E3',
  Gm: '#A7A4BA',
  Gd: '#6C6880',
  N: '#24406B',
  Nd: '#182644',
  Nl: '#4A6FA5',
  Br: '#7A4420',
  Brd: '#4F2A14',
  Brl: '#B0713F',
  Gr: '#5FA052',
  Grd: '#3B7440',
  Grl: '#94C97B',
  I: '#1B1722',
  Il: '#3A3342',
  V: '#6B5B95',
  Glass: '#CFE7E8',
};

export function canvas() {
  const n = SIZE, g = Array.from({ length: n }, () => Array(n).fill(null));
  const o = {
    g,
    // one pixel
    p(x, y, c) { if (x >= 0 && x < n && y >= 0 && y < n) g[y][x] = c; },
    // rectangle
    r(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) o.p(x + i, y + j, c); },
    // ellipse, by center and radius
    d(cx, cy, rx, c, ry = rx) { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2 <= 1) o.p(x, y, c); },
    // line
    l(x0, y0, x1, y1, c) { const s = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= s; i++) o.p(Math.round(x0 + (x1 - x0) * i / s), Math.round(y0 + (y1 - y0) * i / s), c); },
    // polygon
    poly(pts, c) {
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        let inside = false; const X = x + .5, Y = y + .5;
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [a, b] = pts[i], [e, f] = pts[j]; if ((b > Y) !== (f > Y) && X < (e - a) * (Y - b) / (f - b) + a) inside = !inside; }
        if (inside) o.p(x, y, c);
      }
    },
    // rows of characters, each one mapped to a color
    m(rows, x0, y0, map) { rows.forEach((r, y) => [...r].forEach((ch, x) => { if (map[ch]) o.p(x0 + x, y0 + y, map[ch]); })); },
  };
  return o;
}

// Runs a drawing and adds the outline around it. Steam and sparks go in `after`, without outline.
export function render({ draw, after }) {
  const o = canvas(); draw(o);
  const s = o.g.map((r) => r.slice());
  s.forEach((r, y) => r.forEach((c, x) => { if (c && (x === 0 || y === 0 || x === SIZE - 1 || y === SIZE - 1)) throw new Error(`pixel ${x},${y} leaves no room for the outline`); }));
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) if (!s[y][x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => s[y + b]?.[x + a])) o.g[y][x] = OUTLINE;
  after?.(o);
  return o.g;
}
