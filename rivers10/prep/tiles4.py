# VIVID satellite tiles (sty 4 of the series, base from water10/code_v2/img4: NASA Blue Marble graded + summer satL8/48) re-projected to Web Mercator,
# detail from AWS terrarium hillshade, crisp NE coasts, bright blue lakes. Was: paper-map raster tiles (Web Mercator, 256 px) in the look of Arunur's references: dusty tan land with relief, grey-blue water.
# Elevation: AWS Terrain Tiles (terrarium). Land/lakes: Natural Earth (github). -> tiles/{z}/{x}_{y}.jpg + tiles/index.json
import io, json, math, os, sys, concurrent.futures as cf, urllib.request
import numpy as np, shapefile
from PIL import Image, ImageDraw, ImageFilter
os.makedirs('/tmp/tt', exist_ok=True)
def tl(z, x, y):
    x %= 2 ** z
    if y < 0 or y >= 2 ** z: return np.full((256, 256), -4000, np.float32)
    f = f'/tmp/tt/{z}_{x}_{y}.png'
    if not os.path.exists(f):
        for _ in range(5):
            try: d = urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png', timeout=30).read(); open(f, 'wb').write(d); break
            except Exception as e: print('retry', z, x, y, e)
    a = np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
    return a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
mx = lambda lon, z: (lon + 180) / 360 * 2 ** z * 256
my = lambda lat, z: (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * 2 ** z * 256
def polys(name):
    out = []
    for s in shapefile.Reader('/tmp/ne/' + name).shapes():
        for a, b in zip(s.parts, list(s.parts[1:]) + [len(s.points)]):
            p = np.array(s.points[a:b]); p[:, 1] = np.clip(p[:, 1], -85, 85)
            ar = np.sum(p[:-1, 0] * p[1:, 1] - p[1:, 0] * p[:-1, 1]); out.append((p, ar > 0))   # ccw (area>0) = hole
    return sorted(out, key=lambda t: t[1])
LAND = {50: polys('ne_50m_land'), 10: polys('ne_10m_land')}; LAKES = [t for t in polys('ne_10m_lakes') if len(t[0]) > 12]
PROJ = {}
def proj(z, res):
    k = (z, res)
    if k not in PROJ:
        def pp(ps): return [(np.c_[(p[:, 0] + 180) / 360, (1 - np.log(np.tan(np.radians(p[:, 1])) + 1 / np.cos(np.radians(p[:, 1]))) / np.pi) / 2] * 2 ** z * 256, h) for p, h in ps]
        L = pp(LAND[res]); K = pp(LAKES); PROJ[k] = [(q, q.min(0), q.max(0), h) for q, h in L], [(q, q.min(0), q.max(0), h) for q, h in K]
    return PROJ[k]
TAN_LO = np.array([168, 152, 112]); TAN_MID = np.array([196, 166, 128]); TAN_HI = np.array([222, 204, 176])
WATER = np.array([96, 126, 140]); DEEP = np.array([84, 112, 128])
Image.MAX_IMAGE_PIXELS = None
G4 = np.concatenate([np.asarray(Image.open(f'img4/g{i}.jpg').convert('RGB')) for i in range(4)], axis=1)   # 11520 x 4608, 32 px/deg, lon -180.., lat 84..-60
def gcol(lon, lat):   # bilinear sample of the global base; outside 84..-60 -> deep blue
    X = (lon + 180) * 32 - .5; Y = (84 - lat) * 32 - .5
    xi = np.floor(X).astype(int); yi = np.floor(Y).astype(int); fx = (X - xi)[..., None]; fy = (Y - yi)[..., None]
    xi0 = xi % 11520; xi1 = (xi + 1) % 11520; yi0 = np.clip(yi, 0, 4607); yi1 = np.clip(yi + 1, 0, 4607)
    c = (G4[yi0, xi0] * (1 - fx) * (1 - fy) + G4[yi0, xi1] * fx * (1 - fy) + G4[yi1, xi0] * (1 - fx) * fy + G4[yi1, xi1] * fx * fy)
    NAVY = np.array([14, 63, 134], np.float32)
    f = np.clip(np.maximum((lat - 80) / 4, (-50 - lat) / 10), 0, 1)[..., None]; f = f * f * (3 - 2 * f)   # soft fade to the frame navy at map top/bottom
    return c * (1 - f) + NAVY * f
rng = np.random.default_rng(7); GR = rng.normal(0, 1, (1024, 1024)).astype(np.float32)
GR = np.asarray(Image.fromarray(((GR * 22) + 128).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1))).astype(np.float32) / 255 - .5
def render(z, x, y):
    f = f'tiles4/{z}/{x}_{y}.jpg'
    if os.path.exists(f): return
    E = np.zeros((768, 768), np.float32)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1): E[(dy + 1) * 256:(dy + 2) * 256, (dx + 1) * 256:(dx + 2) * 256] = tl(z, x + dx, y + dy)
    E = E[192:576, 192:576]   # 64 px pad
    lat = np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * (y * 256 + np.arange(-64, 320) + .5) / (2 ** z * 256)))))
    mpp = 40075016 * np.cos(np.radians(lat)) / (2 ** z * 256)
    El = np.maximum(E, 0)
    gy, gx = np.gradient(El * (2.2 if z <= 5 else 1.7)); gx /= mpp[:, None]; gy /= mpp[:, None]
    az, alt = math.radians(315), math.radians(40)
    slope = np.arctan(np.hypot(gx, gy)); aspect = np.arctan2(-gx, gy)
    hs = np.sin(alt) * np.cos(slope) + np.cos(alt) * np.sin(slope) * np.cos(az - aspect)
    r = np.clip((hs - np.sin(alt)) / .14, -4, 4)[64:320, 64:320]; El = El[64:320, 64:320]
    k = 1 + np.clip(r, -4, 3) * (.10 if z >= 5 else .06)
    lonv = (x * 256 + np.arange(256) + .5) / (2 ** z * 256) * 360 - 180; latv = lat[64:320]
    LON, LAT = np.meshgrid(lonv, latv); base = gcol(LON, LAT)
    if z >= 5: base = np.asarray(Image.fromarray(base.clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.6 * 2 ** (z - 5)))).astype(np.float32)
    land = base * k[..., None]
    water = base
    LAKE = np.array([26, 92, 168], np.float32)
    # land mask (2x supersampled)
    S = 2; L, K = proj(z, 10 if z >= 6 else 50); ox, oy = x * 256, y * 256
    P = 8; m = Image.new('L', ((256 + 2 * P) * S, (256 + 2 * P) * S), 0); d = ImageDraw.Draw(m)
    for arr, isl in ((L, True), (K, False)):
        for q, a, b, hole in arr:
            if b[0] < ox - P or a[0] > ox + 256 + P or b[1] < oy - P or a[1] > oy + 256 + P: continue
            pts = ((q - [ox - P, oy - P]) * S).ravel().tolist()
            if len(pts) >= 6: d.polygon(pts, fill=(0 if hole else 255) if isl else (255 if hole else 0))
    M = np.asarray(m.resize((256 + 2 * P, 256 + 2 * P), Image.LANCZOS)).astype(np.float32)[P:P + 256, P:P + 256, None] / 255
    img = water * (1 - M) + land * M
    # lakes inside land get the bright series blue
    lk = Image.new('L', ((256 + 2 * P) * S, (256 + 2 * P) * S), 0); dl = ImageDraw.Draw(lk)
    for q, a, b, hole in K:
        if b[0] < ox - P or a[0] > ox + 256 + P or b[1] < oy - P or a[1] > oy + 256 + P or hole: continue
        pts = ((q - [ox - P, oy - P]) * S).ravel().tolist()
        if len(pts) >= 6: dl.polygon(pts, fill=255)
    LK = np.asarray(lk.resize((256 + 2 * P, 256 + 2 * P), Image.LANCZOS)).astype(np.float32)[P:P + 256, P:P + 256, None] / 255
    img = img * (1 - LK) + LAKE * LK
    # thin dark coast line
    edge = np.asarray(m.filter(ImageFilter.FIND_EDGES).resize((256 + 2 * P, 256 + 2 * P), Image.LANCZOS).filter(ImageFilter.GaussianBlur(.5))).astype(np.float32)[P:P + 256, P:P + 256, None] / 255
    img = img * (1 - edge * .25) + edge * .25 * np.array([215, 240, 255])
    os.makedirs(f'tiles4/{z}', exist_ok=True)
    Image.fromarray(img.clip(0, 255).astype(np.uint8)).save(f, quality=90)
