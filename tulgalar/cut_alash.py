# rembg cut-outs of the Alash Orda portraits (mask from a sharpened upscale, colour from a smooth one)
import sys
from PIL import Image, ImageFilter
from rembg import remove, new_session
D = '/home/user/repo/tulgalar'
SRC = {'baitursynov': 'src_alash/b1913.jpg', 'halel': 'src_alash/halel.jpg', 'shokay': 'src_alash/shokay.jpg',
       'dulatov': 'src_alash/dulatov.jpg', 'tynyshpaev': 'src_alash/tynyshpaev.jpg', 'zhansha': 'src_alash/zhansha.jpg'}
CROP = {'halel': (0, 0, 1, 0.86), 'shokay': (0.05, 0.08, 0.95, 0.64)}  # drop captions / stamp
only = sys.argv[2:] or list(SRC)
sess = new_session(sys.argv[1] if len(sys.argv) > 1 else 'u2net_human_seg')
for k in only:
    im = Image.open(f'{D}/{SRC[k]}').convert('RGB')
    if k in CROP:
        a, b, c, d = CROP[k]; im = im.crop((int(a * im.width), int(b * im.height), int(c * im.width), int(d * im.height)))
    s = max(1, round(1400 / im.width))
    big = im.resize((im.width * s, im.height * s), Image.LANCZOS)
    smooth = big.filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.UnsharpMask(3, 60, 2))
    sharp = big.filter(ImageFilter.UnsharpMask(4, 150, 2))
    m = remove(sharp, session=sess, only_mask=True, post_process_mask=True)
    out = smooth.copy(); out.putalpha(m)
    bb = m.point(lambda v: 255 if v > 30 else 0).getbbox(); out = out.crop(bb)
    out.save(f'{D}/cut/{k}.png'); print(k, out.size)
