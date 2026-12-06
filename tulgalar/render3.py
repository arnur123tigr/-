# Exact-structure remake of the reference (16.8 s): flying photo cards -> pull back to a
# cut-out head collage on a letter background -> red eye bars -> typed «ТАРИХ ТҰЛҒАЛАРЫН»
# -> red «ҰМЫТПАЙДЫ», bars glitch away -> profile-header end (replaces the film poster).
# usage: python3 render3.py START END out.mp4 | python3 render3.py FRAME 0 still.jpg
import os, sys, math, random, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps, ImageEnhance

D = os.path.dirname(os.path.abspath(__file__))
W, H, FPS = 1080, 1920, 30
T_TOTAL = 16.83
FONT = D + '/fonts/' + os.environ.get('FONT', 'Oswald.ttf')
RED = (150, 18, 24)
_fc = {}
def F(sz, path=None):
    k = (sz, path)
    if k not in _fc: _fc[k] = ImageFont.truetype(path or FONT, sz)
    return _fc[k]
def clamp(x, a=0., b=1.): return max(a, min(b, x))
def ease(x): x = clamp(x); return 1 - (1 - x) ** 3
def eio(x): x = clamp(x); return x * x * (3 - 2 * x)

# ---------- background (navy top, brown middle, warm glow, handwriting) ----------
def make_bg():
    S = 1.4; w, h = int(W * S), int(H * S)
    bg = Image.new('RGB', (w, h)); d = ImageDraw.Draw(bg)
    for y in range(h):
        t = y / h
        if t < 0.45:
            k = t / 0.45; c = (int(22 + 34 * k), int(32 + 12 * k), int(46 - 8 * k))
        else:
            k = (t - 0.45) / 0.55; c = (int(56 - 40 * k), int(44 - 32 * k), int(38 - 28 * k))
        d.line([(0, y), (w, y)], fill=c)
    glow = Image.new('RGB', (w, h), (0, 0, 0)); gd = ImageDraw.Draw(glow)
    gd.ellipse((int(w * .55), int(h * .42), int(w * 1.1), int(h * .62)), fill=(120, 40, 18))
    gd.ellipse((int(w * -.2), int(h * .45), int(w * .35), int(h * .6)), fill=(70, 30, 18))
    glow = glow.filter(ImageFilter.GaussianBlur(160))
    bg = Image.blend(bg, Image.eval(Image.composite(glow, bg, Image.new('L', (w, h), 255)), lambda v: v), 0)
    from PIL import ImageChops
    bg = ImageChops.add(bg, glow)
    lay = Image.new('L', (w, h), 0); ld = ImageDraw.Draw(lay)
    f = ImageFont.truetype(D + '/fonts/MarckScript.ttf', 64)
    random.seed(7)
    words = 'Әр бір адамның өз тарихы бар ел жер аманат ата бабалар ерлік жол хат өмір халық ұрпақ азаттық намыс бірлік тәуелсіз дала'.split()
    y = 80
    while y < h * 0.75:
        x = random.randint(int(w * 0.25), int(w * 0.45))
        line = ' '.join(random.choice(words) for _ in range(6))
        ld.text((x, y), line, font=f, fill=random.randint(60, 95))
        y += random.randint(84, 104)
    lay = lay.rotate(-8, resample=Image.BICUBIC, center=(w * .7, h * .3)).filter(ImageFilter.GaussianBlur(1.2))
    ink = Image.new('RGB', (w, h), (110, 120, 140))
    bg = Image.composite(ink, bg, lay.point(lambda v: int(v * 0.5)))
    noise = Image.effect_noise((w, h), 22).convert('RGB')
    bg = Image.blend(bg, noise, 0.05)
    return bg
BG = make_bg()
BGS = BG.width / W

# ---------- cut-out heads (Alash Orda; Baitursynov in front) ----------
# per cutout: eye centre (fx, fy) and chin fy, fractions of the cutout
META = {
 'halel': (0.50, 0.32, 0.56), 'zhansha': (0.41, 0.17, 0.31), 'dulatov': (0.51, 0.31, 0.46),
 'tynyshpaev': (0.47, 0.20, 0.31), 'bukeikhan': (0.49, 0.36, 0.60), 'shokay': (0.50, 0.30, 0.48),
 'baitursynov': (0.52, 0.27, 0.49),
}
# slots measured from the reference (1080x1920 world): eye x, eye y, eye-to-chin; draw order = list order
SLOTS = [
 ('halel', 135, 860, 112), ('zhansha', 405, 850, 112), ('dulatov', 675, 860, 112), ('tynyshpaev', 945, 865, 108),
 ('bukeikhan', 178, 1345, 150), ('shokay', 902, 1350, 150), ('baitursynov', 540, 1365, 165),
]
BACK_N = 4   # first 4 slots are the back row (own parallax layer)
# eye bars: slot index, appear time (taken frame by frame from the reference)
BARS = [(1, 1.4), (4, 4.1), (2, 4.8), (6, 5.4), (5, 6.0), (0, 8.0), (3, 9.6)]
BAR_LABEL = 'ХАЛЫҚ ЖАУЫ'
T_FLASH, T_BARS_OFF = 11.57, 11.67

