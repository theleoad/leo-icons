// The showcase: search, packs, two languages and the card of each icon
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const CDN = `https://cdn.jsdelivr.net/gh/theleoad/leo-icons@${document.body.dataset.version}/`;
const packs = $$('.pack'), items = $$('.pack li'), q = $('#q'), card = $('#card'), live = $('#live');
const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let pt = false, pack = '', now = null;

items.forEach((li) => { li.key = plain(li.dataset.k); li.key = ` ${li.key} ${li.key.replace(/[-/]/g, ' ')}`; li.path = $('a', li).getAttribute('href').slice(1); });
const say = (en, br) => (pt ? br : en);
const nameOf = (li) => $('span', li).textContent;

/* ---------- Language ---------- */
$$('[data-pt]').forEach((el) => { el.dataset.en = el.textContent; });
function speak(br) {
  pt = br;
  document.documentElement.lang = pt ? 'pt-BR' : 'en';
  document.title = say('leo/icons: free 8-bit icons', 'leo/icons: ícones 8 bits grátis');
  $$('[data-pt]').forEach((el) => { el.textContent = pt ? el.dataset.pt : el.dataset.en; });
  q.dataset.first ??= q.placeholder; q.placeholder = pt ? q.dataset.ph : q.dataset.first;
  $('.close').setAttribute('aria-label', say('Close', 'Fechar'));
  $('#lang').textContent = say('Português', 'English'); $('#lang').lang = pt ? 'en' : 'pt-BR';
  if (now) fill(now);
  if (shown) $('#stage-name').textContent = nameOf(shown);
  word();
}
$('#lang').onclick = () => { speak(!pt); try { localStorage.lang = pt ? 'pt' : 'en'; } catch {} };

/* ---------- The small logo types where you are, as on theleoad.com ---------- */
const mini = $('.mini .word'), letters = $('b', mini);
let target = 'icons', typing = false;
function word() {
  document.body.classList.toggle('stuck', $('.big').getBoundingClientRect().bottom < 0);
  const line = $('.tools').getBoundingClientRect().bottom + 90;
  const here = pack || q.value ? packs.find((p) => p.dataset.pack === pack) : packs.find((p) => { const r = p.getBoundingClientRect(); return r.top <= line && r.bottom > line; });
  target = here ? (pt ? here.dataset.palavra : here.dataset.word) : 'icons';
  if (!typing) type();
}
async function type() {
  typing = true;
  while (letters.textContent !== target) {
    if (calm.matches) letters.textContent = target;
    else if (target.startsWith(letters.textContent)) { letters.textContent = target.slice(0, letters.textContent.length + 1); await wait(55); } else { letters.textContent = letters.textContent.slice(0, -1); await wait(28); }
    mini.dataset.first = target[0] === letters.textContent[0] || !letters.textContent ? target[0] : letters.textContent[0];
  }
  typing = false;
}
let tick = 0;
addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; word(); }); }, { passive: true });

/* ---------- Search and packs ---------- */
function filter() {
  const words = plain(q.value).split(/\s+/).filter(Boolean);
  let n = 0, above = null;
  for (const li of items) { const ok = words.every((w) => li.key.includes(` ${w}`)); li.hidden = !ok; }
  for (const p of packs) { const k = $$('li:not([hidden])', p).length, ok = k > 0 && (!pack || p.dataset.pack === pack); p.hidden = !ok; if (!ok) continue; n += k; p.classList.toggle('first', !above); if (above) p.style.setProperty('--prev', getComputedStyle(above).getPropertyValue('--c')); above = p; }
  $('#none').hidden = n > 0;
  $$('.chips button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.go === pack));
  live.textContent = words.length ? say(`${n} icons found`, `${n} ícones encontrados`) : '';
  word();
}
function toList() { const y = $('.tools').offsetTop; if (scrollY > y) scrollTo(0, $('main').offsetTop - $('.tools').offsetHeight); }
q.oninput = () => { if (q.value && pack) { pack = ''; } filter(); toList(); };
$$('.chips button').forEach((b) => { b.onclick = () => { pack = b.dataset.go; q.value = ''; filter(); toList(); b.scrollIntoView({ block: 'nearest', inline: 'center' }); }; });
addEventListener('keydown', (e) => { if (e.key === '/' && !card.open && document.activeElement !== q) { e.preventDefault(); q.focus(); } });
$('.home').onclick = (e) => { e.preventDefault(); pack = ''; q.value = ''; filter(); scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); };

