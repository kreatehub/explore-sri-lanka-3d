"""Download every Overture theme needed for one city's bbox into cache/<city>/*.parquet.
Overture roads and most buildings are OpenStreetMap derived (ODbL); each row keeps its source ids.
Usage: python fetch_overture.py colombo"""
import json, os, sys, time
import pyarrow.dataset as ds, pyarrow.parquet as pq, pyarrow.compute as pc, s3fs
here = os.path.dirname(os.path.abspath(__file__))
city = sys.argv[1]
cfg = json.load(open(f'{here}/cities.json'))[city]
w, s, e, n = cfg['bbox']
out = f'{here}/cache/{city}'; os.makedirs(out, exist_ok=True)
fs = s3fs.S3FileSystem(anon=True, client_kwargs={'region_name': 'us-west-2'})
f = pc.field
flt = (f('bbox', 'xmin') <= e) & (f('bbox', 'xmax') >= w) & (f('bbox', 'ymin') <= n) & (f('bbox', 'ymax') >= s)
for theme, typ in [('buildings', 'building'), ('buildings', 'building_part'), ('transportation', 'segment'),
                   ('base', 'water'), ('base', 'land'), ('base', 'land_use'), ('base', 'infrastructure'), ('places', 'place')]:
    p = f'{out}/{typ}.parquet'
    if os.path.exists(p): continue
    t = time.time()
    d = ds.dataset(f"overturemaps-us-west-2/release/{cfg['overture_release']}/theme={theme}/type={typ}/", filesystem=fs, format='parquet')
    tab = d.to_table(filter=flt)
    pq.write_table(tab, p); print(typ, tab.num_rows, f'{time.time()-t:.0f}s', flush=True)
