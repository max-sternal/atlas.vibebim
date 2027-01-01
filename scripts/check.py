#!/usr/bin/env python3
"""Check the published files: checksums, counts, unique ids, values of the schemas, tables, llms.txt, README, sitemap, internal links. Standard library only."""
import csv, hashlib, json, re, sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
bad = []
index = json.loads((root / 'registry/index.json').read_text(encoding='utf-8'))
for f in index['files']:
    p = root / 'registry' / f['path']
    if hashlib.sha256(p.read_bytes()).hexdigest() != f['sha256']:
        bad.append(f'checksum differs: {p.relative_to(root)}')
counts = index['counts']


def load(name):
    return json.loads((root / f'registry/v0/{name}.json').read_text(encoding='utf-8'))


def differs(what, got, want):
    if got != want:
        bad.append(f'{what}: {got} instead of {want}')


def valid(x, s, defs, path):
    """The part of JSON Schema that the two schemas use."""
    if '$ref' in s:
        yield from valid(x, defs[s['$ref'].rsplit('/', 1)[1]], defs, path)
    if 'enum' in s and x not in s['enum'] or 'const' in s and x != s['const']:
        yield f'{path}: value {x!r} is not in the schema'
        return
    if 'type' in s:
        kind = {'string': str, 'boolean': bool, 'integer': int, 'number': (int, float), 'object': dict, 'array': list, 'null': type(None)}
        types = s['type'] if isinstance(s['type'], list) else [s['type']]
        if not any(isinstance(x, kind[t]) and not (t in ('integer', 'number') and isinstance(x, bool)) for t in types):
            yield f'{path}: {type(x).__name__} instead of {" or ".join(types)}'
            return
    if isinstance(x, str) and 'pattern' in s and not re.search(s['pattern'], x):
        yield f'{path}: {x!r} does not fit the pattern'
    if isinstance(x, dict):
        yield from (f'{path}: {k} is missing' for k in s.get('required', []) if k not in x)
        for k, v in x.items():
            t = s.get('properties', {}).get(k, s.get('additionalProperties'))
            if isinstance(t, dict):
                yield from valid(v, t, defs, f'{path}.{k}')
    if isinstance(x, list):
        if not s.get('minItems', 0) <= len(x) <= s.get('maxItems', len(x)):
            yield f'{path}: {len(x)} items'
        for i, v in enumerate(x):
            t = s['prefixItems'][i] if i < len(s.get('prefixItems', [])) else s.get('items')
            if isinstance(t, dict):
                yield from valid(v, t, defs, f'{path}[{i}]')


def schema(name):
    s = json.loads((root / f'registry/v0/schema/{name}.schema.json').read_text(encoding='utf-8'))
    return s, s.get('$defs', {})


differs('registry/v0: files', sorted(p.name for p in (root / 'registry/v0').glob('*.json')), sorted(Path(f['path']).name for f in index['files']))
data = load('all')
for kind in ('tools', 'projects', 'datasets'):
    ids = [r['id'] for r in data[kind]]
    if not ids or len(ids) != len(set(ids)) or len(ids) != counts[kind]:
        bad.append(f'{kind}: empty, ids not unique or count differs')
    if load(kind)[kind] != data[kind]:
        bad.append(f'{kind}.json differs from all.json')
tool, defs = schema('tool')
for r in data['tools']:
    p = root / f"registry/v0/tools/{r['id']}.json"
    if not p.exists() or {k: v for k, v in json.loads(p.read_text(encoding='utf-8')).items() if k != 'atlas'} != r or not (root / 'tools' / r['id'] / 'index.html').exists():
        bad.append(f"tool {r['id']}: single file or page missing or different")
    bad += valid(r, tool, defs, f"tool {r['id']}")
