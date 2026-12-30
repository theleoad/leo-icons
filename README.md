![leo/icons: two rows of pixel icons under the logo](cover.png)

# leo/icons

Free 8-bit icons about the things I like: coffee, music, board games, teaching, code and Goiás, the state in the middle of Brazil where I live.

Every icon sits on the same 24 x 24 grid, with one palette, one dark outline and light coming from the top left, so you can mix the packs.

**[See, search and copy them all](https://theleoad.github.io/leo-icons/)**

## Packs

### Coffee

![Coffee pack](packs/coffee/cover.png)

### Music

![Music pack](packs/music/cover.png)

### Board games

![Board games pack](packs/boardgame/cover.png)

### Classroom

![Classroom pack](packs/classroom/cover.png)

### Dev

![Dev pack](packs/dev/cover.png)

### Goiás

Pequi, pamonha, the maned wolf, the masked riders of the Cavalhadas: the food, the savanna and the traditions of my state.

![Goiás pack](packs/goias/cover.png)

## Use

Download a pack, or all of them, from the [latest release](https://github.com/theleoad/leo-icons/releases/latest). Each one has:

- `svg/`: 24 x 24, sharp at any size
- `png/`: 192 x 192, transparent background

Or link straight to an icon, with nothing to install:

```html
<img src="https://cdn.jsdelivr.net/gh/theleoad/leo-icons@1.0.0/packs/coffee/svg/mug.svg" width="48" height="48" alt="">
```

Or install the package:

```sh
npm install @theleoad/icons
```

```js
import pequi from '@theleoad/icons/goias/pequi.svg';
```

The path is always `pack/icon.svg` or `pack/icon.png`. What you get from the import depends on your bundler: in Vite it is the address of the image.

Pixels look best at multiples of 24: 24, 48, 72, 96. When you scale a PNG in the browser, add `image-rendering: pixelated`.

## Draw your own

Each icon is a small file that paints on the grid with code. You need Node 22.2 or later and nothing else.

```js
// src/coffee/my-cup.mjs
import { C } from '../kit.mjs';

export function draw(o) {
  o.r(5, 8, 11, 12, C.T);  // rectangle: x, y, width, height, color
  o.r(5, 8, 2, 12, C.Tl);  // light on the left
  o.r(16, 10, 4, 6, C.T);  // handle
  o.r(17, 12, 1, 2, null); // null erases
}
```

```sh
node build.mjs coffee
```

The build adds the outline and writes the SVG, the PNG and the pack cover. Leave a free pixel on every side, because the outline needs it. The palette and the drawing tools are in `src/kit.mjs`.

The `ideas/` folder keeps drawings that did not make it into a pack.

## License

[MIT](LICENSE). Use the icons anywhere, including in commercial work. Keep the license notice when you redistribute them.

Made by [Leo AD](https://theleoad.com).
