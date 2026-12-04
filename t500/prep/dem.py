# Terrarium z7 tiles (AWS open data) -> equirectangular height grid -> light hillshade relief.png for the t500 map
import math, os, io, numpy as np, urllib.request, concurrent.futures as cf
from PIL import Image
import sys
Z=int(sys.argv[1]); N=2**Z; LON0,LON1,LAT0,LAT1,PPD=[float(x) for x in sys.argv[2:7]]; OUT=sys.argv[7]
T='/home/user/data/tiles'
def tx(lon): return int((lon+180)/360*N)
def ty(lat): r=math.radians(lat); return int((1-math.log(math.tan(r)+1/math.cos(r))/math.pi)/2*N)
xs=range(tx(LON0),tx(LON1)+1); ys=range(ty(LAT1),ty(LAT0)+1)
def get(xy):
    x,y=xy; p=f'{T}/{Z}_{x}_{y}.png'
    if not os.path.exists(p):
        for k in range(4):
            try: open(p,'wb').write(urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png',timeout=30).read()); break
            except Exception as e: print('retry',xy,e)
    return xy
with cf.ThreadPoolExecutor(16) as ex: list(ex.map(get,[(x,y) for x in xs for y in ys]))
mos=np.zeros((len(ys)*256,len(xs)*256),np.float32)
for j,y in enumerate(ys):
    for i,x in enumerate(xs):
        a=np.asarray(Image.open(f'{T}/{Z}_{x}_{y}.png').convert('RGB')).astype(np.float32)
        mos[j*256:(j+1)*256,i*256:(i+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
# resample to equirect
W=int((LON1-LON0)*PPD); H=int((LAT1-LAT0)*PPD)
lon=LON0+(np.arange(W)+.5)/PPD; lat=LAT1-(np.arange(H)+.5)/PPD
px=((lon+180)/360*N-xs[0])*256
r=np.radians(lat); py=((1-np.log(np.tan(r)+1/np.cos(r))/math.pi)/2*N-ys[0])*256
X,Y=np.meshgrid(px,py); x0=np.clip(X.astype(int),0,mos.shape[1]-2); y0=np.clip(Y.astype(int),0,mos.shape[0]-2); ax=X-x0; ay=Y-y0
h=(mos[y0,x0]*(1-ax)+mos[y0,x0+1]*ax)*(1-ay)+(mos[y0+1,x0]*(1-ax)+mos[y0+1,x0+1]*ax)*ay
np.save(OUT,h.astype(np.float32)); print(h.shape,h.min(),h.max())
