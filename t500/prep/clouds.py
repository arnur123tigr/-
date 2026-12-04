# fluffy white cloud sprites (fractal noise, soft shading) -> eng/img/cloud0..5.png
import numpy as np
from PIL import Image
from scipy.ndimage import zoom, gaussian_filter
rng=np.random.default_rng(4)
def fbm(h,w,oct=6):
    o=np.zeros((h,w))
    for k in range(oct):
        s=2**k; gh,gw=max(2,h*s//160),max(2,w*s//160)
        g=rng.random((gh+2,gw+2)); z=zoom(g,(h/gh,w/gw),order=3)[:h,:w]; o+=z/(1.7**k)
    return (o-o.min())/(o.max()-o.min())
import os; os.makedirs('../eng/img',exist_ok=True)
for v in range(6):
    H,W=560,900; y,x=np.mgrid[0:H,0:W]
    # base blob: several overlapping ellipses (cumulus bottom flatter)
    m=np.zeros((H,W))
    for i in range(9):
        cx=W*(.2+.6*rng.random()); cy=H*(.42+.18*rng.random()); rx=W*(.12+.14*rng.random()); ry=H*(.16+.16*rng.random())
        m=np.maximum(m,1-((x-cx)/rx)**2-((y-cy)/ry)**2)
    m=np.clip(m,0,1)**.6
    n=fbm(H,W)
    d=np.clip((m*1.15+ (n-.5)*.9)-.25,0,1)
    d=gaussian_filter(d,2.0); a=np.clip(d*2.2,0,1)
    # shading: light from top-left, grey-blue in the dense lower part
    sh=gaussian_filter(d,14); gy,gx=np.gradient(sh)
    lit=np.clip(.5-(gy*28+gx*14),0,1)
    base=np.array([255,255,255.]); shade=np.array([178,194,218.])
    t=(np.clip((1-lit)*.9 + (y/H-.4)*.8*a,0,1)**1.2)[...,None]
    col=base*(1-t)+shade*t
    img=np.dstack([col,a[...,None]*255]).astype(np.uint8)
    Image.fromarray(img,'RGBA').save(f'../eng/img/cloud{v}.png')
print('ok')
