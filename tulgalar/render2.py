# Exact-structure remake of the reference (16.8 s): flying photo cards -> pull back to a
# cut-out head collage on a letter background -> red eye bars -> typed «ТАРИХ ТҰЛҒАЛАРЫН»
# -> red «ҰМЫТПАЙДЫ», bars glitch away -> profile-header end (replaces the film poster).
# usage: python3 render2.py START END out.mp4 | python3 render2.py FRAME 0 still.jpg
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

# ---------- cut-out heads ----------
# per cutout: eye centre (fx, fy) and chin fy, fractions of the cutout
META = {
 'kerey': (0.49, 0.36, 0.44), 'tauke': (0.5, 0.355, 0.45), 'kenesary': (0.5, 0.36, 0.45),
 'abylai': (0.52, 0.30, 0.42), 'ryskulbekov': (0.5, 0.45, 0.68), 'nazarbayev': (0.5, 0.29, 0.385),
 'bukeikhan': (0.49, 0.36, 0.60),
}
# slots in world px (1080x1920 frame at camera zoom 1): eye x, eye y, eye-to-chin height, z-order
SLOTS = [
 ('kerey', 200, 835, 76), ('tauke', 525, 790, 105), ('kenesary', 765, 825, 98), ('abylai', 985, 830, 108),
 ('ryskulbekov', 125, 1235, 210), ('nazarbayev', 975, 1310, 185), ('bukeikhan', 560, 1290, 330),
]
# eye bars (world coords): slot index, appear time, label
BARS = [(1, 1.35), (2, 2.6), (0, 3.4), (3, 4.0), (4, 4.6), (6, 5.0), (5, 6.4)]
T_BARS_OFF = 11.67

GAMMA = {'ryskulbekov': 1.6, 'nazarbayev': 1.15}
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

SS = 2.0   # world supersampling for the collage layer
def build_world():
    world = Image.new('RGBA', (int(W * SS), int(H * SS)), (0, 0, 0, 0))
    placed = []
    for key, ex, ey, fh in SLOTS:
        im = gray(Image.open(D + f'/cut/{key}.png').convert('RGBA'), key)
        fx, fy, cy = META[key]
        src_fh = (cy - fy) * im.height
        sc = fh * SS / src_fh
        nw, nh = int(im.width * sc), int(im.height * sc)
        im = im.resize((nw, nh), Image.LANCZOS)
        x = int(ex * SS - fx * nw); y = int(ey * SS - fy * nh)
        # soft shadow
        sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); sh.putalpha(im.getchannel('A').point(lambda v: int(v * .55)))
        sh = sh.filter(ImageFilter.GaussianBlur(18 * SS / 2))
        world.alpha_composite(sh, (x + 10, y + 14))
        world.alpha_composite(im, (x, y))
        placed.append((key, ex, ey, fh))
    # fade the very bottom a little
    g = Image.linear_gradient('L').resize((world.width, world.height))
    shade = Image.new('RGBA', world.size, (10, 8, 8, 255))
    m = g.point(lambda v: int(255 * clamp((v / 255 - 0.93) / 0.07) * 0.6))
    shade.putalpha(m)
    world.alpha_composite(shade)
    return world
WORLD = build_world()

def camera(t):
    """returns zoom z and world point (cx, cy) shown at screen centre."""
    # pull-back from the front face (0.33 -> 1.05), then slow push + drift
    ex, ey = 555, 1300
    if t < 1.05:
        k = eio((t - 0.33) / 0.72)
        z = 3.4 + (1.0 - 3.4) * k
        cx = ex + (W / 2 - ex) * k
        cy = ey + (H / 2 - ey) * k
    else:
        k = clamp((t - 1.05) / 13.3)
        z = 1.0 + 0.045 * eio(k)
        cx = W / 2 + 14 * math.sin(k * 2.2)
        cy = H / 2 + 26 * k
    return z, cx, cy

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
        s = TITLE[:k]
        f = fit(TITLE, 640, 84)
        x0 = W / 2 - f.getlength(TITLE) / 2
        shadow_text(img, (x0, 250), s, f, (240, 240, 240), anchor='lm')
    if t >= T_BIG:
        k = int(clamp((t - T_BIG) / 0.33) * len(BIG) + 0.999)
        f = fit(BIG, 900, 250)
        x0 = W / 2 - f.getlength(BIG) / 2
        shadow_text(img, (x0, 440), BIG[:k], f, RED, anchor='lm', sh=8)

def intro_cards(img, t):
    # 0.05-0.36: two rectangular photo cards rush toward the camera (like the ref)
    for i, (key, ox, oy) in enumerate([('kenesary', 300, 760), ('nazarbayev', 820, 980)]):
        k = (t - 0.04 - i * 0.03) / 0.32
        if k < 0 or k > 1.05: continue
        sc = 0.9 + 2.6 * k ** 1.6
        src = Image.open(D + f'/cut/{key}.png').convert('RGBA')
        card = Image.new('RGB', src.size, (64, 60, 58)); card.paste(src, (0, 0), src)
        card = ImageOps.grayscale(card).convert('RGB')
        cw = int(520 * sc); ch = int(cw * card.height / card.width)
        card = card.resize((cw, ch), Image.BILINEAR)
        bd = ImageDraw.Draw(card); bd.rectangle((0, 0, cw - 1, ch - 1), outline=(200, 200, 200), width=max(2, int(4 * sc)))
        x = int(W / 2 + (ox - W / 2) * sc - cw / 2); y = int(H / 2 + (oy - H / 2) * sc - ch / 2)
        c = card.convert('RGBA')
        a = int(255 * clamp(k * 5) * (1 - clamp((k - 0.85) / 0.2)))
        c.putalpha(a)
        if k > 0.6: c = c.filter(ImageFilter.GaussianBlur(6 * (k - 0.6)))
        img.alpha_composite(c, (x, y))

