"""Rekent de reparatiemat en het gereedschap van Graadje door met Blender (Cycles).

   pip install bpy pillow numpy          (Python 3.13)
   export MATFONT=/pad/naar/een/vet/lettertype.ttf
   python tools/mat.py staand  /tmp/mat/staand.png  3   56
   python tools/mat.py liggend /tmp/mat/liggend.png 1.6 56
   python tools/mat.py staal   /tmp/mat/staal.png   3   64
   python tools/mat.py pincet  /tmp/mat/pincet.png  3   64
   python tools/mat.py nylon   /tmp/mat/nylon.png   3   64
   python tools/mat.py grijs-staal /tmp/mat/grijs-staal.png 3 64   (ook grijs-nylon: voor de andere achtergronden, zonder blauwe weerschijn)
   python tools/mat-web.py /tmp/mat      (maakt er de foto's in src/mat/ van)

   staal is de metalen spatel die er tot versie 2.7 lag; de foto staat nog in src/mat/, maar de app gebruikt hem niet.
   De laatste twee getallen zijn de schaal en het aantal lichtstralen per pixel.
   Maten in px op een scherm van 390 breed; 10 px = 1 eenheid in Blender.
   src/mat.js rekent op de ankers en de steek van de staande mat."""
import sys, math, os
import numpy as np, bpy
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from blender_kit import U, sc, mesh, quads, pos, node_mat, screw_mesh, shoot
FONT = os.environ.get('MATFONT', '')
kind, out, scale, samples = sys.argv[1], os.path.abspath(sys.argv[2]), float(sys.argv[3]), int(sys.argv[4])
grey = kind.startswith('grijs-'); kind = kind.removeprefix('grijs-')
rng = np.random.default_rng(7)

