"""Cloud-reduced Sentinel-2 L2A composites (Copernicus open data on AWS) + AWS Terrain Tiles elevation.
Outputs in cache/img: island.npy, <city>.npy (RGB), colombo_ndvi.npy, dem_island.npy, dem_<city>.npy"""
import os, json, re, io, numpy as np, requests, rasterio
from concurrent.futures import ThreadPoolExecutor
from rasterio.vrt import WarpedVRT
from rasterio.transform import from_bounds
from rasterio.enums import Resampling
from rasterio.warp import reproject
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__)); out = f'{here}/cache/img'; os.makedirs(out, exist_ok=True)
cities = json.load(open(f'{here}/cities.json'))
ISLAND = (79.45, 5.80, 82.05, 9.95); IW, IH = 2600, 4150
B = 'https://sentinel-cogs.s3.us-west-2.amazonaws.com'
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR', CPL_VSIL_CURL_ALLOWED_EXTENSIONS='.tif', GDAL_HTTP_MAX_RETRY='4', GDAL_HTTP_RETRY_DELAY='1')
S = requests.Session(); S.mount('https://', requests.adapters.HTTPAdapter(pool_maxsize=48, max_retries=4))
def ls(p): return re.findall(r'<CommonPrefixes><Prefix>([^<]*)', S.get(B, params={'list-type': 2, 'prefix': p, 'delimiter': '/'}, timeout=30).text)
def inter(a, b): return a[0] < b[2] and a[2] > b[0] and a[1] < b[3] and a[3] > b[1]
def scenes():
    c = f'{out}/scenes.json'
    if os.path.exists(c): return json.load(open(c))
    grids = [g for band in 'NP' for g in ls(f'sentinel-s2-l2a-cogs/44/{band}/') if g.split('/')[3][0] in 'KLMNP']
    with ThreadPoolExecutor(40) as ex:
        mons = [f'{g}{y}/{m}/' for g in grids for y, m in [(2025, 1), (2025, 2), (2025, 3), (2025, 4), (2025, 6), (2025, 7), (2025, 8), (2026, 1), (2026, 2), (2026, 3), (2026, 7)]]
        sc = [s for r in ex.map(ls, mons) for s in r]
        def meta(p):
            n = p.rstrip('/').split('/')[-1]
            try:
                j = S.get(f'{B}/{p}{n}.json', timeout=30).json(); pr = j['properties']
                return dict(p=p, bbox=j['bbox'], grid=p.split('/')[1:4], cloud=pr['eo:cloud_cover'], nodata=pr.get('s2:nodata_pixel_percentage', 0))
            except Exception: return None
        r = [m for m in ex.map(meta, sc) if m and inter(m['bbox'], ISLAND)]
    json.dump(r, open(c, 'w')); return r
def read(p, band, bounds, w, h):
    try:
        if (bounds[2] - bounds[0]) / w > .0004:   # coarse target: use the file's own overviews, then reproject in memory
            with rasterio.open(f'/vsicurl/{B}/{p}{band}.tif') as src:
                n = 1373; a = src.read(out_shape=(src.count, n, n)); t = src.transform * src.transform.scale(src.width / n, src.height / n); o = np.zeros((src.count, h, w), a.dtype)
                reproject(a, o, src_transform=t, src_crs=src.crs, dst_transform=from_bounds(*bounds, w, h), dst_crs='EPSG:4326', src_nodata=0, dst_nodata=0, resampling=Resampling.bilinear); return o
        with rasterio.open(f'/vsicurl/{B}/{p}{band}.tif') as src, WarpedVRT(src, crs='EPSG:4326', transform=from_bounds(*bounds, w, h), width=w, height=h, resampling=Resampling.bilinear) as v:
            return v.read()
    except Exception as e: print('fail', p, band, e); return None
def composite(sel, bounds, w, h, pct=30):
    """darkest-ish percentile of the clearest scenes rejects cloud without inventing pixels"""
    with ThreadPoolExecutor(16) as ex: ims = [i for i in ex.map(lambda s: read(s['p'], 'TCI', bounds, w, h), sel) if i is not None]
    if not ims: return np.zeros((3, h, w), 'u1')
    a = np.stack(ims); bad = np.broadcast_to(a.max(1, keepdims=True) == 0, a.shape); n = (~bad).sum(0); a = np.where(bad, 255, a); a.sort(0)
    r = np.take_along_axis(a, np.clip((np.maximum(n - 1, 0) * pct / 100).round().astype(int), 0, len(a) - 1)[None], 0)[0]
    r[n == 0] = 0; return r
