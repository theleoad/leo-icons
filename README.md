# 8-bit icons

Working name. Small packs of pixel icons drawn by code: 24 x 24 grid, one palette, dark outline, light from the top left.

- `src/kit.mjs`: palette and drawing tools
- `src/<pack>/<icon>.mjs`: one drawing per file
- `packs/<pack>/`: the result, in SVG and PNG, with a cover

Build everything with `node build.mjs`. It needs Node only, nothing to install.
