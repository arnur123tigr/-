# «Тарих тұлғаларын ұмытпайды» — frame renderer (PIL), 1080x1920 @30fps.
# usage: python3 render.py START_FRAME END_FRAME OUT.mp4   (FONT env = ttf name)
import os, sys, json, math, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

D = os.path.dirname(os.path.abspath(__file__))
W, H, FPS = 1080, 1920, 30
FONT = D + '/fonts/' + os.environ.get('FONT', 'Oswald.ttf')
RED = (196, 22, 28); AMBER = (254, 179, 0); WHITE = (255, 255, 255); NAVY = (19, 11, 84)
CROPS = json.load(open(D + '/crops.json'))
KEYS = ['kerey', 'tauke', 'abylai', 'kenesary', 'bukeikhan', 'ryskulbekov', 'nazarbayev']
P = {k: Image.open(D + f'/assets/{k}.jpg').convert('RGB') for k in KEYS}
BG = Image.open(D + '/assets/bg.jpg').convert('RGB')
LOGO = Image.open('/mnt/project-files/references/brand/logo_white_transparent.png').convert('RGBA')

SECTIONS = [
 # key, t0, t1, name, year, year_t, caption, cap0, cap1
 ('kerey', 2.24, 12.6, 'КЕРЕЙ МЕН ЖӘНІБЕК', '1465', 4.08, 'Қазақ хандығының негізін қалады. Қазақ мемлекеттілігі осылардан басталады.', 6.48, 12.56),
 ('tauke', 12.6, 19.92, 'ТӘУКЕ ХАН', 'XVII ҒАСЫР', 13.76, 'Үш жүзді біріктіріп, ортақ заң «Жеті жарғыны» берді.', 15.68, 19.56),
 ('abylai', 19.92, 28.12, 'АБЫЛАЙ ХАН', 'XVIII ҒАСЫР', 21.04, 'Жоңғар, Ресей және Цин арасында хандықты сақтап қалды.', 22.56, 28.08),
 ('kenesary', 28.12, 38.36, 'КЕНЕСАРЫ ҚАСЫМҰЛЫ', '1837–1847', 29.79, 'Соңғы хан. Хандықты қалпына келтіру үшін соңғы ұлы соғыс.', 33.6, 38.32),
 ('bukeikhan', 38.36, 46.84, 'ӘЛИХАН БӨКЕЙХАН', '1917', 39.88, '«Алаш Орда» көшбасшысы. Жаңа заманғы тұңғыш қазақ автономиясы.', 42.03, 46.8),
 ('ryskulbekov', 46.84, 56.6, 'ҚАЙРАТ РЫСҚҰЛБЕКОВ', '1986', 48.5, 'Желтоқсанның символы. Кеңес Одағында Мәскеуге қарсы алғашқы ашық наразылық.', 50.68, 56.56),
 ('nazarbayev', 56.6, 65.84, 'НҰРСҰЛТАН НАЗАРБАЕВ', '1991', 58.19, 'Тұңғыш Президент. 16 желтоқсанда Тәуелсіздік туралы заң қабылданды.', 60.28, 65.76),
]
T_OUT, T_HEAD2, T_SLAM2, T_CTA, T_END, T_TOTAL = 65.84, 68.2, 69.56, 70.68, 73.75, 75.8

_fc = {}
def F(sz):
    if sz not in _fc: _fc[sz] = ImageFont.truetype(FONT, sz)
    return _fc[sz]

def clamp(x, a=0, b=1): return max(a, min(b, x))
def ease(x): x = clamp(x); return 1 - (1 - x) ** 3
def back(x):
    x = clamp(x); c = 1.70158
    return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2

def fit_font(text, maxw, size):
    while size > 20 and F(size).getlength(text) > maxw: size -= 2
    return F(size)

