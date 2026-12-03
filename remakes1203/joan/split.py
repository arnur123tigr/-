import sys, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
src, names = sys.argv[1], sys.argv[2].split(',')
im = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
border = np.concatenate([im[0], im[-1], im[:, 0], im[:, -1]]); bg = np.median(border, axis=0)
d = np.sqrt(((im - bg) ** 2).sum(-1)); lum = im.mean(-1); sat = im.max(-1) - im.min(-1)
cand = (d < 26) | ((sat < 12) & (lum > bg.mean() - 40))
lab, _ = ndimage.label(cand)
el = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
alpha = (~np.isin(lab, el[el > 0])).astype(np.uint8) * 255
fl, n = ndimage.label(alpha > 0)
sizes = ndimage.sum(alpha > 0, fl, range(1, n + 1))
alpha = np.where(np.isin(fl, 1 + np.where(sizes > 400)[0]), alpha, 0).astype(np.uint8)
col = (alpha > 0).sum(0) > 0
runs = []; x = 0; W = len(col)
while x < W:
    if col[x]:
        s = x
        while x < W and col[x]: x += 1
        runs.append([s, x])
    else: x += 1
# merge runs separated by small gaps until count == len(names)
while len(runs) > len(names):
    gaps = [runs[i + 1][0] - runs[i][1] for i in range(len(runs) - 1)]
    i = int(np.argmin(gaps)); runs[i] = [runs[i][0], runs[i + 1][1]]; del runs[i + 1]
print('runs', runs)
a = Image.fromarray(alpha).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.0))
out = Image.fromarray(im.astype(np.uint8)).convert('RGBA'); out.putalpha(a)
for (x0, x1), nm in zip(runs, names):
    if nm == '-': continue
    c = out.crop((max(0, x0 - 4), 0, min(W, x1 + 4), out.height)); c = c.crop(c.getchannel('A').getbbox())
    c.save(f'eng/img/spr/{nm}.png'); print(nm, c.size)