# ---------- end: profile header (replaces the film poster) ----------
LOGO = Image.open('/mnt/project-files/references/brand/logo_white_transparent.png').convert('RGBA')
def profile_end(img, t):
    k0 = t - 14.33
    lay = Image.new('RGBA', (W, H), (12, 12, 20, 255)); img.alpha_composite(lay)
    # header slides down from the top like a profile being scrolled into view
    slide = ease(k0 / 0.45)
    oy = int(-700 * (1 - slide)) + int(10 * math.sin(k0 * 2))
    hd = Image.new('RGBA', (W, 900), (0, 0, 0, 0)); d = ImageDraw.Draw(hd)
    d.rounded_rectangle((60, 40, W - 60, 860), 44, fill=(24, 22, 40, 255), outline=(60, 56, 90, 255), width=3)
    # avatar
    av = Image.new('RGBA', (260, 260), (0, 0, 0, 0)); ad = ImageDraw.Draw(av)
    ad.ellipse((0, 0, 259, 259), fill=(19, 11, 84, 255), outline=(254, 179, 0, 255), width=8)
    lg = LOGO.resize((170, int(170 * LOGO.height / LOGO.width)), Image.LANCZOS)
    av.alpha_composite(lg, ((260 - lg.width) // 2, (260 - lg.height) // 2))
    hd.alpha_composite(av, (110, 110))
    d.text((420, 235), 'JAS EDUCATION', font=F(70), fill=(255, 255, 255, 255), anchor='lm')
    for i, (n, l) in enumerate([('★', 'тарих'), ('★', 'ҰБТ'), ('★', 'білім')]):
        pass
    # link pill (the target)
    pulse = 1 + 0.06 * max(0, math.sin((k0 - 0.7) * 9)) if k0 > 0.7 else 1
    pw, ph = int(700 * pulse), int(110 * pulse)
    px, py = W // 2 - pw // 2, 470 - ph // 2
    d.rounded_rectangle((px, py, px + pw, py + ph), ph // 2, fill=(254, 179, 0, 255))
    d.text((W // 2, 470), 'СІЛТЕМЕ', font=F(int(60 * pulse)), fill=(19, 11, 84, 255), anchor='mm')
    d.text((W // 2, 640), 'Толығырақ — профиль шапкасындағы сілтемеде', font=fit('Толығырақ — профиль шапкасындағы сілтемеде', 860, 46), fill=(255, 255, 255, 255), anchor='mm')
    img.alpha_composite(hd, (0, 360 + oy))
    # tapping finger/ring on the link
    if k0 > 0.75:
        kk = (k0 - 0.75) % 0.9 / 0.9
        r = int(40 + 120 * kk)
        rl = Image.new('RGBA', (W, H), (0, 0, 0, 0)); rd = ImageDraw.Draw(rl)
        cx, cy = W // 2 + 265, 360 + oy + 470
        rd.ellipse((cx - r, cy - r, cx + r, cy + r), outline=(255, 255, 255, int(220 * (1 - kk))), width=8)
        rd.ellipse((cx - 30, cy - 30, cx + 30, cy + 30), fill=(255, 255, 255, 200))
        img.alpha_composite(rl)
    # arrow pointing up toward the header from below
    a = int(255 * ease((k0 - 0.3) / 0.3))
    if a > 0:
        d2 = ImageDraw.Draw(img)
        bob = int(16 * math.sin(k0 * 8))
        for i in range(3):
            y = 1360 + i * 70 + bob
            d2.line([(W / 2 - 70, y + 60), (W / 2, y), (W / 2 + 70, y + 60)], fill=(254, 179, 0, int(a * (1 - i * .3))), width=16)

def frame(t):
    img = Image.new('RGBA', (W, H), (0, 0, 0, 255))
    if t >= 14.33:
        profile_end(img, t); return img.convert('RGB')
    z, cx, cy = camera(t)
    if t < 0.33:
        # fast fly through the letter background with photo cards
        zz = 2.6 - 1.2 * (t / 0.33)
        view(img, BG.convert('RGBA'), BGS, zz, W / 2 + 120, H / 2 + 200, blur=8 * (1 - t / 0.33) + 2)
        intro_cards(img, t)
        if t < 0.08:
            img.alpha_composite(Image.new('RGBA', (W, H), (0, 0, 0, int(255 * (1 - t / 0.08)))))
        return img.convert('RGB')
    bz = 1 + (z - 1) * 0.35
    view(img, BG.convert('RGBA'), BGS, bz, W / 2 + (cx - W / 2) * .35, H / 2 + (cy - H / 2) * .35)
    blur = 0
    if t < 0.75: blur = 9 * (1 - clamp((t - 0.33) / 0.42))
    view(img, WORLD, SS, z, cx, cy, blur=blur)
    # eye bars
    rnd = random.Random(int(t * 30))
    for si, ta in BARS:
        key, ex, ey, fh = SLOTS[si]
        if t < ta: continue
        p = (t - ta) / 0.18
        alpha = 1.0; gl = 0
        if t >= T_BARS_OFF:
            kk = (t - T_BARS_OFF) / 0.4
            if kk >= 1: continue
            alpha = 1 - kk if rnd.random() > 0.35 else 0.0
            gl = 1
        bw = fh * (2.05 if key != 'kerey' else 4.6); bh = fh * 0.32
        sx, sy = to_screen(ex, ey, z, cx, cy)
        bar(img, sx, sy, bw * z, bh * z, p, 'ҰМЫТЫЛҒАН', alpha, gl, rnd)
    titles(img, t)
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
