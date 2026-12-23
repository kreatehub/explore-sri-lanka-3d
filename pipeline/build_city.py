"""Turn cached open data into streamable 500 m tiles. Usage: python build_city.py colombo
Geography (roads, water, parks, footprints, mapped trees) is taken from source data.
Building heights come from the map, else from Google's satellite height raster; trees from the map and a 1 m canopy height map.
Nothing decorative is added: no invented lamps, poles, vehicles or trees."""
import json, os, sys, math, gzip, struct, hashlib, re, time
import numpy as np, pyarrow.parquet as pq, shapely, mapbox_earcut as earcut
from shapely import STRtree
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union, linemerge
from scipy.ndimage import gaussian_filter, percentile_filter, map_coordinates
from multiprocessing import get_context
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
CITY = sys.argv[1] if len(sys.argv) > 1 else 'colombo'
cfg = json.load(open(f'{here}/cities.json'))[CITY]; D = f'{here}/cache/{CITY}/'; IMG = f'{here}/cache/img/'
OUT = f'{root}/public/world/{CITY}'; os.makedirs(OUT, exist_ok=True)
LON0, LAT0 = cfg['origin']; r0 = math.radians(LAT0)
MLAT = 111132.92 - 559.82 * math.cos(2 * r0) + 1.175 * math.cos(4 * r0)   # WGS84 metres per degree
MLON = 111412.84 * math.cos(r0) - 93.5 * math.cos(3 * r0)
T, CELL = 500, 25
def xz(a): return np.column_stack([(a[:, 0] - LON0) * MLON, (LAT0 - a[:, 1]) * MLAT])  # x east, z south
W, S, E_, N = cfg['bbox']
X0, Z0 = (W - LON0) * MLON, (LAT0 - N) * MLAT; X1, Z1 = (E_ - LON0) * MLON, (LAT0 - S) * MLAT
NX, NZ = int((X1 - X0) // T), int((Z1 - Z0) // T); X1, Z1 = X0 + NX * T, Z0 + NZ * T
def hsh(*a): return int.from_bytes(hashlib.blake2b(repr(a).encode(), digest_size=4).digest(), 'little') / 2 ** 32
def load(t, cols=None):
    r = pq.read_table(D + t + '.parquet', columns=cols).to_pylist(); g = shapely.transform(shapely.from_wkb([x['geometry'] for x in r]), xz)
    for x, y in zip(r, g): x['g'] = y; x['name'] = (x.get('names') or {}).get('primary'); x['src'] = x['sources'][0]; x['rid'] = (x['src'].get('record_id') or '').split('@')[0]
    return r
def polys(g):
    if g is None or g.is_empty: return []
    if g.geom_type == 'Polygon': return [g]
    return [p for q in getattr(g, 'geoms', []) for p in polys(q)]
def U(l): return unary_union([shapely.make_valid(g) for g in l]) if len(l) else Polygon()

# ---------- elevation: 30 m surface model, so roofs are filtered out before use
dem = np.load(IMG + f'dem_{CITY}_play.npy'); DH, DW = dem.shape
bare = gaussian_filter(percentile_filter(np.clip(dem, 0, None), 22, 27), 14); bare = np.clip(bare, 1.7, None)
def base_h(x, z):
    u = (np.asarray(x) - X0) / ((E_ - W) * MLON) * (DW - 1); v = (np.asarray(z) - Z0) / ((N - S) * MLAT) * (DH - 1)
    return map_coordinates(bare, [np.atleast_1d(v), np.atleast_1d(u)], order=1, mode='nearest')
ndvi = np.load(IMG + f'{CITY}_ndvi.npy')
def veg(x, z):
    u = (np.asarray(x) - X0) / ((E_ - W) * MLON) * (DW - 1); v = (np.asarray(z) - Z0) / ((N - S) * MLAT) * (DH - 1)
    return map_coordinates(ndvi, [np.atleast_1d(v), np.atleast_1d(u)], order=1, mode='nearest')

WID = dict(motorway=9.5, trunk=10.5, primary=9.5, secondary=8.5, tertiary=7.2, unclassified=5.8, residential=5.2, living_street=4.6, service=3.6, unknown=6.5, track=3)
TREE_H = {0: 10.9, 1: 13.5, 2: 9.9, 3: 5.0}   # model heights, metres
WALK = {'trunk': 2.4, 'primary': 2.4, 'secondary': 2.2, 'tertiary': 1.8, 'unknown': 2.2}
MAJOR = ('trunk', 'primary', 'secondary', 'tertiary')
def prepare():
    t0 = time.time(); area = box(X0, Z0, X1, Z1); G = {}
    lm = [l for l in json.load(open(f'{root}/data/landmarks.json')) if l['city_id'] == CITY]
    replaced = {i for l in lm for i in l['replaces']}; index = {}
    seg = [s for s in load('segment') if s['g'].geom_type == 'LineString']
    water = load('water'); lu = load('land_use'); land = load('land'); inf = load('infrastructure'); bld = load('building'); parts = load('building_part'); places = load('place')
    for r in bld + lu + water: index.setdefault(r['rid'], r)
    # roads
    ends = {}; roads = []; elevated = []; rails = []
    # carriageway widths are rarely mapped; use the usual width for the class, but never wider than the gap between the mapped buildings
    rawb = STRtree([b['g'] for b in bld]); narrowed = 0
    def fit(g, w):
        n = max(3, int(g.length / 6)); q = [g.interpolate((k + .5) / n, normalized=True) for k in range(n)]; d = [shapely.distance(p, rawb.geometries[j[0]]) if len(j) else 9 for p in q for j in [rawb.query_nearest(p, max_distance=9)]]; return min(w, max(2.4, 2 * float(np.percentile(d, 30)) - .5))
    for s in seg:
        full = s['g']; g = shapely.intersection(full, area.buffer(150)); s['lev'] = [(x['value'], x['between'] or [0, 1]) for x in (s['level_rules'] or [])]
        if g.is_empty: continue
        if s['subtype'] == 'rail':
            if s['class'] == 'standard_gauge' and not any(v < 0 and b[1] - b[0] > .5 for v, b in s['lev']): rails += [l for l in (g.geoms if hasattr(g, 'geoms') else [g]) if l.length > 1]
            continue
        c = s['class']
        if any(v < 0 for v, b in s['lev']) and c in ('footway', 'steps'): continue
        w = WID.get(c, 2.2)
        if s['width_rules']: w = max(1.5, min(24, s['width_rules'][0]['value']))
        elif c in ('tertiary', 'unclassified', 'residential', 'living_street', 'service', 'unknown') and g.length > 3: f_ = fit(g, w); narrowed += f_ < w - .2; w = f_
        ow = any(a['access_type'] == 'denied' and (a.get('when') or {}).get('heading') == 'backward' for a in (s['access_restrictions'] or []))
        s.update(w=w, oneway=ow)
        if c == 'motorway': elevated.append(s); continue
        for l in (g.geoms if hasattr(g, 'geoms') else [g]):
            if l.geom_type == 'LineString' and l.length > .5: roads.append(dict(g=l, c=c, w=w, ow=ow, name=s['name'], id=s['rid'], sub=s.get('subclass'), lev=any(v > 0 for v, b in s['lev'])))
        if c in WID and s.get('subclass') not in ('driveway', 'parking_aisle'):
            for k in s['connectors'] or []:
                p = full.interpolate(k['at'], normalized=True); q = (round(p.x, 1), round(p.y, 1)); ends[q] = ends.get(q, 0) + (1 if k['at'] in (0, 1) else 2)
    G['junctions'] = [k for k, v in ends.items() if v >= 3]
    cap = lambda r: r['g'].simplify(.12).buffer(r['w'] / 2, quad_segs=3)
    car = [r for r in roads if r['c'] in WID]; foot = [r for r in roads if r['c'] not in WID]
    G['road'] = [cap(r) for r in car]
    G['walk'] = [r['g'].simplify(.12).buffer(r['w'] / 2 + WALK[r['c']], quad_segs=3) for r in car if r['c'] in WALK]
    G['path'] = [cap(r) for r in foot if r['c'] != 'pedestrian']
    G['paved'] = [cap(dict(r, w=5)) for r in foot if r['c'] == 'pedestrian'] + [r['g'] for r in lu if r['class'] == 'pedestrian'] + [r['g'] for r in inf if r['class'] in ('parking', 'platform', 'pier', 'bus_station')]
    G['paved'] = [p for g in G['paved'] for p in polys(g if g.geom_type != 'LineString' else g.buffer(1.5))]
    G['rail'] = [l.buffer(1.9, quad_segs=2) for l in rails]
    G['water'] = [p for r in water if r['class'] != 'swimming_pool' for p in (polys(r['g']) if 'Poly' in r['g'].geom_type else polys(r['g'].buffer({'canal': 4, 'river': 6}.get(r['class'], 1.5))) if r['g'].geom_type == 'LineString' and not (r.get('level') or 0) < 0 else []) if p.intersects(area)]
    G['lake'] = [p for r in water if r['subtype'] not in ('ocean', 'physical', 'human_made') for p in polys(r['g']) if p.intersects(area)]
    G['pool'] = [p for r in water if r['class'] == 'swimming_pool' for p in polys(r['g'])]
    G['sand'] = [p for r in land if r['class'] in ('beach', 'sand') for p in polys(r['g'])]
    G['grass'] = [p for r in lu + land if r['class'] in ('grass', 'garden', 'park', 'playground', 'cemetery', 'recreation_ground', 'meadow', 'golf_course', 'greenfield', 'grassland', 'wood', 'forest', 'scrub', 'flowerbed', 'plant_nursery', 'farmland', 'species_management_area') for p in polys(r['g'])]
    G['pitch'] = [p for r in lu if r['class'] in ('pitch', 'track') for p in polys(r['g'])]
    G['bare'] = [p for r in lu if r['class'] in ('construction', 'brownfield') for p in polys(r['g'])]
    # buildings
    poi = [p for p in places if (p.get('operating_status') or 'open') == 'open' and (p['confidence'] or 0) > .6 and p['g'].within(area)]
    ptree = STRtree([p['g'] for p in poi]); cartree = STRtree([r['g'] for r in car]); rail_u = STRtree(G['rail'] or [Point(0, 0)])
    fort = Polygon(xz(np.array([[79.8405, 6.9365], [79.8405, 6.9318], [79.8475, 6.9318], [79.8520, 6.9345], [79.8580, 6.9365], [79.8560, 6.9420], [79.8470, 6.9395]])))
    gone = {b['id'] for b in bld if b['rid'] in replaced}; parkt = STRtree(G['grass'] or [Point(0, 0)]); hassub = {p['building_id'] for p in parts}
    B = []; stats = dict(total=0, osm=0, ml=0, h_mapped=0, h_floors=0, h_sat=0, h_est=0, gone=0, capped=0)
    MS = np.load(f'{here}/cache/{CITY}/measured.npz'); bh, bp, ct = MS['bh'].astype('f4'), MS['bp'].astype('f4'), MS['ct'].astype('f4'); stats['height_year'] = int(MS['year']); stats['roads'] = len(roads); stats['roads_fitted'] = narrowed; stats['roads_width_mapped'] = sum(1 for s in seg if s['width_rules'])
    def measured(g):
        x0, z0, x1, z1 = g.bounds; ny, nx = bh.shape; sx, sz = nx / ((E_ - W) * MLON), ny / ((N - S) * MLAT); i0, i1, j0, j1 = max(int((x0 - X0) * sx), 0), min(int((x1 - X0) * sx) + 1, nx), max(int((z0 - Z0) * sz), 0), min(int((z1 - Z0) * sz) + 1, ny)
        if i1 <= i0 or j1 <= j0: return None
        gx, gz = np.meshgrid((np.arange(i0, i1) + .5) / sx + X0, (np.arange(j0, j1) + .5) / sz + Z0); m = shapely.contains_xy(g, gx, gz)
        if m.sum() < 2: c = g.centroid; m = np.hypot(gx - c.x, gz - c.y) <= np.hypot(gx - c.x, gz - c.y).min() + .1
        a, q = bh[j0:j1, i0:i1][m], bp[j0:j1, i0:i1][m]; md = float(np.median(a)); return (float(np.percentile(a, 90)) if md > 60 else md), float(q.mean())
    RF = np.load(f'{here}/cache/{CITY}/roofs.npz')['rgb'].astype('f4'); stats.update(roof_sat=0, roof_mapped=0, wall_mapped=0, looks=0, type_mapped=0, type_business=0, type_none=0)
    looks = {l['building']: l for l in json.load(open(f'{root}/data/facades.json'))}; seen = set()
    RET = re.compile(r'store|shop|restaurant|eatery|cafe|bakery|food|supermarket|pharmacy|beauty|bank|mall|market|dealer|salon|retail|bar$|jewel|optic'); OFF = re.compile(r'office|corporate|government|embassy|financial|insurance')
    lin = lambda h: [(c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))]
    pack3 = lambda c: int(sum(min(255, max(0, round((v * 12.92 if v <= .0031308 else 1.055 * v ** (1 / 2.4) - .055) * 255))) << s for v, s in zip(c, (16, 8, 0))))
    def roof_colour(g):   # satellite pixels that fall wholly on the roof; needs a large building
        q = g.buffer(-8)
        if q.is_empty or q.area < 60: return None
        n = RF.shape[1]; sx, sz = n / ((E_ - W) * MLON), n / ((N - S) * MLAT); x0, z0, x1, z1 = q.bounds
        gx, gz = np.meshgrid((np.arange(int((x0 - X0) * sx), int((x1 - X0) * sx) + 1) + .5) / sx + X0, (np.arange(int((z0 - Z0) * sz), int((z1 - Z0) * sz) + 1) + .5) / sz + Z0); m = shapely.contains_xy(q, gx, gz)
        if m.sum() < 2: return None
        i, j = np.clip(((gx[m] - X0) * sx).astype(int), 0, n - 1), np.clip(((gz[m] - Z0) * sz).astype(int), 0, n - 1); c = np.median(RF[:, j, i], 1); return [float(v) for v in c] if np.isfinite(c).all() else None
    for b in bld + [dict(p, part=True) for p in parts]:
        b.setdefault('class', None)
        if b.get('is_underground') or b['class'] == 'roof' and b['g'].area < 30: continue
        if b['id'] in hassub or b['rid'] in replaced or b.get('building_id') in gone: continue
        for g in polys(shapely.make_valid(b['g'])):
            g = g.simplify(.25); g = g if g.is_valid else g.buffer(0)
            if g.geom_type != 'Polygon' or g.area < 7 or not area.contains(g.centroid): continue
            A = g.area; c = g.centroid; k = b['class'] or ''; st = b.get('subtype') or ''; key = b['id']
            obb = shapely.minimum_rotated_rectangle(g); oc = np.array(obb.exterior.coords) if obb.geom_type == 'Polygon' else None
            if oc is None: continue
            e = oc[1] - oc[0]; f = oc[2] - oc[1]; le, lf = np.hypot(*e), np.hypot(*f)
            if lf > le: e, le, lf = f, lf, le
            ang = math.atan2(e[1], e[0]); rect = A / max(obb.area, 1)
            near = cartree.query(c, 'dwithin', 45); rc = {car[i]['c']: 1 for i in near}; major = any(m in rc for m in MAJOR)
            P = [poi[i] for i in ptree.query(g.buffer(3), 'contains')]; cat = ' '.join(((p.get('categories') or {}).get('primary') or (p.get('basic_category') or '')) for p in P); nm = (b['name'] or '') + ' '
            ms = measured(g); osm = b['src']['dataset'] == 'OpenStreetMap'; yr = int((b['src'].get('update_time') or '0')[:4] or 0)
            if ms and not b.get('height') and not b.get('part') and (not osm and ms[1] < .15 or osm and yr < 2022 and ms[1] < .04): stats['gone'] += 1; continue   # the satellite record shows no building here
            hs = ms[0] if ms and ms[0] > 2.2 else None; tall = b.get('height') or (b.get('num_floors') or 0) * 3.3 or hs or 0; ret, off = bool(RET.search(cat)), bool(OFF.search(cat)); look = looks.get(b['name']) if not b.get('part') else None
            low = (nm + ' ' + k + ' ' + st).lower()
            if k == 'mosque' or 'mosque' in low or 'masjid' in low: kind = 'mosque'
            elif k in ('church', 'chapel', 'cathedral') or re.search(r'church|cathedral', low): kind = 'church'
            elif re.search(r'kovil|hindu|sivan|murugan', low): kind = 'kovil'
            elif k in ('temple', 'shrine', 'monastery') or re.search(r'viharaya|temple', low): kind = 'temple'
            elif k in ('school', 'university', 'hospital', 'college', 'kindergarten', 'government', 'public', 'library', 'civic', 'train_station', 'stadium', 'post_office'): kind = 'public'
            elif k in ('industrial', 'warehouse', 'hangar', 'factory', 'manufacture'): kind = 'industrial'
            elif k in ('apartments',): kind = 'apartment'
            elif k in ('office',): kind = 'office'
            elif k in ('house', 'detached', 'semidetached_house', 'bungalow', 'hut'): kind = 'house'
            elif k in ('commercial', 'retail', 'hotel'): kind = 'office' if A > 700 else 'shop'
            elif st == 'residential': kind = 'house' if A < 330 and tall < 12 else 'apartment'
            elif st in ('education', 'medical', 'civic', 'transportation', 'religious', 'entertainment'): kind = 'public'
            elif st == 'commercial': kind = 'shop' if A < 700 else 'office'
            # nothing on the map says what these are: size, height and the businesses inside decide, never chance
            elif ret and tall < 24: kind = 'shop'
            elif off and tall > 18: kind = 'office'
            elif A > 2200 and rect > .7 and tall <= 12 and not P: kind = 'industrial'
            elif A > 330 or tall > 12 or P: kind = 'public'
            else: kind = 'house'
            if look: kind = look.get('type', kind); stats['looks'] += b['name'] not in seen; seen.add(b['name'])
            stats['type_mapped' if k or st or look else 'type_business' if P else 'type_none'] += 1
            green = len(parkt.query(c, 'within')) > 0 and not tall > 7
            if tall > 18 and kind in ('house', 'industrial'): kind = 'public'
            if green and not (look or k or st) and kind in ('shop', 'public'): kind = 'house'   # pavilions and kiosks inside parks stay low
            FH = {'office': 3.7, 'colonial': 4.4, 'public': 3.7, 'industrial': 5.5}.get(kind, 3.1)
            h = b.get('height'); fl = b.get('num_floors'); src = 0
            if h: fl = fl or max(1, round(h / FH)); stats['h_mapped'] += 1
            elif fl: h = fl * FH + .6; src = 1; stats['h_floors'] += 1
            elif hs: h = max(2.8, hs); fl = max(1, round(h / FH)); src = 3; stats['h_sat'] += 1; stats['capped'] += h > 85
            else:
                src = 2; stats['h_est'] += 1
                fl = {'house': 1 + (A > 90), 'shop': 2, 'apartment': 4, 'office': 4, 'public': 2, 'colonial': 2, 'mosque': 2, 'church': 2}.get(kind, 1)   # typical, not measured
                if k == 'roof' or green: fl = 1
                h = fl * FH + (.5 if kind != 'house' else 0)
            stats['total'] += 1; stats['osm' if b['src']['dataset'] == 'OpenStreetMap' else 'ml'] += 1
            wall = look and look.get('wall') or b.get('facade_color') or {'brick': '#a4583f'}.get(b.get('facade_material')); stats['wall_mapped'] += bool(wall)
            rm = b.get('roof_color') or {'roof_tiles': '#a5583c', 'metal': '#a9adae', 'eternit': '#9c9a93', 'concrete': '#a8a59c'}.get(b.get('roof_material')); rs_ = None if rm or look and look.get('roof') else roof_colour(g); stats['roof_mapped'] += bool(rm); stats['roof_sat'] += bool(rs_)
            rc = lin(look['roof']) if look and look.get('roof') else lin(rm) if rm else rs_; red = bool(rc) and rc[0] > 1.35 * rc[2] and rc[0] > 1.12 * rc[1]; sh = look and look.get('shape') or b.get('roof_shape')
            if sh: roof = 0 if sh in ('flat', 'round', 'onion', 'dome', 'skillion') or rect < .6 else 2 if sh == 'gabled' else 1
            elif kind == 'industrial': roof = 2 if rect > .75 and h < 16 else 0
            elif rs_: roof = 1 if red and rect > .75 and h < 14 and A < 3000 else 0
            else: roof = 1 if rect > .8 and (kind == 'house' and A < 600 and h < 9 or kind in ('temple', 'church')) else 0
            oc_ = obb.centroid
            B.append(dict(g=g, c=c, k=kind, h=float(h), y0=float(b.get('min_height') or 0), fl=int(fl), src=src, roof=roof, wall=int(wall[1:], 16) if wall else -1, rc=pack3(rc) if rc else -1, tile=int(red), look=look, o=[oc_.x, oc_.y, le / 2, lf / 2, ang], s=int(hsh(key) * 65535), n=b['name'], open=k == 'roof', P=P, wm=float(b.get('height') or 0)))
    # mapped parts can start above ground; keep that only where something mapped actually carries them
    B = [b for b in B if b['h'] > b['y0'] + .5]; t0_ = STRtree([b['g'] for b in B]); held = {i for i, b in enumerate(B) if b['y0'] <= 0}; raised = [i for i in range(len(B)) if i not in held]
    while True:
        new = [i for i in raised if i not in held and any(j in held and B[j]['y0'] < B[i]['y0'] and B[j]['h'] >= B[i]['y0'] - 1.6 for j in t0_.query(B[i]['g'].buffer(.6), 'intersects'))]
        if not new: break
        held.update(new)
    loose = [i for i in raised if i not in held]
    for i in loose:
        if B[i]['y0'] > 7 or not B[i]['open']: B[i]['y0'] = 0.   # nothing below it is mapped, so it stands on the ground
    stats['raised'] = len(raised); stats['grounded'] = len(loose); print('raised parts', len(raised), 'unsupported', len(loose), [(round(B[i]['c'].x), round(B[i]['c'].y), B[i]['h'], B[i]['k']) for i in loose[:12]])
    btree = STRtree([b['g'] for b in B]); G['bld'] = [b['g'] for b in B]
    # shop signs: real place names, put on the wall that faces the nearest road
    G['signs'] = []; G['poi'] = []
    def front(b, p):   # nearest point on a wall that faces a road
        co = np.array(b['g'].exterior.coords); best = None; q0 = np.array([p['g'].x, p['g'].y])
        for i in range(len(co) - 1):
            a, d = co[i], co[i + 1] - co[i]; L = np.hypot(*d)
            if L < 3.2: continue
            m = Point(*(a + d / 2)); j = cartree.query_nearest(m, max_distance=22)
            if len(j) == 0: continue
            q = shapely.shortest_line(m, car[j[0]]['g']); dv = np.array(q.coords[1]) - np.array(q.coords[0]); nl = np.array([d[1], -d[0]]) / L
            if not b['g'].contains(Point(*(a + d / 2 - nl * .3))): nl = -nl
            if dv @ nl / (np.hypot(*dv) + 1e-6) < .55: continue
            t = min(max(((q0 - a) @ d) / L, 2), L - 2) if L > 4 else L / 2; sc = np.hypot(*(q0 - a - d / L * t))
            if best is None or sc < best[0]: best = (sc, a + d / L * t, nl, L)
        return best
    for b in B:
        used = []; b['shops'] = []
        for n_, p in enumerate(sorted(b.pop('P'), key=lambda p: -p['confidence'])[:30]):
            cat = p.get('basic_category') or ''; nme = p['name']; shop = bool(RET.search(cat))
            sign = n_ < 6 and nme and len(nme) <= 30 and p['confidence'] >= .7 and not re.search('atm|bus_stop|professional|home', cat) and all(ord(ch) < 0x250 for ch in nme)
            if b['y0'] or b['open'] or not (shop or sign): continue
            best = front(b, p)
            if not best: continue
            if shop and all(np.hypot(*(best[1] - u)) > 2 for u in b['shops']): b['shops'].append(best[1])
            if sign and all(np.hypot(*(best[1] - u)) > 5 for u in used):
                used.append(best[1]); G['signs'].append(dict(x=float(best[1][0]), z=float(best[1][1]), nx=float(best[2][0]), nz=float(best[2][1]), w=float(min(best[3] - .4, 5.2, max(2.4, len(nme) * .3))), t=nme, c=cat, h=b['h']))
    G['B'] = B; G['stats'] = stats; stats['shopfronts'] = sum(len(b['shops']) for b in B)
    # road-side furniture: only what is mapped
    roadt = STRtree(G['road']); junc = STRtree([Point(*j) for j in G['junctions']]); water_t = STRtree(G['water']); railt = rail_u
    free = lambda p, rb, bb: len(roadt.query(p.buffer(rb), 'intersects')) == 0 and len(btree.query(p.buffer(bb), 'intersects')) == 0 and len(water_t.query(p, 'intersects')) == 0 and len(railt.query(p.buffer(1), 'intersects')) == 0
    lamps, poles, wires, tuk = [], [], [], []   # not in the map data, so not in the world
    G.update(lamps=lamps, poles=poles, wires=wires, tuk=tuk)
    # vegetation: mapped trees, then crowns found in the 1 m canopy height map
    trees = []; coast = U([p for r in water if r['subtype'] in ('ocean', 'physical') for p in polys(r['g'])]); shapely.prepare(coast)
    walkt = STRtree(G['walk']); patht = STRtree(G['path'] + G['pitch'] + G['paved'] + G['pool']); grasst = STRtree(G['grass'])
    ny, nx = ct.shape; cx, cz = nx / ((E_ - W) * MLON), ny / ((N - S) * MLAT)
    canopy = lambda x, z, k=3: float(ct[max(int((z - Z0) * cz) - k, 0):int((z - Z0) * cz) + k + 1, max(int((x - X0) * cx) - k, 0):int((x - X0) * cx) + k + 1].max(initial=0))
    def tree(x, z, h, m):   # the kind of tree is not mapped: height picks the shape, with palms along the shore
        k = 3 if h < 4.8 else 0 if coast.distance(Point(x, z)) < 220 and hsh(x, z) < .6 else 1 if h > 10 else 2; trees.append((x, z, k, min(1.9, max(.45, h / TREE_H[k])), m))
    pts = [r['g'] for r in land if r['class'] == 'tree' and r['g'].geom_type == 'Point']
    for r in land:
        if r['class'] == 'tree_row' and r['g'].geom_type == 'LineString': pts += [r['g'].interpolate(d) for d in np.arange(0, r['g'].length, 7)]
    nm = 0
    for p in pts:
        if area.contains(p) and len(roadt.query(p, 'intersects')) == 0 and len(btree.query(p.buffer(.4), 'intersects')) == 0:
            h = canopy(p.x, p.y); tree(p.x, p.y, h if h > 3 else 5.5, 1); nm += 1
    from scipy.ndimage import gaussian_filter, maximum_filter
    have = STRtree([Point(t[0], t[1]) for t in trees]); sm = gaussian_filter(ct, .8); pk = (sm == maximum_filter(sm, 7)) & (sm > 3) & ((sm < 9) | (sm == maximum_filter(sm, 11))); jz, jx = np.nonzero(pk); th = np.array([ct[max(a - 1, 0):a + 2, max(b - 1, 0):b + 2].max() for a, b in zip(jz, jx)]); gx, gz = (jx + .5) / cx + X0, (jz + .5) / cz + Z0
    P = shapely.points(gx, gz); ok = np.ones(len(P), bool)
    # a crown can overhang a road; its trunk cannot stand in one, so step it to the kerb
    hit = np.unique(roadt.query(P, 'intersects')[0])
    for i in hit:
        e = shapely.shortest_line(P[i], shapely.boundary(G['road'][roadt.query(P[i], 'intersects')[0]])); a, b = np.array(e.coords[0]), np.array(e.coords[1]); L = np.hypot(*(b - a))
        if L < 3.2: q = b + (b - a) / (L + 1e-6) * .9; gx[i], gz[i] = q
        else: ok[i] = False
    P = shapely.points(gx, gz)
    def bad(tree, d): i = tree.query(P, 'dwithin', d)[0]; ok[i] = False
    bad(btree, .5); bad(roadt, .4); bad(water_t, .5); bad(patht, .3); bad(railt, 1); bad(have, 3.5)
    for l in lm:
        if l['osm'] in index and l['model']: ok &= ~shapely.dwithin(P, index[l['osm']]['g'], 4)
    for i in np.nonzero(ok)[0]: tree(float(gx[i]), float(gz[i]), float(th[i]), 0)
    G['trees'] = trees; stats.update(trees_mapped=nm, trees_canopy=len(trees) - nm)
    # points of street interest
    def road_dir(p, md=25):
        j = cartree.query_nearest(p, max_distance=md)
        if len(j) == 0: return None
        l = car[j[0]]['g']; d = l.project(p); a, b_ = l.interpolate(max(0, d - 1.5)), l.interpolate(min(l.length, d + 1.5)); q = l.interpolate(d); return math.atan2(b_.y - a.y, b_.x - a.x), q, car[j[0]]
    G['stops'] = []; G['signals'] = []; zebra = []
    for r in inf:
        p = r['g']
        if p.geom_type != 'Point' or not area.contains(p): continue
        rd = road_dir(p)
        if not rd: continue
        a, q, rr = rd; n = np.array([-math.sin(a), math.cos(a)]); sd = 1 if (np.array([p.x - q.x, p.y - q.y]) @ n) >= 0 else -1; k = np.array([q.x, q.y]) + n * sd * (rr['w'] / 2 + 1.5)
        if r['class'] == 'bus_stop' and free(Point(*k), .6, .9): G['stops'].append((*k, a + (0 if sd > 0 else math.pi), r['name'] or 'Bus stop'))
        if r['class'] == 'traffic_signals':
            k = np.array([q.x, q.y]) + n * (rr['w'] / 2 + .5)
            if len(btree.query(Point(*k), 'intersects')) == 0 and len(roadt.query(Point(*k), 'intersects')) == 0: G['signals'].append((*k, a))
        if r['class'] == 'crossing' and rr['c'] in MAJOR and q.distance(p) < 3: zebra.append((q.x, q.y, a, rr['w']))
    # painted lines, rails and sleepers as thin quads: (x,z,angle,halfLen,halfWid,colour)
    Q = []
    for r in car:
        if r['c'] not in MAJOR: continue
        g = r['g']
        for d in np.arange(2, g.length - 2, 7.5):
            p = g.interpolate(d); o = g.interpolate(min(g.length, d + 2.6))
            if len(junc.query(p, 'dwithin', 11)): continue
            Q.append(((p.x + o.x) / 2, (p.y + o.y) / 2, math.atan2(o.y - p.y, o.x - p.x), 1.4, .07, 0))
    for x, z, a, w in zebra:
        for k in np.arange(-w / 2 + .5, w / 2 - .3, 1.05): Q.append((x - math.sin(a) * k, z + math.cos(a) * k, a, 1.5, .27, 0 if int(round(k * 2)) % 2 or 1 else 1))
    for l in rails:
        l = l.intersection(area)
        for l in ([l] if l.geom_type == 'LineString' else getattr(l, 'geoms', [])):
            if l.geom_type != 'LineString' or l.length < 1: continue
            for d in np.arange(0, l.length, .75 * 2): p = l.interpolate(d); o = l.interpolate(d + .3); Q.append((p.x, p.y, math.atan2(o.y - p.y, o.x - p.x) + math.pi / 2, 1.25, .13, 3)) if o.distance(p) > .01 else None
            c = np.array(l.segmentize(12).coords)
            for a, b_ in zip(c[:-1], c[1:]):
                an = math.atan2(*(b_ - a)[::-1]); m = (a + b_) / 2; hl = math.dist(a, b_) / 2 + .02
                for sd in (-.84, .84): Q.append((m[0] - math.sin(an) * sd, m[1] + math.cos(an) * sd, an, hl, .045, 2))
    G['quads'] = np.array(Q)
    # elevated highway: smooth deck height from mapped bridge levels
    key = {}; pos = []; tgt = []; pin = []; nb = []; decks = []
    for s in elevated:
        l = s['g'].intersection(area)
        full = s['g']
        for l in ([l] if l.geom_type == 'LineString' else getattr(l, 'geoms', [])):
            if l.geom_type != 'LineString' or l.length < 5: continue
            n = max(2, int(l.length / 6) + 1); idx = []
            for d in np.linspace(0, l.length, n):
                p = l.interpolate(d); k = (round(p.x), round(p.y)); f = full.project(p) / full.length
                lv = max([v for v, b_ in s['lev'] if b_[0] - .001 <= f <= b_[1] + .001] or [0])
                if k not in key: key[k] = len(pos); pos.append((p.x, p.y)); tgt.append(lv * 6.2); pin.append(False); nb.append(set())
                idx.append(key[k])
            for a, b_ in zip(idx[:-1], idx[1:]): nb[a].add(b_); nb[b_].add(a)
            decks.append((idx, s['w'], s['name']))
    for i, p in enumerate(pos):
        if len(nb[i]) == 1 and len(cartree.query(Point(p), 'dwithin', 3)): pin[i] = True; tgt[i] = 0
    h = np.array(tgt, float)
    for _ in range(260):
        hn = np.array([(sum(h[j] for j in nb[i]) / max(1, len(nb[i]))) if nb[i] else h[i] for i in range(len(h))]); h = np.where(pin, tgt, .93 * hn + .07 * np.array(tgt)) if len(h) else h
    gy = base_h([p[0] for p in pos], [p[1] for p in pos]) if pos else []
    deck_piers = lambda p: len(roadt.query(Point(p), 'intersects')) == 0 and len(btree.query(Point(p).buffer(1), 'intersects')) == 0
    G['decks'] = [dict(w=w, n=n, p=[[round(pos[i][0], 2), round(pos[i][1], 2), round(float(h[i] + gy[i]), 2), round(float(h[i]), 2), int(deck_piers(pos[i]))] for i in idx]) for idx, w, n in decks]
    G['names'] = [dict(n=r['name'], g=r['g'].simplify(1)) for r in car if r['name']]
    # barriers become thin solid walls
    # a wall opens at every mapped gate, and wherever a mapped street or footpath runs through it
    gates = [r['g'].buffer(2) for r in inf if r['class'] in ('gate', 'lift_gate', 'entrance', 'bollard', 'swing_gate') and r['g'].geom_type == 'Point']; ways = [r for r in car + foot]; gt, wt = STRtree(gates or [Point(0, 0)]), STRtree([r['g'] for r in ways]); G['walls'] = []; cut = 0
    for r in inf:
        if r['class'] not in ('wall', 'fence', 'barrier') or r['g'].geom_type != 'LineString': continue
        g = r['g']; holes = [gates[k] for k in gt.query(g, 'intersects')] if gates else []
        for k in wt.query(g, 'crosses'): holes += [q.buffer(max(1.4, ways[k]['w'] / 2 + .3)) for q in shapely.get_parts(g.intersection(ways[k]['g'])) if q.geom_type == 'Point']
        m = g.difference(shapely.unary_union(holes)) if holes else g; cut += len(holes); G['walls'] += [q for q in getattr(m, 'geoms', [m]) if q.geom_type == 'LineString' and q.length > .3]
    print('wall openings', cut)
    # landmarks
    L = []
    for l in lm:
        r = index.get(l['osm']); assert r, f"{l['id']}: source feature {l['osm']} not found in Overture extract"
        g = r['g']; c = g.centroid
        if l.get('anchor'): c = Point(*xz(np.array([l['anchor']]))[0])
        obb = shapely.minimum_rotated_rectangle(g); oc = np.array(obb.exterior.coords); e = oc[1] - oc[0]; f = oc[2] - oc[1]
        if np.hypot(*f) > np.hypot(*e): e, f = f, e
        fp = {}
        for i in l['replaces']:
            q = index[i]['g']; q = max(polys(q), key=lambda p: p.area).simplify(.3); m = shapely.minimum_rotated_rectangle(q); k = np.array(m.exterior.coords); a, b_ = k[1] - k[0], k[2] - k[1]
            if np.hypot(*b_) > np.hypot(*a): a, b_ = b_, a
            fp[i] = dict(ring=np.round(np.array(q.exterior.coords)[:-1], 2).tolist(), holes=[np.round(np.array(h_.coords)[:-1], 2).tolist() for h_ in q.interiors], obb=[round(float(v), 3) for v in (m.centroid.x, m.centroid.y, np.hypot(*a) / 2, np.hypot(*b_) / 2, math.atan2(a[1], a[0]))])
        lon, lat = LON0 + c.x / MLON, LAT0 - c.y / MLAT
        L.append({**{k: v for k, v in l.items() if k not in ('replaces', 'anchor')}, 'latitude': round(lat, 6), 'longitude': round(lon, 6), 'x': round(c.x, 2), 'z': round(c.y, 2), 'y': round(float(base_h(c.x, c.y)[0]), 2), 'footprints': fp,
                  'source': f"OpenStreetMap {({'w': 'way', 'r': 'relation', 'n': 'node'})[l['osm'][0]]}/{l['osm'][1:]} via Overture Maps {cfg['overture_release']}"})
    G['landmarks'] = L; G['solid'] = [Polygon(f['ring']) for l in L for f in l['footprints'].values()]
    print('prepared', f'{time.time() - t0:.0f}s', stats, {k: len(v) for k, v in G.items() if hasattr(v, '__len__')}, flush=True); return G

