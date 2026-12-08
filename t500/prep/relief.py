# height grid -> base.jpg: warm sand land colour with soft light relief (palette of the series)
import numpy as np
from PIL import Image, ImageFilter
import sys
h=np.load(sys.argv[1]); h=np.maximum(h,0); PPD=int(sys.argv[2]); OUT=sys.argv[3]
from scipy.ndimage import gaussian_filter
hs_src=gaussian_filter(h,1.2 if PPD>20 else .6)
cell=111000/PPD
gy,gx=np.gradient(hs_src,cell); gx=gx/np.cos(np.radians(47.5))*1.0
ex=6.0 if PPD>20 else 2.2; nx,ny,nz=-gx*ex,gy*ex,np.ones_like(gx)
n=np.sqrt(nx*nx+ny*ny+nz*nz); az,alt=np.radians(315),np.radians(42)
L=np.array([np.cos(alt)*np.sin(az), np.cos(alt)*np.cos(az), np.sin(alt)])
hs=(nx*L[0]+ny*L[1]+nz*L[2])/n           # 1 = flat-ish lit
flat=np.sin(alt); d=hs-flat                # >0 lit slope, <0 shadow
def c(x): return np.array([int(x[1:3],16),int(x[3:5],16),int(x[5:7],16)],np.float32)
A,B,M,S=c('#F4ECDD'),c('#EDE3CF'),c('#D9C9A8'),c('#F7F2E8')
t1=np.clip(h/600,0,1)[...,None]; t2=np.clip((h-700)/1600,0,1)[...,None]; t3=np.clip((h-4200)/1200,0,1)[...,None]
col=A*(1-t1)+B*t1; col=col*(1-t2)+M*t2; col=col*(1-t3*.6)+S*(t3*.6)
k=np.clip(h/400,0,1)[...,None]*0.55+0.12
col=col*(1+np.clip(d,-1,1)[...,None]*k*0.9)
col=col+np.clip(d,0,1)[...,None]*k*25
img=Image.fromarray(np.clip(col,0,255).astype(np.uint8))
img.save(OUT,quality=90); print(img.size)
