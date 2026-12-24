# recht.py uit.png foto B H  x,y x,y x,y x,y  mx0 my0 mx1 my1 schaal [stap] : trekt een schuine foto recht. De vier punten zijn
# de hoeken van het toestel (B x H mm) in de foto: linksboven, rechtsboven, rechtsonder, linksonder; ze mogen ook als x,y@mmx,mmy.
# Maakt een uitsnede in millimeters met een raster, om maten op af te lezen.
import sys
import numpy as np
from PIL import Image, ImageDraw
uit, foto, B, H = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
hoek = [(0, 0), (B, 0), (B, H), (0, H)]; P, M = [], []
for q, h in zip(sys.argv[5:9], hoek):
    a, _, b = q.partition('@'); P.append([float(v) for v in a.split(',')]); M.append([float(v) for v in b.split(',')] if b else h)
a, b, c, d, k = map(float, sys.argv[9:14]); stap = float(sys.argv[14]) if len(sys.argv) > 14 else 5
A, r = [], []
for (x, y), (u, v) in zip(P, M):  # van uitsnede (pixels) naar foto (pixels)
    X, Y = (u - a) * k, (v - b) * k
    A += [[X, Y, 1, 0, 0, 0, -x * X, -x * Y], [0, 0, 0, X, Y, 1, -y * X, -y * Y]]; r += [x, y]
q = np.linalg.solve(np.array(A), np.array(r))
im = Image.open(foto).convert('RGB').transform((round((c - a) * k), round((d - b) * k)), Image.PERSPECTIVE, tuple(q), Image.BICUBIC)
o = Image.new('RGB', (im.width + 30, im.height + 16), 'white'); o.paste(im, (30, 16)); g = ImageDraw.Draw(o, 'RGBA')
n = np.arange(np.ceil(a / stap) * stap, c + .01, stap)
for v in n: x = 30 + (v - a) * k; g.line((x, 16, x, o.height), fill=(255, 40, 40, 190) if v % 10 == 0 else (255, 190, 0, 130)); g.text((x - 6, 2), f'{v:g}', fill='red')
for v in np.arange(np.ceil(b / stap) * stap, d + .01, stap): y = 16 + (v - b) * k; g.line((30, y, o.width, y), fill=(255, 40, 40, 190) if v % 10 == 0 else (255, 190, 0, 130)); g.text((2, y - 6), f'{v:g}', fill='red')
o.save(uit)
