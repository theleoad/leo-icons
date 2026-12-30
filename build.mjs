// Writes every pack (SVG, PNG and a cover) and the showcase. Run: node build.mjs [pack]
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { deflateSync, crc32 } from 'node:zlib';
import { SIZE, render } from './src/kit.mjs';
import { writePage } from './site/page.mjs';

const PNG_SCALE = 8, COVER_SCALE = 5, COLUMNS = 6, PAPER = '#F2F2EE';
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

function svg(g) {
  const by = {};
  g.forEach((r, y) => { for (let x = 0; x < SIZE;) { const c = r[x]; let n = 1; while (x + n < SIZE && r[x + n] === c) n++; if (c) by[c] = (by[c] ?? '') + `M${x} ${y}h${n}v1h-${n}z`; x += n; } });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}" shape-rendering="crispEdges">${Object.entries(by).map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join('')}</svg>\n`;
}

// A plain PNG writer, so the project needs no dependency
function png(w, h, at) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = at(x, y); if (c) raw.set([...rgb(c), 255], y * (w * 4 + 1) + 1 + x * 4); }
  const chunk = (type, data) => { const b = Buffer.concat([Buffer.from(type), data]), n = Buffer.alloc(4), k = Buffer.alloc(4); n.writeUInt32BE(data.length); k.writeUInt32BE(crc32(b)); return Buffer.concat([n, b, k]); };
  const head = Buffer.alloc(13); head.writeUInt32BE(w, 0); head.writeUInt32BE(h, 4); head.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const packs = readdirSync(new URL('src/', import.meta.url), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
for (const pack of packs.filter((p) => !process.argv[2] || p === process.argv[2])) {
  const out = new URL(`packs/${pack}/`, import.meta.url), icons = [];
  rmSync(out, { recursive: true, force: true });
  for (const d of ['svg', 'png']) mkdirSync(new URL(d, out), { recursive: true });
  for (const f of readdirSync(new URL(`src/${pack}/`, import.meta.url)).filter((f) => f.endsWith('.mjs'))) {
    const name = f.slice(0, -4), g = render(await import(`./src/${pack}/${f}`));
    icons.push(g);
    writeFileSync(new URL(`svg/${name}.svg`, out), svg(g));
    writeFileSync(new URL(`png/${name}.png`, out), png(SIZE * PNG_SCALE, SIZE * PNG_SCALE, (x, y) => g[Math.floor(y / PNG_SCALE)][Math.floor(x / PNG_SCALE)]));
  }
  const cell = SIZE + 8, cols = Math.min(COLUMNS, icons.length), W = cols * cell + 8, H = Math.ceil(icons.length / cols) * cell + 8;
  writeFileSync(new URL('cover.png', out), png(W * COVER_SCALE, H * COVER_SCALE, (X, Y) => {
    const x = Math.floor(X / COVER_SCALE) - 8, y = Math.floor(Y / COVER_SCALE) - 8;
    if (x < 0 || y < 0 || x % cell >= SIZE || y % cell >= SIZE) return PAPER;
    return icons[Math.floor(y / cell) * cols + Math.floor(x / cell)]?.[y % cell][x % cell] ?? PAPER;
  }));
  console.log(`${pack}: ${icons.length}`);
}
writePage();
