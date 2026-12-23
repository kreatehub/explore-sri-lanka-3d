"""Grade the composites and write the island globe texture, city insets, card art sources and height grids."""
import numpy as np, os, json, gzip
from PIL import Image, ImageFilter
from scipy.ndimage import gaussian_filter, zoom
here = os.path.dirname(os.path.abspath(__file__)); I = f'{here}/cache/img/'; O = f'{here}/../public/island/'; os.makedirs(O, exist_ok=True)
C = json.load(open(f'{here}/cities.json')); ISL = (79.45, 5.80, 82.05, 9.95); SEA = np.array([9, 62, 82], 'f4')
def grade(a, dem):
    a = a.transpose(1, 2, 0).astype('f4'); b, g, r = a[..., 2], a[..., 1], a[..., 0]
    lum = a.mean(2); v = np.clip((a / 255) * 1.55, 0, 1) ** .82 * 255; m = v.mean(2, keepdims=True); v = m + (v - m) * 1.35; v[..., 1] *= 1.03; v[..., 2] *= .93
    sea = gaussian_filter(((dem <= 1.2) & (b >= r * 1.02) | (dem < -1)).astype('f4'), 1.0)[..., None]; blank = (lum < 1)[..., None]
    sh = np.clip(gaussian_filter(lum, 2) / 90, 0, 1)[..., None]; near = np.clip(gaussian_filter((dem > 1).astype('f4'), 9) * 3.2, 0, 1)[..., None]; sh = sh * near; sea = np.maximum(sea, (1 - near) * (dem <= 1.2)[..., None]); w = SEA * (1 - .55 * sh) + np.array([38, 140, 150]) * .55 * sh
    return np.where(blank, SEA, v * (1 - sea * (1 - .3 * near)) + w * sea * (1 - .3 * near))
def shade(dem, px, k):
    gy, gx = np.gradient(gaussian_filter(dem, 1), px); n = 1 / np.sqrt(1 + (gx * k) ** 2 + (gy * k) ** 2); return np.clip((.72 * n + (-gx * k * .45 + -gy * k * .45) * n) / .72, .45, 1.5)[..., None]
dem = np.load(I + 'dem_island.npy'); isl = np.load(I + 'island.npy'); d2 = zoom(dem, (isl.shape[1] / dem.shape[0], isl.shape[2] / dem.shape[1]), order=1)
im = grade(isl, d2) * shade(np.clip(d2, 0, None), 111, 3)
H, W = d2.shape; far = gaussian_filter((d2 > 1).astype('f4'), 26); keep = np.ones((H, W)); lon = np.linspace(ISL[0], ISL[2], W); lat = np.linspace(ISL[3], ISL[1], H); LO, LA = np.meshgrid(lon, lat)
india = LA > 9.0 + (79.95 - LO) * 0 ; keep = np.where((LO < 79.62) & (LA > 8.95), 0, 1)   # hide the sliver of Rameswaram at the frame edge
edge = np.minimum.reduce([(LO - ISL[0]) / .15, (ISL[2] - LO) / .15, (LA - ISL[1]) / .15, (ISL[3] - LA) / .1]); t = (np.clip(edge, 0, 1) * gaussian_filter(keep.astype('f4'), 8))[..., None]
im = SEA * (1 - t) + im * t; Image.fromarray(np.clip(im, 0, 255).astype('u1')).save(O + 'island.webp', quality=84)
hs = {'island': dict(b=ISL, w=dem.shape[1], h=dem.shape[0])}; blob = [np.clip(dem, 0, 2600).astype('<u2')]
for c, v in C.items():
    a = np.load(I + c + '.npy'); d = np.load(I + f'dem_{c}.npy'); dz = zoom(d, a.shape[1] / d.shape[0], order=1); o = np.clip(grade(a, dz) * shade(np.clip(dz, 0, None), 11, 1.1), 0, 255).astype('u1')
    n = o.shape[0]; r = np.minimum(np.arange(n), np.arange(n)[::-1]) / (n * .16); f = np.clip(np.minimum.outer(r, r), 0, 1); f = f * f * (3 - 2 * f)   # feather into the island mosaic
    q = Image.fromarray(o).filter(ImageFilter.UnsharpMask(1.2, 60, 2)); q.putalpha(Image.fromarray((f * 255).astype('u1'))); q.save(O + c + '.webp', quality=80); s = d[::2, ::2]; hs[c] = dict(b=[v['view'][0] - .09, v['view'][1] - .09, v['view'][0] + .09, v['view'][1] + .09], w=s.shape[1], h=s.shape[0]); blob.append(np.clip(s, 0, 2600).astype('<u2'))
json.dump(hs, open(O + 'heights.json', 'w')); open(O + 'heights.bin', 'wb').write(gzip.compress(b''.join(x.tobytes() for x in blob), 9, mtime=0))
print({f: os.path.getsize(O + f) // 1024 for f in os.listdir(O)})
