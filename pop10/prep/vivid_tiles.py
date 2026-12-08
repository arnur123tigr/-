# Reproject the shared vivid base (water10/code_v2/img4, plate carrée 32 ppd, -180..180, 84..-60) into our Web-Mercator pyramid
# site/map4/L2..L6; fine relief detail borrowed from our terrarium L6 tiles (luminance high-pass), edges fade into #0E3F86.
import numpy as np, math, os
from PIL import Image, ImageFilter
from scipy.ndimage import map_coordinates
Image.MAX_IMAGE_PIXELS = None
SRC = '/mnt/project-files/water10/code_v2/img4'; R = '/home/claude/pop10'; OUT = f'{R}/site/map4'
G = np.concatenate([np.asarray(Image.open(f'{SRC}/g{i}.jpg').convert('RGB')) for i in range(4)], 1)   # 4608 x 11520
PPD, T0 = 32, 84
N = 16384; TS = 512; BG = np.array([14, 63, 134], np.float32)
big = Image.new('RGB', (N, N))
for y0 in range(0, N, 1024):
    yy = np.arange(y0, y0 + 1024) + .5
    lat = np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * yy / N))))
    lon = (np.arange(N) + .5) / N * 360 - 180
    sy = (T0 - lat) * PPD - .5; sx = (lon + 180) * PPD - .5
    SY, SX = np.meshgrid(sy, sx, indexing='ij')
    inside = (lat < T0) & (lat > -60)
    out = np.empty((1024, N, 3), np.float32)
    if inside.any():
        for c in range(3): out[..., c] = map_coordinates(G[..., c], [np.clip(SY, 0, G.shape[0] - 1), np.clip(SX, 0, G.shape[1] - 1)], order=1, mode='nearest')
    # detail from our terrarium map
    ours = np.concatenate([np.concatenate([np.asarray(Image.open(f'{R}/site/map/L6/{x}_{y}.jpg').convert('L')) for x in range(32)], 1) for y in range(y0 // 512, y0 // 512 + 2)], 0).astype(np.float32)
    bl = np.asarray(Image.fromarray(ours.astype(np.uint8)).filter(ImageFilter.GaussianBlur(3))).astype(np.float32)
    det = np.clip(ours / (bl + 1), .8, 1.2)[..., None]
    out = out * (1 + (det - 1) * .7)
    # fade beyond the source edges
    f = np.clip(np.minimum(T0 - lat, lat + 60) / 3, 0, 1)[:, None, None]
    out = out * f + BG * (1 - f)
    big.paste(Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)), (0, y0)); print('strip', y0, flush=True)
lv, img = 6, big
while lv >= 2:
    n = img.size[0] // TS; os.makedirs(f'{OUT}/L{lv}', exist_ok=True)
    for x in range(n):
        for y in range(n): img.crop((x * TS, y * TS, (x + 1) * TS, (y + 1) * TS)).save(f'{OUT}/L{lv}/{x}_{y}.jpg', quality=90)
    print('level', lv, flush=True); img = img.resize((img.size[0] // 2,) * 2, Image.LANCZOS); lv -= 1
