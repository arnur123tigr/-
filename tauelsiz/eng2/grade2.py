"""Bright 'reference' look: teal water, lighter softer land (from eng/tex originals)."""
import sys, numpy as np
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS = None
for src, dst in zip(sys.argv[1::2], sys.argv[2::2]):
    im = Image.open(src).convert('RGB'); a = np.asarray(im).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    lum = .3 * r + .59 * g + .11 * b
    wm = np.clip((b - np.maximum(r, g * .9) + 4) / 22, 0, 1) * np.clip((150 - lum) / 60, 0, 1)
    wm = np.asarray(Image.fromarray((wm * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32)[..., None] / 255
    t = np.clip((b - 25) / 120, 0, 1)[..., None]
    deep = np.array([38, 98, 118], np.float32); shal = np.array([92, 168, 168], np.float32)
    sea = deep + (shal - deep) * t
    x = a / 255
    land = 255 * np.power(x, .78)                       # lift shadows
    l2 = (.3 * land[..., 0] + .59 * land[..., 1] + .11 * land[..., 2])[..., None]
    land = l2 + (land - l2) * .92 + np.array([2, 6, 0])
    o = land * (1 - wm) + sea * wm
    Image.fromarray(o.clip(0, 255).astype(np.uint8)).save(dst, quality=90); print('graded', dst)