CLS = ['road', 'walk', 'rail', 'sand', 'grass', 'paved', 'urban', 'path', 'pitch', 'bare', 'pool', 'lake']
UP = {'walk': .14, 'pool': .05}
def height_fn(sand, water):
    has = not sand.is_empty
    if has: shapely.prepare(sand); shapely.prepare(water)
    def h(p):
        y = base_h(p[:, 0], p[:, 1])
        if has:
            P = shapely.points(p); on = shapely.dwithin(P, sand, .05)
            if on.any(): y[on] = np.minimum(y[on], .05 + shapely.distance(P[on], water) * .11)
        return y
    return h
def triangulate(p):
    rings = [np.array(p.exterior.coords)[:-1]] + [np.array(i.coords)[:-1] for i in p.interiors]
    v = np.concatenate(rings); return v, earcut.triangulate_float64(v, np.cumsum([len(r) for r in rings]).astype(np.uint32))
def cut(g, x0, z0, size, cell):
    n = int(size / cell); cx, cz = np.meshgrid(np.arange(n), np.arange(n)); b = shapely.box(x0 + cx.ravel() * cell, z0 + cz.ravel() * cell, x0 + (cx.ravel() + 1) * cell, z0 + (cz.ravel() + 1) * cell)
    shapely.prepare(g); hit = shapely.intersects(g, b); full = shapely.contains_properly(g, b)
    r = [(int(i), b[i]) for i in np.nonzero(full)[0]]; idx = np.nonzero(hit & ~full)[0]
    for i, q in zip(idx, shapely.intersection(b[idx], g)): r += [(int(i), p) for p in polys(q) if p.area > .02]
    return r
