"""Levels for the season games: gift runs, taxi shifts, temple walks and dansala sites, all on the mapped streets.
usage: python pipeline/build_games.py colombo   (after build_city.py). Dansala and Bo tree spots are then settled in the built world by scripts/place-sites.mjs"""
import sys, os, json, math, heapq, random, gzip, struct, glob, numpy as np, pyarrow.parquet as pq, shapely
here = os.path.dirname(os.path.abspath(__file__)); CITY = sys.argv[1]; pub = f'{here}/../public/world/{CITY}'
M = json.load(open(f'{pub}/city.json')); O = M['origin']; LM = {l['id']: l for l in M['landmarks']}; T0 = M['tile']
xz = lambda a: np.column_stack([(a[:, 0] - O['lon']) * O['mPerLon'], (O['lat'] - a[:, 1]) * O['mPerLat']])
x1, z1 = M['x0'] + M['nx'] * T0, M['z0'] + M['nz'] * T0
ROAD = {'residential': 1, 'unclassified': 1, 'living_street': 1, 'tertiary': 1.05, 'secondary': 1.2, 'primary': 1.3, 'trunk': 1.6}
class Net:
    """streets as a graph; driving keeps to roads, and goes against a mapped one-way street only when the way round is over four times longer"""
    def __init__(s, drive):
        s.G, s.B, s.P = {}, {}, {}
        for q in pq.read_table(f'{here}/cache/{CITY}/segment.parquet').to_pylist():
            c = q['class']
            if q['subtype'] != 'road' or c in ('motorway', 'steps', None) or drive and c not in ROAD: continue
            if any(abs(r.get('value') or 0) for r in (q.get('level_rules') or [])) and c in ('footway', 'path'): continue
            if any('is_tunnel' in (f.get('values') or []) for f in (q.get('road_flags') or [])): continue
            acc = q.get('access_restrictions') or []
            if any(a.get('access_type') == 'denied' and not a.get('when') for a in acc): continue
            deny = {(a.get('when') or {}).get('heading') for a in acc if a.get('access_type') == 'denied' and not any((a.get('when') or {}).get(k) for k in ('mode', 'vehicle', 'using', 'during'))} if drive else set()
            cost = ROAD[c] if drive else {'footway': 1.5, 'path': 1.6, 'service': 1.5}.get(c, 1); g = xz(np.array(shapely.from_wkb(q['geometry']).coords))
            for a, b in zip(g[:-1], g[1:]):
                if not all(M['x0'] + 30 < p[0] < x1 - 30 and M['z0'] + 30 < p[1] < z1 - 30 for p in (a, b)): continue
                d = float(np.hypot(*(b - a)))
                if d < .1 or not drive and shapely.LineString([a, b]).distance(shapely.Point(130, 579)) < 2.5: continue
                u, v = s.node(a), s.node(b)
                s.link(u, v, d, cost * (4 if 'forward' in deny else 1))
                s.link(v, u, d, cost * (4 if 'backward' in deny else 1))
        R = random.Random(1); s.big = set(max((set(s.go(n)[0]) & set(s.go(n, back=True)[0]) for n in R.sample(sorted(s.G), 14)), key=len)); print('drive' if drive else 'walk', len(s.G), 'nodes,', len(s.big), 'connected')
        s.arr = np.array(sorted(s.big))
    def node(s, p): k = (round(float(p[0]), 1), round(float(p[1]), 1)); s.G.setdefault(k, {}); s.B.setdefault(k, {}); return k
    def link(s, u, v, d, c): s.G[u][v] = (d, c); s.B[v][u] = (d, c)
    def go(s, src, lim=1e9, back=False):
        E = s.B if back else s.G; D = {src: 0.}; L = {src: 0.}; prev = {}; q = [(0., src)]
        while q:
            d, u = heapq.heappop(q)
            if d > D[u] or d > lim: continue
            for v, (w, c) in E[u].items():
                n = d + w * c
                if n < D.get(v, 1e18): D[v] = n; L[v] = L[u] + w; prev[v] = u; heapq.heappush(q, (n, v))
        return L, prev
    def near(s, x, z): return tuple(s.arr[np.argmin(np.hypot(s.arr[:, 0] - x, s.arr[:, 1] - z))].tolist())
def trace(prev, n):
    p = [n]
    while n in prev: n = prev[n]; p.append(n)
    return p
r1 = lambda p: [round(float(p[0]), 1), round(float(p[1]), 1)]
line = lambda p: [r1(q) for q in shapely.LineString(p).simplify(.35).coords]
W, D = Net(False), Net(True)
# low buildings exactly as built, from the tiles
H = []
for f in glob.glob(f'{pub}/t_*.bin'):
    b = gzip.decompress(open(f, 'rb').read()); n = struct.unpack('<I', b[:4])[0]; m = json.loads(b[4:4 + n]); t, off, k = m['arrays']['rings']; R = np.frombuffer(b, t, k, 4 + n + off).reshape(-1, 2) / 100; ox, oz = M['x0'] + m['i'] * T0, M['z0'] + m['j'] * T0; o = 0
    for q in m['buildings']:
        c = q[8]; ring = R[o:o + c[0]] + [ox, oz]; o += sum(c)
        if 2.4 < q[1] < 13 and q[2] < 1 and not q[10] and q[0] in ('house', 'apartment', 'shop', 'colonial') and len(ring) > 2: H.append(shapely.Polygon(ring))
