# Light natural "satellite-like" world map from AWS terrarium z6 + Natural Earth masks -> Web-Mercator tile pyramid
# out: /home/claude/pop10/site/map/L{n}/{x}_{y}.jpg (512px), L6 = 16384 px world, L5, L4, L3 downsampled
import math, os, numpy as np, shapefile
from PIL import Image, ImageDraw, ImageFilter
Image.MAX_IMAGE_PIXELS = None
R = '/home/claude/pop10'; Z = 6; N = 256 * 2 ** Z; TS = 512
OUT = f'{R}/site/map'
def mx(lon): return (lon + 180) / 360 * N
def my(lat):
    lat = max(-85.0511, min(85.0511, lat)); s = math.sin(math.radians(lat))
    return (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * N
def raster(shp, size, filt=None, val=255, base=None):
    k = size / N; im = base or Image.new('L', (size, size), 0); d = ImageDraw.Draw(im)
    r = shapefile.Reader(shp)
    for sr in r.iterShapeRecords():
        if filt and not filt(sr.record): continue
        s = sr.shape; pts = s.points; parts = list(s.parts) + [len(pts)]
        for i in range(len(parts) - 1):
            ring = pts[parts[i]:parts[i + 1]]
            if len(ring) < 3: continue
            d.polygon([(mx(x) * k, my(y) * k) for x, y in ring], fill=val)
    return im
print('masks...')
land = raster(f'{R}/ne/ne_10m_land', N)
land = raster(f'{R}/ne/ne_10m_lakes', N, filt=lambda rec: rec['scalerank'] <= 7, val=0, base=land)
ice = raster(f'{R}/ne/ne_10m_glaciated_areas', N // 4).filter(ImageFilter.GaussianBlur(2)).resize((N, N), Image.BILINEAR)
# aridity (0..1): NE deserts + broad hand zones, heavily blurred, at N/16
A = N // 16; arid = Image.new('L', (A, A), 0); d = ImageDraw.Draw(arid); k = A / N
def poly(pts, v): d.polygon([(mx(x) * k, my(y) * k) for x, y in pts], fill=v)
ZONES = [  # (lon,lat) rough arid / semi-arid zones, value
 ([(-17, 20), (-17, 29), (-8, 31), (10, 32), (20, 31), (32, 31), (35, 28), (38, 18), (34, 16), (20, 16), (5, 17), (-10, 17)], 235),   # Sahara
 ([(-17, 15), (35, 15), (40, 12), (36, 10), (10, 13), (-17, 13)], 120),                                                                 # Sahel
 ([(34, 30), (36, 34), (42, 37), (48, 31), (56, 26), (58, 22), (52, 16), (44, 13), (39, 20), (35, 27)], 235),                            # Arabia
 ([(44, 30), (52, 37), (62, 37), (66, 31), (70, 28), (62, 25), (55, 27), (48, 30)], 190),                                               # Iran / Pak west
 ([(68, 23), (74, 31), (76, 28), (73, 24)], 170),                                                                                       # Thar
 ([(50, 37), (52, 46), (60, 46), (66, 44), (70, 42), (66, 37), (58, 36)], 200),                                                          # Garagum/Qyzylqum
 ([(46, 44), (48, 49), (55, 50), (62, 49), (72, 47), (80, 46), (82, 44), (72, 43), (60, 44), (52, 44)], 150),                            # KZ south
 ([(47, 49), (55, 52), (70, 54), (85, 52), (85, 49), (70, 48), (55, 49)], 70),                                                          # KZ steppe
 ([(75, 37), (77, 42), (90, 42), (95, 40), (100, 42), (110, 45), (118, 44), (112, 40), (100, 38), (92, 36), (80, 36)], 210),           # Taklamakan / Gobi
 ([(78, 30), (80, 36), (95, 36), (100, 33), (90, 29)], 90),                                                                             # Tibet (cold dry)
 ([(114, -20), (118, -30), (130, -32), (140, -31), (145, -26), (140, -18), (128, -18), (120, -20)], 210),                              # Australia
 ([(12, -18), (14, -28), (20, -30), (26, -26), (25, -20), (18, -17)], 170),                                                              # Kalahari/Namib
 ([(-71, -18), (-70, -28), (-68, -27), (-68, -19)], 220),                                                                               # Atacama
 ([(-72, -40), (-70, -52), (-66, -52), (-63, -42), (-66, -38)], 120),                                                                    # Patagonia
 ([(-120, 42), (-118, 33), (-112, 30), (-104, 28), (-103, 32), (-108, 37), (-112, 42), (-117, 44)], 170),                               # SW USA
 ([(-112, 29), (-110, 23), (-104, 22), (-100, 26), (-104, 30)], 130),                                                                    # N Mexico
 ([(-105, 33), (-104, 49), (-98, 49), (-99, 35)], 60),                                                                                   # Great Plains
 ([(38, 5), (41, 12), (51, 12), (49, 3), (42, 0)], 150),                                                                                 # Horn of Africa
]
for p, v in ZONES: poly(p, v)
arid = Image.fromarray(np.maximum(np.asarray(arid), np.asarray(raster(f'{R}/ne/ne_10m_geography_regions_polys', A, filt=lambda rec: rec['FEATURECLA'] == 'Desert' and rec['NAME'] not in ('PUNJAB', 'CAATINGAS'), val=200))))
arid = arid.filter(ImageFilter.GaussianBlur(22)).resize((N, N), Image.BILINEAR)
LAND = np.asarray(land); ICE = np.asarray(ice); ARID = np.asarray(arid)
print('masks done')
def tileE(x, y):
    f = f'{R}/tiles/{Z}/{x % 2**Z}_{y}.png'
    a = np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
    return a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
def C(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
TROP, TEMP, BOR, TUN, DES, STEP, ROCK, SNOW = C('#6F9A55'), C('#8DA867'), C('#6E8B5E'), C('#A8A48E'), C('#E2CB9C'), C('#C3BC86'), C('#A69C8C'), C('#F4F4F2')
SH, MID, DEEP, ABY, LAKE = C('#B3E2EE'), C('#86C4E0'), C('#64A6D3'), C('#5592C6'), C('#8FCBE3')
ST = 1024; rows = 2 ** Z * 256
big = Image.new('RGB', (N, N))
for y0 in range(0, N, ST):
    ty0, ty1 = max(0, y0 // 256 - 1), min(2 ** Z - 1, (y0 + ST) // 256)
    E = np.concatenate([np.concatenate([tileE(x, ty) for x in range(2 ** Z)], 1) for ty in range(ty0, ty1 + 1)], 0)
    off = y0 - ty0 * 256
    # latitude per row
    yy = np.arange(ty0 * 256, (ty1 + 1) * 256) + .5
    lat = np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * yy / N))))
    mpp = 40075016 / N * np.cos(np.radians(lat))
    Ee = np.maximum(E, -20) * 1.0
    gy = np.gradient(Ee, axis=0) / mpp[:, None]; gx = np.gradient(Ee, axis=1) / mpp[:, None]
    ex = 9.0; slope = np.arctan(np.hypot(gx, gy) * ex); aspect = np.arctan2(-gx, gy)
    az, alt = math.radians(315), math.radians(45)
    hs = np.sin(alt) * np.cos(slope) + np.cos(alt) * np.sin(slope) * np.cos(az - aspect)
    shade = np.clip(1 + (hs - np.sin(alt)) * 0.85, 0.62, 1.22)
    sl = slice(off, off + ST)
    E, shade, la = E[sl], shade[sl], lat[sl][:, None]
    L = LAND[y0:y0 + ST] > 127; I = ICE[y0:y0 + ST] / 255.; Ar = ARID[y0:y0 + ST] / 255.
    alat = np.abs(la)
    # vegetation by latitude
    t1 = np.clip((alat - 18) / 14, 0, 1)[..., None]; t2 = np.clip((alat - 48) / 10, 0, 1)[..., None]; t3 = np.clip((alat - 62) / 8, 0, 1)[..., None]
    veg = TROP * (1 - t1) + TEMP * t1; veg = veg * (1 - t2) + BOR * t2; veg = veg * (1 - t3) + TUN * t3
    a = Ar[..., None]; dry = STEP * np.clip(1 - (a - .35) / .4, 0, 1) + DES * np.clip((a - .35) / .4, 0, 1)
    col = veg * (1 - np.clip(a * 1.4, 0, 1)) + dry * np.clip(a * 1.4, 0, 1)
    eh = E[..., None]
    col = col * (1 - np.clip((eh - 2200) / 2200, 0, 1) * .8) + ROCK * np.clip((eh - 2200) / 2200, 0, 1) * .8
    sn = np.clip((eh - (5200 - np.clip(alat - 30, 0, 40)[..., None] * 90)) / 900, 0, 1)
    sn = np.maximum(sn, I[..., None] * .95)
    col = col * (1 - sn) + SNOW * sn
    col = col * shade[..., None] * 1.04
    # water
    dpt = np.clip(-E, 0, None)[..., None]
    w1 = np.clip(dpt / 250, 0, 1); w2 = np.clip((dpt - 250) / 2500, 0, 1); w3 = np.clip((dpt - 2750) / 3000, 0, 1)
    wat = SH * (1 - w1) + MID * w1; wat = wat * (1 - w2) + DEEP * w2; wat = wat * (1 - w3) + ABY * w3
    wshade = 1 + (shade[..., None] - 1) * .18
    wat = wat * wshade
    lake = (E > 0)[..., None] & ~L[..., None]
    wat = np.where(lake, LAKE, wat)
    out = np.where(L[..., None], col, wat)
    big.paste(Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8)), (0, y0))
    print('strip', y0, flush=True)
# soften coastline aliasing slightly via save pyramid
lv = 6; img = big
while lv >= 2:
    n = img.size[0] // TS; os.makedirs(f'{OUT}/L{lv}', exist_ok=True)
    for x in range(n):
        for y in range(n):
            img.crop((x * TS, y * TS, (x + 1) * TS, (y + 1) * TS)).save(f'{OUT}/L{lv}/{x}_{y}.jpg', quality=90)
    print('level', lv, n, flush=True)
    img = img.resize((img.size[0] // 2,) * 2, Image.LANCZOS); lv -= 1