def dem(bounds, z, w, h):
    n = 2 ** z; tx = lambda lo: (lo + 180) / 360 * n; ty = lambda la: (1 - np.arcsinh(np.tan(np.radians(la))) / np.pi) / 2 * n
    x0, x1, y0, y1 = int(tx(bounds[0])), int(tx(bounds[2])), int(ty(bounds[3])), int(ty(bounds[1]))
    def g(t):
        r = S.get(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{t[0]}/{t[1]}.png', timeout=60); r.raise_for_status()
        a = np.asarray(Image.open(io.BytesIO(r.content)).convert('RGB')).astype('f4'); return t, a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    M = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), 'f4')
    with ThreadPoolExecutor(16) as ex:
        for (x, y), a in ex.map(g, [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]): M[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = a
    from scipy.ndimage import map_coordinates
    lo = np.linspace(bounds[0], bounds[2], w); la = np.linspace(bounds[3], bounds[1], h)
    X, Y = np.meshgrid((tx(lo) - x0) * 256 - .5, (ty(la) - y0) * 256 - .5)
    return map_coordinates(M, [Y, X], order=1, mode='nearest')
def job_dem():
    np.save(f'{out}/dem_island.npy', dem(ISLAND, 9, 650, 1038))
    for c, v in cities.items(): np.save(f'{out}/dem_{c}.npy', dem(box(v['view']), 13, 512, 512))
    np.save(f'{out}/dem_colombo_play.npy', dem(cities['colombo']['bbox'], 14, 700, 700)); print('dem done', flush=True)
def box(v, d=.09): return (v[0] - d, v[1] - d, v[0] + d, v[1] + d)
if __name__ == '__main__':
    if not os.path.exists(f'{out}/dem_island.npy'): job_dem()
    sc = scenes(); by = {}
    for s in sorted(sc, key=lambda s: s['cloud'] + .3 * s['nodata']): by.setdefault('/'.join(s['grid']), []).append(s)
    print(len(sc), {k: [round(x['cloud']) for x in v[:4]] for k, v in by.items()}, flush=True)
    def spread(v, k):   # neighbouring orbits image different halves of a grid square: take the clearest few of each
        g = {}
        for s in sorted(v, key=lambda s: s['cloud']): g.setdefault((s['p'].split('/')[3], round(s['bbox'][0], 1), round(s['bbox'][2], 1)), []).append(s)
        return [s for q in g.values() for s in q[:k]]
    def best(b, k): return [s for g in by.values() for s in spread([s for s in g if inter(s['bbox'], b)], k)]
    def city(c): np.save(f'{out}/{c}.npy', composite(best(box(cities[c]['view']), 4), box(cities[c]['view']), 1800, 1800)); print(c, flush=True)
    def ndvi():
        if os.path.exists(f'{out}/colombo_ndvi.npy'): return
        b = cities['colombo']['bbox']; r = []
        for s in best(b, 3):
            a, n = read(s['p'], 'B04', b, 700, 700), read(s['p'], 'B08', b, 700, 700)
            if a is None or n is None or (a == 0).mean() > .3: continue
            a, n = a[0].astype('f4'), n[0].astype('f4'); r.append((n - a) / np.maximum(n + a, 1))
        np.save(f'{out}/colombo_ndvi.npy', np.max(np.stack(r), 0) * .5 + np.median(np.stack(r), 0) * .5); print('ndvi', len(r), flush=True)
    def island():
        acc = np.zeros((3, IH, IW), 'f4'); w = np.zeros((IH, IW), 'f4')
        for k, v in by.items():
            bb = [f(s['bbox'][i] for s in v) for i, f in enumerate((min, min, max, max))]; px = (ISLAND[2] - ISLAND[0]) / IW   # only this grid square's window
            c0, c1 = max(0, int((bb[0] - ISLAND[0]) / px)), min(IW, int((bb[2] - ISLAND[0]) / px) + 1); r0, r1 = max(0, int((ISLAND[3] - bb[3]) / px)), min(IH, int((ISLAND[3] - bb[1]) / px) + 1)
            if c1 <= c0 or r1 <= r0: continue
            im = composite(spread(v, 4), (ISLAND[0] + c0 * px, ISLAND[3] - r1 * px, ISLAND[0] + c1 * px, ISLAND[3] - r0 * px), c1 - c0, r1 - r0).astype('f4'); m = im.max(0) > 0
            acc[:, r0:r1, c0:c1] += im * m; w[r0:r1, c0:c1] += m
        np.save(f'{out}/island.npy', (acc / np.maximum(w, 1)).astype('u1')); print('island', flush=True)
    with ThreadPoolExecutor(4) as ex: [f.result() for f in [ex.submit(ndvi), ex.submit(island)] + [ex.submit(city, c) for c in cities if not os.path.exists(f'{out}/{c}.npy')]]