def rng_tiles(z, lon0, lat0, lon1, lat1):
    return [(z, x, y) for x in range(int(mx(lon0, z) // 256), int(mx(lon1, z) // 256) + 1) for y in range(int(my(lat1, z) // 256), int(my(lat0, z) // 256) + 1)]
JOBS = rng_tiles(3, -180, -80, 179.9, 84) + rng_tiles(4, -180, -72, 179.9, 84) + rng_tiles(5, -180, -66, 179.9, 84)
REG6 = [(40, 36, 96, 75), (105, 40, 146, 57), (8, -18, 36, 8), (-66, -38, -38, -12), (86, 22, 125, 43), (78, 44, 114, 75), (-118, 25, -82, 51), (-82, -19, -45, 6), (18, -7, 40, 33)]
for b in REG6: JOBS += rng_tiles(6, *b)
JOBS += rng_tiles(7, 66, 44, 92, 58)
JOBS = sorted(set(JOBS)); print(len(JOBS), 'tiles')
# fetch dem (incl. neighbours) in parallel first
need = sorted({(z, (x + dx) % 2 ** z, y + dy) for z, x, y in JOBS for dx in (-1, 0, 1) for dy in (-1, 0, 1) if 0 <= y + dy < 2 ** z})
print(len(need), 'dem tiles')
with cf.ThreadPoolExecutor(32) as ex: list(ex.map(lambda t: tl(*t), need))
print('dem done')
for z in sorted({j[0] for j in JOBS}): proj(z, 10 if z >= 6 else 50)
with cf.ProcessPoolExecutor(4) as ex: list(ex.map(render, *zip(*JOBS), chunksize=8))
idx = {}
for z, x, y in JOBS: idx.setdefault(z, []).append([x, y])
json.dump(idx, open('tiles4/index.json', 'w'))
print('done')