T = shapely.STRtree(H); print(len(H), 'homes')
def land(l): return D.near(*min((r for f in l['footprints'].values() for r in f['ring']), key=lambda r: np.min(np.hypot(D.arr[:, 0] - r[0], D.arr[:, 1] - r[1]))) if l['footprints'] else (l['x'], l['z']))
def turns(p): a = [math.atan2(q[1] - o[1], q[0] - o[0]) for o, q in zip(p[:-1], p[1:])]; return sum(abs(math.atan2(math.sin(y - x), math.cos(y - x))) for x, y in zip(a[:-1], a[1:]))
def homes(ln, gap):
    """doors facing the street, not too close together"""
    out = []; last = {1: -99, -1: -99}; c = []
    for i in T.query(ln.buffer(17)):
        d = ln.distance(H[i])
        if not 4.2 < d < 15: continue
        a, b = shapely.ops.nearest_points(ln, H[i]); at = ln.project(a)
        if 45 < at < ln.length - 30: c.append((at, a, b, d))
    for at, a, b, d in sorted(c, key=lambda q: q[0]):
        if out and at - out[-1][0] < gap: continue
        k = (d - .8) / d; e = min(d - .8, 4.6) / d; out.append((at, [round(a.x + (b.x - a.x) * k, 1), round(a.y + (b.y - a.y) * k, 1)], [round(a.x + (b.x - a.x) * e, 1), round(a.y + (b.y - a.y) * e, 1)]))
    return out
