// Page all-tools: search and filters over registry/v0/all-tools.json. Rows are drawn in slices; the choice is kept in the address.
(() => {
  const TX = {
    en: { q: 'Search', topic: 'Topic', type: 'Type', lic: 'Licence', host: 'Host program', src: 'Source list', mcp: 'Has an MCP server', any: 'Any', open: 'Listed as open (not checked)', commercial: 'Commercial', none: 'Not stated', notopic: 'No topic',
      hits: (n, m) => `${n} of ${m} entries`, empty: 'No entry matches. Remove a filter.', more: (n, m) => `Show more (${n} of ${m} shown)`, reset: 'Clear filters', checked: 'Checked', nv: 'Not verified', listed: 'Listed only', fail: 'The list could not be loaded.' },
    de: { q: 'Suche', topic: 'Thema', type: 'Art', lic: 'Lizenz', host: 'Host-Programm', src: 'Quellliste', mcp: 'Hat einen MCP-Server', any: 'Alle', open: 'Als offen gelistet (nicht geprüft)', commercial: 'Kommerziell', none: 'Nicht angegeben', notopic: 'Ohne Thema',
      hits: (n, m) => `${n} von ${m} Einträgen`, empty: 'Kein Eintrag passt. Nimm einen Filter heraus.', more: (n, m) => `Mehr zeigen (${n} von ${m} gezeigt)`, reset: 'Filter löschen', checked: 'Geprüft', nv: 'Nicht belegt', listed: 'Nur gelistet', fail: 'Die Liste konnte nicht geladen werden.' } };
  const box = document.getElementById('all'), res = document.getElementById('results'), FIRST = 40, STEP = 80;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lang = () => document.documentElement.dataset.l === 'de' ? 'de' : 'en', t = () => TX[lang()], num = n => n.toLocaleString(lang() === 'de' ? 'de-DE' : 'en-GB');
  const KEYS = ['q', 'topic', 'type', 'lic', 'host', 'src', 'mcp'], S = {}, url = new URLSearchParams(location.search);
  for (const k of KEYS) S[k] = url.get(k) || '';
  let D, R = [], hits = [], shown = 0, timer;

  // values of one row per filter; '-' stands for "not stated"
  const read = z => { const [name, href, topics, type, lic, mcp, host, lists, id] = z, h = host ? host.split('; ') : [], w = [...topics.flatMap(x => D.topics[x]), ...D.types[type], ...h, mcp ? 'mcp' : ''];
    const de = id && D.names_de[id] || name; return { name, de, href, id, low: `${name} ${de}`.toLowerCase(), text: [name, de, href.replace(/^https?:\/\/(www\.)?/, ''), ...w].join(' ').toLowerCase(), topic: topics.length ? topics : ['-'], type: [type], lic: [lic || '-'], host: h, src: lists.map(i => D.lists[i].id), mcp: mcp ? ['1'] : [] }; };
  const lists = () => { const i = lang() === 'de' ? 1 : 0, by = (k, l) => { const n = {}; for (const r of R) for (const v of r[k]) n[v] = (n[v] || 0) + 1; return l.filter(([v]) => n[v]).map(([v, x]) => [v, `${x} (${num(n[v])})`, n[v]]); };
    const size = (a, b) => b[2] - a[2];
    return { topic: by('topic', [...Object.entries(D.topics).map(([v, l]) => [v, l[i]]), ['-', t().notopic]]), type: by('type', Object.entries(D.types).map(([v, l]) => [v, l[i]])), lic: by('lic', [['open', t().open], ['commercial', t().commercial], ['-', t().none]]),
      host: by('host', [...new Set(R.flatMap(r => r.host))].map(v => [v, v])).sort(size), src: by('src', D.lists.map(l => [l.id, i ? l.name_de : l.name])) }; };

  function form() {
    const L = lists();
    for (const k in L) if (S[k] && !L[k].some(([v]) => v === S[k])) S[k] = '';  // unknown value in the address
    if (S.mcp) S.mcp = '1';
    const sel = k => `<label>${t()[k]}<select data-k="${k}"><option value="">${t().any}</option>${L[k].map(([v, l]) => `<option value="${esc(v)}"${v === S[k] ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`;
    box.innerHTML = `<div class="finder wide"><label class="q">${t().q}<input type="search" data-k="q" value="${esc(S.q)}"></label>${['topic', 'type', 'lic', 'host', 'src'].map(sel).join('')}<label class="tick"><input type="checkbox" data-k="mcp"${S.mcp ? ' checked' : ''}><span>${t().mcp}</span></label></div>`;
    box.querySelectorAll('[data-k]').forEach(e => e.addEventListener(e.type === 'search' ? 'input' : 'change', () => { S[e.dataset.k] = e.type === 'checkbox' ? (e.checked ? '1' : '') : e.value; draw(); }));
  }
  function row(r) {
    const i = lang() === 'de' ? 1 : 0, nv = r.id && D.nv.has(r.id), info = [...r.topic.filter(x => x !== '-').map(x => D.topics[x][i]), ...r.host, r.mcp.length ? 'MCP' : ''].filter(Boolean).join(' · ');
    return `<a class="row" href="${esc(r.id ? box.dataset.page.replace('{id}', r.id) : r.href)}"${r.id ? '' : ' rel="noopener nofollow"'}><strong>${esc(i ? r.de : r.name)}</strong><span class="d small muted"><span class="cut">${esc(r.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</span>${esc(info)}</span><span class="small">${esc(D.types[r.type[0]][i]).replace('/', '/<wbr>')}</span><span class="small ${r.id ? (nv ? 'st unverified' : 'st checked') : 'muted'}">${r.id ? (nv ? t().nv : t().checked) : t().listed}</span></a>`;
  }
  function slice(n) {
    const l = res.querySelector('.list'), first = shown;
    l.insertAdjacentHTML('beforeend', hits.slice(shown, shown + n).map(row).join(''));
    shown = Math.min(shown + n, hits.length);
    const m = res.querySelector('#more'); m.hidden = shown >= hits.length; m.textContent = t().more(num(shown), num(hits.length));
    if (first && m.hidden) l.children[first].focus();  // the button is gone, keep the keyboard place
    remember();
  }
  // number of rows shown, so that Back returns to the same place
  const mark = () => 'atlas-all ' + KEYS.map(k => S[k]).join('|');
  function remember() { try { sessionStorage.setItem(mark(), shown); } catch { /* private mode */ } }
  function recall() { try { return +sessionStorage.getItem(mark()) || 0; } catch { return 0; } }
  function draw(n = FIRST) {
    const w = S.q.toLowerCase().split(/\s+/).filter(Boolean), f = KEYS.filter(k => k !== 'q' && S[k]);
    hits = R.filter(r => f.every(k => r[k].includes(S[k])) && w.every(x => r.text.includes(x)));
    if (w.length) { const rank = r => r.low.startsWith(w[0]) ? 0 : w.every(x => r.low.includes(x)) ? 1 : 2; hits = [0, 1, 2].flatMap(n => hits.filter(r => rank(r) === n)); }  // names first
    res.querySelector('h2').textContent = t().hits(num(hits.length), num(R.length));
    const none = res.querySelector('#none'), z = res.querySelector('#reset'); none.hidden = hits.length > 0; none.textContent = t().empty; z.hidden = !(w.length || f.length); z.textContent = t().reset;
    const l = res.querySelector('.list'); l.textContent = ''; l.hidden = !hits.length; shown = 0; slice(Math.max(FIRST, n));
    clearTimeout(timer); timer = setTimeout(keep, 200);
  }
  function keep() {
    const p = new URLSearchParams(); for (const k of KEYS) if (S[k]) p.set(k, S[k]);
    if (url.has('lang')) p.set('lang', lang());
    try { history.replaceState(null, '', (String(p) ? '?' + p : location.pathname) + location.hash); } catch { /* sandboxed */ }
  }
  fetch(box.dataset.src).then(r => r.json()).then(d => {
    D = d; D.nv = new Set(d.not_verified); R = d.rows.map(read);
    res.innerHTML = '<div class="bar"><h2 aria-live="polite"></h2><button type="button" class="btn" id="reset"></button></div><p id="none"></p><div class="list"></div><button type="button" class="btn" id="more"></button>';
    res.querySelector('#more').addEventListener('click', () => slice(STEP));
    res.querySelector('#reset').addEventListener('click', () => { for (const k of KEYS) S[k] = ''; form(); draw(); box.querySelector('input').focus(); });
    form(); draw(performance.getEntriesByType('navigation')[0]?.type === 'back_forward' ? recall() : FIRST); document.addEventListener('atlas-lang', () => { form(); draw(shown); });
  }).catch(() => { res.innerHTML = `<p>${t().fail} <a href="${esc(box.dataset.src)}">all-tools.json</a></p>`; });
})();