names = sorted(r['id'] for r in data['tools'])
differs('registry/v0/tools: files without a tool', sorted({p.stem for p in (root / 'registry/v0/tools').glob('*.json')} - set(names)), [])
differs('tools/: pages without a tool', sorted({p.name for p in (root / 'tools').iterdir() if p.is_dir()} - set(names)), [])
differs('core tools', sum(r['core'] is True for r in data['tools']), counts['core'])
checked = sum(r['check']['status'] == 'checked' for r in data['tools'])
differs('checked tools', checked, counts['tools_checked'])
servers = load('mcp-servers')['mcp_servers']
if not servers or len(servers) != counts['mcp_servers'] or servers != [{'tool': r['id'], **m} for r in data['tools'] for m in r.get('mcp', [])]:
    bad.append('mcp-servers: empty, count differs or not the servers of the tools')
rows = {'tools': len(data['tools']), 'projects': len(data['projects']), 'datasets': len(data['datasets'])}  # rows each table must have
big = json.loads((root / 'registry/v0/all-tools.json').read_text(encoding='utf-8'))
known = {r['id'] for r in data['tools']}
if len(big['rows']) != counts['all-tools']:
    bad.append('all-tools: count differs')
rows['all-tools'] = len(big['rows'])
for z in big['rows']:
    r = dict(zip(big['fields'], z))
    if len(z) != len(big['fields']) or not re.match(r'https?://[^\s"<>]+$', r['url']) or r['atlas_id'] not in known | {None} or not set(r['topics']) <= set(big['topics']) \
            or r['type'] not in big['types'] or not r['lists'] or max(r['lists']) >= len(big['lists']):
        bad.append(f"all-tools: bad row {r['name']}")
for f in index['files']:  # overviews: known tools, columns, codes and links
    m = json.loads((root / 'registry' / f['path']).read_text(encoding='utf-8'))
    if 'cols' not in m or 'rows' not in m:
        continue
    cols = {c['id'] for c in m['cols']}
    rows[Path(f['path']).stem] = len(m['rows'])
    if len(cols) != len(m['cols']) or len(m['rows']) != counts[Path(f['path']).stem]:
        bad.append(f"{f['path']}: columns not unique or count differs")
    for r in m['rows']:
        if r['id'] not in known | {None} or not set(r['c']) <= cols or not 0 <= r['g'] < len(m['groups']) \
                or any(x[0] not in m['codes'] or (x[2] and not re.match(r'https?://', x[2])) for x in r['c'].values()):
            bad.append(f"{f['path']}: bad row {r['name']}")
for name, ends in (('exchange', 'edges'), ('network', 'links')):
    if name not in counts:
        continue
    g = json.loads((root / f'registry/v0/{name}.json').read_text(encoding='utf-8'))
    rows[name] = len(g[ends])
    if name == 'exchange':
        bad += valid(g, *schema('exchange'), 'exchange')
    ids, pairs = [n['id'] for n in g['nodes']], [(e['s'], e['t']) if isinstance(e, dict) else tuple(e) for e in g[ends]]
    if len(ids) != len(set(ids)) or len(pairs) != len(set(pairs)) or len(pairs) != counts[name] or not {x for e in pairs for x in e} <= set(ids):
        bad.append(f'{name}: ids or connections not unique, unknown or miscounted')
    if name == 'exchange' and any(not re.match(r'https?://[^\s"<>]+$', u) for e in g['edges'] for u in e['src'] or ['']):
        bad.append('exchange: connection without a source or with a bad link')
    if name == 'exchange' and any(not {e['s'], e['t']} <= set(ids) or (e['s'], e['t']) in pairs for e in g['not_found']):
        bad.append('exchange: not_found names an unknown node or a connection of the graph')
    if name == 'network' and not {i[2:] for i in ids if i.startswith('t:')} <= known:
        bad.append('network: unknown tool')
for kind in ('organisations', 'media', 'benchmarks'):
    if kind not in counts:
        continue
    recs = json.loads((root / f'registry/v0/{kind}.json').read_text(encoding='utf-8'))[kind]
    if len({r['id'] for r in recs}) != counts[kind]:
        bad.append(f'{kind}: ids not unique or count differs')
    rows[kind] = len(recs)