def base(l, i, title, route): p = shapely.LineString(route); return dict(id=i, title=title, name=l['name'], length=round(p.length), route=line(route), x=l['x'], z=l['z'], y=l['y'], h=l.get('height_m') or 14)
import shapely.ops
places = {p['names']['primary']: xz(np.array([shapely.from_wkb(p['geometry']).coords[0][:2]]))[0] for p in pq.read_table(f'{here}/cache/{CITY}/place.parquet').to_pylist() if p.get('names')}
def spot(name, src): x, z = places[src]; return dict(id=name, name=name, x=round(float(x), 1), z=round(float(z), 1), y=0, height_m=16, footprints={})
santa = []
for lid, name, src, dist, gap, title in [('st-michaels', "St Michael and All Angels", 'The Church of St Michael and All Angels', 540, 38, 'First round'), ('st-philip', "St Philip Neri's Church", "St. Philip Neri's Church", 640, 36, 'Pettah presents'), ('all-saints', "All Saints' Church", "All Saints' Church Borella", 760, 34, 'Borella bells'), ('st-theresas', "St Theresa's Church", "St. Theresa's Catholic Church", 880, 31, 'South side'), ('st-anthonys', "St Anthony's Shrine", "St. Anthony's Shrine, Kochchikade", 980, 28, 'Harbour lights'), ('st-lucias', "St Lucia's Cathedral", "St. Lucia's Cathedral", 1100, 26, 'Christmas Eve')]:
    l = spot(name, src); end = D.near(l['x'], l['z']); L, prev = D.go(end, dist * 1.9, back=True); R = random.Random(lid); c = sorted(n for n in L if abs(L[n] - dist) < 90); R.shuffle(c); best = None
    for n in c[:500]:
        p = trace(prev, n); ln = shapely.LineString(p); h = homes(ln, gap); s = 1.6 * len(h) / (dist / gap) - .03 * max(0, turns(p) - 7) + .25 * math.hypot(n[0] - end[0], n[1] - end[1]) / dist
        if best is None or s > best[0]: best = (s, p, h, ln)
    _, p, h, ln = best; stars = []
    for k, at in enumerate(np.arange(30, ln.length - 25, 24)):
        a, b = ln.interpolate(at - 1), ln.interpolate(at + 1); q = math.hypot(b.x - a.x, b.y - a.y) or 1; o = [-1.3, 0, 1.3, 0][k // 3 % 4]; stars.append([round((a.x + b.x) / 2 - (b.y - a.y) / q * o, 1), round((a.y + b.y) / 2 + (b.x - a.x) / q * o, 1)])
    need = max(5, round(len(h) * .7)); santa.append({**base(l, 'santa-' + lid, title, p), 'need': need, 'weather': 'clear', 'doors': [q[1] for q in h], 'kerbs': [q[2] for q in h], 'stars': stars, 'limit': round(ln.length / 9.5 + len(h) * .8 + 16)}); print('santa', lid, round(ln.length), 'm', len(h), 'homes, need', need, santa[-1]['limit'], 's')
taxi = []
NM = {k: land(l) for k, l in LM.items()}
for i, (title, start, n) in enumerate([('First fares', 'lotus-tower', 2), ('Garden shift', 'gangaramaya', 2), ('Seaside shift', 'beira-lake', 2), ('Fort shift', 'colombo-fort', 3), ('Cross town', 'national-museum', 3), ('The long day', 'independence-square', 4)]):
    R = random.Random(title); at = NM[start]; legs = []; far = 0; done = [start]
    for _ in range(n):   # someone close by wants to go to a landmark they have not named yet
        L, prev = D.go(at, 900); c = sorted(k for k in L if 100 < L[k] < 300); best = None
        for d in NM:
            if d in done: continue
            Lb, pb = D.go(NM[d], 5000, back=True); q = sorted((k for k in c if k in Lb), key=lambda k: abs(Lb[k] - 850))[:6]
            if q and (best is None or abs(Lb[q[0]] - 850) + R.random() * 150 < best[0]): k = R.choice(q); best = (abs(Lb[k] - 850), d, k, Lb[k], pb)
        _, d, k, ride, pb = best; a, b = trace(prev, k)[::-1], trace(pb, k); legs += [dict(to='', path=line(a)), dict(to=LM[d]['name'], path=line(b))]; far += L[k] + ride; at = NM[d]; done.append(d); print('   ', d, round(L[k]), round(ride))
    l = LM[done[-1]]; taxi.append({**base(l, f'taxi-{i + 1}', title, legs[0]['path']), 'name': title, 'length': round(far), 'need': n, 'weather': 'clear', 'legs': legs}); print('taxi', title, round(far), 'm', n, 'fares')
poya = []
for i, (pid, src, name, dist, n, title) in enumerate([('gangaramaya', None, 'Gangaramaya Temple', 210, 5, 'First steps'), ('polwatte', 'Polwatte Sri Dharmakirti Temple', 'Polwatte Sri Dharmakirti Temple', 240, 6, 'Quiet lanes'), ('mahabodhi', 'Mahabodhi Viharaya', 'Mahabodhi Viharaya', 270, 7, 'Rising wind'), ('sambodhi', 'Sri Sambodhi Mahavihara Temple', 'Sri Sambodhi Mahavihara', 300, 8, 'Long shadows'), ('vajiraramaya', 'Bambalapitiya Siri Vajirārāmaya', 'Bambalapitiya Siri Vajiraramaya', 330, 9, 'Sea breeze'), ('jayasekhararamaya', 'Jayasekhararamaya Temple', 'Jayasekhararamaya Temple', 360, 10, 'Full moon')]):
    x, z = (LM['gangaramaya']['x'], LM['gangaramaya']['z']) if src is None else places[src]; end = W.near(x, z); L, prev = W.go(end, dist * 1.8, back=True); R = random.Random(pid); c = sorted(k for k in L if abs(L[k] - dist) < 25 and k in W.big); s = max(c, key=lambda k: math.hypot(k[0] - end[0], k[1] - end[1]) / L[k] - .05 * abs(turns(trace(prev, k)) - 4)); p = trace(prev, s); ln = shapely.LineString(p); m = n + 3
    def side(at, off): a, b = ln.interpolate(max(0, at - 1)), ln.interpolate(min(ln.length, at + 1)); q = math.hypot(b.x - a.x, b.y - a.y) or 1; c = ln.interpolate(at); return [round(c.x - (b.y - a.y) / q * off, 1), round(c.y + (b.x - a.x) / q * off, 1)]
    poya.append({**base(dict(name=name, x=round(float(x), 1), z=round(float(z), 1), y=0, height_m=9), 'poya-' + pid, title, p), 'need': n, 'weather': 'clear', 'flowers': [side(16 + (ln.length - 34) * k / (m - 1), R.choice((-1, 1)) * R.uniform(1.5, 4)) for k in range(m)], 'rests': [side(ln.length * f, 3.6 * (1 if j % 2 else -1)) for j, f in enumerate(np.linspace(0, 1, 2 + round(dist / 75))[1:-1])], 'every': 13 - i * 1.1, 'lamps': 6 + i}); print('poya', name, round(ln.length), 'm, ends', round(math.hypot(end[0] - x, end[1] - z)), 'm from the mapped point')
dansala = []
for i, (lid, title, n, foods, pat, every) in enumerate([('gangaramaya', 'Opening night', 6, 2, 46, 8.5), ('beira-lake', 'By the water', 8, 2, 42, 7.5), ('independence-square', 'The square', 10, 3, 42, 7), ('national-museum', 'Garden dansala', 12, 3, 38, 6.4), ('galle-face-green', 'By the sea', 14, 4, 38, 6), ('lotus-tower', 'Everyone is hungry', 17, 4, 34, 5.2)]):
    l = LM[lid]; e = NM[lid]; dansala.append({**base(l, 'dansala-' + lid, title, [e, (e[0] + 1, e[1])]), 'need': n, 'weather': 'clear', 'foods': foods, 'patience': pat, 'every': every, 'tray': 2 if i < 3 else 3, 'length': 0})
f = f'{pub}/games.json'; json.dump(dict(santa=santa, taxi=taxi, poya=poya, dansala=dansala), open(f, 'w'), separators=(',', ':'), ensure_ascii=False); print(os.path.getsize(f) // 1024, 'KB')
