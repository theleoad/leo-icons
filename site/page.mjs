// Writes index.html, the showcase, from the names and the packs. Called by build.mjs
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { PACKS, NAMES } from '../src/names.mjs';

const root = new URL('../', import.meta.url);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const VERSION = '1.0.0', REPO = 'https://github.com/theleoad/leo-icons', HOME = 'https://theleoad.github.io/leo-icons/';
const zip = (pack) => `${REPO}/releases/latest/download/leo-icons-${pack}.zip`;
const COVER = { coffee: 'dripper', music: 'cassette', boardgame: 'meeple', classroom: 'backpack', dev: 'rubber-duck', goias: 'pequi' };
const FOOTER = ['maned-wolf', 'buriti', 'church', 'colonial-house', 'ox-cart', 'ipe', 'armadillo'];

// <b data-pt="..">English</b>: app.js swaps the two
const t = (en, pt, tag = 'span', attrs = '') => `<${tag} data-pt="${esc(pt)}"${attrs ? ` ${attrs}` : ''}>${en}</${tag}>`;
// The drawing itself, inside the page: 144 icons in a single request
const art = (pack, name, size) => readFileSync(new URL(`packs/${pack}/svg/${name}.svg`, root), 'utf8').trim().replace(/<svg .*?>/, `<svg viewBox="0 0 24 24" width="${size}" height="${size}" shape-rendering="crispEdges" aria-hidden="true">`);
const logo = (cls) => `<span class="logo ${cls}" aria-hidden="true"><svg class="s"><use href="#lt"/></svg><b>leo</b><svg class="bar"><use href="#bar"/></svg><span class="word" data-first="i"><b>icons</b></span><svg class="s"><use href="#gt"/></svg></span>`;