def partition(G, bx, trees):
    sel = lambda k: U([shapely.intersection(shapely.make_valid(G[k][i]), bx) for i in trees[k].query(bx, 'intersects')]) if len(G[k]) else Polygon()
    L = {k: sel(k) for k in ('road', 'walk', 'path', 'paved', 'rail', 'water', 'pool', 'sand', 'grass', 'pitch', 'bare')}
    out = {}; used = Polygon()
    for k in ('road', 'rail', 'walk', 'water', 'path', 'pool', 'pitch', 'paved', 'sand', 'bare', 'grass'):
        g = shapely.make_valid(L[k]).difference(used) if not used.is_empty else L[k]; g = U(polys(shapely.set_precision(g, .01))) if not g.is_empty else g
        if k == 'walk': g = g.buffer(-.12).buffer(.12)  # drop slivers
        out[k] = g; used = used.union(g)
    out['urban'] = bx.difference(used); return out, L['water']
class Mesh:
    def __init__(s): s.v = []; s.i = []; s.c = []; s.n = 0
    def add(s, v, i, cells=None): s.v.append(v); s.i.append(np.asarray(i, np.int64) + s.n); s.n += len(v)
def pack(path, meta, arrays):
    blob = b''; meta['arrays'] = {}
    for k, a in arrays.items():
        blob += b'\0' * (-len(blob) % 4); meta['arrays'][k] = [a.dtype.str, len(blob), int(a.size)]; blob += a.tobytes()
    j = json.dumps(meta, separators=(',', ':'), ensure_ascii=False).encode(); j += b' ' * (-(len(j) + 4) % 4)
    with open(path, 'wb') as f: f.write(gzip.compress(struct.pack('<I', len(j)) + j + blob, 9, mtime=0))