if 'skills' in counts:
    s = load('skills')
    parts = [s[k] for k in ('packages', 'directories', 'single')]
    if len({r['id'] for r in s['packages']}) != counts['skills'] or not all(parts):
        bad.append('skills: empty, ids not unique or count differs')
    rows['skills'] = sum(map(len, parts))
if 'timeline' in counts:
    t = load('timeline')['rows']
    if len(t) != counts['timeline'] or sorted(r['id'] for r in t) != sorted(r['id'] for r in data['tools'] if r['check']['status'] == 'checked'):
        bad.append('timeline: count differs or not the checked tools')
    rows['timeline'] = len(t)

# tables: one row per record
differs('data/: tables', sorted(p.stem for p in (root / 'data').glob('*.csv')), sorted(rows))
for name, n in rows.items():
    p = root / f'data/{name}.csv'
    if p.exists():
        with p.open(encoding='utf-8-sig', newline='') as f:
            differs(f'data/{name}.csv: rows', sum(1 for _ in csv.DictReader(f)), n)

# numbers in the texts
total, sentence = counts['tools'], f"{checked} of {counts['tools']} tools were compared with their sources; {counts['tools'] - checked} could not be verified."
num = lambda x: int(x.replace(',', ''))
llms, readme = ((root / p).read_text(encoding='utf-8') for p in ('llms.txt', 'README.md'))
for p, t in (('llms.txt', llms), ('README.md', readme)):
    if sentence not in t:
        bad.append(f'{p}: the sentence "{sentence}" is missing')
    for x in re.findall(r'[Cc]atalogue of ([\d,]+) BIM', t) or ['0']:
        differs(f'{p}: tools', num(x), total)
    if index['version'] not in t or index['date'] not in t:
        bad.append(f'{p}: version or date differs')
    for x in re.findall(r'\(((?:https?://|registry/|data/)[^)\s]+)\)', t):
        q = x.removeprefix(index['source'])
        if not q.startswith('http') and '{' not in q and not (root / q).exists():
            bad.append(f'{p}: dead link {x}')
for name, n in re.findall(r'registry/v0/([\w-]+)\.json\): ([\d,]+) ', llms):
    differs(f'llms.txt: {name}', num(n), counts[name])
for name in rows:
    if f'data/{name}.csv' not in llms or f'v0/{name}.json' not in llms:
        bad.append(f'llms.txt: {name} is not linked')
for word, k in (('public projects', 'projects'), ('sources of test models', 'datasets'), ('entries', 'all-tools'), ('organisations', 'organisations'), ('media', 'media'), ('agent skill packages', 'skills'), ('related benchmarks', 'benchmarks'), ('checked tools by date', 'timeline')):
    found = re.findall(rf'([\d,]*\d) {word}', readme)
    if k in counts and not found:
        bad.append(f'README.md: number of {word} is missing')
    for x in found if k in counts else []:
        differs(f'README.md: {word}', num(x), counts[k])

# every page that may be found is in the sitemap, and nothing else
pages = {index['source'] + p.relative_to(root).as_posix().removesuffix('index.html') for p in root.rglob('*.html') if 'name="robots" content="noindex"' not in p.read_text(encoding='utf-8')}
urls = re.findall(r'<loc>([^<]+)</loc>', (root / 'sitemap.xml').read_text(encoding='utf-8'))
differs('sitemap.xml: double pages', len(urls) - len(set(urls)), 0)
differs('sitemap.xml: missing pages', sorted(pages - set(urls)), [])
differs('sitemap.xml: unknown pages', sorted(set(urls) - pages), [])
for p in root.rglob('*.html'):
    for u in re.findall(r'(?:href|src)="([^"]+)"', p.read_text(encoding='utf-8')):
        if re.match(r'[a-z]+:|#', u):
            continue
        u0 = u.split('#')[0].split('?')[0]
        q = (root / u0[1:] if u0.startswith('/') else p.parent / u0).resolve()
        if not (q / 'index.html' if q.is_dir() else q).exists():
            bad.append(f'{p.relative_to(root)}: dead link {u}')
print('\n'.join(bad) or 'ok')
sys.exit(bool(bad))
