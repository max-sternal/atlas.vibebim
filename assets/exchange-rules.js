// Rules of the exchange graph: derive a missing contract from the node profiles, carry the feature states along a path, find and rank paths.
// No page code here, so other programs can use it too: ExchangeRules(data) with data = registry/v0/exchange.json.
globalThis.ExchangeRules = data => {
  const RANK = { no: 0, unknown: 1, partly: 2, yes: 3 }, DIMS = ['2d', '2.5d', '3d'], rank = v => RANK[v] ?? 1;
  const F = data.features, nodes = new Map(data.nodes.map(n => [n.id, n])), cap = (id, f) => nodes.get(id).p[f], dims = id => nodes.get(id).dim.map(d => DIMS.indexOf(d));

  // An edge names only what differs from the normal case. Input: anything goes. Output: from the two profiles; quality is not documented.
  function derive(src, tgt, group) {
    if (group === 'Q') return ['any', 'unknown'];
    if (rank(src) === 0) return ['any', 'absent'];
    if (src === 'unknown' || tgt == null || tgt === 'unknown') return ['any', 'unknown'];
    if (rank(tgt) === 0) return ['any', 'lost'];
    return ['any', rank(tgt) === 2 || rank(src) === 2 ? 'changed' : 'kept'];
  }
  function contract(e, f) {
    const r = e.r[f.id], d = derive(cap(e.s, f.id), cap(e.t, f.id), f.g);
    return r ? { in: r[0] || d[0], out: r[1] || d[1], note: r[2], src: r[3] || null, half: r[4] || [], derived: false } : { in: d[0], out: d[1], note: null, src: null, half: [], derived: true };
  }
  const step = (state, out) => out === 'created' || out === 'repaired' ? 'yes' : out === 'lost' ? 'no' : out === 'changed' && RANK[state] >= 2 ? 'partly' : state;

  // States start with the profile of the first node; quality starts with yes, a valid model is assumed. The verdict uses state.
  // end is what may be said at the target: a step that is not documented, or an underlay, leaves nothing known, and quality that no step touched is still only assumed.
  function fold(path) {
    const start = {}, state = {}, end = {}, issues = [], losses = [], unknown = [], open = [];
    for (const f of F) { state[f.id] = start[f.id] = f.g === 'Q' ? 'yes' : cap(path[0].s, f.id) || 'unknown'; end[f.id] = f.g === 'Q' ? 'assumed' : state[f.id]; }
    let dim = Math.max(...dims(path[0].s));
    path.forEach((e, i) => {
      if (e.dim?.in && dim < DIMS.indexOf(e.dim.in)) issues.push({ i, f: 'dimension', hard: true, need: e.dim.in, is: DIMS[dim] });
      dim = e.dim?.out ? DIMS.indexOf(e.dim.out) : Math.min(dim, Math.max(...dims(e.t)));
      for (const f of F) {
        const r = contract(e, f), s = state[f.id], tc = cap(e.t, f.id);
        if (r.in === 'must' && RANK[s] < 2) issues.push({ i, f: f.id, hard: true, need: 'must', is: s });
        else if (r.in === 'should' && RANK[s] < 2) issues.push({ i, f: f.id, hard: false, need: 'should', is: s });
        else if (r.in === 'must-not' && s === 'yes') issues.push({ i, f: f.id, hard: true, need: 'must-not', is: s });
        else if ((r.in === 'must' || r.in === 'should') && (end[f.id] === 'unknown' || end[f.id] === 'assumed')) open.push({ i, f: f.id, need: r.in, is: end[f.id] });
        if (r.out === 'unknown' && RANK[s] >= 2) unknown.push({ i, f: f.id });
        let n = step(s, r.out);
        if (f.g !== 'Q' && tc in RANK && (r.out === 'kept' || r.out === 'checked') && RANK[tc] < RANK[n]) n = tc;
        if (RANK[n] < RANK[s] && RANK[s] >= 2) losses.push({ i, f: f.id, from: s, to: n });
        state[f.id] = n;
        const known = end[f.id] !== 'unknown' && end[f.id] !== 'assumed';
        end[f.id] = r.out === 'unknown' || e.manual && r.out !== 'created' ? (n === 'no' ? 'no' : 'unknown') : known || n === 'no' || r.out === 'created' || r.out === 'repaired' ? n : end[f.id] === 'assumed' && r.out === 'changed' ? 'partly' : end[f.id];
      }
    });
    return { path, start, state, end, dim: DIMS[dim], issues, losses, unknown, open, hard: issues.filter(x => x.hard).length };
  }
  // All ways from one node to another without visiting a node twice.
  function paths(from, to, max, edges = data.edges) {
    const out = new Map(), res = [];
    for (const e of edges) out.has(e.s) ? out.get(e.s).push(e) : out.set(e.s, [e]);
    (function visit(at, path, seen) {
      if (at === to && path.length) { res.push([...path]); return; }
      if (path.length < max) for (const e of out.get(at) || []) if (!seen.has(e.t)) { seen.add(e.t); path.push(e); visit(e.t, path, seen); path.pop(); seen.delete(e.t); }
    })(from, [], new Set([from]));
    return res;
  }
  // The verdict ok: no hard precondition is broken and every feature to keep arrives at least partly. It says nothing about how well the values are known.
  // So the order also looks at the evidence: underlays last (someone redraws the model by hand), then the verdict, broken preconditions,
  // steps with low confidence, number of steps, share of derived values, losses.
  function search(from, to, max, keep = [], edges) {
    return paths(from, to, max, edges).map(p => {
      const r = fold(p); r.missing = keep.filter(k => RANK[r.state[k]] < 2); r.ok = !r.hard && !r.missing.length;
      r.manual = p.some(e => e.manual); r.low = p.filter(e => e.conf === 'low').length; r.entered = p.reduce((n, e) => n + F.filter(f => e.r[f.id]).length, 0); r.derived = 1 - r.entered / (F.length * p.length);
      return r;
    }).sort((a, b) => a.manual - b.manual || b.ok - a.ok || a.hard - b.hard || a.low - b.low || a.path.length - b.path.length || a.derived - b.derived || a.losses.length - b.losses.length);
  }
  return { RANK, nodes, derive, contract, fold, paths, search };
};
