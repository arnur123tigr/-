# Prepare B&W portrait crops and the dark "letters" background.
import json, random, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps, ImageEnhance
D = os.path.dirname(os.path.abspath(__file__))
S = D + '/src/'; O = D + '/assets/'; os.makedirs(O, exist_ok=True)

# crop boxes (x0,y0,x1,y1) in source px, eyes at ~0.38 of crop height
CROPS = json.load(open(D + '/crops.json'))

def portrait(key):
    c = CROPS[key]
    im = Image.open(S + c['file']).convert('RGB')
    box = c['box']
    # pad if box leaves image
    W, H = im.size
    canvas = Image.new('RGB', (box[2]-box[0], box[3]-box[1]), (40, 40, 40))
    canvas.paste(im, (-box[0], -box[1]))
    g = ImageOps.grayscale(canvas)
    g = ImageOps.autocontrast(g, cutoff=1)
    g = ImageEnhance.Contrast(g).enhance(c.get('contrast', 1.1))
    gm = c.get('gamma', 1.0)
    if gm != 1.0: g = g.point(lambda v: int(255*((v/255)**gm)))
    g = g.resize((800, 1000), Image.LANCZOS)
    vm = Image.new('L', (800, 1000), 0); ImageDraw.Draw(vm).ellipse((20, 0, 780, 1000), fill=255)
    vm = vm.filter(ImageFilter.GaussianBlur(170))
    dark = g.point(lambda v: int(v * c.get('edge', 0.35)))
    g = Image.composite(g, dark, vm)
    # subtle warm-cold tint like the ref (cool shadows)
    rgb = Image.merge('RGB', (g.point(lambda v: int(v*0.98)), g, g.point(lambda v: min(255, int(v*1.03)))))
    rgb.save(O + key + '.jpg', quality=92)

def background():
    W, H = 1080, 1920
    bg = Image.new('RGB', (W, H))
    px = bg.load()
    d = ImageDraw.Draw(bg)
    for y in range(H):
        t = y / H
        r = int(28 + 20*t); g = int(34 + 14*t); b = int(46 + 4*t)
        d.line([(0, y), (W, y)], fill=(r, g, b))
    # faint handwriting
    lay = Image.new('L', (W, H), 0); ld = ImageDraw.Draw(lay)
    f = ImageFont.truetype(D + '/fonts/MarckScript.ttf', 46)
    random.seed(3)
    words = 'дала тарих ел жер аманат ата бабалар ерлік жол хат өмір халық ұрпақ азаттық намыс бірлік тәуелсіз'.split()
    y = 40
    while y < H:
        x = random.randint(-80, 20)
        line = ' '.join(random.choice(words) for _ in range(9))
        ld.text((x, y), line, font=f, fill=random.randint(40, 70))
        y += random.randint(58, 72)
    lay = lay.rotate(-6, resample=Image.BICUBIC).filter(ImageFilter.GaussianBlur(0.8))
    ink = Image.new('RGB', (W, H), (120, 132, 150))
    bg = Image.composite(ink, bg, lay.point(lambda v: int(v*0.55)))
    # noise + vignette
    noise = Image.effect_noise((W, H), 18).convert('RGB')
    bg = Image.blend(bg, noise, 0.06)
    vig = Image.new('L', (W, H), 0); vd = ImageDraw.Draw(vig)
    vd.ellipse((-300, -200, W+300, H+200), fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(220))
    bg = Image.composite(bg, Image.new('RGB', (W, H), (8, 10, 14)), vig)
    bg.save(O + 'bg.jpg', quality=92)

if __name__ == '__main__':
    background()
    for k in CROPS:
        if os.path.exists(S + CROPS[k]['file']):
            portrait(k)
    print('ok')
