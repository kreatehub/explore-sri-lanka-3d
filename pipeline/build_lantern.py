"""Levels for Lights of Colombo: walkable routes over the mapped street network, with lanterns and neighbours along them.
usage: python pipeline/build_lantern.py colombo   (after build_city.py)"""
import sys, os, json, math, heapq, random, numpy as np, pyarrow.parquet as pq, shapely
here = os.path.dirname(os.path.abspath(__file__)); CITY = sys.argv[1]; pub = f'{here}/../public/world/{CITY}'
M = json.load(open(f'{pub}/city.json')); O = M['origin']; LM = {l['id']: l for l in M['landmarks']}
xz = lambda a: np.column_stack([(a[:, 0] - O['lon']) * O['mPerLon'], (O['lat'] - a[:, 1]) * O['mPerLat']])
SKIP = {'motorway', 'steps', None}   # nothing drives in the game, so main roads are fine to walk on
x1, z1 = M['x0'] + M['nx'] * M['tile'], M['z0'] + M['nz'] * M['tile']
# spots where the walls in the built world close a mapped lane; found by walking every route (scripts/play-levels.mjs)
SHUT = [shapely.Point(q) for q in ((130, 579),)]
G = {}; P = {}
def node(p): k = (round(p[0], 1), round(p[1], 1)); P[k] = p; return k
for s in pq.read_table(f'{here}/cache/{CITY}/segment.parquet').to_pylist():
    if s['subtype'] != 'road' or s['class'] in SKIP or any(abs(r.get('value') or 0) for r in (s.get('level_rules') or [])) and s['class'] in ('footway', 'steps', 'path'): continue
    if any(a.get('access_type') == 'denied' and not a.get('when') for a in (s.get('access_restrictions') or [])): continue
    if any('is_tunnel' in (f.get('values') or []) for f in (s.get('road_flags') or [])): continue
    g = xz(np.array(shapely.from_wkb(s['geometry']).coords)); cost = {'footway': 1.5, 'path': 1.6, 'service': 1.5}.get(s['class'], 1)
    for a, b in zip(g[:-1], g[1:]):
        if not all(M['x0'] + 30 < q[0] < x1 - 30 and M['z0'] + 30 < q[1] < z1 - 30 for q in (a, b)): continue
        d = float(np.hypot(*(b - a)))
        if d < .1 or any(shapely.LineString([a, b]).distance(q) < 2.5 for q in SHUT): continue
        u, v = node(a), node(b); G.setdefault(u, {})[v] = (d, cost); G.setdefault(v, {})[u] = (d, cost)
def walk(src, lim=1e9):
    D = {src: 0.}; L = {src: 0.}; prev = {}; q = [(0., src)]
    while q:
        d, u = heapq.heappop(q)
        if d > D[u] or d > lim: continue
        for v, (w, c) in G[u].items():
            n = d + w * c
            if n < D.get(v, 1e18): D[v] = n; L[v] = L[u] + w; prev[v] = u; heapq.heappush(q, (n, v))
    return L, prev
big = max((set(walk(n)[0]) for n in random.Random(1).sample(list(G), 12)), key=len); print('street nodes', len(G), 'connected', len(big))
#        landmark            route m, needed, neighbours, lanterns, shadows, every s, drain, weather, title
LEVELS = [('gangaramaya', 330, 3, 6, 6, 0, 99, 1.5, 'clear', 'The first flame'), ('independence-square', 380, 4, 8, 7, 1, 17, 1.75, 'clear', 'Stone lions'),
  ('national-museum', 430, 5, 10, 8, 2, 14, 1.95, 'cloudy', 'Garden dark'), ('beira-lake', 470, 6, 11, 8, 2, 12, 2.05, 'haze', 'Mist on the lake'),
  ('galle-face-green', 520, 7, 12, 9, 3, 11, 2.2, 'cloudy', 'Sea wind'), ('colombo-fort', 540, 8, 13, 9, 3, 10, 2.3, 'clear', 'Old walls'),
  ('world-trade-center', 580, 8, 14, 10, 4, 9, 2.4, 'haze', 'Twin towers'), ('port-city', 620, 9, 15, 10, 4, 8, 2.5, 'cloudy', 'The new shore'), ('lotus-tower', 700, 10, 16, 11, 5, 7, 2.6, 'rain', 'The great lantern')]
