"""Surface colour at 10 m from Sentinel-2 (reflectance bands, clearest scenes, median), used for the roofs of large buildings.
usage: python pipeline/fetch_roofs.py colombo"""
import sys, os, json, numpy as np
from concurrent.futures import ThreadPoolExecutor
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here); CITY = sys.argv[1]
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR', CPL_VSIL_CURL_ALLOWED_EXTENSIONS='.tif', GDAL_HTTP_MAX_RETRY='4', GDAL_HTTP_RETRY_DELAY='1')
import rasterio; from rasterio.vrt import WarpedVRT; from rasterio.transform import from_bounds; from rasterio.enums import Resampling
b = json.load(open(f'{here}/cities.json'))[CITY]['bbox'] if os.path.exists(f'{here}/cities.json') else json.load(open(f'{here}/../public/world/{CITY}/city.json'))['bbox']
S = [s for s in json.load(open(f'{here}/cache/img/scenes.json')) if s['bbox'][0] <= b[0] and s['bbox'][2] >= b[2] and s['bbox'][1] <= b[1] and s['bbox'][3] >= b[3] and s['nodata'] < 30]
S = sorted(S, key=lambda s: s['cloud'])[:12]; N = 730
def rd(a):
    s, band = a
    try:
        with rasterio.open(f"/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/{s['p']}{band}.tif") as src, WarpedVRT(src, crs='EPSG:4326', transform=from_bounds(*b, N, N), width=N, height=N, resampling=Resampling.nearest) as v: return v.read(1).astype('f4')
    except Exception as e: print('fail', s['p'], band, e)
with ThreadPoolExecutor(12) as ex: r = list(ex.map(rd, [(s, k) for s in S for k in ('B04', 'B03', 'B02', 'SCL')]))
st = []; used = []
for i, s in enumerate(S):
    q = r[i * 4:i * 4 + 4]
    if any(x is None for x in q): continue
    a = np.stack(q[:3]); ok = np.isin(q[3], (2, 4, 5, 6, 7)) & (a.min(0) > 0); lo = float(np.percentile(a[0][ok], .5)) if ok.sum() > 1000 else 0
    print(s['p'].split('/')[-2], 'cloud', round(s['cloud'], 1), 'clear', round(float(ok.mean()), 2), 'darkest', lo)
    if ok.mean() < .4: continue
    a = np.where(ok, a - (1000 if lo > 950 else 0), np.nan); st.append(a); used.append(s['p'].split('/')[-2])
with np.errstate(all='ignore'): m = np.nanmedian(np.stack(st), 0) / 10000
np.savez_compressed(f'{here}/cache/{CITY}/roofs.npz', rgb=m.astype('f2'), scenes=np.array(used)); print('scenes', len(st), 'missing', float(np.isnan(m[0]).mean()))