G = None; TR = None
def tile(ij):
    i, j = ij; x0, z0 = X0 + i * T, Z0 + j * T; bx = box(x0, z0, x0 + T, z0 + T); L, water = partition(G, bx.buffer(3, join_style='mitre'), TR)
    H = height_fn(L['sand'], water); V = []; I = []; groups = []; cells = []; nv = 0; ni = 0
    order = [k for k in CLS if k not in ('lake',)]
    for k in order:
        g = L[k].intersection(bx) if not L[k].is_empty else L[k]; a = ni
        if not g.is_empty:
            for c, p in cut(g, x0, z0, T, CELL):
                v, t = triangulate(p)
                if not len(t): continue
                y = H(v) + UP.get(k, 0); V.append(np.column_stack([(v[:, 0] - x0) * 100, y * 100, (v[:, 1] - z0) * 100])); 
                # wind so normals point up
                t = np.asarray(t).reshape(-1, 3); A, B_, C = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; cr = (B_[:, 0] - A[:, 0]) * (C[:, 1] - A[:, 1]) - (B_[:, 1] - A[:, 1]) * (C[:, 0] - A[:, 0]); t[cr > 0] = t[cr > 0][:, ::-1]
                I.append(t.ravel() + nv); cells.append((c, ni // 3, len(t))); nv += len(v); ni += t.size
        groups.append([k, a, ni - a])
    V = np.round(np.concatenate(V)).astype('<i4') if V else np.zeros((0, 3), '<i4'); I = np.concatenate(I).astype('<u4') if I else np.zeros(0, '<u4')
    # vertical faces: kerbs (0), sea walls / canal banks (1), bridge parapets (2)
    K = []
    def skirt(line, kind):
        for l in ([line] if line.geom_type == 'LineString' else getattr(line, 'geoms', [])):
            if l.geom_type != 'LineString' or l.length < .05: continue
            c = np.array(l.segmentize(CELL).coords); y = H(c)
            for a, b, ya, yb in zip(c[:-1], c[1:], y[:-1], y[1:]): K.append([(a[0] - x0) * 100, ya * 100, (a[1] - z0) * 100, (b[0] - x0) * 100, yb * 100, (b[1] - z0) * 100, kind])
    inner = bx.buffer(-.02)
    if not L['walk'].is_empty: skirt(L['walk'].boundary.intersection(inner), 0)
    if not L['water'].is_empty:
        edge = L['water'].boundary.intersection(inner); carr = L['road'].union(L['rail']).buffer(.05); sd = L['sand'].buffer(.05)
        e2 = edge.difference(sd); br = e2.intersection(carr); skirt(e2.difference(carr), 1); skirt(br, 1); skirt(br, 2)
    K = np.round(np.array(K)).astype('<i4') if K else np.zeros((0, 7), '<i4')
    ins = lambda x, z: x0 <= x < x0 + T and z0 <= z < z0 + T
    # buildings
    Bm = []; ring = []; off = 0
    for b in G['B']:
        if not ins(b['c'].x, b['c'].y): continue
        p = shapely.geometry.polygon.orient(b['g'], 1); rs = [np.array(p.exterior.coords)[:-1]] + [np.array(q.coords)[:-1] for q in p.interiors if Polygon(q).area > 6]
        gy = float(np.min(base_h(rs[0][:, 0], rs[0][:, 1])))
        for r in rs: ring.append((r - [x0, z0]) * 100)
        Bm.append([b['k'], round(b['h'], 1), round(b['y0'], 1), b['fl'], b['src'], b['roof'], b['s'], [round(b['o'][0] - x0, 2), round(b['o'][1] - z0, 2), round(b['o'][2], 2), round(b['o'][3], 2), round(b['o'][4], 4)], [len(r) for r in rs], round(gy, 2), int(b['open']), b['n'] or 0, b['wall'], b['rc'], b['tile'], [v for q in b['shops'] for v in (round(float(q[0]) - x0, 1), round(float(q[1]) - z0, 1))], {k: v for k, v in b['look'].items() if k in ('up', 'ground', 'trim', 'bands', 'photo', 'credit', 'note')} if b['look'] else 0])
    ring = np.round(np.concatenate(ring)).astype('<i4') if ring else np.zeros((0, 2), '<i4')
    def pts(a, f):
        a = [p for p in a if ins(p[0], p[1])]
        if not a: return np.zeros(0, '<f4')
        a = np.array(a, float); y = H(a[:, :2]); return np.column_stack([a[:, 0] - x0, y, a[:, 1] - z0, a[:, 2:]]).astype('<f4').ravel()
    q = G['quads']; q = q[(q[:, 0] >= x0) & (q[:, 0] < x0 + T) & (q[:, 1] >= z0) & (q[:, 1] < z0 + T)]
    qa = np.zeros(0, '<f4')
    if len(q):
        c, s = np.cos(q[:, 2]), np.sin(q[:, 2]); f = []
        for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1)): px = q[:, 0] + c * q[:, 3] * a - s * q[:, 4] * b; pz = q[:, 1] + s * q[:, 3] * a + c * q[:, 4] * b; f.append(np.column_stack([px - x0, H(np.column_stack([px, pz])), pz - z0]))
        qa = np.concatenate(f + [q[:, 5:6]], 1).astype('<f4').ravel()
    names = []
    for k in TR['names'].query(bx, 'intersects'):
        l = G['names'][k]['g'].intersection(bx)
        for m in ([l] if l.geom_type == 'LineString' else getattr(l, 'geoms', [])):
            if m.geom_type == 'LineString': names.append([G['names'][k]['n'], np.round(np.array(m.coords) - [x0, z0], 1).ravel().tolist()])
    wl = []
    for k in G['walls']:
        m = k.intersection(bx)
        for m in ([m] if m.geom_type == 'LineString' else getattr(m, 'geoms', [])):
            if m.geom_type == 'LineString' and m.length > .3: wl.append(np.round(np.array(m.coords) - [x0, z0], 2).ravel().tolist())
    w = [r for r in G['wires'] if ins(r[0], r[1])]
    wa = np.array(w, float).reshape(-1, 4); wy = np.column_stack([wa[:, 0] - x0, H(wa[:, :2]), wa[:, 1] - z0, wa[:, 2] - x0, H(wa[:, 2:]), wa[:, 3] - z0]).astype('<f4').ravel() if len(wa) else np.zeros(0, '<f4')
    signs = [[round(s['x'] - x0, 2), round(float(base_h(s['x'], s['z'])[0]), 2), round(s['z'] - z0, 2), round(s['nx'], 3), round(s['nz'], 3), round(s['w'], 2), s['t'], s['c'], round(s['h'], 1)] for s in G['signs'] if ins(s['x'], s['z'])]
    stops = [[round(s[0] - x0, 2), round(float(H(np.array([s[:2]]))[0]), 2), round(s[1] - z0, 2), round(s[2], 3), s[3]] for s in G['stops'] if ins(s[0], s[1])]
    meta = dict(i=i, j=j, groups=groups, buildings=Bm, signs=signs, stops=stops, streets=names, walls=wl)
    pack(f'{OUT}/t_{i}_{j}.bin', meta, dict(pos=V.ravel(), idx=I, cells=np.array(cells, '<u4').ravel(), skirt=K.ravel(), rings=ring.ravel(), trees=pts(G['trees'], 3), lamps=pts(G['lamps'], 1), poles=pts(G['poles'], 2), tuk=pts(G['tuk'], 2), signals=pts(G['signals'], 1), wires=wy, quads=qa))
    return [i, j, int(ni // 3), len(Bm)]
def far_row(j):
    """whole-city low detail ground for the horizon"""
    out = []; FC = 125
    for i in range(NX):
        x0, z0 = X0 + i * T, Z0 + j * T; bx = box(x0, z0, x0 + T, z0 + T)
        S_ = lambda k, s: shapely.make_valid(U([G[k][q] for q in TR[k].query(bx, 'intersects')]).simplify(s)) if len(G[k]) else Polygon()
        wa, rd, gr, sd, lk = S_('water', 1.5), U([S_('road', 1), S_('paved', 2)]), U([S_('grass', 2), S_('pitch', 2)]), S_('sand', 1.5), S_('lake', 1.5)
        rd = rd.difference(wa); sd = sd.difference(wa); gr = gr.difference(wa).difference(rd); ur = bx.difference(U([wa, rd, gr, sd]))
        for k, g in (('road', rd), ('grass', gr), ('urban', ur), ('lake', lk)):
            g = g.intersection(bx)
            if g.is_empty: continue
            for c, p in cut(g, x0, z0, T, FC):
                if p.area < 6: continue
                v, t = triangulate(p); t = np.asarray(t).reshape(-1, 3)
                if not len(t): continue
                A, B_, C = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; cr = (B_[:, 0] - A[:, 0]) * (C[:, 1] - A[:, 1]) - (B_[:, 1] - A[:, 1]) * (C[:, 0] - A[:, 0]); t[cr > 0] = t[cr > 0][:, ::-1]
                y = base_h(v[:, 0], v[:, 1]) - .7 if k != 'lake' else np.full(len(v), .12); out.append((k, np.column_stack([v[:, 0], y, v[:, 1]]), t.ravel()))
    return out
if __name__ == '__main__':
    t0 = time.time(); G = prepare(); TR = {k: STRtree(G[k]) for k in ('road', 'walk', 'path', 'paved', 'rail', 'water', 'pool', 'sand', 'grass', 'pitch', 'bare', 'lake')}; TR['names'] = STRtree([n['g'] for n in G['names']])
    for f in os.listdir(OUT): os.remove(f'{OUT}/{f}')
    ctx = get_context('fork')
    with ctx.Pool(4) as pool:
        R = pool.map(tile, [(i, j) for i in range(NX) for j in range(NZ)], chunksize=3); F = [x for r in pool.map(far_row, range(NZ), chunksize=1) for x in r]
    print('tiles', len(R), f'{time.time() - t0:.0f}s')
    V = []; I = []; gr = []; nv = ni = 0
    for k in ('road', 'grass', 'urban', 'lake'):
        a = ni
        for kk, v, t in F:
            if kk == k: V.append(v); I.append(t + nv); nv += len(v); ni += len(t)
        gr.append([k, a, ni - a])
    fb = sorted([b for b in G['B'] if b['h'] > 8.5 or b['g'].area > 260], key=lambda b: (int((b['c'].x - X0) // T), int((b['c'].y - Z0) // T)))
    kinds = ['house', 'shop', 'apartment', 'office', 'colonial', 'industrial', 'public', 'temple', 'kovil', 'mosque', 'church']
    fa = np.array([[*b['o'][:4], b['o'][4], b['h'] + float(base_h(b['c'].x, b['c'].y)[0]), kinds.index(b['k']), b['s'], int((b['c'].x - X0) // T) * 100 + int((b['c'].y - Z0) // T), b['g'].area / (4 * b['o'][2] * b['o'][3]), b['wall']] for b in fb], '<f4')
    pack(f'{OUT}/far.bin', dict(groups=gr, kinds=kinds), dict(pos=np.concatenate(V).astype('<f4').ravel(), idx=np.concatenate(I).astype('<u4'), boxes=fa.ravel()))
    json.dump(dict(id=CITY, origin=dict(lon=LON0, lat=LAT0, mPerLon=MLON, mPerLat=MLAT), x0=X0, z0=Z0, tile=T, cell=CELL, nx=NX, nz=NZ, bbox=cfg['bbox'], release=cfg['overture_release'], stats=G['stats'], decks=G['decks'], landmarks=G['landmarks']), open(f'{OUT}/city.json', 'w'), separators=(',', ':'), ensure_ascii=False)
    # minimap raster
    from PIL import Image, ImageDraw
    sc = 3072 / (NX * T); m = Image.new('RGB', (3072, int(NZ * T * sc)), '#e9e3d3'); d = ImageDraw.Draw(m); f = lambda c: [((x - X0) * sc, (z - Z0) * sc) for x, z in c]
    def fill(k, col):
        for g in G[k]:
            for p in polys(g):
                if not p.interiors: d.polygon(f(p.exterior.coords), fill=col); continue
                v, t = triangulate(p)
                for q in np.asarray(t).reshape(-1, 3): d.polygon(f(v[q]), fill=col, outline=col)
    for g in polys(U(G['water'])):
        d.polygon(f(g.exterior.coords), fill='#5fa8b8')
        for h in g.interiors: d.polygon(f(h.coords), fill='#e9e3d3')
    fill('sand', '#f2dba2'); land = [g for g in G['grass']]; fill('grass', '#a9c78a'); fill('pitch', '#97bb7c'); fill('bld', '#cfc4ae'); fill('rail', '#8d8478'); fill('path', '#f6f1e4'); fill('road', '#ffffff')
    for l in G['landmarks']:
        for fp in l['footprints'].values(): d.polygon(f(fp['ring']), fill='#b5452c')
    m.save(f'{OUT}/minimap.webp', quality=82); print('done', f'{time.time() - t0:.0f}s', sum(os.path.getsize(f'{OUT}/{f}') for f in os.listdir(OUT)) / 1e6, 'MB')