out = []
for i, (lid, dist, need, folk, lamps, sh, ev, drain, wx, title) in enumerate(LEVELS):
    R = random.Random(lid); l = LM[lid]; rings = [shapely.Polygon(f['ring']) for f in l['footprints'].values()]; tgt = shapely.unary_union(rings) if rings else shapely.Point(l['x'], l['z'])
    if tgt.geom_type != 'Point' and tgt.distance(shapely.Point(l['x'], l['z'])) > 200: tgt = shapely.Point(l['x'], l['z'])
    pts = [n for n in big if abs(n[0] - l['x']) < 260 and abs(n[1] - l['z']) < 260 and not tgt.covers(shapely.Point(n))]
    end = min(pts, key=lambda n: tgt.distance(shapely.Point(n)) + .04 * math.hypot(n[0] - l['x'], n[1] - l['z'])); L, prev = walk(end, dist * 2)
    def path(n):
        p = [n]
        while n in prev: n = prev[n]; p.append(n)
        return p
    def turns(p): a = [math.atan2(q[1] - o[1], q[0] - o[0]) for o, q in zip(p[:-1], p[1:])]; return sum(abs(math.atan2(math.sin(y - x), math.cos(y - x))) for x, y in zip(a[:-1], a[1:]))
    cand = sorted((n for n in L if abs(L[n] - dist) < 45), key=lambda n: n); R.shuffle(cand); cand = cand[:260]
    # a good route bends a few times but does not double back on itself
    start = max(cand, key=lambda n: math.hypot(n[0] - end[0], n[1] - end[1]) / L[n] - .06 * abs(turns(path(n)) - 5)); p = np.array([P[n] for n in path(start)]); ln = shapely.LineString(p).simplify(.4); T = ln.length
    def side(at, off):
        a, b = ln.interpolate(max(0, at - 1)), ln.interpolate(min(T, at + 1)); dx, dz = b.x - a.x, b.y - a.y; h = math.hypot(dx, dz) or 1; c = ln.interpolate(at); return [round(c.x - dz / h * off, 1), round(c.y + dx / h * off, 1)]
    lights = [side(28 + (T - 55) * k / (lamps - 1), 3.4 * (1 if k % 2 else -1)) for k in range(lamps)]
    near = [n for n in big if 14 < ln.distance(shapely.Point(n)) < 34 and 40 < ln.project(shapely.Point(n)) < T - 25]; R.shuffle(near); ppl = []
    for k in range(folk):   # one in three waits down a side street
        q = None
        if k % 3 == 2: q = next((n for n in near if all(math.hypot(n[0] - a[0], n[1] - a[1]) > 22 for a in ppl)), None)
        ppl.append([round(q[0], 1), round(q[1], 1)] if q else side(16 + (T - 45) * (k + .5) / folk + R.uniform(-5, 5), R.choice((-1, 1)) * R.uniform(3.6, 5)))
    c = list(ln.coords); out.append(dict(id=lid, title=title, name=l['name'], need=need, lanterns=lights, people=ppl, shadows=sh, every=ev, drain=drain, weather=wx, length=round(T), route=[[round(x, 1), round(z, 1)] for x, z in c], x=l['x'], z=l['z'], y=l['y'], h=l.get('height_m') or 14))
    print(f"{i+1} {lid}: {T:.0f} m, straight {math.hypot(c[0][0]-c[-1][0], c[0][1]-c[-1][1]):.0f} m, ends {tgt.distance(shapely.Point(c[-1])):.0f} m from it, {len(lights)} lanterns, {len(ppl)} people")
json.dump(out, open(f'{pub}/lantern.json', 'w'), separators=(',', ':')); print(os.path.getsize(f'{pub}/lantern.json') // 1024, 'KB')
