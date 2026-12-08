# base.jpg / base0.jpg (light beige relief) -> base_ref*.jpg in the reference look: dusty rose-tan land, stronger relief, paper grain
from PIL import Image, ImageFilter
import numpy as np
rng = np.random.default_rng(3)
TAN = np.array([184, 150, 122]) / 255
for n in ['base', 'base0']:
    im = np.asarray(Image.open(n + '.jpg').convert('RGB')).astype(float) / 255
    L = im.mean(2); m = np.median(L); r = (L - m) / (L.std() + 1e-6)
    k = 1 + np.clip(r, -4, 4) * (.07 if n == 'base' else .05)
    out = TAN[None, None, :] * k[..., None]
    g = rng.normal(0, 1, L.shape); g = np.asarray(Image.fromarray(((g * 20) + 128).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))).astype(float) / 255 - .5
    out = out * (1 + g[..., None] * .10)
    Image.fromarray((out.clip(0, 1) * 255).astype(np.uint8)).save(n + '_ref.jpg', quality=92)
    print(n, out.reshape(-1, 3).mean(0) * 255)
# paper texture for the whole frame (multiply)
H, W = 960, 540
g = rng.normal(0, 1, (H, W)); a = np.asarray(Image.fromarray(((g * 30) + 128).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.0))).astype(float)
b = np.asarray(Image.fromarray(((rng.normal(0, 1, (H // 8, W // 8)) * 40) + 128).clip(0, 255).astype(np.uint8)).resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(6))).astype(float)
p = 235 + (a - 128) * .25 + (b - 128) * .2
Image.fromarray(p.clip(0, 255).astype(np.uint8)).convert('RGB').save('img/paper.jpg', quality=90)
