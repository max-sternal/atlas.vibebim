// List pages (tools, projects, data sets, organisations, media, skills, benchmarks, timeline): search and filters over the entries in the page.
// Only the first entries are shown, "Show more" opens the next ones.
// Entries carry data-e and one data attribute per filter (values separated by |); the choice is kept in the address.
(() => {
  const box = document.getElementById('filter'), bar = document.getElementById('hits'), none = document.getElementById('none');
  const F = [...box.querySelectorAll('[data-k]')], url = new URLSearchParams(location.search), lang = () => document.documentElement.dataset.l === 'de' ? 'de' : 'en';
  // only the visible language is searched, and no BibTeX
  const read = (el, l) => { const c = el.cloneNode(true); c.querySelectorAll(`.${l === 'de' ? 'en' : 'de'}, .cite`).forEach(x => x.remove()); return c.textContent.toLowerCase(); };
  const E = [...document.querySelectorAll('[data-e]')].map(el => ({ el })), dots = [...document.querySelectorAll('[data-dot]')], groups = [...document.querySelectorAll('[data-g]')];
  const val = f => f.type === 'checkbox' ? (f.checked ? '1' : '') : f.value;
  const put = (f, v) => { if (f.type === 'checkbox') f.checked = v === '1'; else { f.value = v; if (f.value !== v) f.value = ''; } };  // unknown value in the address: no filter
  let timer, step = innerWidth < 760 ? 10 : 20, shown = step;
  const more = document.createElement('button'); more.type = 'button'; more.className = 'btn'; more.id = 'more';
  (groups.length ? groups[groups.length - 1] : document.querySelector('.items')).after(more);
  const redraw = () => { shown = step; draw(); };
  function draw() {
    const set = F.filter(f => f.dataset.k !== 'q' && val(f)), w = val(F.find(f => f.dataset.k === 'q')).toLowerCase().split(/\s+/).filter(Boolean);
    const ok = el => set.every(f => (el.getAttribute('data-' + f.dataset.k) || '').split('|').includes(val(f)));
    let n = 0; const on = new Set(), count = new Map();
    for (const x of E) { const el = x.el, text = w.length ? x[lang()] ??= read(el, lang()) : ''; const hit = ok(el) && w.every(x => text.includes(x)); el.hidden = !hit || n >= shown; if (hit) { n++; if (dots.length) on.add(el.getAttribute('href')); const g = el.closest('[data-g]'); if (g) count.set(g, (count.get(g) || 0) + 1); } }
    for (const g of groups) { const c = g.querySelector('h2 .n'); g.hidden = !g.querySelector('[data-e]:not([hidden])'); if (c) c.textContent = count.get(g) || 0; }
    more.hidden = n <= shown; more.textContent = lang() === 'de' ? `Mehr zeigen (${n - shown})` : `Show more (${n - shown})`;
    for (const d of dots) d.classList.toggle('on', on.has(d.getAttribute('href')));
    document.querySelectorAll('.map > div').forEach(d => { d.querySelector('b').textContent = d.querySelectorAll('.on').length; });
    bar.querySelector('h2 span').textContent = lang() === 'de' ? `${n} von ${E.length}` : `${n} of ${E.length}`;
    none.hidden = n > 0; bar.querySelector('button').hidden = !(set.length || w.length);
    clearTimeout(timer); timer = setTimeout(keep, 200);
  }
  function keep() {
    const p = new URLSearchParams(); for (const f of F) if (val(f)) p.set(f.dataset.k, val(f));
    if (url.has('lang')) p.set('lang', lang());
    try { history.replaceState(null, '', (String(p) ? '?' + p : location.pathname) + location.hash); } catch { /* sandboxed */ }
  }
  const words = () => box.querySelectorAll('option').forEach(o => { o.dataset.en ??= o.textContent; o.textContent = o.dataset[lang()]; });
  for (const f of F) { put(f, url.get(f.dataset.k) || ''); f.addEventListener(f.type === 'search' ? 'input' : 'change', redraw); }
  bar.querySelector('button').addEventListener('click', () => { for (const f of F) put(f, ''); redraw(); F[0].focus(); });
  more.addEventListener('click', () => {
    const at = shown; shown += 2 * step; draw();
    const first = E.filter(x => !x.el.hidden)[at]?.el; if (first) { if (!first.matches('a')) first.tabIndex = -1; first.focus({ preventScroll: true }); }
  });
  box.hidden = bar.hidden = false; words(); draw();
  document.addEventListener('atlas-lang', () => { words(); draw(); });
  // an address with #entry keeps its place although the form came in above it
  const jump = () => {
    const to = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (!to) return;
    if (to.hidden || to.closest('[hidden]') || to.querySelector('[data-e]')) { shown = Infinity; draw(); }
    to.scrollIntoView();
  };
  jump(); addEventListener('hashchange', jump);
})();
