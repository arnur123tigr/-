import sys
from PIL import Image, ImageDraw
ts = sys.argv[2:]; n = len(ts); cols = min(6, n); rows = (n + cols - 1) // cols; w, h = 270, 480
S = Image.new('RGB', (cols * w, rows * (h + 20)), 'black'); d = ImageDraw.Draw(S)
for i, t in enumerate(ts):
    im = Image.open(f'/tmp/snap/{t}.jpg').resize((w, h)); S.paste(im, ((i % cols) * w, (i // cols) * (h + 20) + 20)); d.text(((i % cols) * w + 5, (i // cols) * (h + 20) + 3), t, fill='white')
S.save(sys.argv[1], quality=88)
