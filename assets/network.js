// Page network: checked tools with the technologies, vendors and formats they share. Drawing in graph-view.js.
(() => {
  const TX = {
    en: { find: 'Find a tool, technology, vendor or format', rel: 'Show', k: { tool: 'Tool', tech: 'Technology', vendor: 'Vendor', format: 'Format' }, ks: { tech: 'Technologies', vendor: 'Vendors', format: 'Formats' }, kind: 'Kind of tool', all: 'All', core: 'Core selection only', min: 'Shared by at least', tools: n => `${n} tools`, reset: 'Reset',
      count: (a, b, c) => `${a} tools, ${b} shared entries, ${c} links`, links: n => `${n} ${n === 1 ? 'link' : 'links'}`, hits: n => `${n} ${n === 1 ? 'match' : 'matches'}`, none: 'No match with these filters.', empty: 'Nothing left with these filters.', how: 'Click a symbol to see its links. Bigger symbols have more links.', most: 'most links', page: 'Open the page of this tool', incore: 'core selection', back: 'Clear selection', group: { tech: 'Built on', vendor: 'Made by', format: 'Reads or writes', tool: 'Tools' },
      label: 'Network of tools, technologies, vendors and formats. Arrow keys move between them, Enter chooses.', hint: ['Drag to move, Ctrl and wheel to zoom in for more names. Keyboard: arrow keys, Enter, Esc.', 'Two fingers move the graph and zoom in for more names.'], zin: 'Zoom in', zout: 'Zoom out', fit: 'Show all', fail: 'The data could not be loaded.' },
    de: { find: 'Werkzeug, Technologie, Hersteller oder Format suchen', rel: 'Zeigen', k: { tool: 'Werkzeug', tech: 'Technologie', vendor: 'Hersteller', format: 'Format' }, ks: { tech: 'Technologien', vendor: 'Hersteller', format: 'Formate' }, kind: 'Art des Werkzeugs', all: 'Alle', core: 'Nur Kernauswahl', min: 'Gemeinsam bei mindestens', tools: n => `${n} Werkzeugen`, reset: 'Zurücksetzen',
      count: (a, b, c) => `${a} Werkzeuge, ${b} gemeinsame Einträge, ${c} Verbindungen`, links: n => `${n} ${n === 1 ? 'Verbindung' : 'Verbindungen'}`, hits: n => `${n} Treffer`, none: 'Kein Treffer mit diesen Filtern.', empty: 'Mit diesen Filtern bleibt nichts übrig.', how: 'Ein Klick auf ein Symbol zeigt seine Verbindungen. Größere Symbole haben mehr davon.', most: 'die meisten Verbindungen', page: 'Seite dieses Werkzeugs öffnen', incore: 'Kernauswahl', back: 'Auswahl aufheben', group: { tech: 'Baut auf', vendor: 'Hersteller', format: 'Liest oder schreibt', tool: 'Werkzeuge' },
      label: 'Netzwerk aus Werkzeugen, Technologien, Herstellern und Formaten. Pfeiltasten gehen von einem zum anderen, Enter wählt.', hint: ['Ziehen verschiebt, Strg und Mausrad zoomt und zeigt mehr Namen. Tastatur: Pfeiltasten, Enter, Esc.', 'Zwei Finger verschieben und zoomen den Graphen und zeigen mehr Namen.'], zin: 'Vergrößern', zout: 'Verkleinern', fit: 'Alles zeigen', fail: 'Die Daten konnten nicht geladen werden.' } };
  const REL = ['format', 'tech', 'vendor'], SHAPE = { tool: 'circle', tech: 'square', vendor: 'diamond', format: 'triangle' }, MIN = [2, 3, 5, 10, 20];
  const box = document.getElementById('net'), res = document.getElementById('results'), url = new URLSearchParams(location.search);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const de = () => document.documentElement.dataset.l === 'de', t = () => TX[de() ? 'de' : 'en'];
  const S = { n: url.get('n') || '', q: url.get('q') || '', rel: (url.get('rel') || '').split('.').filter(k => REL.includes(k)), kind: url.get('kind') || '', core: url.get('core') ? '1' : '', min: MIN.includes(+url.get('min')) ? +url.get('min') : 2 };
  let D, P = {}, all, view, V, timer;
  const nm = n => de() ? n.n_de || n.n : n.n, both = n => `${n.n} ${n.n_de || ''}`.toLowerCase();
  const page = id => box.dataset.page.replace('{id}', id.slice(2));

  function keepUrl() {
    const p = new URLSearchParams(); for (const [k, v] of Object.entries(S)) { const x = Array.isArray(v) ? v.join('.') : k === 'min' && v === 2 ? '' : v; if (x) p.set(k, x); }
    if (url.has('lang')) p.set('lang', de() ? 'de' : 'en');
    try { history.replaceState(null, '', (String(p) ? '?' + p : location.pathname) + location.hash); } catch { /* sandboxed */ }
  }
  // the part of the network that the filters leave over: links of the wanted kinds, entries shared by enough of the wanted tools
  function filter() {
    const ok = id => { const n = all.get(id); return (!S.kind || n.kind === S.kind) && (!S.core || n.core); }, L = D.links.filter(([a, z]) => ok(a) && (!S.rel.length || S.rel.includes(all.get(z).k)));
    const c = {}; for (const [, z] of L) c[z] = (c[z] || 0) + 1;
    const links = L.filter(([, z]) => c[z] >= S.min), nb = new Map(); for (const [a, z] of links) for (const [x, y] of [[a, z], [z, a]]) nb.has(x) ? nb.get(x).add(y) : nb.set(x, new Set([y]));
    V = { links, nb };
    if (!nb.has(S.n)) S.n = '';
  }
  const found = () => { const w = S.q.trim().toLowerCase(); return w ? [...V.nb.keys()].filter(id => both(all.get(id)).includes(w)).sort((a, b) => !nm(all.get(a)).toLowerCase().startsWith(w) - !nm(all.get(b)).toLowerCase().startsWith(w) || V.nb.get(b).size - V.nb.get(a).size) : []; };

  function form() {
    const T = t(), o = (v, l, c) => `<option value="${v}"${v === c ? ' selected' : ''}>${esc(l)}</option>`;
    box.innerHTML = `<div class="finder nt"><label class="q">${T.find}<input type="search" data-k="q" value="${esc(S.q)}"></label><label>${T.kind}<select data-k="kind">${o('', T.all, S.kind)}${Object.entries(D.kinds).map(([k, l]) => o(k, l[de() ? 1 : 0], S.kind)).join('')}</select></label><label>${T.min}<select data-k="min">${MIN.map(n => o(n, T.tools(n), S.min)).join('')}</select></label></div>
<div class="ticks n" role="group" aria-label="${T.rel}">${REL.map(k => `<label class="tick"><input type="checkbox" data-r="${k}"${!S.rel.length || S.rel.includes(k) ? ' checked' : ''}><i class="sy ${k}" aria-hidden="true"></i><span>${T.ks[k]}</span></label>`).join('')}<label class="tick"><input type="checkbox" data-k="core"${S.core ? ' checked' : ''}><span>${T.core}</span></label><button type="button" class="btn" id="nreset">${T.reset}</button></div>`;
    box.querySelectorAll('[data-k]').forEach(e => e.addEventListener(e.type === 'search' ? 'input' : 'change', () => { const k = e.dataset.k; S[k] = k === 'core' ? (e.checked ? '1' : '') : k === 'min' ? +e.value : e.value; if (k === 'q') S.n = ''; draw(k !== 'q'); }));
    box.querySelector('[type=search]').addEventListener('keydown', ev => { const f = found(); if (ev.key === 'Enter' && f.length) select(f[0], true); });
    box.querySelectorAll('[data-r]').forEach(e => e.addEventListener('change', () => { const L = [...box.querySelectorAll('[data-r]:checked')].map(x => x.dataset.r); if (!L.length) { e.checked = true; return; } S.rel = L.length === REL.length ? [] : L; draw(true); }));
    box.querySelector('#nreset').addEventListener('click', () => { Object.assign(S, { n: '', q: '', rel: [], kind: '', core: '', min: 2 }); form(); draw(true); box.querySelector('#nreset').focus(); });
  }
  function select(id, go) { S.n = id; draw(false); if (go && id) view.focus(id); }

  function side() {
    const T = t(), n = all.get(S.n), size = id => V.nb.get(id).size, sort = l => l.sort((a, b) => nm(all.get(a)).localeCompare(nm(all.get(b)))), chip = id => `<button type="button" class="chip" data-n="${esc(id)}"><i class="sy ${all.get(id).k}" aria-hidden="true"></i>${esc(nm(all.get(id)))}<span class="vh"> (${T.k[all.get(id).k]})</span> <span class="muted">${size(id)}</span></button>`;
    if (n) {
      const nb = [...V.nb.get(S.n)], tool = n.k === 'tool';
      return `<h3><i class="sy ${n.k}" aria-hidden="true"></i>${esc(nm(n))}</h3><p class="small muted">${tool ? D.kinds[n.kind][de() ? 1 : 0] + (n.core ? ', ' + T.incore : '') : T.k[n.k]} · ${T.links(nb.length)}</p>${tool ? `<p><a href="${esc(page(n.id))}">${T.page}</a></p>${REL.map(k => [k, sort(nb.filter(x => all.get(x).k === k))]).filter(x => x[1].length).map(([k, l]) => `<h3>${T.group[k]}</h3><p class="chips">${l.map(chip).join('')}</p>`).join('')}` : `<h3>${T.group.tool}</h3><ul class="cols">${sort(nb).map(x => `<li><a href="${esc(page(x))}">${esc(nm(all.get(x)))}</a></li>`).join('')}</ul>`}<button type="button" class="btn" id="nback">${T.back}</button>`;
    }
    if (S.q.trim()) { const f = found(); return `<h3 aria-live="polite">${T.hits(f.length)}</h3>${f.length ? `<p class="chips">${f.slice(0, 40).map(chip).join('')}</p>` : `<p>${T.none}</p>`}`; }
    return `<p>${T.how}</p><p class="legend">${Object.keys(SHAPE).map(k => `<span><i class="sy ${k}" aria-hidden="true"></i>${T.k[k]}</span>`).join('')}</p>${REL.map(k => [k, [...V.nb.keys()].filter(x => all.get(x).k === k).sort((a, b) => size(b) - size(a)).slice(0, 6)]).filter(x => x[1].length).map(([k, l]) => `<h3>${T.ks[k]}: ${T.most}</h3><p class="chips">${l.map(chip).join('')}</p>`).join('')}`;
  }
  function hover(id) {
    const x = id ?? S.n;
    if (x && V.nb.has(x)) return { nodes: new Set([x, ...V.nb.get(x)]), edge: e => e.s === x || e.t === x };
    if (S.q.trim()) return { nodes: new Set(found()), edge: () => false };
    return null;
  }
  function graph() {
    const T = t(), [W, H] = view.measure(), ids = [...V.nb.keys()], shape = W > H ? 'wide' : 'tall';
    // the places come from the build; without that file they are computed here, once for each shape
    if (!P[shape]) P[shape] = NetworkLayout.place(d3, D.nodes.map(n => n.id), D.links, shape);
    const N = ids.map(id => { const d = V.nb.get(id).size; return { id, d, r: NetworkLayout.radius(d, all.get(id).k === 'tool', ids.length, W, H) }; }), at = NetworkLayout.fit(d3, P[shape], N, W, H);
    view.draw({ move: null, bulk: true, pad: 9, first: S.n || undefined,
      nodes: N.map(n => { const a = all.get(n.id), [x, y] = at.get(n.id); return { id: n.id, x, y, r: n.r, shape: SHAPE[a.k], cls: a.k, label: nm(a), pri: n.d + (a.k === 'tool' ? 0 : 30), over: a.k !== 'tool' && n.d >= 15, on: n.id === S.n, aria: `${T.k[a.k]} ${nm(a)}, ${T.links(n.d)}` }; }),
      edges: V.links.map(([a, z]) => ({ s: a, t: z, bend: 0 })) });
  }
  function draw(layout) {
    const T = t(), f = document.activeElement?.dataset?.n; filter();
    const tools = [...V.nb.keys()].filter(x => all.get(x).k === 'tool').length;
    res.querySelector('#count').textContent = V.links.length ? T.count(tools, V.nb.size - tools, V.links.length) : T.empty;
    const s = res.querySelector('#side'), had = s.contains(document.activeElement); s.innerHTML = side();
    s.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => select(b.dataset.n, true)));
    s.querySelector('#nback')?.addEventListener('click', () => { select(''); s.querySelector('button')?.focus(); });
    if (had && f) (s.querySelector('#nback') || s).focus({ preventScroll: true });
    if (layout) graph(); else view.repaint();
    clearTimeout(timer); timer = setTimeout(keepUrl, 200);
  }
  function start() {
    const T = t();
    res.innerHTML = '<h2 id="count" aria-live="polite"></h2><div class="gr"><div id="graph" class="net"></div><div class="panel" id="side" tabindex="-1"></div></div>';
    view = GraphView(res.querySelector('#graph'), { label: T.label, hint: T.hint, names: { in: T.zin, out: T.zout, fit: T.fit }, onPick: id => select(id === S.n ? '' : id), onBack: () => { if (S.n) select(''); }, onResize: graph, hover });
    form(); draw(false); requestAnimationFrame(() => setTimeout(graph));  // numbers and lists first, the layout takes a moment
  }
  const load = u => fetch(u).then(r => r.json());
  Promise.all([load(box.dataset.src), box.dataset.layout ? load(box.dataset.layout).catch(() => ({})) : {}]).then(([d, p]) => { D = d; P = d.nodes.every(n => p.wide?.[n.id] && p.tall?.[n.id]) ? p : {}; all = new Map(d.nodes.map(n => [n.id, n])); if (!D.kinds[S.kind]) S.kind = ''; start(); document.addEventListener('atlas-lang', start); })
    .catch(e => { console.error(e); res.innerHTML = `<p>${t().fail} <a href="${esc(box.dataset.src)}">network.json</a></p>`; });
})();