export function writePage() {
  for (const p in PACKS) for (const n in NAMES[p]) if (!existsSync(new URL(`packs/${p}/svg/${n}.svg`, root))) throw new Error(`no drawing for ${p}/${n}`);
  const total = Object.values(NAMES).reduce((n, p) => n + Object.keys(p).length, 0);
  const sections = Object.entries(PACKS).map(([p, [en, pt, word, palavra]]) => `
    <section class="pack" data-pack="${p}" data-word="${word}" data-palavra="${palavra}" aria-labelledby="t-${p}">
      <div class="wide">
        <header>${t(esc(en), pt, 'h2', `id="t-${p}"`)}<a class="btn small" href="${zip(p)}">${t('Download pack', 'Baixar o pack')}</a></header>
        <ul>${Object.entries(NAMES[p]).map(([n, [a, b, k]]) => `
          <li data-k="${esc(`${a} ${b} ${k} ${n} ${en} ${pt}`)}"><a href="#${p}/${n}">${art(p, n, 72)}${t(esc(a), b)}</a></li>`).join('')}
        </ul>
      </div>
    </section>`).join('');

  writeFileSync(new URL('index.html', root), `<!doctype html>
<!-- Written by site/page.mjs. Edit that file and run: node build.mjs -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>leo/icons: free 8-bit icons</title>
<meta name="description" content="Free 8-bit icons about coffee, music, board games, teaching, code and Goiás. Copy the SVG, link to it or download the packs.">
<meta name="theme-color" content="#F2F2EE">
<link rel="canonical" href="${HOME}">
<meta property="og:type" content="website">
<meta property="og:title" content="leo/icons: free 8-bit icons">
<meta property="og:description" content="Coffee, music, board games, teaching, code and Goiás. SVG and PNG.">
<meta property="og:url" content="${HOME}">
<meta property="og:image" content="${HOME}cover.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="packs/dev/svg/code-tag.svg">
<link rel="preload" href="site/fonts/lexend.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="site/style.css">
</head>
<body data-version="${VERSION}">
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="lt" viewBox="0 0 72 174"><path d="M30.911 96.14 63.248 65.047v-1.243L47.072 47.84 0 94.502v3.078l47.072 46.647 16.176-15.948v-1.228z"/></symbol><symbol id="gt" viewBox="0 0 72 174"><path d="M8.77 127.051v1.228l16.176 15.948L72 97.58v-3.078L24.946 47.84 8.77 63.804v1.243L41.091 96.14z"/></symbol><symbol id="bar" viewBox="0 0 94.3 173.6"><path d="M68.1 0 0 173.6h25.9L94.3 0z"/></symbol></svg>
<a class="skip" href="#icons">${t('Skip to the icons', 'Pular para os ícones')}</a>

<header class="top wide">
  <nav aria-label="Links">
    <button id="lang" type="button" lang="pt-BR">Português</button>
    <a href="${REPO}">GitHub</a>
  </nav>
  <div class="hero">
    <div>
      <h1><span class="sr">leo/icons</span>${logo('big')}</h1>
      ${t('Free 8-bit icons about coffee, music, board games, teaching, code and Goiás, the place in Brazil I call home.', 'Ícones 8 bits grátis sobre café, música, boardgame, sala de aula, código e Goiás, que é de onde eu sou.', 'p')}
      <div class="row">
        <a class="btn main" href="${zip('all')}">${t('Download everything', 'Baixar tudo')}</a>
        ${t('SVG and PNG, free for any use', 'SVG e PNG, livre para qualquer uso', 'span', 'class="note"')}
      </div>
    </div>
    <a class="stage" id="stage" href="#coffee/dripper"><canvas width="24" height="24" aria-hidden="true"></canvas><span id="stage-name">Dripper</span></a>
  </div>
</header>

<div class="tools" id="icons">
  <div class="wide">
    <a class="home" href="#" aria-label="leo/icons">${logo('mini')}</a>
    <label class="search">${art('dev', 'magnifier', 24)}<span class="sr" data-pt="Buscar ícones">Search icons</span><input id="q" type="search" autocomplete="off" spellcheck="false" placeholder="Search: duck" data-ph="Buscar: pato"></label>
    <div class="chips" role="group" aria-label="Packs">
      <button type="button" data-go="" aria-pressed="true">${t('All', 'Todos')}</button>${Object.entries(PACKS).map(([p, [en, pt]]) => `
      <button type="button" data-go="${p}" aria-pressed="false">${art(p, COVER[p], 24)}${t(esc(en), pt)}</button>`).join('')}
    </div>
  </div>
</div>
<p class="sr" id="live" role="status"></p>

<main>${sections}
  <div class="none wide" id="none" hidden>${art('dev', 'rubber-duck', 144)}${t('Not even the duck found that one.', 'Nem o pato achou esse.', 'p')}<a class="btn" href="${REPO}/issues/new">${t('Ask for this icon', 'Pedir esse ícone')}</a></div>
</main>

<footer>
  <div class="wide">
    <p>${t('Drawn in Goiás by', 'Desenhado em Goiás por')} <a href="https://theleoad.com">Leo AD</a>. ${t('Use them anywhere, including in paid work.', 'Use onde quiser, inclusive em trabalho pago.')} <a href="${REPO}/blob/main/LICENSE">${t('MIT license', 'Licença MIT')}</a></p>
  </div>
  <div class="street" aria-hidden="true">${FOOTER.map((n) => art('goias', n, 96)).join('')}</div>
</footer>

<dialog id="card" aria-labelledby="c-name">
  <div class="view" id="c-view" aria-hidden="true"></div>
  <div class="info">
    <p id="c-pack"></p>
    <h2 id="c-name"></h2>
    <div class="acts">
      <button class="btn main" type="button" data-copy="svg">${t('Copy SVG', 'Copiar SVG')}</button>
      <button class="btn" type="button" data-copy="link">${t('Copy link', 'Copiar link')}</button>
      <button class="btn" type="button" data-copy="html">${t('Copy HTML', 'Copiar HTML')}</button>
    </div>
    <p class="down">${t('Download', 'Baixar')} <a id="c-svg" download>SVG</a> <a id="c-png" download>PNG</a></p>
    <div class="turn"><button type="button" data-turn="-1">${t('Previous', 'Anterior')}</button><button type="button" data-turn="1">${t('Next', 'Próximo')}</button></div>
  </div>
  <button class="close" type="button" aria-label="Close" data-label="Fechar"><svg viewBox="0 0 7 7" width="21" height="21" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 0h1v1h1v1h1v1h1V2h1V1h1V0h1v1H6v1H5v1H4v1h1v1h1v1h1v1H6V6H5V5H4V4H3v1H2v1H1v1H0V6h1V5h1V4h1V3H2V2H1V1H0z"/></svg></button>
</dialog>
<script type="module" src="site/app.js"></script>
</body>
</html>
`);
  console.log(`index.html: ${total}`);
}