GAMMA = {'halel': 1.05, 'shokay': 1.1, 'zhansha': 1.1}
def gray(im, key=''):
    a = im.getchannel('A')
    g = ImageOps.grayscale(im.convert('RGB'))
    g = ImageOps.autocontrast(g, cutoff=1)
    gm = GAMMA.get(key, 1.0)
    if gm != 1.0: g = g.point(lambda v: int(255 * (v / 255) ** gm))
    g = ImageEnhance.Contrast(g).enhance(1.12)
    rgb = Image.merge('RGB', (g, g, g.point(lambda v: min(255, int(v * 1.02 + 3)))))
    rgb.putalpha(a.filter(ImageFilter.GaussianBlur(1.2)))
    return rgb

BODY = {'back': 1.35, 'mid': 9.0, 'front': 9.0}   # keep this many face-heights below the chin (straight cut like a photo)
def trim_body(im, fx, fy, cy, keep):
    w, h = im.size; f = (cy - fy) * h
    y = int(min(h, cy * h + f * keep))
    return im.crop((0, 0, w, y))

SS = 2.0   # world supersampling for the collage layers
def make_sprite(i, key, ex, ey, fh):
    im = gray(Image.open(D + f'/cut/{key}.png').convert('RGBA'), key)
    fx, fy, cy = META[key]
    keep = BODY['back'] if i < BACK_N else (BODY['front'] if key == 'baitursynov' else BODY['mid'])
    im = trim_body(im, fx, fy, cy, keep)
    sc = fh * SS / ((cy - fy) * Image.open(D + f'/cut/{key}.png').height)
    nw, nh = int(im.width * sc), int(im.height * sc)
    im = im.resize((nw, nh), Image.LANCZOS)
    if sc > 1.6: im = im.filter(ImageFilter.UnsharpMask(3, 70, 2))
    if i >= BACK_N:
        g = Image.linear_gradient('L').resize(im.size).point(lambda v: int(255 * clamp((1 - v / 255) / 0.18)))
        from PIL import ImageChops
        im.putalpha(ImageChops.multiply(im.getchannel('A'), g))
    pad = int(40 * SS)
    spr = Image.new('RGBA', (nw + 2 * pad, nh + 2 * pad), (0, 0, 0, 0))
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); sh.putalpha(im.getchannel('A').point(lambda v: int(v * .55)))
    spr.alpha_composite(sh, (pad + 10, pad + 14)); spr = spr.filter(ImageFilter.GaussianBlur(9 * SS))
    spr.alpha_composite(im, (pad, pad))
    x = int(ex * SS - fx * nw) - pad; y = int(ey * SS - fy * Image.open(D + f'/cut/{key}.png').height * sc) - pad
    return spr, x, y
SPRITES = [make_sprite(i, *sl) for i, sl in enumerate(SLOTS)]
_rp = random.Random(7)
PHASE = [(_rp.uniform(0, 6.3), _rp.uniform(0, 6.3), _rp.uniform(0.55, 0.9), _rp.uniform(0.45, 0.8)) for _ in SLOTS]

def wobble(i, t):
    # each photo floats a little on its own (world px)
    p1, p2, w1, w2 = PHASE[i]
    amp = 0.0
    return amp * math.sin(t * w1 * 2 * math.pi * 0.5 + p1), amp * 0.8 * math.sin(t * w2 * 2 * math.pi * 0.5 + p2)

def layer(t, idx, bottom_shade):
    world = Image.new('RGBA', (int(W * SS), int(H * SS)), (0, 0, 0, 0))
    for i in idx:
        spr, x, y = SPRITES[i]; dx, dy = wobble(i, t)
        world.alpha_composite(spr, (int(x + dx * SS), int(y + dy * SS)))
    if bottom_shade:
        world.alpha_composite(SHADE_MASK_LAYER(world))
    return world

