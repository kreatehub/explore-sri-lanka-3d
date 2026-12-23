"""Measured heights for a city. Usage: python fetch_measured.py colombo
 - Google Open Buildings 2.5D Temporal v1 (CC BY 4.0): building presence and height, newest year, about 4 m effective detail
 - Meta and WRI Global Canopy Height (CC BY 4.0): tree height at 1 m
Writes cache/<city>/measured.npz on the city's local metre grid (2 m buildings, 1 m trees)."""
import sys, os, json, math, requests, numpy as np, rasterio, s2sphere as s2
from concurrent.futures import ThreadPoolExecutor
from rasterio.warp import reproject, transform_bounds, Resampling
from rasterio.transform import from_bounds
here = os.path.dirname(os.path.abspath(__file__)); city = sys.argv[1]; W, S, E, N = json.load(open(f'{here}/cities.json'))[city]['bbox']; H = requests.Session()
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR', CPL_VSIL_CURL_ALLOWED_EXTENSIONS='.tif', GDAL_HTTP_MAX_RETRY='4', GDAL_HTTP_RETRY_DELAY='1', AWS_NO_SIGN_REQUEST='YES')
API = 'https://storage.googleapis.com/storage/v1/b/open-buildings-temporal-data/o'; GCS = '/vsicurl/https://storage.googleapis.com/open-buildings-temporal-data/'
def ls(prefix):
    out, tok = [], None
    while True:
        r = H.get(API, params=dict(prefix=prefix, maxResults=1000, **({'pageToken': tok} if tok else {})), timeout=60).json(); out += [i['name'] for i in r.get('items', [])]; tok = r.get('nextPageToken')
        if not tok: return out
def warp(files, band, res, kind, fill):
    w, h = round((E - W) * 111320 * math.cos(math.radians((S + N) / 2)) / res), round((N - S) * 110574 / res); T = from_bounds(W, S, E, N, w, h); acc = np.full((h, w), np.nan, 'f4')
    def one(f):
        with rasterio.open(f) as d:
            b = transform_bounds('EPSG:4326', d.crs, W, S, E, N, densify_pts=21); win = rasterio.windows.from_bounds(*b, transform=d.transform).intersection(rasterio.windows.Window(0, 0, d.width, d.height)).round_offsets().round_lengths(); a = d.read(band, window=win).astype('f4'); nd = d.nodata
            if nd is not None: a[a == nd] = np.nan
            o = np.full((h, w), np.nan, 'f4'); reproject(a, o, src_transform=d.window_transform(win), src_crs=d.crs, dst_transform=T, dst_crs='EPSG:4326', src_nodata=np.nan, dst_nodata=np.nan, resampling=kind); return o
    with ThreadPoolExecutor(6) as ex:
        for o in ex.map(one, files): m = np.isnan(acc); acc[m] = o[m]
    return acc
def covers(f):
    try:
        with rasterio.open(f) as d: b = transform_bounds(d.crs, 'EPSG:4326', *d.bounds); return f if b[0] < E and b[2] > W and b[1] < N and b[3] > S else None
    except rasterio.errors.RasterioIOError: return None
c = s2.CellId.from_lat_lng(s2.LatLng.from_degrees((S + N) / 2, (W + E) / 2)); tif = []; year = 0
for y in range(2026, 2015, -1):
    for l in range(3, 10):
        t = c.parent(l).to_token(); 
        if len(t) == 5: tif = ls(f'v1/geotiffs/{t}_{y}')
        if tif: break
    if tif: year = y; break
print('tiles', len(tif), 'year', year, tif[:1], flush=True)
with ThreadPoolExecutor(32) as ex: f = [x for x in ex.map(covers, [GCS + t for t in tif]) if x]
with rasterio.open(f[0]) as d: names = [d.descriptions, d.res, str(d.crs)]
print(len(f), 'cover the city', names, flush=True); D = [s or '' for s in names[0]]; ih = next((i for i, s in enumerate(D) if 'height' in s), 1) + 1; ip = next((i for i, s in enumerate(D) if 'presence' in s), 2) + 1
bh = warp(f, ih, 2, Resampling.average, 0); bp = warp(f, ip, 2, Resampling.average, 0)
def qk(la, lo, z):
    n = 2 ** z; x = int((lo + 180) / 360 * n); y = int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * n); return ''.join(str(((x >> i) & 1) + 2 * ((y >> i) & 1)) for i in range(z - 1, -1, -1))
q = sorted({qk(la, lo, 9) for la in (S, N) for lo in (W, E)}); print('canopy', q, flush=True); ct = warp([f'/vsicurl/https://dataforgood-fb-data.s3.amazonaws.com/forests/v1/alsgedi_global_v6_float/chm/{k}.tif' for k in q], 1, 1, Resampling.bilinear, 0)
np.savez_compressed(f'{here}/cache/{city}/measured.npz', bh=np.nan_to_num(bh).astype('f2'), bp=np.nan_to_num(bp).astype('f2'), ct=np.nan_to_num(ct).astype('f2'), year=year)
for n, a in (('height', bh), ('presence', bp), ('canopy', ct)): print(n, a.shape, np.isnan(a).mean().round(3), np.nanpercentile(a, [5, 50, 90, 99, 100]).round(2))