def shadow_text(img, xy, text, font, fill, anchor='mm', sh=6, alpha=255):
    lay = Image.new('RGBA', img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    d.text((xy[0] + 3, xy[1] + 4), text, font=font, fill=(0, 0, 0, int(170 * alpha / 255)), anchor=anchor)
    lay = lay.filter(ImageFilter.GaussianBlur(sh))
    d = ImageDraw.Draw(lay)
    d.text(xy, text, font=font, fill=fill + (alpha,), anchor=anchor)
    img.alpha_composite(lay)

# ---------- collage layout (like the reference: back row small, front row big) ----------
BACK = [('tauke', 40, 700, 250), ('abylai', 290, 640, 250), ('kenesary', 540, 640, 250), ('bukeikhan', 790, 700, 250)]
FRONT = [('ryskulbekov', -40, 1080, 400), ('nazarbayev', 680, 1080, 400), ('kerey', 230, 960, 620)]

def soft_card(im, w):
    h = int(w * 1.25)
    c = im.resize((w, h), Image.LANCZOS).convert('RGBA')
    m = Image.new('L', (w, h), 0); dm = ImageDraw.Draw(m)
    pad = max(6, w // 18)
    dm.rectangle((pad, pad, w - pad, h - pad), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(pad * 0.8))
    c.putalpha(m)
    return c

def build_collage(bars):
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    barlay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for key, x, y, w in BACK + FRONT:
        card = soft_card(P[key], w)
        lay.alpha_composite(card, (x, y))
        if bars:
            h = int(w * 1.25)
            for ex, ey in CROPS[key]['eyes']:
                bw = int(w * (0.42 if len(CROPS[key]['eyes']) == 1 else 0.3)); bh = max(18, int(w * 0.075))
                cx, cy = x + ex * w, y + ey * h
                d = ImageDraw.Draw(barlay)
                d.rectangle((cx - bw / 2, cy - bh / 2, cx + bw / 2, cy + bh / 2), fill=(70, 0, 4, 245))
                f = fit_font('ҰМЫТЫЛҒАН', bw - 10, int(bh * 0.9))
                d.text((cx, cy), 'ҰМЫТЫЛҒАН', font=f, fill=(230, 40, 40, 255), anchor='mm')
    # darken lower edge so it melts into the bottom
    grad = Image.new('L', (1, H));
    for yy in range(H): grad.putpixel((0, yy), int(255 * clamp((yy - 1650) / 270)))
    shade = Image.new('RGBA', (W, H), (8, 10, 14, 255)); shade.putalpha(grad.resize((W, H)))
    lay.alpha_composite(shade)
    return lay, barlay

COLL, BARS = build_collage(True)
COLL_DIM = COLL.copy(); COLL_DIM.putalpha(COLL.getchannel('A').point(lambda v: int(v * 0.28)))

def logo_watermark(img, alpha=0.30, h=150):
    w = int(LOGO.width * h / LOGO.height)
    lg = LOGO.resize((w, h), Image.LANCZOS)
    a = lg.getchannel('A').point(lambda v: int(v * alpha)); lg.putalpha(a)
    img.alpha_composite(lg, ((W - w) // 2, (H - h) // 2))

def typed(text, p):
    n = int(round(len(text) * clamp(p)))
    return text[:n]

def headline(img, t, t0, t_slam, y1=330, y2=470, show_bars=None):
    p = (t - t0) / max(0.01, (t_slam - t0) * 0.95)
    s = typed('ТАРИХ ТҰЛҒАЛАРЫН', p)
    if s: shadow_text(img, (W // 2, y1), s, fit_font('ТАРИХ ТҰЛҒАЛАРЫН', 900, 96), WHITE)
    if t >= t_slam:
        k = ease((t - t_slam) / 0.25)
        sc = 1.6 - 0.6 * k
        f = fit_font('ҰМЫТПАЙДЫ', 980, 210)
        size = int(f.size * sc)
        shadow_text(img, (W // 2, y2), 'ҰМЫТПАЙДЫ', F(size), RED, alpha=int(255 * clamp(k * 1.5)))

def collage_scene(img, t, t0, bars_until=None, zoom0=1.0, zoom1=1.06, dur=5.0):
    z = zoom0 + (zoom1 - zoom0) * clamp((t - t0) / dur)
    lay = COLL
    if bars_until is not None:
        lay = COLL.copy()
        if t < bars_until + 0.5:
            b = BARS
            if t > bars_until:
                k = ease((t - bars_until) / 0.5)
                b = BARS.copy(); b.putalpha(BARS.getchannel('A').point(lambda v: int(v * (1 - k))))
                b = b.transform(b.size, Image.AFFINE, (1, 0, 0, 0, 1, -int(120 * k * k)))
            lay.alpha_composite(b)
    if z != 1.0:
        zw, zh = int(W * z), int(H * z)
        lay = lay.resize((zw, zh), Image.BILINEAR).crop(((zw - W) // 2, (zh - H) // 2, (zw - W) // 2 + W, (zh - H) // 2 + H))
    img.alpha_composite(lay)

def wrap(text, font, maxw):
    words = text.split(); lines = []; cur = []
    for w_ in words:
        test = ' '.join(cur + [w_])
        if cur and font.getlength(test) > maxw: lines.append(cur); cur = [w_]
        else: cur.append(w_)
    if cur: lines.append(cur)
    return lines

def caption(img, t, text, c0, c1):
    if t < c0 - 0.1: return
    words = text.split()
    L = [len(w_) + 2 for w_ in words]; tot = sum(L)
    starts = []; acc = 0
    for l in L: starts.append(c0 + (c1 - c0) * acc / tot); acc += l
    f = F(62)
    lines = wrap(text, f, 800)
    lh = 84
    y0 = int(H * 0.69)
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    total_h = lh * len(lines)
    a_in = clamp((t - c0 + 0.1) / 0.25)
    d.rounded_rectangle((W // 2 - 20 - 440, y0 - 26, W // 2 - 20 + 440, y0 + total_h + 10), 22, fill=(10, 8, 30, int(200 * a_in)))
    img.alpha_composite(lay)
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    i = 0
    for li, ln in enumerate(lines):
        s = ' '.join(ln); x = W // 2 - 20 - f.getlength(s) / 2
        for w_ in ln:
            st = starts[i]; i += 1
            if t >= st - 0.05:
                k = ease((t - st + 0.05) / 0.18)
                col = AMBER if t < st + 0.45 else WHITE
                d.text((x, y0 + li * lh - 8 * (1 - k)), w_, font=f, fill=col + (int(255 * k),), anchor='la')
            x += f.getlength(w_ + ' ')
    img.alpha_composite(lay)

def portrait_card(img, key, t, t0, t1):
    a_in = ease((t - t0) / 0.45); a_out = 1 - clamp((t - (t1 - 0.3)) / 0.3)
    a = min(a_in, a_out)
    if a <= 0: return
    dur = t1 - t0
    z = 1.12 - 0.12 * ease((t - t0) / 0.6) + 0.06 * clamp((t - t0) / dur)
    cw, ch = 700, 875
    src = P[key]
    zw, zh = int(cw * z), int(ch * z)
    im = src.resize((zw, zh), Image.BILINEAR).crop(((zw - cw) // 2, (zh - ch) // 2, (zw - cw) // 2 + cw, (zh - ch) // 2 + ch))
    card = soft_card(im, cw)
    card.putalpha(card.getchannel('A').point(lambda v: int(v * a)))
    img.alpha_composite(card, ((W - cw) // 2, 400))

def section(img, t, s):
    key, t0, t1, name, year, yt, cap, c0, c1 = s
    img.alpha_composite(COLL_DIM)
    portrait_card(img, key, t, t0, t1)
    a_out = 1 - clamp((t - (t1 - 0.3)) / 0.3)
    # name typed
    nm = typed(name, (t - t0 - 0.1) / 0.5)
    if nm and a_out > 0:
        shadow_text(img, (W // 2, 225), nm, fit_font(name, 900, 84), WHITE, alpha=int(255 * a_out))
    # year slam (red, like «ЕМЕС»)
    if t >= yt and a_out > 0:
        k = ease((t - yt) / 0.25); sc = 1.5 - 0.5 * k
        f = fit_font(year, 900, 150)
        shadow_text(img, (W // 2, 335), year, F(int(f.size * sc)), RED, alpha=int(255 * clamp(k * 1.5) * a_out))
    # counter
    idx = KEYS.index(key) + 1
    if a_out > 0:
        d = ImageDraw.Draw(img)
        d.text((W // 2, 1290), f'{idx} / 7', font=F(34), fill=AMBER + (int(220 * a_out),), anchor='mm')
    if t < t1 - 0.05:
        caption(img, t, cap, c0, c1)

def cta(img, t):
    k = ease((t - T_CTA) / 0.4)
    dim = Image.new('RGBA', (W, H), (6, 6, 16, int(170 * k))); img.alpha_composite(dim)
    # bouncing arrow toward the profile header
    bob = 18 * math.sin((t - T_CTA) * 7)
    d = ImageDraw.Draw(img)
    ax, ay = W // 2, int(560 + bob)
    a = int(255 * k)
    for i in range(3):
        yy = ay + i * 70
        al = int(a * (1 - i * 0.28))
        d.line([(ax - 70, yy + 60), (ax, yy), (ax + 70, yy + 60)], fill=AMBER + (al,), width=16, joint='curve')
    lines = [('ТОЛЫҒЫРАҚ —', WHITE), ('ПРОФИЛЬ ШАПКАСЫНДАҒЫ', AMBER), ('СІЛТЕМЕДЕ', WHITE)]
    for i, (s, c) in enumerate(lines):
        kk = ease((t - T_CTA - 0.15 - i * 0.35) / 0.3)
        if kk > 0:
            shadow_text(img, (W // 2 - 20, 880 + i * 120 + int(30 * (1 - kk))), s, fit_font(s, 820, 96), c, alpha=int(255 * kk))

def endcard(img, t):
    k = ease((t - T_END) / 0.35)
    lay = Image.new('RGBA', (W, H), NAVY + (int(255 * k),)); img.alpha_composite(lay)
    if k > 0:
        h = 330; w = int(LOGO.width * h / LOGO.height)
        sc = 0.85 + 0.15 * back((t - T_END) / 0.5)
        lg = LOGO.resize((int(w * sc), int(h * sc)), Image.LANCZOS)
        lg.putalpha(lg.getchannel('A').point(lambda v: int(v * k)))
        img.alpha_composite(lg, ((W - lg.width) // 2, 700 - lg.height // 2))
        kk = ease((t - T_END - 0.4) / 0.4)
        shadow_text(img, (W // 2, 1000), 'ТАРИХ ТҰЛҒАЛАРЫН ҰМЫТПАЙДЫ', fit_font('ТАРИХ ТҰЛҒАЛАРЫН ҰМЫТПАЙДЫ', 860, 70), WHITE, alpha=int(255 * kk))
        shadow_text(img, (W // 2, 1100), 'Сілтеме — профиль шапкасында', fit_font('Сілтеме — профиль шапкасында', 820, 54), AMBER, alpha=int(255 * kk))

def frame(t):
    img = BG.copy().convert('RGBA')
    if t < SECTIONS[0][1] + 0.05:
        collage_scene(img, t, 0, bars_until=1.08, zoom0=1.0, zoom1=1.05, dur=2.3)
        headline(img, t, 0.0, 1.08)
        if t > 1.95:  # fade to section
            k = clamp((t - 1.95) / 0.3)
            img.alpha_composite(Image.new('RGBA', (W, H), (8, 10, 14, int(200 * k))))
    elif t < T_OUT:
        for s in SECTIONS:
            if s[1] <= t < s[2]:
                section(img, t, s); break
    else:
        k = ease((t - T_OUT) / 0.5)
        collage_scene(img, t, T_OUT, zoom0=1.08, zoom1=1.0, dur=4.8)
        if t < T_HEAD2:
            s = typed('ОЛАР — БІЗДІҢ ТАРИХЫМЫЗ', (t - T_OUT - 0.1) / 0.9)
            if s: shadow_text(img, (W // 2, 400), s, fit_font('ОЛАР — БІЗДІҢ ТАРИХЫМЫЗ', 900, 92), WHITE)
        else:
            headline(img, t, T_HEAD2, T_SLAM2)
        if t >= T_CTA: cta(img, t)
        if t >= T_END: endcard(img, t)
    if t < T_END:
        logo_watermark(img)
    # fade in from black at start
    if t < 0.25:
        img.alpha_composite(Image.new('RGBA', (W, H), (0, 0, 0, int(255 * (1 - t / 0.25)))))
    return img.convert('RGB')

if __name__ == '__main__':
    a, b, out = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
    if out.endswith('.jpg'):
        frame(a / FPS).save(out, quality=90); sys.exit()
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
    for i in range(a, b):
        p.stdin.write(frame(i / FPS).tobytes())
    p.stdin.close(); p.wait()