_shade = None
def SHADE_MASK_LAYER(world):
    global _shade
    if _shade is None:
        g = Image.linear_gradient('L').resize(world.size)
        _shade = g.point(lambda v: int(255 * clamp((v / 255 - 0.93) / 0.07) * 0.6))
    sh = Image.new('RGBA', world.size, (10, 8, 8, 255))
    from PIL import ImageChops
    sh.putalpha(ImageChops.multiply(_shade, world.getchannel('A')))
    return sh

T_WORLD = 0.35
def camera(t):
    """zoom z and world point (cx, cy) at screen centre for the FRONT layer: smooth pull-back, then a gentle
    hand-held sway and a slow drift out, like the reference (no jerks)."""
    ex, ey = 540, 1090
    k = clamp((t - T_WORLD) / 1.5)
    k = 1 - (1 - k) ** 3                     # long soft ease-out
    z0 = 3.0 + (1.0 - 3.0) * k
    cx = ex + (W / 2 - ex) * k
    cy = ey + (H / 2 - ey) * k
    s = clamp((t - T_WORLD) / 1.5)           # sway fades in with the pull-back
    z = z0 * (1.0 - 0.05 * eio((t - 1.8) / 12.0))
    cx += s * (11 * math.sin(2 * math.pi * t / 4.4) + 4 * math.sin(2 * math.pi * t / 2.3 + 1.3))
    cy += s * (9 * math.sin(2 * math.pi * t / 3.6 + 0.7) + 3 * math.sin(2 * math.pi * t / 1.9 + 2.1))
    return z, cx, cy

def layer_cam(z, cx, cy, f):
    # parallax: a layer further away moves/zooms by factor f of the front layer
    return 1 + (z - 1) * f, W / 2 + (cx - W / 2) * f, H / 2 + (cy - H / 2) * f
BACK_F = 0.55

def to_screen(x, y, z, cx, cy):
    return (x - cx) * z + W / 2, (y - cy) * z + H / 2

def view(img, src, srcscale, z, cx, cy, blur=0):
    # crop the visible part of src (src is W*srcscale wide) and scale to the screen
    x0 = (cx - W / 2 / z) * srcscale; y0 = (cy - H / 2 / z) * srcscale
    x1 = (cx + W / 2 / z) * srcscale; y1 = (cy + H / 2 / z) * srcscale
    part = src.transform((W, H), Image.EXTENT, (x0, y0, x1, y1), Image.BILINEAR)
    if blur > 0.3: part = part.filter(ImageFilter.GaussianBlur(blur))
    if part.mode == 'RGBA': img.alpha_composite(part)
    else: img.paste(part)

def bar(img, cx, cy, w, h, p, label, alpha=1.0, glitch=0.0, rnd=None):
    if p <= 0 or alpha <= 0: return
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    ww = w * ease(p)
    x0 = cx - w / 2; y0 = cy - h / 2
    if glitch > 0 and rnd is not None:
        x0 += rnd.uniform(-40, 40) * glitch
    d.rectangle((x0, y0, x0 + ww, y0 + h), fill=(52, 0, 4, int(240 * alpha)))
    if label and h > 26:
        f = F(int(h * 0.82))
        txt = label
        while f.getlength(txt) > w - 8 and f.size > 10: f = F(f.size - 2)
        tl = Image.new('RGBA', (W, H), (0, 0, 0, 0)); td = ImageDraw.Draw(tl)
        td.text((cx, cy + h * 0.02), txt, font=f, fill=(205, 28, 30, int(255 * alpha)), anchor='mm')
        m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).rectangle((x0, y0, x0 + ww, y0 + h), fill=255)
        lay.paste(tl, (0, 0), Image.composite(tl.getchannel('A'), Image.new('L', (W, H), 0), m))
    img.alpha_composite(lay)

