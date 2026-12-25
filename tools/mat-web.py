"""Maakt van de doorgerekende PNG's van mat.py en tafel.py de foto's in src/mat/, en de plaatjes voor het menu.
   gebruik: python tools/mat-web.py <map met staand.png, liggend.png, pincet.png, nylon.png, eiken-staand.png, ...>
   Wat er niet in de map staat, blijft zoals het is."""
import sys, pathlib
import numpy as np
from PIL import Image

src, out = pathlib.Path(sys.argv[1]), pathlib.Path(__file__).parent.parent / 'src' / 'mat'
out.mkdir(parents=True, exist_ok=True)
for name in ('staand', 'liggend', 'bank-staand', 'bank-liggend'):
    if not (src / f'{name}.png').exists(): continue
    a = np.asarray(Image.open(src / f'{name}.png').convert('RGB'), np.float32)
    sat = 1 - a.min(-1) / np.maximum(a.max(-1), 1)  # alleen het blauw bijkleuren, schroefjes en stof niet
    a[..., 0] *= 1 - .34 * sat; a[..., 2] *= 1 - .035 * sat
    Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(out / f'{name}.webp', quality=86, method=6)
for name in ('staal', 'pincet', 'nylon', 'schroevendraaier', 'zuignap', 'fohn', 'meter', 'plectrum', 'lijm', 'grijs-staal', 'grijs-nylon'):
    if not (src / f'{name}.png').exists(): continue
    a = Image.open(src / f'{name}.png'); a.resize((270, round(270 * a.height / a.width)), Image.LANCZOS).save(out / f'{name}.webp', quality=86, method=6)
# De andere achtergronden: zo klein als kan zonder dat je het ziet. Hout en leer zitten vol fijne lijntjes en wegen dus meer
QUALITY = {'eiken': 68, 'marmer': 82, 'snijmat': 80, 'leisteen': 66, 'leer': 66}
for name, q in QUALITY.items():
    for form, wide in (('staand', 1080), ('liggend', 2160)):
        f = src / f'{name}-{form}.png'
        if not f.exists(): continue
        a = Image.open(f).convert('RGB'); a.resize((wide, round(wide * a.height / a.width)), Image.LANCZOS).save(out / f'{name}-{form}.webp', quality=q, method=6)
# Voor het menu: een uitsnede met een paar schroefjes, 134 px van de 390
for name in ('blauw', *QUALITY):
    f = out / ('staand.webp' if name == 'blauw' else f'{name}-staand.webp')
    if not f.exists(): continue
    a = Image.open(f).convert('RGB'); k = a.width / 390; a.crop([round(v * k) for v in (252, 262, 386, 396)]).resize((240, 240), Image.LANCZOS).save(out / f'menu-{name}.webp', quality=80, method=6)
