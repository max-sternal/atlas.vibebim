// Places of the symbols on the page network/. The build runs this with node and stores the result in assets/network-layout.json,
// because it takes seconds on a phone; the browser runs it only when that file is missing. Same input, same result: d3 draws no real random numbers here.
globalThis.NetworkLayout = (() => {
  const FRAME = { wide: [772, 640], tall: [341, 500] };
  // size of a symbol: from its links, smaller when many are shown or the box is small
  const radius = (links, tool, count, W, H) => { const many = Math.min(1.6, Math.sqrt(260 / Math.max(30, count))); return (links === 1 ? 3 : 2 + 1.25 * Math.sqrt(links)) * (Math.sqrt(W * H / (740 * 620)) < 0.8 ? 0.75 : 1) * Math.min(1.3, many) + (tool ? 0 : 1.5); };
  // ids and links of the whole network to places from 0 to 1 in a box of the given shape
  function place(d3, ids, links, shape) {
    const [W, H] = FRAME[shape], deg = {}; for (const l of links) for (const x of l) deg[x] = (deg[x] || 0) + 1;
    const N = ids.map(id => ({ id, d: deg[id], r: radius(deg[id], id.startsWith('t:'), ids.length, W, H) }));
    const sim = d3.forceSimulation(N).force('l', d3.forceLink(links.map(([a, z]) => ({ source: a, target: z }))).id(d => d.id).distance(46).strength(l => 0.5 / Math.min(l.source.d, l.target.d))).force('q', d3.forceManyBody().strength(-90).distanceMax(420)).force('c', d3.forceCollide(d => d.r + 3)).force('x', d3.forceX(0).strength(0.07 * Math.min(1, H / W))).force('y', d3.forceY(0).strength(0.07 * Math.min(1, W / H))).stop();
    for (let i = 0; i < 300; i++) sim.tick();
    const X = d3.extent(N, d => d.x), Y = d3.extent(N, d => d.y), part = (v, [a, b]) => +((v - a) / (b - a || 1)).toFixed(4);
    return Object.fromEntries(N.map(n => [n.id, [part(n.x, X), part(n.y, Y)]]));
  }
  // Places for the symbols that are shown: stretched to the box, then pushed apart where two touch.
  function fit(d3, places, nodes, W, H) {
    const X = d3.extent(nodes, n => places[n.id][0]), Y = d3.extent(nodes, n => places[n.id][1]), to = (v, [a, b], size) => b > a ? 18 + (v - a) / (b - a) * (size - 36) : size / 2;
    const N = nodes.map(n => { const [u, v] = places[n.id]; return { id: n.id, r: n.r, x: to(u, X, W), y: to(v, Y, H) }; });
    const sim = d3.forceSimulation(N).force('c', d3.forceCollide(n => n.r + 1.5)).stop(); for (let i = 0; i < 12; i++) sim.tick();
    return new Map(N.map(n => [n.id, [Math.max(n.r + 4, Math.min(W - n.r - 4, n.x)), Math.max(n.r + 4, Math.min(H - n.r - 4, n.y))]]));
  }
  return { radius, place, fit };
})();
