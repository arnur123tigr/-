import sys,glob
from PIL import Image
d=sys.argv[1]; c=int(sys.argv[2]) if len(sys.argv)>2 else 7
fs=sorted(glob.glob(d+'/f_*.jpg'),key=lambda f:float(f.split('f_')[-1][:-4]));ims=[Image.open(f).resize((270,480)) for f in fs]
r=(len(ims)+c-1)//c;S=Image.new('RGB',(270*c,480*r))
for i,im in enumerate(ims):S.paste(im,((i%c)*270,(i//c)*480))
S.save(d+'/../sheet.jpg')
