// Shared drawing of the two graph pages: symbols, links and labels keep their size, zooming only moves them apart.
// One finger scrolls the page, two fingers or the buttons zoom; the wheel zooms only with Ctrl. Arrow keys walk from node to node.
globalThis.GraphView = (box, opt) => {
  const FS = 12, SHAPE = { circle: d3.symbolCircle, square: d3.symbolSquare, diamond: d3.symbolDiamond, triangle: d3.symbolTriangle }, calm = matchMedia('(prefers-reduced-motion: reduce)');
  box.innerHTML = '<div class="gbox"><svg role="group"><defs></defs><g class="areas"></g><g class="edges"></g><g class="hits"></g><g class="nodes"></g><g class="labels"></g></svg></div><div class="gfoot"><p class="small muted ghint"></p><div class="gtools"></div></div>';
  const el = box.querySelector('svg'), svg = d3.select(el), layer = c => svg.select('g.' + c), pen = document.createElement('canvas').getContext('2d'), wide = new Map();
  const font = getComputedStyle(document.body).fontFamily;
  svg.select('defs').selectAll('marker').data(['base', 'imp', 'exp', 'sel', 'alt']).join('marker').attr('id', c => 'ar-' + c).attr('class', c => 'ar ' + c).attr('viewBox', '0 0 10 10').attr('refX', 9).attr('refY', 5).attr('markerUnits', 'userSpaceOnUse').attr('markerWidth', c => c === 'base' || c === 'alt' ? 7 : 10).attr('markerHeight', c => c === 'base' || c === 'alt' ? 7 : 10).attr('orient', 'auto').append('path').attr('d', 'M0,1L10,5L0,9Z');
  let M = { nodes: [], edges: [] }, at = new Map(), W = 0, H = 0, T = d3.zoomIdentity, hover = null, active = null, frame = 0, move = null, node, text, edge, hit, bulk, area;
  const width = s => { if (!wide.has(s)) { pen.font = `600 ${FS}px ${font}`; wide.set(s, pen.measureText(s).width); } return wide.get(s); };
  const px = id => { const p = at.get(id); return [T.applyX(p.x), T.applyY(p.y)]; };

  // a slightly bent line from border to border, so that both directions of a pair stay visible
  function line(e) {
    const [ax, ay] = px(e.s), [bx, by] = px(e.t), dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, cx = (ax + bx) / 2 - dy * e.bend, cy = (ay + by) / 2 + dx * e.bend;
    const a = Math.hypot(cx - ax, cy - ay) || 1, b = Math.hypot(bx - cx, by - cy) || 1, ra = Math.min(M.by.get(e.s).r + 1, l / 2), rb = Math.min(M.by.get(e.t).r + 2, l / 2);
    return `M${(ax + (cx - ax) / a * ra).toFixed(1)},${(ay + (cy - ay) / a * ra).toFixed(1)}Q${cx.toFixed(1)},${cy.toFixed(1)} ${(bx - (bx - cx) / b * rb).toFixed(1)},${(by - (by - cy) / b * rb).toFixed(1)}`;
  }
  // Labels: the most important first, right, left, above or below the sign; one that would cover another label or a big sign is left out.
  function thin(on) {
    const taken = [], P = new Map(M.nodes.map(n => [n, px(n.id)]));
    for (const [n, [x, y]] of P) if (!on || on.has(n.id)) taken.push([x - n.r, y - n.r, x + n.r, y + n.r, n]);
    // names of the areas: above or below the outline, where no sign is
    area.each(a => {
      const p = a.ids.map(px), x0 = d3.min(p, q => q[0]), x1 = d3.max(p, q => q[0]), w = width(a.label) + 12, near = x => { const q = p.filter(z => Math.abs(z[0] - x) < w); return q.length ? d3.extent(q, z => z[1]) : null; }, C = [];
      for (const u of [0.5, 0.35, 0.65, 0.2, 0.8, 0.05, 0.95]) { const x = Math.max(w / 2, Math.min(W - w / 2, x0 + u * (x1 - x0))), e = near(x); if (e) C.push([x, e[0] - 16], [x, e[1] + 26]); }
      const clash = ([x, y]) => { const b = [x - w / 2, y - 12, x + w / 2, y + 4]; return y < 12 || y > H - 4 ? 99 : taken.filter(z => b[0] < z[2] && b[2] > z[0] && b[1] < z[3] && b[3] > z[1]).length; };
      const c = C.reduce((m, z) => clash(z) < clash(m) ? z : m, C[0] || [(x0 + x1) / 2, d3.min(p, q => q[1]) - 16]); a.at = c; taken.push([c[0] - w / 2, c[1] - 12, c[0] + w / 2, c[1] + 4]);
    });
    const pri = n => (n.id === hover ? 1e6 : 0) + n.pri, list = M.nodes.filter(n => n.pri >= 0 || n.id === hover || on?.has(n.id)).filter(n => !on || on.has(n.id)).sort((a, b) => pri(b) - pri(a));
    for (const n of M.nodes) n.at = null;
    for (const n of list) {
      const [x, y] = P.get(n), w = width(n.label), r = n.r + 4, must = n.id === hover || n.must;
      if (x < -20 || y < -20 || x > W + 20 || y > H + 20) continue;
      const spot = { r: ['start', r, 4, x + r, y - 7], l: ['end', -r, 4, x - r - w, y - 7], b: ['middle', 0, r + 9, x - w / 2, y + r - 2], t: ['middle', 0, -r, x - w / 2, y - r - 11] };
      const free = k => { const [, , , a, b] = spot[k], q = [a - 2, b - 1, a + w + 2, b + 15]; return q[0] >= 0 && q[2] <= W && q[1] >= 0 && q[3] <= H && !taken.some(z => z[4] !== n && !(n.over && z.length > 4 && z[4].r < 7 && !z.name) && q[0] < z[2] && q[2] > z[0] && q[1] < z[3] && q[3] > z[1]) && q; };
      const order = [...new Set([n.side || 'r', 'r', 'l', 'b', 't'])];
      let k = order.find(free);
      // one that has to be there takes the place where it covers least
      if (!k && must) { const cost = c => { const [, , , a, b] = spot[c]; return (a < 0 || a + w > W || b < 0 || b + 13 > H ? 1e5 : 0) + taken.reduce((s, z) => z[4] === n ? s : s + (z.name ? 3 : 1) * Math.max(0, Math.min(a + w, z[2]) - Math.max(a, z[0])) * Math.max(0, Math.min(b + 13, z[3]) - Math.max(b, z[1])), 0); }; k = order.reduce((m, c) => cost(c) < cost(m) ? c : m); }
      if (!k) continue;
      const [, , , a, b] = spot[k]; n.at = spot[k]; taken.push(Object.assign([a - 2, b - 1, a + w + 2, b + 15, n], { name: true }));
    }
  }
  function render() {
    frame = 0;
    if (move) {
      const u = Math.min(1, (performance.now() - move.t0) / 350), e = d3.easeCubicInOut(u);
      for (const n of M.nodes) { const a = move.from.get(n.id); at.set(n.id, a ? { x: a.x + (n.x - a.x) * e, y: a.y + (n.y - a.y) * e } : { x: n.x, y: n.y }); }
      if (u < 1) ask(); else move = null;
    }
    const h = opt.hover?.(hover), on = h?.nodes || null;
    svg.classed('dim', !!on);
    if (M.bulk) {
      const g = { base: [], hl: [] }; for (const e of M.edges) g[h?.edge(e) ? 'hl' : 'base'].push(line(e));
      bulk.attr('d', c => g[c].join('') || null);
    } else { edge.attr('d', line).attr('class', e => 'ln ' + (h?.edge(e) || e.cls)).attr('marker-end', e => `url(#ar-${h?.edge(e) || e.cls})`); hit.attr('d', line); }
    thin(on);
    node.attr('transform', n => `translate(${px(n.id).map(v => v.toFixed(1))})`).attr('class', n => `gn ${n.cls}${on && !on.has(n.id) ? ' off' : ''}`);
    text.attr('display', n => n.at ? null : 'none').attr('text-anchor', n => n.at?.[0]).attr('x', n => n.at && n.at[1] + px(n.id)[0]).attr('y', n => n.at && n.at[2] + px(n.id)[1]);
    area.each(function (a) {
      const p = a.ids.map(px), pts = p.length > 2 ? d3.polygonHull(p) || p : p, g = d3.select(this);
      g.select('path').attr('d', 'M' + pts.map(q => q.map(v => v.toFixed(1))).join('L') + 'Z');
      g.select('text').attr('x', a.at[0]).attr('y', a.at[1]);
    });
  }
  const ask = () => { frame ||= requestAnimationFrame(render); };

  const zoom = d3.zoom().scaleExtent([0.7, 14]).filter(ev => ev.type === 'wheel' ? ev.ctrlKey || ev.metaKey : ev.type.startsWith('touch') ? ev.touches.length > 1 : ev.type === 'mousedown' && !ev.button && !ev.ctrlKey)
    .on('zoom', ev => { T = ev.transform; ask(); });
  svg.call(zoom);
  const by = f => { const z = f ? s => s.call(zoom.scaleBy, f) : s => s.call(zoom.transform, d3.zoomIdentity); z(calm.matches ? svg : svg.transition().duration(200)); };
  const N = opt.names;
  for (const [t, l, f] of [['+', N.in, 1.6], ['−', N.out, 1 / 1.6], ['⤢', N.fit, 0]]) { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.title = l; b.setAttribute('aria-label', l); b.addEventListener('click', () => by(f)); box.querySelector('.gtools').append(b); }
  box.querySelector('.ghint').textContent = opt.hint[matchMedia('(pointer: coarse)').matches ? 1 : 0]; el.setAttribute('aria-label', opt.label);

  // keyboard: one tab stop, arrows go to the nearest node in that direction
  const element = id => node.filter(n => n.id === id).node();
  function walk(id) { active = id; node.attr('tabindex', n => n.id === id ? 0 : -1); element(id)?.focus({ preventScroll: true }); }
  svg.on('keydown', ev => {
    const go = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[ev.key], id = ev.target.__data__?.id;
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (go && id != null) {
      const [x, y] = px(id); let best = null, min = Infinity;
      for (const n of M.nodes) { const [a, b] = px(n.id), f = (a - x) * go[0] + (b - y) * go[1], s = Math.abs((a - x) * go[1]) + Math.abs((b - y) * go[0]); if (n.id !== id && f > 1 && f + 2 * s < min) { min = f + 2 * s; best = n.id; } }
      if (best != null) walk(best);
    } else if ((ev.key === 'Enter' || ev.key === ' ') && id != null) opt.onPick(id);
    else if (ev.key === 'Escape') opt.onBack?.();
    else if (ev.key === '+' || ev.key === '-') by(ev.key === '+' ? 1.6 : 1 / 1.6);
    else if (ev.key === '0') by(0);
    else return;
    ev.preventDefault();
  });
  const drag = d3.drag().filter(ev => ev.type === 'mousedown' && !ev.button).touchable(false).clickDistance(4).on('drag', (ev, n) => { const p = at.get(n.id), q = d3.pointer(ev, el); [p.x, p.y] = T.invert(q); n.x = p.x; n.y = p.y; ask(); });

  function draw(m) {
    const from = at; M = m; M.by = new Map(m.nodes.map(n => [n.id, n])); at = new Map(m.nodes.map(n => [n.id, { x: n.x, y: n.y }]));
    if (from.size && m.move && !calm.matches) { move = { from, t0: performance.now() }; } else move = null;
    if (m.move !== undefined) { T = d3.zoomIdentity; svg.property('__zoom', T); }
    hover = null; const kept = layer('nodes').node().contains(document.activeElement);
    area = layer('areas').selectAll('g').data(m.areas || []).join(e => { const g = e.append('g'); g.append('path'); g.append('text'); return g; }); area.select('text').text(a => a.label);
    if (m.bulk) bulk = layer('edges').selectAll('path').data(['base', 'hl']).join('path').attr('class', c => 'ln ' + c);
    else {
      edge = layer('edges').selectAll('path').data(m.edges, e => e.s + '.' + e.t).join('path').sort((a, b) => a.z - b.z);
      hit = layer('hits').selectAll('path').data(m.edges, e => e.s + '.' + e.t).join(e => { const p = e.append('path'); p.append('title'); return p; }).on('click', (ev, e) => opt.onEdge(e)); hit.select('title').text(e => e.title);
    }
    node = layer('nodes').selectAll('g.gn').data(m.nodes, n => n.id).join(e => { const g = e.append('g').attr('class', 'gn').attr('role', 'button'); g.append('circle').attr('class', 'pad'); g.append('path'); return g; });
    text = layer('labels').selectAll('text').data(m.nodes, n => n.id).join('text').attr('class', n => 'lb ' + n.cls).text(n => n.label).on('click', (ev, n) => opt.onPick(n.id));
    node.attr('aria-label', n => n.aria).attr('aria-pressed', n => !!n.on);
    node.select('.pad').attr('r', n => Math.max(n.r, m.pad || 14)); node.select('path').attr('d', n => d3.symbol(SHAPE[n.shape], Math.PI * n.r * n.r)());
    node.on('click', (ev, n) => { ev.stopPropagation(); active = n.id; opt.onPick(n.id); }).on('pointerenter', (ev, n) => { if (ev.pointerType === 'mouse') { hover = n.id; ask(); } }).on('pointerleave', () => { if (hover != null) { hover = null; ask(); } })
      .on('focus', (ev, n) => { if (!ev.target.matches(':focus-visible')) return; hover = n.id; const [x, y] = px(n.id); if (x < 20 || y < 20 || x > W - 20 || y > H - 20) svg.call(zoom.translateTo, n.x, n.y); ask(); }).on('blur', () => { hover = null; ask(); }).call(drag);
    if (!M.by.has(active)) active = m.first ?? m.nodes[0]?.id;
    node.attr('tabindex', n => n.id === active ? 0 : -1);
    if (kept) element(active)?.focus({ preventScroll: true });  // sorting the signs takes the focus away
    cancelAnimationFrame(frame); render();
  }
  const measure = () => { W = el.clientWidth || 700; H = el.clientHeight || 500; zoom.extent([[0, 0], [W, H]]).translateExtent([[-W * 0.4, -H * 0.4], [W * 1.4, H * 1.4]]); return [W, H]; };
  let last = 0; new ResizeObserver(() => { if (Math.abs(el.clientWidth - last) > 1) { const first = !last; last = el.clientWidth; if (!first) opt.onResize(); } }).observe(el);
  return { draw, measure, repaint: () => { if (node) ask(); }, focus: id => { const p = at.get(id); if (p) { hover = id; svg.call(zoom.translateTo, p.x, p.y); ask(); } } };
};
