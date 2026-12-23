"""Maakt van de doorgerekende PNG's van mat.py de foto's in src/mat/.
   gebruik: python tools/mat-web.py <map met staand.png, liggend.png, staal.png, nylon.png>"""
import sys, pathlib
import numpy as np
from PIL import Image

src, out = pathlib.Path(sys.argv[1]), pathlib.Path(__file__).parent.parent / 'src' / 'mat'
out.mkdir(parents=True, exist_ok=True)
for name in ('staand', 'liggend'):
    if not (src / f'{name}.png').exists(): continue
    a = np.asarray(Image.open(src / f'{name}.png').convert('RGB'), np.float32)
    sat = 1 - a.min(-1) / np.maximum(a.max(-1), 1)  # alleen het blauw bijkleuren, schroefjes en stof niet
    a[..., 0] *= 1 - .34 * sat; a[..., 2] *= 1 - .035 * sat
    Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(out / f'{name}.webp', quality=86, method=6)
for name in ('staal', 'nylon'):
    if not (src / f'{name}.png').exists(): continue
    a = Image.open(src / f'{name}.png'); a.resize((270, round(270 * a.height / a.width)), Image.LANCZOS).save(out / f'{name}.webp', quality=86, method=6)
