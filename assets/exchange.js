// Page exchange: choose start and target in the lists or in the graph, compare the paths. Rules in exchange-rules.js, drawing in graph-view.js.
(() => {
  const TX = {
    en: { from: 'From', to: 'To', max: 'Path length', step: n => n === 1 ? '1 step' : `Up to ${n} steps`, choose: 'Choose', formats: 'Formats', tools: 'Tools', keep: 'The path must keep', filters: 'Filters', dom: 'Domain', open: 'Openness', allopen: 'All', onlyopen: 'Open source and open formats', kinds: 'Kind of connection', reset: 'Reset', all: 'All',
      nodes: (n, e) => `${n} formats and tools, ${e} connections`, one: (l, a, b) => `${l}: ${a} in, ${b} out`, paths: (a, b, n) => `${a} → ${b}: ${n} ${n === 1 ? 'path' : 'paths'}`, see: 'See the paths', how: 'Click a start, then a target. A click on a line shows the connection.', example: 'Examples', keeping: 'keep',
      leg: { format: 'Format', tool: 'Tool', imp: 'Leads to the start', exp: 'Leads away from the start', sel: 'Chosen path', alt: 'Other paths' }, comes: 'Comes from', goes: 'Goes to', nothing: 'No connection with these filters.', next: 'Now choose a target.', page: 'Entry in the Atlas', site: 'Website or specification', profile: 'Can hold', profileq: 'Can check or repair',
      best: 'Fewer problems, better documented and shorter paths first.', noverdict: 'A verdict appears when something is ticked under “The path must keep”.', nofit: '“No conflict”: no broken requirement in the values, not a tested transfer.', none: n => `No path with up to ${n} ${n === 1 ? 'step' : 'steps'} and these filters.`, longer: n => `Search with up to ${n} steps`, steps: n => `${n} ${n === 1 ? 'step' : 'steps'}`, hard: n => `${n} broken ${n === 1 ? 'requirement' : 'requirements'}`, losses: n => `${n} ${n === 1 ? 'loss' : 'losses'}`, undoc: n => `${n} not documented`, low: n => `${n} ${n === 1 ? 'step' : 'steps'} with low confidence`, share: p => `${p}% of values derived`, older: n => `${n} ${n === 1 ? 'link' : 'links'} without a check date`, fits: 'No conflict in the values', fitsnot: 'Conflict in the values', hand: 'Redrawn by hand', handstep: s => `${s}: the source is only a background, the model is redrawn by hand.`, byhand: 'drawn by hand', behind: 'background only', drops: 'does not keep', unsure: 'not known at the target', more: n => `Show ${n} more`,
      along: 'Along the path', draft: 'No source', feature: 'Feature', start: 'At the start', end: 'At the target', assumed: 'Quality at the start is assumed. Each step opens its sources.', derived: 'Italics with °: derived from the profiles, not stated.', broken: 'Not met on the way', lost: 'Lost or reduced', okall: 'The values name no broken requirement.', noloss: 'The values name no loss.', unknownq: 'Quality that is needed but not known', needs: { must: 'is required, the state is', should: 'is wanted, the state is', 'must-not': 'has to be removed first' }, dimension: 'Dimension', opens: 'Details',
      det: 'Connection', what: 'The input must bring', does: 'The transfer', note: 'Note', any: 'nothing', sourced: d => d ? `Link checked on ${d}.` : 'This link has no check date.', conf: { high: 'high', medium: 'medium', low: 'low' }, confl: 'Confidence (estimate)', source: 'Source', toolsite: 'Tool', report: 'Report a mistake or a better source', close: 'Close', detdraft: 'Read from documentation and code, no transfer tested.', shows: { in: 'shows the requirement', out: 'shows the result', both: 'shows both' }, nosrc: 'without a source', rest: n => `${n} derived values`, versions: (a, b) => `Values for version ${a}, latest in the Atlas: ${b}`, onekind: 'At least one kind stays ticked.',
      find: 'Find in the table', feats: n => `Show the ${n} features`, rows: (n, m) => `${n} of ${m} connections`, fail: 'The data could not be loaded.', label: 'Graph of formats and tools. Arrow keys move between them, Enter chooses.', hint: ['Drag to move, Ctrl and wheel to zoom. Keyboard: arrow keys, Enter, Esc.', 'Two fingers move and zoom the graph.'], zin: 'Zoom in', zout: 'Zoom out', fit: 'Show all', domains: { bim: 'BIM', bem: 'BEM (energy)', gis: 'GIS', geometry: 'Geometry', etl: 'Data conversion (ETL)' },
      kind: { 'format-tool': 'Import', 'tool-format': 'Export', 'format-format': 'Converter', 'tool-tool': 'Tool to tool' }, by: { native: 'built in', plugin: 'plug-in', cli: 'command line', library: 'library', script: 'script', cloud: 'cloud service', 'live-link': 'live link' }, group: { G: 'Geometry', T: 'Topology', Q: 'Quality' }, openl: { tool: { yes: 'open source', partly: 'open core, commercial service', no: 'proprietary', unknown: 'licence not known' }, format: { yes: 'open format', partly: 'documented, tied to a vendor', no: 'proprietary format', unknown: 'openness not known' } },
      cap: { yes: 'yes', partly: 'partly', no: 'no', unknown: 'not known', assumed: 'assumed' }, in: { must: 'required', should: 'wanted', 'must-not': 'remove first' }, out: { kept: 'kept', created: 'created', changed: 'changed', lost: 'lost', absent: 'absent', checked: 'checked', repaired: 'repaired', unknown: 'not documented' } },
    de: { from: 'Von', to: 'Nach', max: 'Länge des Wegs', step: n => n === 1 ? '1 Schritt' : `Bis zu ${n} Schritte`, choose: 'Wählen', formats: 'Formate', tools: 'Werkzeuge', keep: 'Der Weg muss erhalten', filters: 'Filter', dom: 'Bereich', open: 'Offenheit', allopen: 'Alle', onlyopen: 'Open Source und offene Formate', kinds: 'Art der Verbindung', reset: 'Zurücksetzen', all: 'Alle',
      nodes: (n, e) => `${n} Formate und Werkzeuge, ${e} Verbindungen`, one: (l, a, b) => `${l}: ${a} hinein, ${b} hinaus`, paths: (a, b, n) => `${a} → ${b}: ${n} ${n === 1 ? 'Weg' : 'Wege'}`, see: 'Zu den Wegen', how: 'Start anklicken, dann Ziel. Ein Klick auf eine Linie zeigt die Verbindung.', example: 'Beispiele', keeping: 'erhalten:',
      leg: { format: 'Format', tool: 'Werkzeug', imp: 'Führt zum Start', exp: 'Führt vom Start weg', sel: 'Gewählter Weg', alt: 'Andere Wege' }, comes: 'Kommt aus', goes: 'Geht nach', nothing: 'Keine Verbindung mit diesen Filtern.', next: 'Jetzt ein Ziel wählen.', page: 'Eintrag im Atlas', site: 'Website oder Spezifikation', profile: 'Kann aufnehmen', profileq: 'Kann prüfen oder reparieren',
      best: 'Wege mit weniger Problemen, besser belegte und kürzere zuerst.', noverdict: 'Ein Urteil erscheint, wenn unter „Der Weg muss erhalten“ etwas angekreuzt ist.', nofit: '„Kein Konflikt“: keine verletzte Bedingung in den Werten, keine getestete Übertragung.', none: n => `Kein Weg mit bis zu ${n} ${n === 1 ? 'Schritt' : 'Schritten'} und diesen Filtern.`, longer: n => `Mit bis zu ${n} Schritten suchen`, steps: n => `${n} ${n === 1 ? 'Schritt' : 'Schritte'}`, hard: n => `${n} verletzte ${n === 1 ? 'Bedingung' : 'Bedingungen'}`, losses: n => `${n} ${n === 1 ? 'Verlust' : 'Verluste'}`, undoc: n => `${n} nicht dokumentiert`, low: n => `${n} ${n === 1 ? 'Schritt' : 'Schritte'} mit niedrigem Vertrauen`, share: p => `${p} % der Werte abgeleitet`, older: n => `${n} ${n === 1 ? 'Link' : 'Links'} ohne Prüfdatum`, fits: 'Kein Konflikt in den Werten', fitsnot: 'Konflikt in den Werten', hand: 'Von Hand nachgezeichnet', handstep: s => `${s}: Die Quelle ist nur Hintergrund, das Modell wird von Hand nachgezeichnet.`, byhand: 'von Hand gezeichnet', behind: 'nur Hintergrund', drops: 'erhält nicht', unsure: 'am Ziel unbekannt', more: n => `${n} weitere zeigen`,
      along: 'Entlang des Wegs', draft: 'Ohne Quelle', feature: 'Merkmal', start: 'Am Start', end: 'Am Ziel', assumed: 'Die Qualität am Start ist angenommen. Jeder Schritt öffnet seine Quellen.', derived: 'Kursiv mit °: aus den Profilen abgeleitet, nicht angegeben.', broken: 'Unterwegs nicht erfüllt', lost: 'Verloren oder verringert', okall: 'Die Werte nennen keine verletzte Bedingung.', noloss: 'Die Werte nennen keinen Verlust.', unknownq: 'Nötige Qualität, die nicht bekannt ist', needs: { must: 'ist nötig, der Stand ist', should: 'ist erwünscht, der Stand ist', 'must-not': 'muss vorher entfernt werden' }, dimension: 'Dimension', opens: 'Details',
      det: 'Verbindung', what: 'Der Eingang muss mitbringen', does: 'Die Übertragung', note: 'Notiz', any: 'nichts', sourced: d => d ? `Link geprüft am ${d}.` : 'Dieser Link hat kein Prüfdatum.', conf: { high: 'hoch', medium: 'mittel', low: 'niedrig' }, confl: 'Vertrauen (Schätzung)', source: 'Quelle', toolsite: 'Werkzeug', report: 'Fehler oder bessere Quelle melden', close: 'Schließen', detdraft: 'Aus Dokumentation und Code gelesen, keine Übertragung getestet.', shows: { in: 'belegt die Bedingung', out: 'belegt das Ergebnis', both: 'belegt beides' }, nosrc: 'ohne Quelle', rest: n => `${n} abgeleitete Werte`, versions: (a, b) => `Werte für Version ${a}, neueste im Atlas: ${b}`, onekind: 'Mindestens eine Art bleibt angekreuzt.',
      find: 'In der Tabelle suchen', feats: n => `Die ${n} Merkmale zeigen`, rows: (n, m) => `${n} von ${m} Verbindungen`, fail: 'Die Daten konnten nicht geladen werden.', label: 'Graph aus Formaten und Werkzeugen. Pfeiltasten gehen von einem zum anderen, Enter wählt.', hint: ['Ziehen verschiebt, Strg und Mausrad zoomt. Tastatur: Pfeiltasten, Enter, Esc.', 'Zwei Finger verschieben und zoomen den Graphen.'], zin: 'Vergrößern', zout: 'Verkleinern', fit: 'Alles zeigen', domains: { bim: 'BIM', bem: 'BEM (Energie)', gis: 'GIS', geometry: 'Geometrie', etl: 'Datenumwandlung (ETL)' },
      kind: { 'format-tool': 'Import', 'tool-format': 'Export', 'format-format': 'Konverter', 'tool-tool': 'Werkzeug zu Werkzeug' }, by: { native: 'eingebaut', plugin: 'Plugin', cli: 'Kommandozeile', library: 'Bibliothek', script: 'Skript', cloud: 'Cloud-Dienst', 'live-link': 'Live-Verbindung' }, group: { G: 'Geometrie', T: 'Topologie', Q: 'Qualität' }, openl: { tool: { yes: 'Open Source', partly: 'offener Kern, kommerzieller Dienst', no: 'proprietär', unknown: 'Lizenz unbekannt' }, format: { yes: 'offenes Format', partly: 'dokumentiert, an einen Hersteller gebunden', no: 'proprietäres Format', unknown: 'Offenheit unbekannt' } },
      cap: { yes: 'ja', partly: 'teilweise', no: 'nein', unknown: 'unbekannt', assumed: 'angenommen' }, in: { must: 'nötig', should: 'erwünscht', 'must-not': 'vorher entfernen' }, out: { kept: 'bleibt', created: 'entsteht', changed: 'verändert', lost: 'verloren', absent: 'fehlt', checked: 'geprüft', repaired: 'repariert', unknown: 'nicht dokumentiert' } } };
  const CAP = { yes: '', partly: '', no: '', unknown: '?', assumed: '' }, IN = { must: '!', should: '(!)', 'must-not': '⊘' }, OUT = { kept: '=', created: '+', changed: '~', lost: '×', absent: '·', checked: '✓', repaired: '✚', unknown: '?' };
  const KINDS = Object.keys(TX.en.kind), DOMS = Object.keys(TX.en.domains), LIST = 6, EXAMPLES = [['revit', 'energyplus', 4, 'cells'], ['ifc', 'cityjson', 2, 'georef'], ['archicad', 'blender', 2, 'apertures']];
  const box = document.getElementById('ex'), res = document.getElementById('results'), tools = document.getElementById('tools'), etable = document.getElementById('etable');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const de = () => document.documentElement.dataset.l === 'de', t = () => TX[de() ? 'de' : 'en'], pick = p => p ? p[de() ? 1 : 0] : '', day = d => de() ? d.split('-').reverse().map(Number).join('.') : new Date(d + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const hadLang = new URLSearchParams(location.search).has('lang'), S = { from: '', to: '', max: 2, keep: [], dom: '', open: '', kind: [], path: '', edge: '', q: '' };
  let D, R, view, rows = [], shown = LIST, timer, ends = '', wideFeats = false;
  const node = id => R.nodes.get(id), name = id => pick(node(id).l), key = e => e.s + '.' + e.t, route = r => [r.path[0].s, ...r.path.map(e => e.t)].join('.'), feat = id => D.features.find(f => f.id === id);

  // what the filters leave over: a domain keeps every connection with one end in it
  const okOpen = id => !S.open || node(id).open === 'yes', inDom = id => !S.dom || node(id).domains.includes(S.dom);
  const edges = () => D.edges.filter(e => (!S.kind.length || S.kind.includes(e.kind)) && okOpen(e.s) && okOpen(e.t) && (inDom(e.s) || inDom(e.t)));
  const ids = E => { const s = new Set(E.flatMap(e => [e.s, e.t])); for (const n of D.nodes) if (inDom(n.id) && okOpen(n.id)) s.add(n.id); return s; };

  function read() {
    const url = new URLSearchParams(location.search);
    for (const k of ['from', 'to', 'path', 'edge', 'q']) S[k] = url.get(k) || '';
    const L = (k, ok) => (url.get(k) || '').split('.').filter(ok);
    S.max = [1, 2, 3, 4].includes(+url.get('max')) ? +url.get('max') : 2; S.keep = L('keep', k => D.features.some(f => f.id === k && f.g !== 'Q')); S.kind = L('kind', k => KINDS.includes(k));
    S.dom = DOMS.includes(url.get('dom')) ? url.get('dom') : ''; S.open = url.get('open') ? '1' : '';
    if (!R.nodes.has(S.from)) S.from = ''; if (!S.from || !R.nodes.has(S.to) || S.to === S.from) S.to = '';
    if (!D.edges.some(e => key(e) === S.edge)) S.edge = '';
    clean(); ends = S.from + '.' + S.to;
  }
  // a start or target that the filters removed goes away
  function clean() { const has = ids(edges()); if (!has.has(S.from)) S.from = S.to = ''; if (!has.has(S.to)) S.to = ''; }
  function keepUrl() {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries(S)) { const x = Array.isArray(v) ? v.join('.') : k === 'max' && v === 2 ? '' : v; if (x) p.set(k, x); }
    if (hadLang) p.set('lang', de() ? 'de' : 'en');
    const now = S.from + '.' + S.to, how = now === ends ? 'replaceState' : 'pushState'; ends = now;
    try { history[how](null, '', (String(p) ? '?' + p : location.pathname) + location.hash); } catch { /* sandboxed */ }
  }

  function form() {
    const T = t(), has = ids(edges()), wide = matchMedia('(min-width:761px)').matches;
    const opts = c => ['format', 'tool'].map(k => `<optgroup label="${T[k + 's']}">${D.nodes.filter(n => n.type === k && has.has(n.id)).sort((a, b) => pick(a.l).localeCompare(pick(b.l))).map(n => `<option value="${n.id}"${n.id === c ? ' selected' : ''}>${esc(pick(n.l))}</option>`).join('')}</optgroup>`).join('');
    const o = (v, l, c) => `<option value="${v}"${v === c ? ' selected' : ''}>${esc(l)}</option>`, tick = (g, v, l, d) => `<label class="tick"${d ? ` title="${esc(d)}"` : ''}><input type="checkbox" data-g="${g}" value="${v}"${S[g].includes(v) ? ' checked' : ''}><span>${esc(l)}</span></label>`;
    const was = [...box.querySelectorAll('details')].map(d => d.open), nf = (S.dom ? 1 : 0) + (S.open ? 1 : 0) + (S.kind.length ? 1 : 0);
    box.innerHTML = `<div class="finder ex"><label>${T.from}<select data-k="from"><option value="">${T.choose}</option>${opts(S.from)}</select></label><label>${T.to}<select data-k="to"${S.from ? "" : " disabled"}><option value="">${T.choose}</option>${opts(S.to)}</select></label><label>${T.max}<select data-k="max">${[1, 2, 3, 4].map(n => o(n, T.step(n), S.max)).join('')}</select></label><button type="button" class="btn" id="exreset">${T.reset}</button></div>
<div class="opts"><details${was[0] ?? (wide || S.keep.length) ? ' open' : ''}><summary>${T.keep}<span class="n">${S.keep.length || ''}</span></summary><div class="ticks">${D.features.filter(f => f.g !== 'Q').map(f => tick('keep', f.id, pick(f.l), pick(f.d))).join('')}</div></details>
<details${was[1] ?? (wide || nf) ? ' open' : ''}><summary>${T.filters}<span class="n">${nf || ''}</span></summary><div class="finder fl"><label>${T.dom}<select data-k="dom">${o('', T.all, S.dom)}${DOMS.map(d => o(d, T.domains[d], S.dom)).join('')}</select></label><label>${T.open}<select data-k="open">${o('', T.allopen, S.open)}${o('1', T.onlyopen, S.open)}</select></label></div><div class="ticks k" role="group" aria-label="${T.kinds}" title="${T.onekind}">${KINDS.map(k => `<label class="tick"><input type="checkbox" data-g="kind" value="${k}"${!S.kind.length || S.kind.includes(k) ? ' checked' : ''}><span>${T.kind[k]}</span></label>`).join('')}</div></details></div>`;
    box.querySelectorAll('[data-k]').forEach(e => e.addEventListener('change', () => { const k = e.dataset.k; S[k] = k === 'max' ? +e.value : e.value; if (S.from === S.to || !S.from) S.to = ''; change(k); }));
    box.querySelectorAll('[data-g]').forEach(e => e.addEventListener('change', () => { const g = e.dataset.g, L = [...box.querySelectorAll(`[data-g=${g}]:checked`)].map(x => x.value); if (g === 'kind' && !L.length) { e.checked = true; return; } S[g] = g === 'kind' && L.length === KINDS.length ? [] : L; change(g, e.value); }));
    box.querySelector('#exreset').addEventListener('click', () => { Object.assign(S, { from: '', to: '', max: 2, keep: [], dom: '', open: '', kind: [], path: '', edge: '' }); change('from'); });
  }
  // after any choice: drop what the filters removed, redraw, keep the keyboard place
  function change(k, v) {
    clean();
    if (k !== 'edge' && k !== 'path') { S.path = ''; shown = LIST; if (k !== 'keep') S.edge = ''; }
    const inForm = box.contains(document.activeElement);
    form(); draw(true);
    if (inForm) box.querySelector(v ? `[data-g=${k}][value="${v}"]` : `[data-k=${k}]`)?.focus();
  }
  function choose(id) {
    if (id === S.from || id === S.to) return;  // only Esc and Reset take a choice back
    if (!S.from || S.to) { S.from = id; S.to = ''; } else S.to = id;
    change('from');
  }

  // places of the nodes: by domain, in rings around the start, or from start to target
  function overview(L, E, W, H) {
    const C = W > H ? { bem: [0.17, 0.52], bim: [0.46, 0.3], etl: [0.5, 0.76], gis: [0.82, 0.76], geometry: [0.8, 0.26] } : { bem: [0.27, 0.24], bim: [0.75, 0.2], etl: [0.78, 0.46], geometry: [0.74, 0.8], gis: [0.25, 0.78] };
    const r = Math.sqrt(W * H / Math.max(20, L.length)) * 0.46, N = L.map(id => ({ id, c: C[node(id).domains[0]], x: 0, y: 0 })); N.forEach((n, i) => { n.x = n.c[0] * W + 9 * Math.cos(i * 2.4) * Math.sqrt(i); n.y = n.c[1] * H + 9 * Math.sin(i * 2.4) * Math.sqrt(i); });
    const sim = d3.forceSimulation(N).force('x', d3.forceX(n => n.c[0] * W).strength(0.16)).force('y', d3.forceY(n => n.c[1] * H).strength(0.16 * W / H)).force('c', d3.forceCollide(r)).stop();
    for (let i = 0; i < 260; i++) { sim.tick(); for (const n of N) { n.x = Math.max(24, Math.min(W - 72, n.x)); n.y = Math.max(44, Math.min(H - 24, n.y)); } }
    return new Map(N.map(n => [n.id, [n.x, n.y]]));
  }
  function rings(L, E, W, H) {
    const inc = new Set(E.filter(e => e.t === S.from).map(e => e.s)), out = new Set(E.filter(e => e.s === S.from).map(e => e.t)), P = new Map([[S.from, [W / 2, H / 2]]]);
    const sort = l => l.sort((a, b) => DOMS.indexOf(node(a).domains[0]) - DOMS.indexOf(node(b).domains[0])), both = sort(L.filter(x => inc.has(x) && out.has(x))), half = Math.ceil(both.length / 2);
    const put = (l, rx, ry, first) => l.forEach((id, i) => { const a = -Math.PI / 2 + (i - (first - 1) / 2) * 2 * Math.PI / l.length; P.set(id, [W / 2 + rx * Math.cos(a), H / 2 + ry * Math.sin(a), Math.cos(a) > 0.25 ? 'r' : Math.cos(a) < -0.25 ? 'l' : Math.sin(a) < 0 ? 't' : 'b']); });
    put([...both.slice(0, half), ...sort(L.filter(x => out.has(x) && !inc.has(x))), ...both.slice(half), ...sort(L.filter(x => inc.has(x) && !out.has(x)))], W * 0.27, H * 0.29, half);
    put(sort(L.filter(x => !P.has(x))), W * 0.42, H * 0.45, 1);
    return P;
  }
  function chain(list, sel, W, H) {
    const flip = W < H, P = new Map(), n = Math.max(...list.map(r => r.path.length)), set = (id, u, v) => P.set(id, flip ? [44 + v * (W - 88), 30 + u * (H - 60)] : [50 + u * (W - 100), 40 + v * (H - 80), 'b']);
    const main = [sel.path[0].s, ...sel.path.map(e => e.t)]; main.forEach((id, i) => set(id, i / (main.length - 1), 0.5));
    const where = new Map(); for (const r of list) r.path.forEach((e, i) => { if (!P.has(e.t)) where.set(e.t, [...(where.get(e.t) || []), (i + 1) / r.path.length]); });
    const col = {}; for (const [id, u] of where) (col[Math.max(1, Math.min(n - 1, Math.round(d3.mean(u) * n)))] ||= []).push(id);
    for (const [c, l] of Object.entries(col)) { const step = 0.5 / Math.ceil(l.length / 2); l.forEach((id, i) => set(id, c / n, 0.5 + (i % 2 ? 1 : -1) * (Math.floor(i / 2) + 1) * step)); }
    return P;
  }
  function graph(E, sel, move) {
    const T = t(), [W, H] = view.measure(), short = W < 520 ? s => s.replace(/ [(/].*$|^Autodesk /g, '') : s => s, list = S.to ? rows.slice(0, Math.max(shown, rows.indexOf(sel) + 1)) : [], used = new Set(list.flatMap(r => r.path)), on = new Set(sel?.path);
    const L = S.to ? [...new Set([S.from, S.to, ...[...used].flatMap(e => [e.s, e.t])])] : [...ids(E)];
    const P = S.to && list.length ? chain(list, sel, W, H) : S.to ? new Map([[S.from, [W * 0.2, H / 2]], [S.to, [W * 0.7, H / 2]]]) : S.from ? rings(L, E, W, H) : overview(L, E, W, H);
    const near = new Set(S.from && !S.to ? E.filter(e => e.s === S.from || e.t === S.from).flatMap(e => [e.s, e.t]) : L), deg = {}; for (const e of E) { deg[e.s] = (deg[e.s] || 0) + 1; deg[e.t] = (deg[e.t] || 0) + 1; }
    const cls = e => S.to ? on.has(e) ? 'sel' : 'alt' : !S.from ? 'base' : e.s === S.from ? 'exp' : e.t === S.from ? 'imp' : null;
    const show = (S.to ? [...used] : E).filter(cls), pairs = new Set(show.map(key));
    view.draw({ move, first: S.from || undefined,
      nodes: L.map(id => { const n = node(id), [x, y, side] = P.get(id), end = id === S.from || id === S.to; return { id, x, y, side, r: end ? 13 : S.from && !near.has(id) ? 6 : 9, shape: n.type === 'tool' ? 'square' : 'circle', on: end, must: end || on.size && sel.path.some(e => e.t === id) || S.from && !S.to && near.has(id), pri: (end ? 1000 : 0) + (near.has(id) ? 100 : 0) + (deg[id] || 0), cls: `${n.type}${id === S.from ? ' start' : id === S.to ? ' end' : near.has(id) ? '' : ' far'}`, label: short(name(id)), aria: `${n.type === 'tool' ? T.leg.tool : T.leg.format} ${name(id)}` }; }),
      edges: show.map(e => ({ s: e.s, t: e.t, cls: cls(e), z: on.has(e) ? 1 : 0, bend: S.to && e.s === S.from && e.t === S.to && !on.has(e) ? 0.35 : pairs.has(e.t + '.' + e.s) ? 0.1 : S.to && !on.has(e) ? 0.06 : 0, title: `${name(e.s)} → ${name(e.t)}\n${T.kind[e.kind]}: ${pick(e.via) || T.by[e.by]}` })),
      areas: S.from ? [] : DOMS.map(d => ({ label: T.domains[d].split(' (')[0].replace(/^Dat.*/, 'ETL'), ids: L.filter(id => node(id).domains[0] === d) })).filter(a => a.ids.length) });
  }

  // side panel: help, one node, or the list of paths
  const legend = l => `<p class="legend">${l.map(k => `<span>${k === 'format' || k === 'tool' ? `<i class="sy ${k}" aria-hidden="true"></i>` : `<svg class="k" viewBox="0 0 34 10" aria-hidden="true"><path class="ln ${k}" d="M0,5H24"/><path class="tip ${k}" d="M24,1L34,5L24,9Z"/></svg>`}${t().leg[k]}</span>`).join('')}</p>`;
  const caps = (v, id, b) => `<span class="cp c-${v}"><i aria-hidden="true">${CAP[v]}</i> ${b ? `<a href="${esc(b[0])}" rel="noopener"${b[1] ? ` title="${esc(pick(b[1]))}"` : ''}>${esc(id)}</a>` : esc(id)}<span class="vh">: ${t().cap[v]}${b ? '' : ', ' + t().nosrc}</span></span>`;
  function side(E, sel) {
    const T = t();
    if (!S.from) return `<p>${T.how}</p>${legend(['format', 'tool'])}<h3 class="gap">${T.example}</h3><ul class="plain">${EXAMPLES.map(([a, b, , k], i) => `<li><button type="button" class="lk" data-x="${i}">${esc(name(a))} → ${esc(name(b))}</button> <span class="small muted">${T.keeping} ${esc(pick(feat(k).l))}</span></li>`).join('')}</ul>`;
    if (!S.to) {
      const n = node(S.from), a = E.filter(e => e.t === S.from), b = E.filter(e => e.s === S.from), l = (h, x, o) => `<h3>${h} (${x.length})</h3>${x.length ? `<p class="chips">${x.sort((p, q) => name(p[o]).localeCompare(name(q[o]))).map(e => `<button type="button" class="chip" data-e="${key(e)}">${esc(name(e[o]))}</button>`).join('')}</p>` : `<p class="small muted">${T.nothing}</p>`}`;
      const prof = q => D.features.filter(f => (f.g === 'Q') === q && n.p[f.id]).map(f => caps(n.p[f.id], pick(f.l), n.s[f.id])).join('');
      return `<p class="small muted">${n.type === 'tool' ? T.leg.tool : T.leg.format} · ${n.domains.map(d => T.domains[d]).join(', ')} · ${n.dim.join(', ').toUpperCase()} · ${T.openl[n.type][n.open]}${n.version && !n.atlas_version ? ' · ' + esc(pick(n.version)) : ''}</p>${n.atlas_version ? `<p class="small">${esc(T.versions(pick(n.version), pick(n.atlas_version)))}</p>` : ''}${n.note ? `<p>${esc(pick(n.note))}</p>` : ''}<p class="small">${[n.atlas_id && `<a href="${esc(box.dataset.page.replace('{id}', n.atlas_id))}">${T.page}</a>`, n.url && `<a href="${esc(n.url)}" rel="noopener">${T.site}</a>`].filter(Boolean).join(' · ')}</p><p><strong>${T.next}</strong></p>${legend(['imp', 'exp'])}${l(T.goes, b, 't')}${l(T.comes, a, 's')}<h3>${T.profile}</h3><p class="caps">${prof(false)}</p>${prof(true) ? `<h3>${T.profileq}</h3><p class="caps">${prof(true)}</p>` : ''}`;
    }
    if (!rows.length) { const n = [1, 2, 3, 4].find(m => m > S.max && R.paths(S.from, S.to, m, E).length); return `<p>${T.none(S.max)}</p>${n ? `<button type="button" class="btn" id="longer" data-n="${n}">${T.longer(n)}</button>` : ''}`; }
    const verdict = r => (S.keep.length && !(r.ok && r.manual) ? `<span class="fit${r.ok ? '' : ' n'}">${r.ok ? '' : '<i aria-hidden="true">✗</i> '}${r.ok ? T.fits : T.fitsnot}</span>` : '') + (r.manual ? `<span class="fit h"><i aria-hidden="true">✎</i> ${T.hand}</span>` : '');
    const names = l => l.map(k => pick(feat(k).l)).join(', '), older = r => r.path.filter(e => !e.checked).length, unsure = r => S.keep.filter(k => r.end[k] === 'unknown' && !r.missing.includes(k));
    const item = r => `<li><button type="button" class="pth" data-p="${route(r)}" aria-pressed="${r === sel}">${verdict(r)}<span class="rt">${route(r).split('.').map(x => esc(name(x))).join(' → ')}</span><span class="small muted">${[T.steps(r.path.length), T.hard(r.hard), r.low && T.low(r.low), T.share(Math.round(r.derived * 100)), T.losses(r.losses.length), T.undoc(r.unknown.length), older(r) && T.older(older(r)), r.missing.length && `${T.drops}: ${names(r.missing)}`, unsure(r).length && `${T.unsure}: ${names(unsure(r))}`].filter(Boolean).join(' · ')}</span></button></li>`;
    return `<p class="small muted">${T.best}${S.keep.length ? ` ${T.keep}: ${S.keep.map(k => esc(pick(feat(k).l))).join(', ')}. ${T.nofit}` : ' ' + T.noverdict}</p>${legend(rows.length > 1 ? ['sel', 'alt'] : ['sel'])}<ol class="paths">${rows.slice(0, shown).map(item).join('')}</ol>${rows.length > shown ? `<button type="button" class="btn" id="pmore">${T.more(Math.min(20, rows.length - shown))}</button>` : ''}`;
  }

  const outs = (r, e) => e.manual && r.derived ? t().behind + '°' : `<span class="o-${r.out}"><i aria-hidden="true">${OUT[r.out]}</i> ${e.manual && r.out === 'created' ? t().byhand : t().out[r.out]}${r.derived ? '°' : ''}</span>`;
  const cell = (r, e) => { const T = t(), i = r.in === 'any' ? '' : `<b class="i-${r.in}">${IN[r.in]} ${T.in[r.in]}</b>`; return `<td class="${r.derived ? 'der' : ''}">${i}${outs(r, e)}</td>`; };
  const state = v => `<td class="c-${v}"><i aria-hidden="true">${CAP[v]}</i> ${t().cap[v]}</td>`;
  function along(r) {
    const T = t(), n = r.path.length, step = i => `${esc(name(r.path[i].s))} → ${esc(name(r.path[i].t))}`, fname = f => f === 'dimension' ? T.dimension : esc(pick(feat(f).l));
    const body = Object.entries(T.group).map(([g, l]) => `<tr class="grp"><th colspan="${n + 3}" scope="colgroup">${l}</th></tr>` + D.features.filter(f => f.g === g).map(f => `<tr${S.keep.includes(f.id) ? ' class="want"' : ''}><th scope="row" title="${esc(pick(f.d))}">${esc(pick(f.l))}</th>${state(f.g === 'Q' ? 'assumed' : r.start[f.id])}${r.path.map((e, i) => { const bad = r.issues.some(x => x.i === i && x.f === f.id && x.hard); return cell(R.contract(e, f), e).replace('<td class="', `<td class="${bad ? 'bad ' : ''}`); }).join('')}${state(r.end[f.id])}</tr>`).join('')).join('');
    const issue = x => `<li>${x.hard ? '<strong>✗</strong>' : x.hard === false ? '(!)' : '?'} ${step(x.i)}: ${fname(x.f)} ${x.f === 'dimension' ? `${T.needs.must} ${x.is}` : `${T.needs[x.need]}${x.need === 'must-not' ? '' : ' ' + T.cap[x.is]}`}</li>`;
    return `<h2 class="gap" id="path">${T.along}</h2><p class="note">${T.assumed} ${T.derived}</p>${r.path.map((e, i) => e.manual ? `<p class="note"><strong>${T.handstep(step(i))}</strong></p>` : '').join('')}<div class="tbox" tabindex="0" role="region" aria-label="${T.along}"><table class="tb along" aria-label="${T.along}"><thead><tr><th scope="col">${T.feature}</th><th scope="col">${T.start}<br><span class="muted">${esc(name(S.from))}</span></th>${r.path.map((e, i) => `<th scope="col"><button type="button" class="lk" data-e="${key(e)}">${i + 1}. ${step(i)}</button><br><span class="muted">${esc(pick(e.via) || T.by[e.by])}</span></th>`).join('')}<th scope="col">${T.end}<br><span class="muted">${esc(name(S.to))}</span></th></tr></thead><tbody>${body}</tbody></table></div>
<div class="two even"><div class="panel"><h3>${T.broken}</h3>${r.issues.length ? `<ul class="plain">${r.issues.map(issue).join('')}</ul>` : `<p>${T.okall}</p>`}${r.open.length ? `<h3 class="gap">${T.unknownq}</h3><ul class="plain">${r.open.map(issue).join('')}</ul>` : ''}</div><div class="panel"><h3>${T.lost}</h3>${r.losses.length ? `<ul class="plain">${r.losses.map(x => `<li>${step(x.i)}: ${fname(x.f)}, ${T.cap[x.from]} → ${T.cap[x.to]}</li>`).join('')}</ul>` : `<p>${T.noloss}</p>`}</div></div>`;
  }
  function detail(e) {
    const T = t(), a = u => `<a href="${esc(u)}" rel="noopener">${esc(u.replace(/^https?:\/\/(www\.)?/, '').slice(0, 70))}${u.length > 80 ? '…' : ''}</a>`, L = `${name(e.s)} → ${name(e.t)}`;
    const row = f => { const r = R.contract(e, f); return `<tr><th scope="row">${esc(pick(f.l))}</th><td>${r.in === 'any' ? `<span class="muted">${T.any}</span>` : `<b class="i-${r.in}">${IN[r.in]} ${T.in[r.in]}</b>`}</td><td class="${r.derived ? 'der' : ''}">${outs(r, e)}</td></tr>${r.note || !r.derived ? `<tr class="nt"><td colspan="3">${r.note ? esc(pick(r.note)) + ' ' : ''}${r.derived ? '' : r.src ? `<a href="${esc(r.src)}" rel="noopener">${T.source}</a> <span class="muted">(${T.shows[r.half.length === 1 ? r.half[0] : 'both']})</span>` : `<span class="muted">${T.nosrc[0].toUpperCase() + T.nosrc.slice(1)}</span>`}</td></tr>` : ''}`; };
    const box3 = l => `<div class="tbox" tabindex="0" role="region" aria-label="${esc(L)}"><table class="tb one"><thead><tr><th scope="col">${T.feature}</th><th scope="col">${T.what}</th><th scope="col">${T.does}</th></tr></thead><tbody>${l.map(row).join('')}</tbody></table></div>`, said = D.features.filter(f => e.r[f.id]), rest = D.features.filter(f => !e.r[f.id]);
    return `<div class="panel" id="edge"><div class="bar"><h2 tabindex="-1">${T.det}: ${esc(L)}</h2><button type="button" class="btn" id="eclose">${T.close}</button></div><p>${T.kind[e.kind]}: ${e.via ? esc(pick(e.via)) + ', ' : ''}${T.by[e.by]}</p>${e.note ? `<p>${esc(pick(e.note))}</p>` : ''}${e.manual ? `<p><strong>${T.handstep(esc(L))}</strong></p>` : ''}
<dl><dt>${T.source}</dt><dd>${e.src.map(a).join('<br>')}<br><span class="small muted">${T.sourced(e.checked && day(e.checked))}</span></dd>${e.url && !e.src.includes(e.url) ? `<dt>${T.toolsite}</dt><dd>${a(e.url)}</dd>` : ''}<dt>${T.confl}</dt><dd>${T.conf[e.conf]}</dd></dl>
<p class="small muted">${T.detdraft}</p>${said.length ? box3(said) : ''}${rest.length ? `<details class="rest"${said.length ? '' : ' open'}><summary>${T.rest(rest.length)}</summary><p class="small muted">${T.derived}</p>${box3(rest)}</details>` : ''}
<p class="gap"><a href="${esc(box.dataset.issue.replace('NAME', encodeURIComponent(L)).replace('ENTRY', encodeURIComponent('exchange ' + key(e))))}">${T.report}</a></p></div>`;
  }
  // the panel stands next to the graph, on a phone below it: scroll only as far as it takes to see where it begins
  function show(k) {
    S.edge = k; draw(false); const h = document.querySelector('#edge h2'), y = h?.getBoundingClientRect().top;
    if (h) { h.focus({ preventScroll: true }); if (y < 60) scrollBy(0, y - 80); else if (y > innerHeight * 0.7) scrollBy(0, y - innerHeight * 0.55); }
  }

  function draw(move) {
    const T = t(), E = edges(), f = document.activeElement, back = res.contains(f) && ['p', 'e', 'x'].filter(k => f.dataset?.[k]).map(k => `#side [data-${k}="${f.dataset[k]}"]`)[0];
    rows = S.to ? R.search(S.from, S.to, S.max, S.keep, E) : [];
    const sel = rows.find(r => route(r) === S.path) || rows[0]; if (!sel || sel === rows[0]) S.path = '';
    if (sel && rows.indexOf(sel) >= shown) shown = rows.indexOf(sel) + 1;
    const n = ids(E).size, count = S.to ? T.paths(name(S.from), name(S.to), rows.length) : S.from ? T.one(name(S.from), E.filter(e => e.t === S.from).length, E.filter(e => e.s === S.from).length) : T.nodes(n, E.length);
    res.querySelector('#count').textContent = count; res.querySelector('.gr').classList.toggle('nopath', !!S.to && !rows.length);
    res.querySelector('#side').innerHTML = side(E, sel);
    res.querySelector('#below').innerHTML = (sel ? along(sel) : '');
    const e = D.edges.find(x => key(x) === S.edge); res.querySelector('#detail').innerHTML = e ? detail(e) : ''; res.querySelector('#side').hidden = !!e;
    res.querySelectorAll('[data-e]').forEach(b => b.addEventListener('click', () => show(b.dataset.e)));
    res.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { S.path = b.dataset.p; draw(true); }));
    res.querySelectorAll('[data-x]').forEach(b => b.addEventListener('click', () => { const [a, z, m, k] = EXAMPLES[b.dataset.x]; Object.assign(S, { from: a, to: z, max: m, keep: [k] }); change('from'); }));
    res.querySelector('#longer')?.addEventListener('click', ev => { S.max = +ev.target.dataset.n; change('max'); document.getElementById('count').focus({ preventScroll: true }); });
    res.querySelector('#pmore')?.addEventListener('click', () => { const i = shown; shown += 20; draw(true); res.querySelectorAll('#side [data-p]')[i]?.focus(); });
    res.querySelector('#eclose')?.addEventListener('click', () => { const k = S.edge; S.edge = ''; draw(false); (res.querySelector(`[data-e="${k}"]`) || etable.querySelector(`[data-o="${k}"]`))?.focus(); });
    if (back) res.querySelector(back)?.focus({ preventScroll: true });
    if (move !== false) graph(E, sel, move);
    table(E); clearTimeout(timer); timer = setTimeout(keepUrl, 150);
  }

  // the static table of all connections: a button per row, text filter, the filters above, the features on request
  function table(E) {
    const T = t(), has = new Set(E.map(key)), w = S.q.toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
    for (const tr of etable.tBodies[0].rows) { const x = D.by.get(tr.dataset.e), ok = has.has(tr.dataset.e) && w.every(v => x.text.includes(v)); tr.hidden = !ok; n += ok; }
    tools.querySelector('#rows').textContent = T.rows(n, D.edges.length);
  }
  function tableTools() {
    const T = t();
    tools.innerHTML = `<div class="finder tt"><label class="q">${T.find}<input type="search" value="${esc(S.q)}"></label><label class="tick"><input type="checkbox"${wideFeats ? ' checked' : ''}><span>${T.feats(D.features.length)}</span></label><p id="rows" aria-live="polite"></p></div>`;
    tools.querySelector('[type=search]').addEventListener('input', ev => { S.q = ev.target.value; table(edges()); clearTimeout(timer); timer = setTimeout(keepUrl, 200); });
    tools.querySelector('[type=checkbox]').addEventListener('change', ev => { wideFeats = ev.target.checked; features(); });
    for (const b of etable.querySelectorAll('[data-o]')) b.title = T.opens;
    features();
  }
  function features() {
    etable.querySelectorAll('.fx').forEach(x => x.remove()); etable.classList.toggle('all', wideFeats); if (!wideFeats) return;
    etable.tHead.rows[0].insertAdjacentHTML('beforeend', D.features.map(f => `<th class="fx" scope="col">${esc(pick(f.l))}</th>`).join(''));
    for (const tr of etable.tBodies[0].rows) tr.insertAdjacentHTML('beforeend', D.features.map(f => cell(R.contract(D.by.get(tr.dataset.e), f), D.by.get(tr.dataset.e)).replace('<td class="', '<td class="fx ')).join(''));
  }
  function start() {
    const T = t();
    res.innerHTML = `<h2 id="count" aria-live="polite" tabindex="-1"></h2><div class="gr"><div id="graph"></div><div><div id="detail"></div><div class="panel" id="side"></div></div></div><div id="below"></div>`;
    view = GraphView(res.querySelector('#graph'), { label: T.label, hint: T.hint, names: { in: T.zin, out: T.zout, fit: T.fit }, onPick: choose, onEdge: e => show(key(e)), onResize: () => draw(null),
      onBack: () => { if (S.to) S.to = ''; else if (S.from) S.from = ''; else return; change('from'); }, hover: id => id != null && !S.from ? { nodes: new Set([id, ...edges().flatMap(e => e.s === id ? [e.t] : e.t === id ? [e.s] : [])]), edge: e => e.s === id ? 'exp' : e.t === id ? 'imp' : '' } : null });
    form(); tableTools(); draw(null);
  }
  fetch(box.dataset.src).then(r => r.json()).then(d => {
    D = d; R = ExchangeRules(d); D.by = new Map(d.edges.map(e => [key(e), e]));
    for (const e of d.edges) e.text = [...node(e.s).l, ...node(e.t).l, ...(e.via || []), ...(e.note || []), ...['en', 'de'].flatMap(l => [TX[l].kind[e.kind], TX[l].by[e.by]]), ...e.src].join(' ').toLowerCase();
    for (const tr of etable.tBodies[0].rows) { const b = document.createElement('button'), th = tr.cells[0]; b.type = 'button'; b.className = 'lk'; b.dataset.o = tr.dataset.e; b.append(...th.childNodes); th.append(b); b.addEventListener('click', () => show(tr.dataset.e)); }
    read(); start(); document.addEventListener('atlas-lang', start);
    addEventListener('popstate', () => { clearTimeout(timer); const was = JSON.stringify(S); read(); if (JSON.stringify(S) === was) return; shown = LIST; form(); draw(true); tools.querySelector('[type=search]').value = S.q; });
  }).catch(e => { console.error(e); res.innerHTML = `<p>${t().fail} <a href="${esc(box.dataset.src)}">exchange.json</a></p>`; });
})();
