# Water10 vivid base has December snow over North America replaced by flat colours (blotchy). Re-paint North American land
# with NASA Blue Marble AUGUST 2004 (world.200408, 21600x10800), graded like water10 sat.py. Writes img4/g0..g3.jpg (same layout).
import numpy as np, shapefile
from PIL import Image, ImageDraw, ImageFilter
Image.MAX_IMAGE_PIXELS = None
PPD = 32; T, Bt = 84, -60; w, h = 360 * PPD, (T - Bt) * PPD
G = np.concatenate([np.asarray(Image.open(f'/mnt/project-files/water10/code_v2/img4/g{i}.jpg').convert('RGB')) for i in range(4)], axis=1).astype(np.float32) / 255
x0, x1, y0, y1 = (-172 + 180) * PPD, (-48 + 180) * PPD, (T - 84) * PPD, (T - 12) * PPD     # work box: lon -172..-48, lat 84..12
aug = Image.open('/home/claude/dl/aug.jpg').crop((8 * 60, (90 - 84) * 60, 132 * 60, (90 - 12) * 60)).resize((x1 - x0, y1 - y0), Image.LANCZOS)
A = np.asarray(aug).astype(np.float32) / 255
g = A.mean(2, keepdims=True); A = g + (A - g) * 1.35; A = np.clip(A * 1.12 + .02, 0, 1) ** .92
# NE 50m land raster for the box
m = Image.new('L', (x1 - x0, y1 - y0), 0); d = ImageDraw.Draw(m)
for s in shapefile.Reader('/tmp/ne/ne_50m_land').shapes():
    for a, b in zip(s.parts, list(s.parts[1:]) + [len(s.points)]):
        p = np.array(s.points[a:b]); ar = np.sum(p[:-1, 0] * p[1:, 1] - p[1:, 0] * p[:-1, 1])
        pts = np.c_[(p[:, 0] + 180) * PPD - x0, (T - p[:, 1]) * PPD - y0].ravel().tolist()
        if len(pts) >= 6: d.polygon(pts, fill=0 if ar > 0 else 255)
M = np.asarray(m.filter(ImageFilter.GaussianBlur(1))).astype(np.float32) / 255
lat = T - (np.arange(y0, y1) + .5) / PPD; lon = -180 + (np.arange(x0, x1) + .5) / PPD
LA, LO = np.meshgrid(lat, lon, indexing='ij')
sm = lambda v: (lambda c: c * c * (3 - 2 * c))(np.clip(v, 0, 1))
wgt = sm((LO + 172) / 4) * sm((-48 - LO) / 4) * sm((LA - 12) / 4) * sm((84 - LA) / 3)
wgt *= 1 - sm((LA - 58) / 3) * sm((LO + 75) / 3)          # Greenland / Arctic islands east of -75: keep original ice
a = (wgt * M)[..., None]
G[y0:y1, x0:x1] = G[y0:y1, x0:x1] * (1 - a) + A * a
img = (np.clip(G, 0, 1) * 255).astype(np.uint8)
for i in range(4): Image.fromarray(img[:, i * 2880:(i + 1) * 2880]).save(f'img4/g{i}.jpg', quality=92)
Image.fromarray(img[(T - 60) * PPD:(T - 15) * PPD, (-135 + 180) * PPD:(-55 + 180) * PPD]).resize((1280, 720)).save('/tmp/na2.jpg')
print('ok')
