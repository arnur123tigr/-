# key out the plain light background of a Gemini sprite -> trimmed RGBA PNG
import sys, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
src, dst = sys.argv[1], sys.argv[2]
im = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
h, w, _ = im.shape
border = np.concatenate([im[0], im[-1], im[:, 0], im[:, -1]])
bg = np.median(border, axis=0)
d = np.sqrt(((im - bg) ** 2).sum(-1))
lum = im.mean(-1); sat = im.max(-1) - im.min(-1)
# candidate background: close to bg colour, or light low-saturation (soft shadow)
cand = (d < 28) | ((sat < 14) & (lum > bg.mean() - 45))
lab, _ = ndimage.label(cand)
edge_labels = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
bgmask = np.isin(lab, edge_labels[edge_labels > 0])
alpha = (~bgmask).astype(np.uint8) * 255
# drop specks, keep main blobs
fl, n = ndimage.label(alpha > 0)
if n:
    sizes = ndimage.sum(alpha > 0, fl, range(1, n + 1))
    keep = np.isin(fl, 1 + np.where(sizes > sizes.max() * 0.02)[0])
    alpha = np.where(keep, alpha, 0).astype(np.uint8)
a = Image.fromarray(alpha).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
out = Image.fromarray(im.astype(np.uint8)).convert('RGBA'); out.putalpha(a)
bb = a.getbbox(); out = out.crop(bb)
if out.height > 900: out = out.resize((round(out.width * 900 / out.height), 900), Image.LANCZOS)
out.save(dst); print(dst, out.size)