def shadow_text(img, xy, text, font, fill, anchor='mm', alpha=255, sh=5):
    lay = Image.new('RGBA', img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    d.text((xy[0] + 2, xy[1] + 3), text, font=font, fill=(0, 0, 0, int(150 * alpha / 255)), anchor=anchor)
    lay = lay.filter(ImageFilter.GaussianBlur(sh)); d = ImageDraw.Draw(lay)
    d.text(xy, text, font=font, fill=fill + (alpha,), anchor=anchor)
    img.alpha_composite(lay)

TITLE = 'ТАРИХ ТҰЛҒАЛАРЫН'
BIG = 'ҰМЫТПАЙДЫ'
T_TYPE0, T_TYPE1, T_BIG = 3.17, 10.85, 11.67

def fit(text, maxw, size):
    while F(size).getlength(text) > maxw and size > 20: size -= 2
    return F(size)

def titles(img, t):
    if t >= T_TYPE0:
        n = len(TITLE)
        k = int(clamp((t - T_TYPE0) / (T_TYPE1 - T_TYPE0)) * (n - 1) + 1)
        f = fit(TITLE, 560, 76)
        x0 = W / 2 - f.getlength(TITLE) / 2
        shadow_text(img, (x0, 256), TITLE[:k], f, (240, 240, 240), anchor='lm')
    if t >= T_BIG:
        # tall condensed red word like the reference «ЕМЕС», letters appear one by one
        n = len(BIG)
        k = int(clamp((t - T_BIG) / 0.3) * n + 0.999)
        f = F(400)
        full_w = f.getlength(BIG)
        bb = f.getbbox(BIG, anchor='ls')
        cap = bb[3] - bb[1]
        lay = Image.new('RGBA', (int(full_w) + 40, cap + 40), (0, 0, 0, 0))
        ImageDraw.Draw(lay).text((20, 20 - bb[1]), BIG[:k], font=f, fill=RED + (255,), anchor='ls')
        tw, th = 960, 360
        lay = lay.resize((int(lay.width * tw / (full_w + 40)), int(lay.height * th / (cap + 40))), Image.LANCZOS)
        sh = Image.new('RGBA', lay.size, (0, 0, 0, 0)); sh.putalpha(lay.getchannel('A').point(lambda v: int(v * .55)))
        sh = sh.filter(ImageFilter.GaussianBlur(9))
        x, y = (W - lay.width) // 2, 485 - lay.height // 2
        img.alpha_composite(sh, (x + 3, y + 5)); img.alpha_composite(lay, (x, y))

_cards = {}
def card_img(key):
    if key not in _cards:
        im = gray(Image.open(D + f'/cut/{key}.png').convert('RGBA'), key)
        fx, fy, cy = META[key]
        im = trim_body(im, fx, fy, cy, 2.4)
        d = ImageDraw.Draw(im); lw = max(4, im.height // 90)
        a = im.getchannel('A')
        edge = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(edge).rectangle((0, im.height - lw, im.width, im.height), fill=(215, 215, 215, 255))
        edge.putalpha(Image.composite(edge.getchannel('A'), Image.new('L', im.size, 0), a))
        im.alpha_composite(edge)
        _cards[key] = im
    return _cards[key]

T_CARDS = 0.07
def intro_cards(img, t):
    # 0.07-0.35: two cut-out photos (back-row men 2 and 3) fly out from very close
    if t < T_CARDS: return
    k = clamp((t - T_CARDS) / (T_WORLD - T_CARDS))
    sc = 1 + 1.7 * (1 - k) ** 1.5
    blur = 16 * (1 - k) ** 2
    for key, ox, oy, cw0 in [('dulatov', 800, 1000, 560), ('zhansha', 360, 760, 640)]:
        card = card_img(key)
        cw = int(cw0 * sc); ch = int(cw * card.height / card.width)
        c = card.resize((cw, ch), Image.BILINEAR)
        sh = Image.new('RGBA', (cw + 80, ch + 80), (0, 0, 0, 0))
        m = c.getchannel('A').point(lambda v: int(v * .6)); shl = Image.new('RGBA', c.size, (0, 0, 0, 255)); shl.putalpha(m)
        sh.alpha_composite(shl, (40, 40)); sh = sh.filter(ImageFilter.GaussianBlur(18))
        x = int(W / 2 + (ox - W / 2) * sc - cw / 2); y = int(H / 2 + (oy - H / 2) * sc - ch / 2)
        if blur > 0.5: c = c.filter(ImageFilter.GaussianBlur(blur))
        img.alpha_composite(sh, (x - 25, y - 15)); img.alpha_composite(c, (x, y))

# ---------- end: profile header (replaces the film poster) ----------
LOGO = Image.open('/mnt/project-files/references/brand/logo_white_transparent.png').convert('RGBA')
INSTA = Image.open(D + '/assets/insta_header.png').convert('RGB')
CTA = 'Толығырақ — профиль шапкасындағы сілтемеде'
def profile_end(img, t):
    # caption + screenshot of the JAS Instagram profile (replaces the film poster)
    k0 = t - 14.33
    img.alpha_composite(Image.new('RGBA', (W, H), (10, 10, 14, 255)))
    a = ease(k0 / 0.35)
    sc = 1.0 + 0.03 * clamp(k0 / 2.4)
    cw = int(940 * sc); ch = int(cw * INSTA.height / INSTA.width)
    card = INSTA.resize((cw, ch), Image.LANCZOS).convert('RGBA')
    m = Image.new('L', (cw, ch), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, cw - 1, ch - 1), 36, fill=int(255 * a))
    card.putalpha(m)
    y = int(560 + 120 * (1 - a))
    sh = Image.new('RGBA', (cw + 120, ch + 120), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle((60, 60, cw + 60, ch + 60), 36, fill=(0, 0, 0, int(170 * a)))
    sh = sh.filter(ImageFilter.GaussianBlur(26))
    img.alpha_composite(sh, ((W - cw) // 2 - 60, y - 45)); img.alpha_composite(card, ((W - cw) // 2, y))
    f = fit(CTA, 960, 62)
    ta = int(255 * ease((k0 - 0.1) / 0.3))
    if ta > 0:
        shadow_text(img, (W / 2, 420 + int(30 * (1 - ta / 255))), CTA, f, (255, 255, 255), alpha=ta)

def bar_screen(si, z, cx, cy, t=0):
    key, ex, ey, fh = SLOTS[si]
    dx, dy = wobble(si, t); ex += dx; ey += dy
    if si < BACK_N: z, cx, cy = layer_cam(z, cx, cy, BACK_F)
    sx, sy = to_screen(ex, ey, z, cx, cy)
    return sx, sy, fh * 1.55 * z, fh * 0.31 * z

def frame(t):
    img = Image.new('RGBA', (W, H), (0, 0, 0, 255))
    if t >= 14.33:
        profile_end(img, t); return img.convert('RGB')
    if t < T_WORLD:
        zz = 2.4 - 1.0 * (t / T_WORLD)
        view(img, BG.convert('RGBA'), BGS, zz, W / 2 + 160 - 200 * t, H / 2 + 150, blur=6 * (1 - t / T_WORLD) + 2)
        intro_cards(img, t)
        return img.convert('RGB')
    z, cx, cy = camera(t)
    bz = 1 + (z - 1) * 0.3
    view(img, BG.convert('RGBA'), BGS, bz, W / 2 + (cx - W / 2) * .3, H / 2 + (cy - H / 2) * .3)
    zb, cxb, cyb = layer_cam(z, cx, cy, BACK_F)
    view(img, layer(t, range(BACK_N), False), SS, zb, cxb, cyb, blur=3 * (1 - clamp((t - T_WORLD) / 0.4)))
    fblur = 14 * (1 - clamp((t - T_WORLD) / 0.3)) ** 1.5
    view(img, layer(t, range(BACK_N, len(SLOTS)), True), SS, z, cx, cy, blur=fblur)
    # eye bars
    rnd = random.Random(int(t * 30))
    for si, ta in BARS:
        if t < ta: continue
        p = (t - ta) / 0.2
        sx, sy, bw, bh = bar_screen(si, z, cx, cy, t)
        alpha, gl = 1.0, 0.0
        if t >= T_BARS_OFF:
            kk = (t - T_BARS_OFF) / 0.45
            if kk >= 1: continue
            # break-up: bar shrinks to a random fragment and flickers away
            r2 = random.Random(si * 7 + int(t * 30))
            frac = (1 - kk) * r2.uniform(0.35, 1.0)
            sx += (1 - frac) * bw * r2.uniform(-0.5, 0.5)
            bw *= frac
            alpha = 0.0 if r2.random() < 0.25 + 0.5 * kk else 1.0
            gl = 0.3
        bar(img, sx, sy, bw, bh, p, BAR_LABEL, alpha, gl, rnd)
    titles(img, t)
    if T_FLASH <= t < T_FLASH + 0.1:
        # one bright exposure pop (reference frame 117)
        rgb = img.convert('RGB')
        rgb = ImageEnhance.Brightness(rgb).enhance(1.55)
        rgb = Image.blend(rgb, Image.new('RGB', (W, H), (235, 238, 245)), 0.25)
        return rgb
    return img.convert('RGB')

if __name__ == '__main__':
    a, b, out = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
    if out.endswith('.jpg'):
        frame(a / FPS).save(out, quality=90); sys.exit()
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
    for i in range(a, b):
        p.stdin.write(frame(i / FPS).tobytes())
    p.stdin.close(); p.wait()
