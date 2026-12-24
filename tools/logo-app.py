"""Maakt van de opnamen van logo.py de iconen voor Android en de browser.

   Een Android-icoon bestaat uit twee lagen die de telefoon los van elkaar kan schuiven. De voorste
   laag is het glas met zijn schaduw en het licht eronder; samen met de mat is dat weer de hele opname."""
import sys, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
src, root = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); res = os.path.join(root, 'android/app/src/main/res')
def load(name, mode='RGB'): return np.asarray(Image.open(os.path.join(src, name)).convert(mode), np.float32) / 255
whole, mat, shape = load('alles.png'), load('mat.png'), load('vorm.png', 'RGBA')[..., 3]
soft = lambda a, r: np.asarray(Image.fromarray(np.uint8(np.clip(a, 0, 1) * 255)).filter(ImageFilter.GaussianBlur(r)), np.float32) / 255
k = len(whole) / 108

# Buiten het glas: donkerder dan de mat is schaduw, lichter is licht dat door het glas valt
diff = (whole - mat).mean(-1); near = np.clip(soft(shape, 5 * k) * 9, 0, 1)
dark = soft(np.clip(-diff - .006, 0, 1), 1.0 * k) / mat.mean(-1); lit = soft(np.clip(diff - .004, 0, 1), .3 * k) / (.86 - mat.mean(-1))
alpha = np.maximum(shape, np.clip(np.maximum(dark, lit) * near, 0, 1)); tone = np.where((lit > dark)[..., None], np.array([.52, .92, 1.]), 0.)
exact = np.clip((whole - mat * (1 - alpha[..., None])) / np.maximum(alpha, 1e-3)[..., None], 0, 1); front = np.where(shape[..., None] > .02, exact, tone)
def picture(a, size):
    # Verkleinen met de kleur maal de dekking, anders krijgt de rand een zweem
    im = Image.fromarray(np.uint8(np.round(np.clip(a, 0, 1) * 255))); return im.resize((size, size), Image.LANCZOS)
rgba = np.dstack([front * alpha[..., None], alpha])
for name, zoom in (('mdpi', 1), ('hdpi', 1.5), ('xhdpi', 2), ('xxhdpi', 3), ('xxxhdpi', 4)):
    size = round(108 * zoom); to = os.path.join(res, f'mipmap-{name}'); os.makedirs(to, exist_ok=True)
    picture(mat, size).save(os.path.join(to, 'ic_mat.webp'), quality=90, method=6)
    a = np.asarray(Image.merge('RGBA', [picture(rgba[..., i], size) for i in range(4)]), np.float32) / 255; o = a[..., 3:]
    Image.fromarray(np.uint8(np.round(np.dstack([np.clip(a[..., :3] / np.maximum(o, 1 / 255), 0, 1), o]) * 255)), 'RGBA').save(os.path.join(to, 'ic_glas.webp'), quality=93, method=6)

# Voor de browser: het deel dat je op de telefoon ziet, met ronde hoeken
n = len(whole); cut = picture(whole[n // 6:n - n // 6, n // 6:n - n // 6], 576); m = Image.new('L', (1152, 1152), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, 1151, 1151), 310, fill=255)
cut.putalpha(m.resize((576, 576), Image.LANCZOS)); cut.save(os.path.join(src, 'logo.png')); cut.resize((144, 144), Image.LANCZOS).save(os.path.join(root, 'web/logo.webp'), quality=92, method=6)