# ---------- Hoogtekaart ----------
class Field:
    def __init__(s, W, H, res): s.W, s.H, s.res = W, H, res; s.nx, s.ny = int(W * res) + 1, int(H * res) + 1; s.x = np.linspace(0, W, s.nx); s.y = np.linspace(0, H, s.ny); s.h = np.zeros((s.ny, s.nx), np.float32); s.words = []
    def cut(s, x0, y0, x1, y1, r, depth, soft=2.2, skew=0., curve=None, tab=None):
        """Vakje met afgeronde hoeken; curve(x, y) verschuift het vlak in y."""
        pad = soft + 3 + (16 if tab else 0) + abs(skew) * (y1 - y0) / 2 + (30 if curve else 0)
        i0, i1 = np.searchsorted(s.x, [x0 - pad, x1 + pad]); j0, j1 = np.searchsorted(s.y, [y0 - pad, y1 + pad])
        X, Y = np.meshgrid(s.x[i0:i1], s.y[j0:j1]); 
        if X.size == 0: return
        if curve: Y = Y - curve(X, Y)
        cx, cy, hw, hh = (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2; r = min(r, hw, hh)
        px, py = X - cx, Y - cy; px = px + skew * py
        qx, qy = np.abs(px) - hw + r, np.abs(py) - hh + r
        d = (np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r) / math.sqrt(1 + skew * skew)
        if tab: d = np.minimum(d, np.hypot(X - tab[0], Y - tab[1]) - tab[2])
        t = np.clip(0.5 - d / (2 * soft), 0, 1); s.h[j0:j1, i0:i1] -= depth * t * t * t * (t * (t * 6 - 15) + 10)
    def say(s, text, x, y, size, turn=0): s.words.append((text, x, y, size, turn))
    def finish(s):
        k = 3; im = Image.new('L', (int(s.W * k), int(s.H * k)), 0)
        for text, x, y, size, turn in s.words:
            f = ImageFont.truetype(FONT, int(size * k)); b = f.getbbox(text); t = Image.new('L', (b[2] + 20, b[3] + 20), 0); ImageDraw.Draw(t).text((10, 10), text, font=f, fill=255); t = t.rotate(-turn, expand=True, resample=Image.BICUBIC); im.paste(255, (int(x * k - t.width / 2), int(y * k - t.height / 2)), t)
        im = np.asarray(im.filter(ImageFilter.GaussianBlur(k * 0.34)).resize((s.nx, s.ny), Image.BICUBIC), np.float32) / 255; s.h += im * 1.5
        # Siliconen is nooit helemaal vlak: een heel lichte golving
        def wave(cell, amp):
            g = rng.normal(size=(int(s.H / cell) + 3, int(s.W / cell) + 3)).astype(np.float32); return np.asarray(Image.fromarray(g).resize((s.nx, s.ny), Image.BICUBIC)) * amp
        s.h += wave(95, 0.34) + wave(38, 0.07)

def portrait():
    """390 breed; bovenste en onderste strook met uitloop. Zie mat.js voor ankers en herhaling."""
    W, T0, F0, P = 390, 176, 936, 15; H = F0 + 150; f = Field(W, H, 2.6 if scale > 1.5 else 1.5)
    bend = lambda x, y: 11 * (lambda t: t * t * (3 - 2 * t))(np.clip((x - 150) / 74, 0, 1)) * np.clip((y - 40) / 60, 0, 1) * (1 - np.clip((y - T0 - 24) / 120, 0, 1))
    # Vakjes boven
    for a, b in [(-30, 118), (126, 252), (260, 420)]: f.cut(a, -30, b, 66, 8, 20, curve=bend)
    for a, b in [(-30, 205), (213, 420)]: f.cut(a, 75, b, T0 - 10, 9, 22, curve=bend)
    for i in range(14): f.cut(36 + i * 25 - 2.7, T0 - 2.7, 36 + i * 25 + 2.7, T0 + 2.7, 3, 16, 0.9, curve=bend)
    # Werkvlak en ribbels
    f.cut(22, T0 + 11, 387, F0 - 6, 10, 9, 2.6, curve=bend)
    f.cut(-14, T0 + 4, 16.5, F0 - 4, 6, 2.2, 1.6)
    for j in range(int((F0 - T0 - 34) / P)): f.cut(-12, T0 + 16 + j * P, 13.6, T0 + 25.6 + j * P, 5, 4.6, 1.5)
    # Dun kader om de telefoon, en eentje eronder
    for g in (0, 1.9): f.cut(56 + g, T0 + 58 + g, 332 - g, F0 - 58 - g, 6 - g, 1.3 if g == 0 else -1.3, 1.0)
    for g in (0, 1.9): f.cut(96 + g, T0 + 118 + g, 292 - g, F0 - 118 - g, 6 - g, 1.3 if g == 0 else -1.3, 1.0)
    # Schroevenraster: 3 kolommen, zelfde steek als de ribbels
    rows, gx, gy = 40, 341.5, T0 + 46
    for i in range(3):
        for j in range(rows): f.cut(gx + i * P, gy + j * P, gx + i * P + 12, gy + j * P + 12, 2.6, 4.4, 1.25)
    # Liniaal
    y = F0 - 30
    for i in range(62): f.cut(34 + i * 4.9 - .5, y, 34 + i * 4.9 + .5, y + (11 if i % 10 == 0 else 8.4 if i % 5 == 0 else 5.6), .3, 1.5, .75)
    for i in range(1, 7): f.say(str(i), 34 + i * 49, y - 6.5, 8)
    f.say('GRAADJE  450 × 300 mm', 194, F0 - 74, 11)
    # Vakjes onder, met schuine tussenschotten
    for a, b in [(-60, 116), (128, 252), (264, 460)]: f.cut(a, F0 + 7, b, F0 + 118, 9, 21, skew=.24)
    c = lambda i, j: (gx + i * P + 6, gy + j * P + 6, -9 - 4.4)
    screws = [(c(i, j), k) for k, (i, j) in enumerate([(2, 1), (1, 1), (0, 1), (2, 3), (1, 3), (2, 6), (1, 6), (0, 6), (2, 9), (2, 10), (1, 10), (2, 37), (1, 37), (2, 35), (0, 38), (2, 39), (1, 39)])]
    loose = [((286, 128, -21), 20), ((304, 146, -21), 75), ((322, 120, -21), 130), ((348, 141, -21), 200), ((262, 143, -21), 260), ((60, F0 + 60, -20), 30), ((82, F0 + 82, -20), 110), ((330, F0 + 52, -20), 200)]
    return f, screws, loose

def landscape():
    W, H = 1440, 900; f = Field(W, H, 1.7 if scale > 1.2 else 1.0); T0, F0 = 118, 878
    bend = lambda x, y: 22 * (lambda t: t * t * (3 - 2 * t))(np.clip((x - 470) / 110, 0, 1)) * np.clip((y - 30) / 60, 0, 1) * (1 - np.clip((y - T0 - 24) / 160, 0, 1))
    P = 17
    # Ribbels helemaal links
    f.cut(-30, 14, 40, H - 14, 8, 3, 2)
    for j in range(50): f.cut(6, 24 + j * P, 35, 24 + j * P + 11, 6, 5, 1.7)
    # Bovenrij: open vak, twee vakken met een deksel, gereedschapsbak
    f.cut(58, 12, 150, T0 - 14, 8, 24)
    for a, t in ((158, 'onderdelen A'), (262, 'onderdelen B')):
        f.cut(a, 6, a + 97, T0 - 13, 6, -7, 1.8, tab=(a + 48, T0 - 18, 15)); f.say(t, a + 48, 56, 11)
    f.cut(368, 12, 566, T0 - 14, 10, 24, curve=bend); f.say('gereedschap', 462, 66, 17)
    f.cut(576, 12, 868, T0 - 14, 10, 24, curve=bend)
    for i in range(11): f.cut(600 + i * 25 - 3, T0 + 1 - 3, 600 + i * 25 + 3, T0 + 1 + 3, 3, 17, 1, curve=bend)
    # Werkvlak
    f.cut(56, T0 + 13, 868, F0, 11, 10, 2.8, curve=bend)
    for m in (0, 46):
        for g in (0, 2.2): f.cut(296 + m + g, 176 + m + g, 654 - m - g, 806 - m - g, 7 - g, 1.4 if g == 0 else -1.4, 1.1)
    nx, ny, gx, gy = 8, 19, 712, 196
    for i in range(nx):
        for j in range(ny): f.cut(gx + i * P, gy + j * P, gx + i * P + 13.6, gy + j * P + 13.6, 3, 4.6, 1.4)
    for i in (3, 4):
        for j in (-1, ny): f.cut(gx + i * P, gy + j * P, gx + i * P + 13.6, gy + j * P + 13.6, 3, 4.6, 1.4)
    f.say('schroefposities', gx + 4 * P, gy + (ny + 2) * P, 14); f.say('450 × 300 mm', gx + 4 * P, 700, 13); f.say('GRAADJE', gx + 4 * P, 732, 26)
    for i in range(150): f.cut(74 + i * 5.2 - .5, F0 - 28, 74 + i * 5.2 + .5, F0 - 28 + (13 if i % 10 == 0 else 10 if i % 5 == 0 else 6.6), .3, 1.6, .8)
    for i in range(1, 15): f.say(str(i), 74 + i * 52, F0 - 36, 9)
    # Rechts: ronde houder en schuine vakjes
    f.cut(884, 14, 996, 126, 60, 22); f.cut(904, 34, 976, 106, 40, -13); f.cut(914, 44, 966, 96, 30, 8)
    y = 138
    for i, (d, hh) in enumerate([(22, 150), (12, 84), (22, 150), (12, 84), (22, 240)]):
        f.cut(882, y, 998, y + hh, 9, d); f.say('magneet' if d == 12 else 'onderdelen', 940, y + hh / 2, 14, 7); y += hh + 9
    for a, b, d in ((1012, 1428, 14),):
        for j in range(4): f.cut(a, 14 + j * 220, b, 14 + j * 220 + 210, 12, 20)
    c = lambda i, j: (gx + i * P + 6.8, gy + j * P + 6.8, -14.6)
    screws = [(c(i, j), 5 * i + j) for j in (1, 3, 6, 8) for i in range(4)] + [(c(i, 11), i) for i in (5, 6)]
    loose = [((78 + 11 * k % 60, 32 + 23 * k % 62, -23), 47 * k) for k in range(7)] + [((900 + 29 * k % 78, 176 + 37 * k % 90, -21), 61 * k) for k in range(8)]
    return f, screws, loose

def loft(stations, n=64):
    """stations: (y, halve breedte, halve dikte, macht, z-midden) -> doorsneden langs y"""
    a = np.linspace(0, 2 * np.pi, n, endpoint=False); v = []
    for y, w, t, e, zc in stations: c, s = np.cos(a), np.sin(a); v.append(np.stack([w * np.sign(c) * np.abs(c) ** (2 / e), np.full(n, y), zc + t * np.sign(s) * np.abs(s) ** (2 / e)], -1))
    return np.array(v)
def lerp_stations(keys, step):
    keys = np.array(keys, float); y = np.arange(keys[0, 0], keys[-1, 0], step); from_ = [np.interp(y, keys[:, 0], keys[:, k]) for k in range(1, keys.shape[1])]
    ker = np.hanning(9); ker /= ker.sum(); sm = [np.convolve(np.pad(q, 4, 'edge'), ker, 'valid') for q in from_]; return np.stack([y, *sm], -1)

def steel():
    L = 380; h = L / 2; keys = [(-h, 10.4, .8, 3.4, 2), (-h + 14, 10.4, .8, 3.4, 2), (-h + 62, 10.6, 1.0, 3.4, 2.4), (-h + 72, 8.6, 1.5, 3, 3.4), (-h + 86, 4.2, 3.2, 2.2, 5), (-h + 92, 4.4, 4.4, 2, 5.6), (0, 5.2, 5.2, 2, 5.8), (h - 92, 4.4, 4.4, 2, 5.6), (h - 86, 4.2, 3.2, 2.2, 5), (h - 72, 7.6, 1.5, 3, 3.4), (h - 60, 8.4, 1.0, 3.2, 2.4), (h - 18, 8.2, .8, 3.2, 2), (h, 8.2, .8, 3.2, 2)]
    st = lerp_stations(keys, .5)
    for k, y in enumerate(st[:, 0]):  # ronde punten aan de bladen
        for end, R, w in ((y + h, 10.4, 10.4), (h - y, 8.2, 8.2)):
            if end < R: st[k, 1] = max(.3, w * math.sqrt(max(0, 1 - ((R - end) / R) ** 2))); st[k, 2] = .45 + .35 * min(1, end / 4); st[k, 3] = 3
    v = loft(st, 160); a = np.linspace(0, 2 * np.pi, 160, endpoint=False)
    for k, y in enumerate(st[:, 0]):  # kartels in drie groepen, met ringen ertussen
        u = abs(y); band = (u < 36) or (46 < u < 84)
        if band: d = .42 * np.maximum(np.abs(np.sin(8 * a + y * .62)), np.abs(np.sin(8 * a - y * .62))) ** 3; f = 1 + (d - .1) / 5
        elif 36 <= u <= 46: f = np.full(160, 1 - .13 * abs(math.sin((u - 36) * math.pi / 5)))
        else: continue
        c = np.array([0, y, st[k, 4]]); v[k] = c + (v[k] - c) * np.stack([f, np.ones(160), f], -1)
    return v
def nylon():
    L = 330; h = L / 2; keys = [(-h, 6.6, .5, 5, 1.2), (-h + 3, 7.0, .9, 6, 1.4), (-h + 34, 7.2, 4.6, 7, 4.6), (-h + 60, 7.3, 5.4, 7, 5.4), (h - 120, 7.2, 5.4, 7, 5.4), (h - 60, 6.0, 5.0, 5, 5.2), (h - 20, 3.0, 2.9, 3, 4.2), (h - 4, 1.2, 1.2, 2, 3.4), (h, .4, .4, 2, 3.2)]
    st = lerp_stations(keys, .8); v = loft(st, 96)
    # Haakje aan de platte kant
    for k, y in enumerate(st[:, 0]):
        g = math.exp(-((y + h - 44) / 3.2) ** 2); v[k][:, 0] = np.where(v[k][:, 0] > 0, v[k][:, 0] * (1 - .42 * g), v[k][:, 0])
    return v

def tweezers():
    """Pincet op zijn kant, met de punten boven: twee armen die onderaan aan elkaar zitten. Eén lijst doorsneden per arm."""
    h = 190; arms = []  # y, afstand tot het midden, halve dikte, halve breedte van het blad (dat staat rechtop)
    keys = np.array([(-h, 2.6, .7, 1.2), (-h + 26, 4.6, 1.5, 2.6), (-h + 80, 10.2, 2.3, 7.), (-h + 140, 14.2, 2.7, 10.5), (-h + 200, 14.6, 2.7, 11.), (-h + 270, 11., 2.6, 10.), (-h + 330, 5.4, 2.5, 8.5), (h - 26, 2.7, 2.6, 8.), (h - 6, 2.3, 2.5, 7.6), (h, 2., 1.6, 6.6)])
    st = lerp_stations(keys, .4); ker = np.hanning(101); ker /= ker.sum(); st[:, 1:4] = np.stack([np.convolve(np.pad(q, 50, 'reflect', reflect_type='odd'), ker, 'valid') for q in st[:, 1:4].T], -1)  # verend staal knikt niet
    a = np.linspace(0, 2 * np.pi, 96, endpoint=False); c, s = np.cos(a), np.sin(a); e = 2 / 6
    for side in (-1, 1):
        v = []
        for y, off, t, b in st[:, :4]:
            x = t * np.sign(c) * np.abs(c) ** e
            if -h + 128 < y < -h + 212: x = np.where(c * side > 0, x * (1 - .34 * max(0, math.sin((y + h - 128) * 2 * math.pi / 6)) ** 2), x)  # ribbels waar je knijpt
            v.append(np.stack([side * off + x, np.full(96, y), 11.4 + b * np.sign(s) * np.abs(s) ** e], -1))
        arms.append(np.array(v))
    return arms

BLUE = (.0095, .318, .735)
blue = node_mat('siliconen', BLUE, .46, sss=.22, noise=(.55, .40, .56), bump=(9., .10), spec=.42)
black = node_mat('zwart', (.018, .019, .021), .34, metal=.55, bump=(6, .05)); silver = node_mat('zilver', (.66, .67, .69), .24, metal=1.)
nyl = node_mat('nylon', (.017, .018, .020), .42, noise=(1.4, .34, .52), bump=(3., .12, (1, .12, 1)), spec=.5); chrome = node_mat('rvs', (.74, .75, .77), .17, metal=1., noise=(1.2, .12, .27, (6, .4, 6)))

if kind in ('staand', 'liggend'):
    f, screws, loose = portrait() if kind == 'staand' else landscape(); f.finish(); W, H = f.W, f.H
    X, Y = np.meshgrid(f.x, f.y); mesh('mat', np.stack([X * U, (H - Y) * U, f.h * U], -1).reshape(-1, 3), quads(f.ny, f.nx)[:, ::1], blue)
    import mathutils
    v, q = screw_mesh(black, True); sb = bpy.data.meshes
    proto = mesh('schroef', v, q, black); proto2 = mesh('schroef2', v, q, silver); proto.hide_render = proto2.hide_render = True
    for (x, y, z), k in screws:
        o = bpy.data.objects.new('s', proto.data); sc.collection.objects.link(o); px, py = pos(x + rng.normal() * .5, y + rng.normal() * .5, H); o.location = (px, py, (z + 4.4) * U); o.rotation_euler = (rng.normal() * .07, rng.normal() * .07, k * 1.7 + rng.random()); o.scale = (.98,) * 3
    for (x, y, z), turn in loose:
        o = bpy.data.objects.new('l', proto2.data if turn % 2 == 0 else proto.data); sc.collection.objects.link(o); px, py = pos(x, y, H); o.location = (px, py, (z + 3.6) * U); o.rotation_euler = mathutils.Euler((math.radians(82), 0, math.radians(turn))); o.scale = (.95,) * 3
    # Stofjes: zonder stof lijkt het nep
    dust = bpy.data.materials.new('stof'); dust.use_nodes = True; dust.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.42, .58, .70, 1)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1); p = bpy.context.object; p.data.materials.append(dust); p.hide_render = True
    for _ in range(int(W * H / 5200)):
        x, y = rng.random() * W, rng.random() * H; z = f.h[int(y * f.res), int(x * f.res)]; o = bpy.data.objects.new('d', p.data); sc.collection.objects.link(o); s = .035 * rng.lognormal(0, .42) / 1.3; o.location = (*pos(x, y, H), z * U); o.scale = (s * (1 + rng.random()), s, s * .5); o.rotation_euler = (0, 0, rng.random() * 6)
else:
    parts, metal, H = {'staal': lambda: ([steel()], chrome, 440), 'nylon': lambda: ([nylon()], nyl, 390), 'pincet': lambda: (tweezers(), chrome, 440)}[kind](); W = 90
    for v in parts: mesh(kind, v.reshape(-1, 3) * U * np.array([1, -1, 1]) + np.array([W / 2 * U, H / 2 * U, 0]), quads(v.shape[0], v.shape[1], True)[:, ::-1], metal)
    s = 200; floor = mesh('vloer', np.array([[-s, -s, 0], [s, -s, 0], [s, s, 0], [-s, s, 0]], float), np.array([[0, 1, 2, 3]]), node_mat('grijs', (.36, .35, .33), .5) if grey else blue, False); floor.is_shadow_catcher = True; sc.render.film_transparent = True

shoot(W, H, out, scale, samples, clear=kind in ('staal', 'nylon', 'pincet'))
