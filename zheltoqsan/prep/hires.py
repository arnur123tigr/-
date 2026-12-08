# High-res relief patches for close-ups (Arunur 08.12: "map near Almaty is low quality").
# Elevation: AWS Terrain Tiles (terrarium) -> plate carrée -> hillshade -> the same tan/paper look as base_ref.jpg
# Writes img/hi/<name>.png (RGBA, feathered edges) and img/hi/index.json [[file, lon0, lat_top, ppd], ...]
import io, json, math, os, sys, concurrent.futures as cf, urllib.request
import numpy as np
from PIL import Image, ImageFilter
os.makedirs('img/hi', exist_ok=True); os.makedirs('/tmp/tt', exist_ok=True)
TAN = np.array([184, 150, 122]) / 255
PATCHES = [  # name, lon0, lon1, lat_top, lat_bot, ppd, tile zoom
    ('alm', 72.8, 81.8, 47.6, 39.2, 300, 9), ('pav', 73.3, 80.6, 55.6, 48.2, 300, 9),
    ('south', 65.8, 75.4, 47.2, 36.6, 170, 8), ('alga', 52.8, 62.0, 55.2, 44.6, 170, 8)]
def tile(z, x, y):
    f = f'/tmp/tt/{z}_{x}_{y}.png'
    if not os.path.exists(f):
        for _ in range(4):
            try: d = urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png', timeout=30).read(); open(f, 'wb').write(d); break
            except Exception as e: print('retry', z, x, y, e)
    a = np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
    return a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
mx = lambda lon, z: (lon + 180) / 360 * 2 ** z
my = lambda lat, z: (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * 2 ** z
rng = np.random.default_rng(5); index = []
for name, L0, L1, T0, B0, ppd, z in PATCHES:
    x0, x1 = int(mx(L0, z)), int(mx(L1, z)); y0, y1 = int(my(T0, z)), int(my(B0, z))
    with cf.ThreadPoolExecutor(16) as ex: tiles = {(x, y): ex.submit(tile, z, x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)}
    M = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), np.float32)
    for (x, y), f in tiles.items(): M[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = f.result()
    w, h = round((L1 - L0) * ppd * math.cos(math.radians(47))), round((T0 - B0) * ppd)
    lon = L0 + (np.arange(w) + .5) / w * (L1 - L0); lat = T0 - (np.arange(h) + .5) / ppd
    px = (np.array([mx(v, z) for v in lon]) - x0) * 256; py = (np.array([my(v, z) for v in lat]) - y0) * 256
    # bilinear sample
    X, Y = np.meshgrid(px, py); xi = np.clip(X.astype(int), 0, M.shape[1] - 2); yi = np.clip(Y.astype(int), 0, M.shape[0] - 2); fx = X - xi; fy = Y - yi
    E = (M[yi, xi] * (1 - fx) * (1 - fy) + M[yi, xi + 1] * fx * (1 - fy) + M[yi + 1, xi] * (1 - fx) * fy + M[yi + 1, xi + 1] * fx * fy)
    E = np.maximum(E, -50)
    mpx = 111320 / ppd   # metres per pixel in y (x scaled the same by construction)
    gy, gx = np.gradient(E * 1.6, mpx)
    az, alt = math.radians(315), math.radians(42)
    slope = np.arctan(np.hypot(gx, gy)); aspect = np.arctan2(-gx, gy)
    hs = np.sin(alt) * np.cos(slope) + np.cos(alt) * np.sin(slope) * np.cos(az - aspect)
    flat = np.sin(alt); r = (hs - flat) / .12
    k = 1 + np.clip(r, -4, 4) * .07
    out = TAN[None, None, :] * k[..., None]
    g = rng.normal(0, 1, k.shape); g = np.asarray(Image.fromarray(((g * 20) + 128).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))).astype(float) / 255 - .5
    out = out * (1 + g[..., None] * .10)
    m = int(min(w, h) * .08); ax = np.minimum(np.arange(w), np.arange(w)[::-1]) / m; ay = np.minimum(np.arange(h), np.arange(h)[::-1]) / m
    A = np.clip(np.minimum(ax[None, :], ay[:, None]), 0, 1); A = A * A * (3 - 2 * A)
    rgba = np.dstack([(out.clip(0, 1) * 255), A * 255]).astype(np.uint8)
    Image.fromarray(rgba, 'RGBA').save(f'img/hi/{name}.png', optimize=True)
    index.append([f'img/hi/{name}.png', L0, T0, ppd]); print(name, w, h, len(tiles), 'tiles')
json.dump(index, open('img/hi/index.json', 'w'))