/* ---------- The card ---------- */
function fill(li) {
  now = li;
  const [p, n] = li.path.split('/'), sec = li.closest('.pack'), svg = `packs/${p}/svg/${n}.svg`;
  card.dataset.path = li.path;
  $('#c-name').textContent = nameOf(li); $('#c-pack').textContent = $('h2', sec).textContent;
  const at = (size) => { const s = $('svg', li).cloneNode(true); s.setAttribute('width', size); s.setAttribute('height', size); return s; };
  const sizes = document.createElement('div'); sizes.className = 'sizes'; sizes.append(at(24), at(48), at(72)); $('#c-view').replaceChildren(at(240), sizes);
  $('#c-view').style.setProperty('--c', getComputedStyle(sec).getPropertyValue('--c'));
  $('#c-svg').href = svg; $('#c-png').href = `packs/${p}/png/${n}.png`;
  $$('[data-copy]').forEach(rest);
}
function route() {
  const li = items.find((i) => i.path === decodeURIComponent(location.hash.slice(1)));
  if (li) { fill(li); if (!card.open) card.showModal(); } else if (card.open) shut();
}
function shut() {
  if (card.open) card.close();
  now = null; if (location.hash) history.replaceState(null, '', location.pathname + location.search);
}
card.addEventListener('close', () => { if (now) shut(); }); // the Esc key
card.addEventListener('click', (e) => { if (e.target === card) shut(); });
$('.close').onclick = shut;
function turn(d) {
  const list = items.filter((li) => !li.hidden && !li.closest('.pack').hidden), pool = list.includes(now) ? list : items;
  const next = pool[(pool.indexOf(now) + d + pool.length) % pool.length];
  history.replaceState(null, '', `#${next.path}`); fill(next); live.textContent = nameOf(next);
}
$$('[data-turn]').forEach((b) => { b.onclick = () => turn(+b.dataset.turn); });
card.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); });
addEventListener('hashchange', route);

/* ---------- Copy ---------- */
function rest(b) { clearTimeout(b.timer); b.classList.remove('done'); const s = $('span', b); s.textContent = pt ? s.dataset.pt : s.dataset.en; }
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  const a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0'; card.append(a); a.select();
  const ok = document.execCommand('copy'); a.remove(); return ok;
}
$$('[data-copy]').forEach((b) => {
  b.onclick = async () => {
    const [p, n] = now.path.split('/'), url = `${CDN}packs/${p}/svg/${n}.svg`, alt = nameOf(now).replace(/"/g, '&quot;');
    let ok = false;
    try { ok = await copy(b.dataset.copy === 'svg' ? (await (await fetch(`packs/${p}/svg/${n}.svg`)).text()).trim() : b.dataset.copy === 'link' ? url : `<img src="${url}" width="48" height="48" alt="${alt}">`); } catch {}
    $$('[data-copy]').forEach(rest); b.focus();
    $('span', b).textContent = live.textContent = ok ? say('Copied', 'Copiado') : say('Could not copy', 'Não deu para copiar');
    b.classList.toggle('done', ok); b.timer = setTimeout(rest, 1800, b);
  };
});

/* ---------- The stage: one icon dissolves into the next, pixel by pixel ---------- */
const CAST = ['coffee/dripper', 'goias/toucan', 'boardgame/d20', 'dev/rubber-duck', 'music/turntable', 'goias/pequi', 'classroom/globe', 'dev/robot', 'music/accordion', 'goias/maned-wolf'];
const ctx = $('#stage canvas').getContext('2d', { willReadFrequently: true });
let shown = null, seen = true;
async function pixels(path) {
  const [p, n] = path.split('/'), i = new Image(24, 24); i.src = `packs/${p}/svg/${n}.svg`; await i.decode();
  const c = new OffscreenCanvas(24, 24).getContext('2d'); c.drawImage(i, 0, 0, 24, 24); return c.getImageData(0, 0, 24, 24);
}
async function play() {
  const order = Array.from({ length: 576 }, (_, i) => i);
  for (let k = 0; ; k = (k + 1) % CAST.length) {
    const next = await pixels(CAST[k]), li = items.find((i) => i.path === CAST[k]);
    if (!shown || calm.matches) ctx.putImageData(next, 0, 0);
    else {
      const cur = ctx.getImageData(0, 0, 24, 24);
      for (let i = 575; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
      for (let s = 0; s < 576; s += 32) { for (const o of order.slice(s, s + 32)) cur.data.set(next.data.subarray(o * 4, o * 4 + 4), o * 4); ctx.putImageData(cur, 0, 0); await wait(35); }
    }
    shown = li; $('#stage-name').textContent = nameOf(li); $('#stage').hash = CAST[k];
    if (calm.matches) return;
    do await wait(2600); while (!seen || document.hidden || card.open);
  }
}
new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe($('#stage'));

let saved; try { saved = localStorage.lang; } catch {}
speak(saved ? saved === 'pt' : /^pt/i.test(navigator.language));
filter(); route(); play();
