// Overviews (who can do what) and the comparison. The page holds names, columns and one character per cell;
// detail texts and links are loaded from the registry when a cell is opened. The choice is kept in the address.
(() => {
  const TX = {
    en: { q: 'Find a tool', group: 'Group', para: 'Way of modelling', show: 'Show', any: 'All', all: 'All, best match first', part: 'Meets all, at least partly', full: 'Meets all fully',
      need: { '': 'Required functions', formats: 'Required formats' }, chosen: n => n ? `${n} chosen` : 'none chosen', r: 'Must read', w: 'Must write', rest: 'More formats', yours: 'Required', go: (f, p, k) => `Go to the table: ${f || 'no'} ${f === 1 ? 'tool meets' : f ? 'tools meet' : 'tool meets'} ${k === 1 ? 'this' : k === 2 ? 'both' : `all ${k}`}${p ? `, ${p}${f ? ' more' : ''} partly` : ''}`,
      tools: (n, m) => `${n} of ${m} tools`, meet: (n, m, k) => `${n} of ${m} tools ${n === 1 ? 'meets' : 'meet'} ${k === 1 ? 'the need' : k === 2 ? 'both needs' : `all ${k} needs`}`, how: (f, p, hidden) => p ? `${p}${f ? ' more' : ''} partly${hidden ? ' (hidden)' : ''}` : '', score: (n, k, p, u) => `${n} of ${k}${p ? `, ${p} partly` : ''}${u ? `, ${u} without a source` : ''}`, none: 'No tool matches.', reset: 'Clear all', best: n => `Compare the best ${n}`,
      close: 'Close', def: 'Meaning', basis: 'Read in', src: 'Source', nosrc: 'General knowledge, without a source', nolink: 'No link', start: 'Start page only', given: 'Source: entry of the tool', assigned: 'Not checked one by one', load: 'Loading …', fail: 'The details could not be loaded.', page: 'Page of the tool in the Atlas', site: 'Website of the tool', info: n => `About ${n}`,
      inTools: (y, p, m) => `Yes in ${y} of ${m} tools${p ? `, partly in ${p}` : ''}.`, io: (a, z, m) => `Read by ${a} and written by ${z} of ${m} tools.`, add: 'Add to required', drop: 'Remove from required', add_r: 'Must read this', add_w: 'Must write this', drop_r: 'Remove “must read”', drop_w: 'Remove “must write”', cmp: 'Compare with other tools', tool: 'Tool', empty: 'nothing found', miss: 'without a source',
      pick: 'Add a tool', max: 'Four tools at most', remove: n => `Remove ${n}`, diff: 'Only show differences', zero: 'No tool chosen', facts: 'Facts', notin: 'Not in this overview', sum: (y, p) => `${y} yes${p ? `, ${p} partly` : ''}`, fsum: (r, w) => `reads ${r}, writes ${w}`, unv: 'Not verified', nofacts: 'No facts in the Atlas', open: { true: 'yes', false: 'no', null: 'mixed or not clear' }, named: 'Named as', more: 'open details', whole: 'Whole overview',
      f: { summary: 'In short', kind: 'Kind', agent: 'AI agent', mcp: 'MCP servers', open: 'Open source', licence: 'Licence', price: 'Price', vendor: 'Vendor', version: 'Version', plat: 'Runs on', iface: 'Ways to use it', checked: 'Checked' } },
    de: { q: 'Werkzeug suchen', group: 'Gruppe', para: 'Art des Modellierens', show: 'Zeigen', any: 'Alle', all: 'Alle, beste zuerst', part: 'Erfüllt alles, mindestens teilweise', full: 'Erfüllt alles ganz',
      need: { '': 'Benötigte Funktionen', formats: 'Benötigte Formate' }, chosen: n => n ? `${n} gewählt` : 'nichts gewählt', r: 'Muss lesen', w: 'Muss schreiben', rest: 'Weitere Formate', yours: 'Benötigt', go: (f, p, k) => `Zur Tabelle: ${f || 'kein'} ${f > 1 ? 'Werkzeuge erfüllen' : 'Werkzeug erfüllt'} ${k === 1 ? 'das' : k === 2 ? 'beide Punkte' : `alle ${k} Punkte`}${p ? `, ${p}${f ? ' weitere' : ''} teilweise` : ''}`,
      tools: (n, m) => `${n} von ${m} Werkzeugen`, meet: (n, m, k) => `${n} von ${m} Werkzeugen ${n === 1 ? 'erfüllt' : 'erfüllen'} ${k === 1 ? 'den Bedarf' : k === 2 ? 'beide Punkte' : `alle ${k} Punkte`}`, how: (f, p, hidden) => p ? `${p}${f ? (p === 1 ? ' weiteres' : ' weitere') : ''} teilweise${hidden ? ' (ausgeblendet)' : ''}` : '', score: (n, k, p, u) => `${n} von ${k}${p ? `, ${p} teilweise` : ''}${u ? `, ${u} ohne Quelle` : ''}`, none: 'Kein Werkzeug passt.', reset: 'Alles löschen', best: n => `Die besten ${n} vergleichen`,
      close: 'Schließen', def: 'Bedeutung', basis: 'Gelesen in', src: 'Quelle', nosrc: 'Allgemeinwissen, ohne Quelle', nolink: 'Ohne Link', start: 'Nur Startseite', given: 'Quelle: Eintrag des Werkzeugs', assigned: 'Nicht einzeln geprüft', load: 'Wird geladen …', fail: 'Die Einzelheiten konnten nicht geladen werden.', page: 'Seite des Werkzeugs im Atlas', site: 'Website des Werkzeugs', info: n => `Über ${n}`,
      inTools: (y, p, m) => `Ja bei ${y} von ${m} Werkzeugen${p ? `, teilweise bei ${p}` : ''}.`, io: (a, z, m) => `${a} von ${m} Werkzeugen lesen es, ${z} schreiben es.`, add: 'Als benötigt wählen', drop: 'Nicht mehr benötigt', add_r: 'Muss das lesen', add_w: 'Muss das schreiben', drop_r: '„Muss lesen“ entfernen', drop_w: '„Muss schreiben“ entfernen', cmp: 'Mit anderen Werkzeugen vergleichen', tool: 'Werkzeug', empty: 'nichts gefunden', miss: 'ohne Quelle',
      pick: 'Werkzeug hinzufügen', max: 'Höchstens vier Werkzeuge', remove: n => `${n} herausnehmen`, diff: 'Nur Unterschiede zeigen', zero: 'Kein Werkzeug gewählt', facts: 'Angaben', notin: 'Nicht in dieser Übersicht', sum: (y, p) => `${y} ja${p ? `, ${p} teilweise` : ''}`, fsum: (r, w) => `liest ${r}, schreibt ${w}`, unv: 'Nicht belegt', nofacts: 'Keine Angaben im Atlas', open: { true: 'ja', false: 'nein', null: 'gemischt oder unklar' }, named: 'Genannt als', more: 'Einzelheiten öffnen', whole: 'Ganze Übersicht',
      f: { summary: 'Kurz', kind: 'Art', agent: 'KI-Agent', mcp: 'MCP-Server', open: 'Open Source', licence: 'Lizenz', price: 'Preis', vendor: 'Hersteller', version: 'Version', plat: 'Läuft auf', iface: 'Bedienwege', checked: 'Geprüft' } } };
  const $ = id => document.getElementById(id), D = JSON.parse($('mx').textContent), top = $('pick'), res = $('results'), tab = $('table'), pop = $('cell');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const li = () => document.documentElement.dataset.l === 'de' ? 1 : 0, t = () => TX[li() ? 'de' : 'en'], L = p => p ? p[li()] ?? p[0] : '', nm = x => typeof x === 'string' ? x : L(x), both = x => typeof x === 'string' ? x : x.join(' '), cut = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const url = new URLSearchParams(location.search), to = k => $('to-' + k)?.getAttribute('href'), page = id => $('paths').dataset.page.replace('{id}', id);
  // places where a long name may break: between small and capital letters, after a slash or plus
  const soft = s => esc(s).replace(/([a-zäöü])(?=[A-Z][a-zäöü])/g, '$1<wbr>').replace(/([/+])(?=\w)/g, '$1<wbr>');
  const word = c => D.st[c][li()], sign = c => D.st[c][2 + li()], ext = u => `<a href="${esc(u)}" rel="noopener">${esc(cut(u).length > 70 ? cut(u).slice(0, 67) + '…' : cut(u))}</a>`;
  const home = /^https?:\/\/(github\.com\/[^/]+\/[^/#?]+|[^/]+)\/?(#readme)?$/;  // start page of a repository or website
  const mark = s => s ? `<span class="state">${esc(L(s))}</span>` : '';
  // one character: small letter = status, capital = status with a link to its source
  const code = x => x.toLowerCase(), dashed = (x, ev) => ev === 'cell' && x !== '.' && x === code(x), cls = (x, ev) => (x === '.' ? 'e' : code(x)) + (dashed(x, ev) ? ' o' : '');
  const said = (x, ev) => x === '.' ? t().empty : word(code(x)) + (dashed(x, ev) ? ', ' + t().miss : '');
  const files = {}, load = src => files[src] ??= fetch(src).then(r => { if (!r.ok) throw r.status; return r.json(); }).catch(e => { delete files[src]; throw e; });
  const keep = p => { if (url.has('lang')) p.set('lang', li() ? 'de' : 'en'); const s = String(p).replace(/%2C/g, ',').replace(/%3A/g, ':'); try { history.replaceState(null, '', (s ? '?' + s : location.pathname) + location.hash); } catch { /* sandboxed */ } };

  // ---- detail box ----
  let from = null, turn = 0;
  function show(html, el, focus) {
    tab.querySelector('.sel')?.classList.remove('sel'); from = el; if (el.tagName === 'TD') el.classList.add('sel');
    pop.innerHTML = `<button type="button" class="x" aria-label="${t().close}">×</button>${html}`; pop.hidden = false; pop.scrollTop = 0;
    const a = el.getBoundingClientRect(), b = pop.getBoundingClientRect();
    if (a.bottom > b.top && a.right > b.left) scrollBy({ top: a.bottom - b.top + 12 });  // keep the opened cell in sight
    if (focus) pop.focus({ preventScroll: true });
  }
  function close(back) { if (pop.hidden) return; pop.hidden = true; turn++; tab.querySelector('.sel')?.classList.remove('sel'); if (back && from?.isConnected) from.focus(); }
  pop.addEventListener('click', e => { if (e.target.closest('.x')) close(true); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) close(true); });
  // m: matrix (src, ev, key), i: row in the file, c: column, x: character
  function cell(el, m, name, i, c, x, extra, focus) {
    const n = ++turn, base = (more, b) => `<h2>${esc(name)}: ${esc(L([c[1], c[2]]))}</h2><p class="stat"><span class="k ${cls(x, m.ev)}" aria-hidden="true">${sign(code(x))}</span>${said(x, m.ev)}</p>${more}${L([c[3], c[4]]) ? `<p class="small"><span class="muted">${t().def}:</span> ${esc(L([c[3], c[4]]))}</p>` : ''}${b || ''}${extra}`;
    if (x === '.' || m.key === 'functions') return show(base(x === '.' ? '' : `<p class="small muted">${t().assigned}</p>`), el, focus);
    const put = (d, f) => { const [, text, src] = d.rows[i].c[c[0]]; if (m.ev === 'tool') return show(base(`${text ? `<p><span class="muted">${t().named}:</span> ${esc(L(text))}</p>` : ''}<p class="small muted">${t().given}</p>`), el, f); show(base(text ? `<p>${m.ev === 'basis' ? `<span class="muted">${t().basis}:</span> ` : ''}${esc(L(text))}</p>` : '', src ? `<p class="small"><span class="muted">${t().src}:</span> ${ext(src)}${home.test(src) ? `<br><span class="muted">${t().start}</span>` : ''}</p>` : code(x) === 'u' ? '' : `<p class="small muted">${m.ev === 'cell' ? t().nosrc : t().nolink}</p>`), el, f); };
    if (files[m.src]?.done) return put(files[m.src].done, focus);
    show(base(`<p class="muted">${t().load}</p>`), el, focus);
    load(m.src).then(d => { files[m.src].done = d; if (n === turn) put(d, document.activeElement === pop); }).catch(() => { if (n === turn) show(base(`<p>${t().fail} ${ext(m.src)}</p>`), el, false); });
  }

  // ---- moving in a table with the arrow keys; only one place in the table is a tab stop ----
  function stop(el) { const o = tab.querySelector('.f[tabindex="0"]'); if (o && o !== el) { if (o.tagName === 'TD') o.removeAttribute('tabindex'); else o.tabIndex = -1; } el.tabIndex = 0; if (el.tagName === 'TD' && !el.hasAttribute('aria-label')) el.setAttribute('aria-label', t().empty); }
  tab.addEventListener('keydown', e => {
    const el = e.target.closest('.f'); if (!el) return;
    if ((e.key === 'Enter' || e.key === ' ') && el.tagName === 'TD') { e.preventDefault(); return tab.act(el, true); }
    const row = el.closest('tr'), f = [...row.querySelectorAll('.f')], i = f.indexOf(el); let go;
    if (e.key === 'ArrowRight') go = f[i + 1]; else if (e.key === 'ArrowLeft') go = f[i - 1]; else if (e.key === 'Home') go = f[0]; else if (e.key === 'End') go = f.at(-1);
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { tab.flush?.(); const R = [...tab.querySelectorAll('tr')].filter(r => !r.hidden && r.querySelector('.f')), n = R[R.indexOf(row) + (e.key === 'ArrowDown' ? 1 : -1)], g = n && [...n.querySelectorAll('.f')]; go = g && (g[g.length - (f.length - i)] || g[0]); }
    else return;
    e.preventDefault(); if (go) { stop(go); go.focus(); if (!pop.hidden && go.tagName === 'TD') tab.act(go, false); }
  });
  tab.addEventListener('click', e => { const el = e.target.closest('.f'); if (!el) return; stop(el); if (el.tagName === 'TD') el.focus({ preventScroll: true }); if (el.tagName !== 'A') tab.act(el, e.detail === 0); });

  // ================= one overview =================
  function matrix() {
    const io = D.key === 'formats', N = D.cols.length, pos = Object.fromEntries(D.cols.map((c, i) => [c[0], i])), S = { q: url.get('q') || '', group: url.get('group') || '', para: url.get('para') || '', show: url.get('show') || '' };
    let need = (url.get('need') || '').split(',').filter(x => io ? /^[rw]:/.test(x) && Object.hasOwn(pos, x.slice(2)) : Object.hasOwn(pos, x)), order = [], rows = [], rest = [], drawn = '';
    need = [...new Set(need)];
    const low = D.rows.map(r => `${both(r[0])} ${r[3] ? cut(r[3]) : ''}`.toLowerCase()), col = n => pos[io ? n.slice(2) : n];
    const meets = (r, n) => { const x = code(r[4][col(n)]); return io ? (x === 'b' || x === n[0] ? 2 : 0) : x === 'y' ? 2 : x === 'p' ? 1 : 0; };
    let score = [];
    const rate = () => { score = D.rows.map(r => { const m = need.map(n => meets(r, n)); return [m.filter(x => x === 2).length, m.filter(x => x === 1).length, need.filter((n, i) => m[i] && dashed(r[4][col(n)], D.ev)).length]; }); };  // met, partly met, met without a source

    function form() {
      const opt = (v, l) => `<option value="${esc(v)}"${v === S[f.k] ? ' selected' : ''}>${esc(l)}</option>`, f = { k: '' };
      const sel = (k, list, first) => { f.k = k; return `<label>${t()[k]}<select data-k="${k}">${opt('', first || t().any)}${list.map(([v, l]) => opt(v, l)).join('')}</select></label>`; };
      const known = (a, v) => /^\d+$/.test(v) && Object.hasOwn(a || [], v);  // values from the address: only what the lists offer
      if (!known(D.groups, S.group)) S.group = ''; if (!known(D.para, S.para)) S.para = ''; if (!need.length || !(io ? ['full'] : ['part', 'full']).includes(S.show)) S.show = '';
      const chip = n => `<button type="button" class="chip" data-n="${esc(n)}" aria-pressed="${need.includes(n)}">${esc(L([D.cols[col(n)][1], D.cols[col(n)][2]]))}</button>`, chips = l => `<div class="chips">${l.map(chip).join('')}</div>`, ids = D.cols.map(c => c[0]);
      const list = io ? ['r', 'w'].map(d => { const a = ids.map(x => `${d}:${x}`), often = new Set(ids.map((_, j) => [D.rows.filter(r => r[4][j] !== '.').length, j]).sort((x, y) => y[0] - x[0]).slice(0, 16).map(x => x[1])), more = a.filter((_, j) => !often.has(j)); return `<div class="lay"><h2>${t()[d]}</h2><div>${chips(a.filter((_, j) => often.has(j)))}<details${more.some(x => need.includes(x)) ? ' open' : ''}><summary>${t().rest}</summary>${chips(more)}</details></div></div>`; }).join('')
        : D.layers.length ? D.layers.map((l, i) => `<div class="lay"><h2>${esc(L(l))}</h2>${chips(ids.filter((_, j) => D.cols[j][5] === i))}</div>`).join('') : chips(ids);
      const open = top.querySelector('.needs') ? top.querySelector('.needs').open : innerWidth > 760;
      top.innerHTML = `<details class="needs"${open ? ' open' : ''}><summary>${t().need[io ? 'formats' : '']} <span class="small muted" id="nn"></span></summary><div class="in">${list}<button type="button" class="btn" id="go"></button></div></details>
<div class="finder mxf"><label class="q">${t().q}<input type="search" data-k="q" value="${esc(S.q)}"></label>${sel('group', D.groups.map((g, i) => [String(i), L(g)]))}${D.para ? sel('para', D.para.map((p, i) => [String(i), L(p)])) : ''}<span id="sh">${sel('show', [['part', t().part], ['full', t().full]].filter(x => !io || x[0] === 'full'), t().all)}</span></div>`;
      $('go').addEventListener('click', () => { if (innerWidth <= 760) top.querySelector('.needs').open = false; $('results').scrollIntoView(); res.querySelector('h2').focus({ preventScroll: true }); });
      top.querySelectorAll('[data-k]').forEach(e => e.addEventListener(e.type === 'search' ? 'input' : 'change', () => { S[e.dataset.k] = e.value; draw(); }));
    }
    top.addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) toggle(b.dataset.n); });
    function toggle(n) { need = need.includes(n) ? need.filter(x => x !== n) : [...need, n]; top.querySelectorAll('[data-n]').forEach(b => b.setAttribute('aria-pressed', need.includes(b.dataset.n))); if (!need.length) { S.show = ''; } top.querySelector('[data-k=show]').value = S.show; close(); draw(); }

    function tr(i) {
      const r = D.rows[i], [y, p, u] = score[i], k = need.length, href = r[1] ? page(r[1]) : r[3];
      let s = `<tr data-i="${i}"${k && y === k ? ' class="full"' : ''}><th scope="row" class="nm"><div class="name${D.info.length ? '' : ' noi'}">${href ? `<a class="f" tabindex="-1" href="${esc(href)}">${soft(nm(r[0]))}</a>` : `<span>${soft(nm(r[0]))}</span>`}<button type="button" class="f i" tabindex="-1" aria-label="${esc(t().info(nm(r[0])))}"><span aria-hidden="true">i</span></button>${k ? `<span class="score">${y === k ? '✓ ' : ''}${t().score(y, k, p, u)}</span>` : ''}${mark(D.state?.[i])}</div></th>`;
      for (const j of order) { const x = r[4][j]; s += x === '.' ? '<td class="f e"></td>' : `<td class="f ${cls(x, D.ev)}" aria-label="${said(x, D.ev)}">${sign(code(x))}</td>`; }
      return s + '</tr>';
    }
    const group = g => `<tr class="group" data-g="${g}"><th colspan="${N + 1}" scope="rowgroup"><span>${esc(L(D.groups[g]))}</span></th></tr>`;
    // rows are written in slices, so the first ones show at once on slow phones
    function slice(n) { const b = tab.querySelector('tbody'); if (!b) return; b.insertAdjacentHTML('beforeend', rest.splice(0, n).join('')); }
    const flush = tab.flush = () => { if (rest.length) { slice(rest.length); filter(); } };
    let timer;
    const later = () => { clearTimeout(timer); if (rest.length) timer = setTimeout(() => { slice(30); filter(); later(); }, 30); };
    function build() {
      const mine = [...new Set(need.map(col))]; order = [...mine, ...D.cols.map((_, i) => i).filter(i => !mine.includes(i))]; rate();
      const run = []; for (const j of order) { const g = mine.includes(j) ? 'need' : D.layers.length ? D.cols[j][5] : ''; if (run.at(-1)?.[0] === g) run.at(-1)[1]++; else run.push([g, 1]); }
      const head = mine.length || D.layers.length ? `<tr class="layer"><th class="nm"></th>${run.map(([g, n]) => `<th colspan="${n}" scope="colgroup"${g === 'need' ? ' class="need"' : ''}>${g === 'need' ? (n > 2 ? t().yours : '✓') : g === '' ? '' : esc(L(D.layers[g]))}</th>`).join('')}</tr>` : '';
      const by = D.rows.map((_, i) => i); if (need.length) by.sort((a, b) => score[b][0] - score[a][0] || score[b][1] - score[a][1] || score[a][2] - score[b][2] || a - b); else by.sort((a, b) => D.rows[a][2] - D.rows[b][2] || a - b);
      const out = []; let g = -1; for (const i of by) { if (!need.length && D.rows[i][2] !== g) out.push(group(g = D.rows[i][2])); out.push(tr(i)); }
      rows = by; rest = out;
      const old = tab.querySelector('.mx');
      if (!old) tab.innerHTML = `<div class="mx" style="--n:${N}"></div>`;
      const box = tab.querySelector('.mx'); box.style.setProperty('--top', head ? '190px' : '162px');
      box.innerHTML = `<table aria-label="${esc(document.querySelector('h1').innerText)}" aria-describedby="hint"><thead>${head}<tr><th class="nm corner">${t().tool}</th>${order.map(j => { const c = D.cols[j]; return `<th scope="col"${mine.includes(j) ? ' class="need"' : ''}><button type="button" class="f" tabindex="-1" data-c="${j}"><span>${esc(L([c[1], c[2]]))}</span></button></th>`; }).join('')}</tr></thead><tbody></tbody></table>`;
      box.scrollLeft = 0; if (need.length) box.scrollTop = 0;
      slice(24); later(); stop(tab.querySelector('tbody .f') || tab.querySelector('.f'));
    }
    let seen = new Set();
    function filter() { const live = new Set(); tab.querySelectorAll('tbody tr[data-i]').forEach(r => { r.hidden = !seen.has(+r.dataset.i); if (!r.hidden) live.add(String(D.rows[r.dataset.i][2])); }); tab.querySelectorAll('tbody tr.group').forEach(r => { r.hidden = ![...seen].some(i => String(D.rows[i][2]) === r.dataset.g); }); }
    function draw() {
      const now = need.join() + li(); if (now !== drawn) { drawn = now; build(); }
      const w = S.q.toLowerCase().split(/\s+/).filter(Boolean), k = need.length, base = rows.filter(i => (!S.group || D.rows[i][2] === +S.group) && (!S.para || D.rows[i][6].includes(S.para)) && w.every(x => low[i].includes(x)));
      const full = base.filter(i => score[i][0] === k), part = base.filter(i => score[i][0] + score[i][1] === k), hit = !k || !S.show ? base : S.show === 'full' ? full : part;
      seen = new Set(hit); filter();
      $('nn').textContent = '(' + t().chosen(k) + ')'; $('sh').hidden = !k; $('go').hidden = !k; $('go').textContent = t().go(full.length, part.length - full.length, k);
      res.querySelector('h2').textContent = k ? t().meet(full.length, base.length, k) : t().tools(hit.length, D.rows.length);
      res.querySelector('#how').textContent = k ? t().how(full.length, part.length - full.length, S.show === 'full') : ''; res.querySelector('#none').hidden = hit.length > 0; res.querySelector('#none').textContent = t().none; tab.hidden = !hit.length;
      const z = res.querySelector('#reset'), c = res.querySelector('#best'), best = [...new Set(hit.map(i => D.rows[i][5]).filter(Boolean))].slice(0, 4);
      z.hidden = !(k || w.length || S.group || S.para || S.show); z.textContent = t().reset;
      c.hidden = !k || !to('compare') || best.length < 2; c.textContent = t().best(best.length); if (!c.hidden) c.href = `${to('compare')}?t=${best.map(encodeURIComponent).join(',')}`;
      const p = new URLSearchParams(); if (k) p.set('need', need.join()); for (const x in S) if (S[x]) p.set(x, S[x]); keep(p);
    }
    tab.act = (el, focus) => {
      if (el.dataset.c) return head(+el.dataset.c, el, focus);
      const r = el.closest('tr'), i = +r.dataset.i, d = D.rows[i];
      if (el.tagName === 'TD') { const j = order[[...r.children].indexOf(el) - 1], c = D.cols[j]; return cell(el, D, nm(d[0]), i, c, d[4][j], '', focus); }
      const n = ++turn, links = `<p class="small">${d[1] ? `<a href="${esc(page(d[1]))}">${t().page}</a>` : d[3] ? `${t().site}: ${ext(d[3])}` : ''}</p>${d[5] && to('compare') ? `<a class="btn" href="${to('compare')}?t=${encodeURIComponent(d[5])}">${t().cmp}</a>` : ''}`;
      const box = m => `<h2>${esc(nm(d[0]))}</h2>${mark(D.state?.[i])}<p class="small muted">${esc(L(D.groups[d[2]]))}</p>${m}${links}`;
      if (!D.info.length) return show(box(''), el, focus);
      show(box(`<p class="muted">${t().load}</p>`), el, focus);
      load(D.src).then(f => { files[D.src].done = f; if (n === turn) show(box(`<dl>${f.rows[i].info.map((x, k) => x ? `<dt>${esc(L(D.info[k]))}</dt><dd>${esc(L(x))}</dd>` : '').join('')}</dl>`), el, focus && document.activeElement === pop); }).catch(() => { if (n === turn) show(box(`<p>${t().fail}</p>`), el, false); });
    };
    function head(j, el, focus) {
      turn++; const c = D.cols[j], n = x => D.rows.filter(r => x.includes(code(r[4][j]))).length, b = (id, a) => `<button type="button" class="btn" data-n="${esc(id)}">${t()[(need.includes(id) ? 'drop' : 'add') + a]}</button>`;
      show(`<h2>${esc(L([c[1], c[2]]))}</h2>${L([c[3], c[4]]) ? `<p>${esc(L([c[3], c[4]]))}</p>` : ''}<p class="small muted">${io ? t().io(n('rb'), n('wb'), D.rows.length) : t().inTools(n('y'), n('p'), D.rows.length)}</p>${io ? b('r:' + c[0], '_r') + b('w:' + c[0], '_w') : b(c[0], '')}`, el, focus);
    }
    pop.addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) { const j = col(b.dataset.n); toggle(b.dataset.n); const h = tab.querySelector(`[data-c="${j}"]`); if (h) { stop(h); h.focus({ preventScroll: true }); } res.scrollIntoView({ block: 'nearest' }); } });
    res.innerHTML = '<div class="bar"><div><h2 aria-live="polite" tabindex="-1"></h2><p class="small muted" id="how"></p></div><div class="acts"><a class="btn" id="best"></a><button type="button" class="btn" id="reset"></button></div></div><p id="none" hidden></p>';
    res.querySelector('#reset').addEventListener('click', () => { need = []; for (const k in S) S[k] = ''; close(); form(); draw(); top.querySelector('summary').focus(); });
    form(); draw(); document.addEventListener('atlas-lang', () => { close(); form(); draw(); });
  }

  // ================= comparison =================
  function compare() {
    const T = Object.fromEntries(D.tools.map(x => [x[0], x])), asked = url.get('t'), F = {}, X = D.tx; let diff = url.get('diff') === '1', facts = null, q = ''; const shut = new Set(innerWidth <= 760 ? D.m.map(m => m.key) : []);  // on phones only the facts are open
    let sel = [...new Set((asked === null ? D.start : asked.split(',')).filter(k => Object.hasOwn(T, k)))].slice(0, 4);
    function form() {
      top.innerHTML = `<div class="picked">${sel.map(k => `<button type="button" data-x="${esc(k)}" aria-label="${esc(t().remove(nm(T[k][1])))}">${esc(nm(T[k][1]))}<b aria-hidden="true">×</b></button>`).join('')}</div>${sel.length < 4 ? `<label class="pickq">${t().pick}<input type="search" id="q" value="${esc(q)}" autocomplete="off"></label><div class="hits" id="hits"></div>` : `<p class="small muted most">${t().max}</p>`}
<label class="tick only"><input type="checkbox" id="diff"${diff ? ' checked' : ''}><span>${t().diff}</span></label>`;
      $('q')?.addEventListener('input', e => { q = e.target.value; hits(); }); $('q')?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('hits').querySelector('button')?.click(); } });
      $('diff').addEventListener('change', e => { diff = e.target.checked; draw(); }); hits();
    }
    function hits() {
      const h = $('hits'); if (!h) return; const w = q.toLowerCase().split(/\s+/).filter(Boolean); if (!w.length) { h.textContent = ''; return; }
      const rank = x => nm(x[1]).toLowerCase().startsWith(w[0]) ? 0 : 1, list = D.tools.filter(x => !sel.includes(x[0]) && w.every(v => `${both(x[1])} ${x[0]}`.toLowerCase().includes(v))).sort((a, b) => rank(a) - rank(b)).slice(0, 8);
      h.innerHTML = list.map(x => `<button type="button" data-a="${esc(x[0])}">${esc(nm(x[1]))}<br><span class="small muted">${[x[2] ? t().facts : '', ...Object.keys(x[4]).map(i => L(D.m[i].t))].filter(Boolean).map(esc).join(', ')}</span></button>`).join('') || `<p>${t().none}</p>`;
    }
    top.addEventListener('click', e => {
      const a = e.target.closest('[data-a]'), x = e.target.closest('[data-x]'); if (!a && !x) return;
      if (a) { sel.push(a.dataset.a); q = ''; } else sel = sel.filter(k => k !== x.dataset.x);
      close(); form(); draw(); ($('q') || top.querySelector('[data-x]:last-child')).focus();
    });
    const fold = (k, l) => `<button type="button" class="fold" data-f="${esc(k)}" aria-expanded="${!shut.has(k)}">${esc(l).replace('Georefer', 'Geo&shy;refe&shy;r').replace('zierung', '&shy;zierung')}</button>`;
    tab.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; const k = b.dataset.f; if (!shut.delete(k)) shut.add(k); close(); draw(); tab.querySelector(`[data-f="${k}"]`).focus({ preventScroll: true }); });
    const list = (a, m) => (a || []).map(x => L(m[x]) || x).join(', ');
    const FACTS = {
      summary: r => esc(r.summary?.[li() ? 'de' : 'en']), kind: r => esc(L(X.kind[r.kind])), agent: r => r.agent ? esc(L(X.level[r.agent.level]) + (r.agent.route ? ', ' + L(X.by[r.agent.route]) : '')) : '',
      mcp: r => (r.mcp || []).map(m => `<a href="${esc(m.url)}" rel="noopener">${esc(m.name)}</a> (${esc(L(X.by[m.by]))})`).join('<br>'), open: r => 'open_source' in r ? t().open[r.open_source] : '', licence: r => esc(r.licence?.[li() ? 'de' : 'en']), price: r => esc(r.price?.[li() ? 'de' : 'en']),
      vendor: r => esc(r.vendor), version: r => esc(r.version?.[li() ? 'de' : 'en']), plat: r => (r.platforms || []).map(p => esc(X.plat[p] || p)).join(', '), iface: r => esc(list(r.interfaces, X.iface)), checked: r => r.check.status === 'checked' ? esc(new Date(r.check.date + 'T12:00').toLocaleDateString(li() ? 'de-DE' : 'en-GB', { day: 'numeric', month: li() ? 'numeric' : 'long', year: 'numeric' })) : t().unv };
    function draw() {
      const c = sel.map(k => T[k]), same = a => a.length > 1 && a.every(x => x === a[0]), td = h => `<td class="fact">${h}</td>`;
      const p = new URLSearchParams(); if (sel.join() !== D.start.join()) p.set('t', sel.join()); if (diff) p.set('diff', '1'); keep(p);
      res.innerHTML = c.length ? '' : `<p>${t().zero}</p>`; tab.hidden = !c.length; if (!c.length) return;
      let s = `<table aria-label="${esc(document.querySelector('h1').innerText)}" aria-describedby="hint"><thead><tr><th class="nm">${t().tool}</th>${c.map(x => { const h = x[2] ? page(x[2]) : x[3]; return `<th scope="col">${h ? `<a href="${esc(h)}">${esc(nm(x[1]))}</a>` : esc(nm(x[1]))}${mark(Object.hasOwn(D.state, x[0]) && D.state[x[0]])}</th>`; }).join('')}</tr></thead><tbody>`;
      const got = c.map(x => x[2] ? facts?.[x[2]] : null);
      s += `<tr class="sec"><th class="nm" scope="row">${fold('facts', t().facts)}</th>${c.map((x, i) => `<td>${!x[2] ? t().nofacts : facts === null ? t().load : facts === false ? t().fail : got[i]?.check.status !== 'checked' ? t().unv : ''}</td>`).join('')}</tr>`;
      if (facts && !shut.has('facts')) for (const k in FACTS) { const v = got.map(r => r ? FACTS[k](r) || '' : ''); if (v.some(Boolean) && !(diff && same(v.filter((_, i) => got[i])))) s += `<tr><th class="nm" scope="row">${t().f[k]}</th>${v.map(td).join('')}</tr>`; }
      D.m.forEach((m, a) => {
        const r = c.map(x => x[4][a]); if (!r.some(Boolean)) return;
        const n = (z, l) => [...z].filter(x => l.includes(code(x))).length, body = shut.has(m.key) ? '' : m.cols.map((o, j) => { const v = r.map(z => z ? z[1][j] : ''); if (!v.some(x => x && x !== '.') || (diff && same(v.filter(Boolean).map(code)))  /* a tool outside this overview is no difference */) return '';
          return `<tr data-m="${a}" data-j="${j}"><th class="nm" scope="row">${soft(L([o[1], o[2]]))}</th>${v.map(x => x === '' ? '<td class="fact muted">–</td>' : `<td class="f ${cls(x, m.ev)}" aria-label="${said(x, m.ev)}, ${t().more}">${x === '.' ? '' : `<b>${sign(code(x))}</b> <span class="w">${code(x) === 'h' ? '' : word(code(x))}</span>`}</td>`).join('')}</tr>`; }).join('');
        s += `</tbody><tbody><tr class="sec"><th class="nm" scope="row">${fold(m.key, L(m.t))}${to(m.key) ? `<a class="small" href="${to(m.key)}">${t().whole}</a>` : ''}</th>${r.map(z => `<td>${z ? m.key === 'formats' ? t().fsum(n(z[1].slice(1), 'rb'), n(z[1].slice(1), 'wb')) : t().sum(n(z[1], 'y'), n(z[1], 'p')) : t().notin}</td>`).join('')}</tr>${body}`;
      });
      const [y, top0] = [tab.firstElementChild?.scrollLeft || 0, tab.firstElementChild?.scrollTop || 0];
      tab.innerHTML = `<div class="mx cmp" style="--n:${c.length}">${s}</tbody></table></div>`; tab.firstElementChild.scrollLeft = y; tab.firstElementChild.scrollTop = top0;
      const f = tab.querySelector('.f'); if (f) stop(f);
    }
    tab.act = (el, focus) => { const r = el.closest('tr'), m = D.m[r.dataset.m], x = T[sel[[...r.children].indexOf(el) - 1]], [i, z] = x[4][r.dataset.m], j = +r.dataset.j; cell(el, m, nm(x[1]), i, m.cols[j], z[j], '', focus); };
    form(); draw(); document.addEventListener('atlas-lang', () => { close(); form(); draw(); });
    load(D.src).then(d => { facts = Object.fromEntries(d.tools.map(r => [r.id, r])); draw(); }).catch(() => { facts = false; draw(); });
  }
  D.mode === 'compare' ? compare() : matrix();
})();
