// Finder on the start page. Filters registry/v0/tools.json; the choice is kept in the address.
(() => {
  const TX = {
    en: { agent: 'The agent should', fmt: 'Writes', plat: 'Runs on', lic: 'Licence', q: 'Search', any: 'Any', read: 'Read the model', edit: 'Edit the model', create: 'Create elements', open: 'Open source', other: 'Other or not clear',
      cols: { create: 'Creates', edit: 'Edits or proposes', read: 'Reads', none: 'No agent access', unknown: 'Extent not known', nv: 'Not verified' }, level: { create: 'Creates elements', edit: 'Edits', propose: 'Proposes changes', read: 'Reads', none: 'No agent access', unknown: 'Extent not known' },
      hits: (n, m) => `${n} of ${m} tools match`, none: 'No tool matches. Remove a filter.', more: 'Show more', unv: 'Name and link only.', nv: 'Not verified', reset: 'Clear filters', fail: 'The catalogue could not be loaded.' },
    de: { agent: 'Der Agent soll', fmt: 'Schreibt', plat: 'Läuft auf', lic: 'Lizenz', q: 'Suche', any: 'Alle', read: 'Das Modell lesen', edit: 'Das Modell ändern', create: 'Bauteile erzeugen', open: 'Open Source', other: 'Andere oder unklar',
      cols: { create: 'Erzeugt', edit: 'Ändert oder schlägt vor', read: 'Liest', none: 'Kein Agent-Zugang', unknown: 'Umfang unbekannt', nv: 'Nicht belegt' }, level: { create: 'Erzeugt Bauteile', edit: 'Ändert', propose: 'Schlägt Änderungen vor', read: 'Liest', none: 'Kein Agent-Zugang', unknown: 'Umfang unbekannt' },
      hits: (n, m) => `${n} von ${m} Werkzeugen passen`, none: 'Kein Werkzeug passt. Nimm einen Filter heraus.', more: 'Mehr zeigen', unv: 'Nur Name und Link.', nv: 'Nicht belegt', reset: 'Filter löschen', fail: 'Der Katalog konnte nicht geladen werden.' } };
  const box = document.getElementById('finder'), res = document.getElementById('results');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rank = { nv: 0, none: 0, unknown: 0, read: 1, propose: 2, edit: 2, create: 3 };
  const KEYS = ['agent', 'fmt', 'plat', 'lic', 'q'], S = { agent: 'create', fmt: 'IFC', plat: '', lic: '', q: '' };
  const url = new URLSearchParams(location.search);
  if (KEYS.some(k => url.has(k))) for (const k of KEYS) S[k] = url.get(k) || '';
  let T = [], shown = 8;
  const lang = () => document.documentElement.dataset.l === 'de' ? 'de' : 'en', t = () => TX[lang()];
  const level = x => x.agent ? x.agent.level : 'nv', name = x => lang() === 'de' && x.name_de || x.name;  // nv: not verified, no facts
  const text = x => [x.name, x.name_de, x.vendor, x.kind, x.summary?.en, x.summary?.de, ...(x.reads || []), ...(x.writes || []), ...(x.mcp || []).map(m => m.name)].join(' ').toLowerCase();
  const hit = x => (!S.agent || rank[level(x)] >= rank[S.agent]) && (!S.fmt || (x.writes || []).some(f => f.toUpperCase().startsWith(S.fmt.toUpperCase()))) && (!S.plat || (x.platforms || []).includes(S.plat))
    && (!S.lic || (S.lic === 'open') === (x.open_source === true)) && S.q.toLowerCase().split(/\s+/).every(w => text(x).includes(w));
  const opt = (v, l, c) => `<option value="${v}"${v === c ? ' selected' : ''}>${esc(l)}</option>`;
  const sel = (k, list) => `<label>${t()[k]}<select data-k="${k}">${opt('', t().any, S[k])}${list.map(([v, l]) => opt(v, l, S[k])).join('')}</select></label>`;
  function form() {
    box.innerHTML = `<div class="finder">${sel('agent', ['read', 'edit', 'create'].map(v => [v, t()[v]]))}${sel('fmt', ['IFC', 'IFC4X3', 'STEP', 'DXF', 'DWG', 'RVT', 'glTF', 'PDF'].map(v => [v, v]))}${sel('plat', [['windows', 'Windows'], ['macos', 'macOS'], ['linux', 'Linux'], ['browser', 'Browser']])}${sel('lic', [['open', t().open], ['other', t().other]])}<label>${t().q}<input type="search" data-k="q" value="${esc(S.q)}"></label></div><div id="map"></div>`;
    box.querySelectorAll('[data-k]').forEach(e => e.addEventListener(e.tagName === 'INPUT' ? 'input' : 'change', () => { S[e.dataset.k] = e.value; shown = 8; draw(); }));
  }
  function draw() {
    const m = T.filter(hit), on = new Set(m);
    document.getElementById('map').innerHTML = `<div class="map six">${Object.entries(t().cols).map(([k, l]) => { const a = T.filter(x => (level(x) === 'propose' ? 'edit' : level(x)) === k), n = a.filter(x => on.has(x)).length; return `<div><h3>${l}</h3><div class="n">${n}<span> / ${a.length}</span></div><div class="dots" aria-hidden="true">${a.map(x => `<a href="tools/${esc(x.id)}/" title="${esc(name(x))}" class="${on.has(x) ? 'on' : ''}" tabindex="-1"></a>`).join('')}</div></div>`; }).join('')}</div>`;
    const active = KEYS.some(k => S[k]);
    res.innerHTML = `<div class="bar"><h2 aria-live="polite">${t().hits(m.length, T.length)}</h2>${active ? `<button type="button" class="btn" id="reset">${t().reset}</button>` : ''}</div>${m.length ? `<div class="list">${m.slice(0, shown).map(x => `<a class="row" href="tools/${esc(x.id)}/"><strong>${esc(name(x))}</strong><span class="d small muted clip">${esc(x.summary?.[lang()] || x.summary?.en || t().unv)}</span><span class="small">${x.agent ? t().level[level(x)] : t().nv}</span><span class="small muted">${esc((x.writes || []).filter(f => /^IFC/.test(f)).join(', ') || (x.writes || []).slice(0, 3).join(', '))}</span></a>`).join('')}</div>` : `<p>${t().none}</p>`}${m.length > shown ? `<button type="button" class="btn" id="more">${t().more}</button>` : ''}`;
    document.getElementById('more')?.addEventListener('click', () => { const at = shown; shown += 40; draw(); res.querySelectorAll('.row')[at]?.focus({ preventScroll: true }); });
    document.getElementById('reset')?.addEventListener('click', () => { for (const k of KEYS) S[k] = ''; shown = 8; form(); draw(); box.querySelector('select').focus({ preventScroll: true }); });
    const p = new URLSearchParams(); for (const k of KEYS) if (S[k]) p.set(k, S[k]);
    const def = S.agent === 'create' && S.fmt === 'IFC' && !S.plat && !S.lic && !S.q;
    try { history.replaceState(null, '', def ? location.pathname : '?' + (p.toString() || 'agent=')); } catch { /* sandboxed */ }
  }
  fetch('registry/v0/tools.json').then(r => r.json()).then(d => { T = d.tools; form(); draw(); document.addEventListener('atlas-lang', () => { form(); draw(); }); }).catch(() => { res.innerHTML = `<p>${t().fail} <a href="tools/">tools/</a></p>`; });
})();
