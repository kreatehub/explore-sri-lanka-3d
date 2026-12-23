"""Rocketbox textures to web sizes. Usage: python people_textures.py <rocketbox Assets dir>"""
import sys, os, glob, json
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__)); src = sys.argv[1]; out = f'{here}/cache/people'; os.makedirs(out, exist_ok=True)
def one(a):
    k, part, kind, f = a; im = Image.open(f); n = {'color': 1024, 'normal': 512}[kind]
    im = im.convert('RGBA' if part == 'opacity' else 'RGB').resize((n, n), Image.LANCZOS); im.save(f'{out}/{k}_{part}_{kind}.webp', quality=84 if kind == 'color' else 82, method=5)
jobs = []
for k, p in json.load(open(f'{here}/people.json')).items():
    d = glob.glob(f"{src}/Avatars/*/{p['model']}")[0]
    for part in ('body', 'head', 'opacity'):
        for kind in ('color', 'normal'):
            for f in glob.glob(f'{d}/Textures/*_{part}_{kind}.tga')[:1]: jobs.append((k, part, kind, f))
    im = glob.glob(f'{d}/{p["model"]}.png') or glob.glob(f'{src}/../png/{p["model"]}.png')
with ThreadPoolExecutor(4) as ex: list(ex.map(one, jobs))
print(len(jobs), 'textures', sum(os.path.getsize(f) for f in glob.glob(out + '/*.webp')) // 1024, 'KB')
