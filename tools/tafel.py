"""Rekent de andere achtergronden van Graadje door met Blender (Cycles): eiken, marmer, snijmat, leisteen en leer.

   pip install bpy pillow numpy scipy    (Python 3.13)
   export MATFONT=/pad/naar/een/vet/lettertype.ttf
   python tools/tafel.py eiken staand  /tmp/mat/eiken-staand.png  3   64
   python tools/tafel.py eiken liggend /tmp/mat/eiken-liggend.png 1.6 64
   python tools/mat-web.py /tmp/mat      (maakt er de foto's in src/mat/ van)

   Alle patronen zijn zelf berekend, in millimeters: jaarringen, aderen, lagen en nerf hebben hun echte grootte
   naast een telefoon. Er zijn geen foto's gebruikt. Staand is 390 bij 1086, liggend 1440 bij 900, zie src/mat.js."""
import sys, math, os
import numpy as np, bpy, mathutils
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
from scipy.spatial import cKDTree
from blender_kit import U, sc, mesh, quads, pos, node_mat, screw_mesh, shoot

FONT = os.environ.get('MATFONT', '')
kind, form, out, scale, samples = sys.argv[1], sys.argv[2], os.path.abspath(sys.argv[3]), float(sys.argv[4]), int(sys.argv[5])
tall = form == 'staand'
W, H, PX = (390, 1086, 3.2) if tall else (1440, 900, 4.05)  # PX = px per millimeter
rng = np.random.default_rng({'eiken': 11, 'marmer': 23, 'snijmat': 5, 'leisteen': 41, 'leer': 17}[kind] + (0 if tall else 100))
nx, ny = round(W * scale) + 1, round(H * scale) + 1; R = scale * PX  # R = punten per millimeter
X, Y = np.meshgrid(np.arange(nx) / R, np.arange(ny) / R)  # millimeters, y omlaag
MW, MH = W / PX, H / PX

# ---------- Ruis en hulpjes ----------
def noise(big, small, slope=1.6, sx=1., sy=1., turn=0.):
    """Ruis met korrels van `small` tot `big` mm; sx en sy rekken hem zoveel keer uit. Gemiddeld 0, spreiding 1."""
    h, w = [int(2 ** math.ceil(math.log2(k * 1.15))) for k in (ny, nx)]
    fy, fx = np.fft.fftfreq(h)[:, None] * R, np.fft.rfftfreq(w)[None] * R
    c, s = math.cos(turn), math.sin(turn); a, b = (fx * c + fy * s) * sx, (-fx * s + fy * c) * sy; f = np.hypot(a, b); f[0, 0] = 1
    amp = f ** -slope / (1 + (1 / (f * big)) ** 6) * np.exp(-(f * small) ** 2); amp[0, 0] = 0
    q = np.fft.irfft2(np.fft.rfft2(rng.normal(size=(h, w)).astype(np.float32)) * amp, s=(h, w))[:ny, :nx].astype(np.float32)
    return (q - q.mean()) / q.std()
def step(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def look(img, x, y): return nd.map_coordinates(img, [np.clip(y * R, 0, ny - 1), np.clip(x * R, 0, nx - 1)], order=1, mode='nearest')
def rgb(*c): c = np.array(c, np.float32) / 255; return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def mix(a, b, t): return a + (b - a) * np.asarray(t, np.float32)[..., None]

# ---------- De bladen: geeft kleur (lineair), hoogte in mm en ruwheid ----------
def eiken():
    """Werkblad van eiken lamellen. Elke lamel is een plankje uit een boom: de jaarringen zijn buizen rond het hart."""
    wide = 42.; col = np.zeros((ny, nx, 3), np.float32); hgt = np.zeros((ny, nx), np.float32); rough = np.zeros((ny, nx), np.float32)
    sway, wob, fine = noise(60, 9, 2.2, sy=3.2), noise(11, 1.4, 1.8, sy=7), noise(1.4, .10, .5, sy=45)
    pore, ray, tone, dirt = noise(.8, .13, .1, sy=9), noise(.7, .13, .1, sy=5), noise(30, 3, 1.7, sy=6), noise(.5, .1, .2)
    light, mid, dark, deep = rgb(214, 178, 132), rgb(196, 154, 104), rgb(160, 114, 68), rgb(92, 60, 34)
    shift = rng.uniform(8, 30)
    for i in range(int(MW / wide) + 3):
        x0 = (i - 1) * wide + shift - 8; y = -rng.uniform(40, 380)
        while y < MH:
            long = rng.uniform(300, 620); inside = (X >= x0) & (X < x0 + wide) & (Y >= y) & (Y < y + long); y0 = y; y += long
            if not inside.any(): continue
            x, v = X[inside] - x0 - wide / 2, Y[inside] - y0; flip = rng.choice([-1, 1])
            heart, deep0, lean = rng.uniform(-26, 26) * rng.choice([.4, 1, 1.6]), rng.uniform(16, 62), rng.uniform(.03, .10) * rng.choice([-1, 1])
            z = deep0 + lean * (v - long / 2) + 5.5 * sway[inside] * flip
            r = np.hypot(x - heart + 1.6 * wob[inside], z)
            ring = r / rng.uniform(2.3, 3.4) + .16 * wob[inside]; age = np.floor(ring); f = ring - age
            vary = np.modf(np.sin(age * 12.9898 + i) * 43758.5453)[0]  # elk jaar is anders
            early = step(0, .10, f) * (1 - step(.30 + .12 * vary, .62, f)); steep = np.clip(np.abs(z) / np.maximum(r, 1), 0, 1)
            holes = step(1.05, 1.75, pore[inside] + .95 * early - .35); lines = step(1.7, 2.6, ray[inside]) * .55
            t = .36 + .30 * early + .10 * tone[inside] + .10 * fine[inside] + .10 * vary
            c = mix(mix(light, mid, np.clip(t * 1.6, 0, 1)), dark, np.clip(t * 1.5 - .62, 0, 1)); c = mix(c, deep, np.clip(holes * .72 + lines * .5, 0, .8))
            c *= np.array([1, 1 + rng.normal() * .012, 1 + rng.normal() * .035]) * rng.uniform(.86, 1.07); col[inside] = c
            hgt[inside] = -.05 * holes - .012 * early + .006 * fine[inside]; rough[inside] = .44 + .22 * holes + .04 * dirt[inside]
            edge = np.minimum.reduce([X[inside] - x0, x0 + wide - X[inside], v, long - v]); gap = 1 - step(.04, .22, edge)
            col[inside] *= (1 - .62 * gap)[:, None]; hgt[inside] -= .10 * gap
    return np.clip(col, 0, .85), hgt, rough

def marmer():
    """Gepolijst wit marmer: lange, schuine aderen die vertakken, dunner worden en in een grijze waas verdwijnen."""
    main = math.radians(-52); ss = 2; k = R * ss; core, faint = [Image.new('L', (nx * ss, ny * ss), 0) for _ in 'ab']; pens = [ImageDraw.Draw(core), ImageDraw.Draw(faint)]
    def vein(x, y, way, long, width, pen, on, deep=0):
        turn, sway, swell, gone = 0., 0., rng.uniform(0, 9), 0.
        while gone < long and -60 < x < MW + 60 and -60 < y < MH + 60:
            turn += -.045 * turn + rng.normal() * .085; sway = rng.normal() * .16 if rng.random() < .45 else sway * .5; swell += .05; a = way + turn + sway
            end = min(1, (long - gone) / (long * .35)) * min(1, gone / 6 + .25); w = width * end * (.55 + .45 * math.sin(swell) * math.sin(swell * .37 + 1)); nx_, ny_ = x + math.cos(a), y + math.sin(a)
            if w > .02: pens[pen].line([(x * k, y * k), (nx_ * k, ny_ * k)], fill=int(255 * min(1, on * (.45 + .55 * end))), width=max(1, round(w * k)))
            x, y, gone = nx_, ny_, gone + 1
            if deep < 3 and rng.random() < .026: vein(x, y, a + rng.choice([-1, 1]) * rng.uniform(.25, .8), (long - gone) * rng.uniform(.25, .7), width * rng.uniform(.35, .65), pen, on * .85, deep + 1)
    far = math.hypot(MW, MH); across = main + math.pi / 2; gap = 74 if tall else 84
    for i in np.arange(-far / 2, far / 2, gap):  # evenwijdige hoofdaderen
        i = i + rng.uniform(-.28, .28) * gap; x, y = MW / 2 + math.cos(across) * i, MH / 2 + math.sin(across) * i; way = main + rng.normal() * .10; go = far * .62
        # Begin waar de lijn het blad binnenkomt
        t = np.arange(-far, far, 2.); q = np.stack([x + t * math.cos(way), y + t * math.sin(way)]); hit = np.flatnonzero((q[0] > -25) & (q[0] < MW + 25) & (q[1] > -25) & (q[1] < MH + 25))
        if len(hit) > 8: vein(*q[:, hit[0]], way, len(hit) * 2 + 40, rng.uniform(.55, 1.25), 0, rng.uniform(.7, 1))
    for _ in range(int(MW * MH / 2300)): vein(rng.uniform(-10, MW), rng.uniform(0, MH + 10), main + rng.normal() * .55, rng.uniform(30, 130), rng.uniform(.10, .30), 1, rng.uniform(.25, .8), 1)
    ruff = [.42 * noise(9, 1.2, 1.8) + .13 * noise(1.6, .3, 1.3) for _ in 'xy']
    core, faint = [look(np.asarray(m.resize((nx, ny), Image.LANCZOS), np.float32) / 255, X + ruff[0], Y + ruff[1]) for m in (core, faint)]
    life = step(-1.6, .9, noise(60, 8, 1.9)); near, wide = nd.gaussian_filter(core, .55 * R), nd.gaussian_filter(core, 4.5 * R)
    wx, wy = 7 * noise(140, 16, 2.2), 7 * noise(140, 16, 2.2); cloud = noise(150, 9, 2.0, sx=.7, sy=2.2, turn=.66); mist = look(noise(46, 1.4, 1.8, sx=.7, sy=3.2, turn=.66), X + wx, Y + wy)
    white, grey, blue = rgb(241, 240, 237), rgb(206, 209, 213), rgb(112, 119, 129)
    c = mix(white, grey, np.clip(.24 + .20 * cloud + .13 * mist, 0, .9)); c = mix(c, grey * .74, np.clip(3.2 * wide * (.75 + .30 * mist), 0, .75))
    c = mix(c, blue, np.clip((.62 * core + .55 * near) * (.35 + .65 * life) + .42 * faint * life, 0, .85)); c = mix(c, rgb(180, 154, 116), np.clip(.45 * near * step(.4, 1.6, noise(70, 8, 1.8)), 0, 1))
    c *= (1 + .010 * noise(.6, .12, .3))[..., None]
    return np.clip(c, 0, .86), .0015 * noise(12, .8, 1.4), np.full((ny, nx), .16, np.float32)

def snijmat():
    """Groene snijmat met een bedrukt raster in centimeters, en de krassen van jarenlang snijden."""
    ss = 2; art = Image.new('L', (nx * ss, ny * ss), 0); g = ImageDraw.Draw(art); k = R * ss
    x0, y0 = (6.2, 4.4) if tall else (14., 10.); y1 = MH - (8 if tall else 12); x1 = MW + 20 if tall else MW - 12
    def line(ax, ay, bx, by, w, on): g.line([(ax * k, ay * k), (bx * k, by * k)], fill=int(255 * on), width=max(1, round(w * k)))
    def say(t, x, y, size, on=.8, turn=0):
        f = ImageFont.truetype(FONT, max(6, round(size * k))); b = f.getbbox(t); m = Image.new('L', (b[2] + 8, b[3] + 8), 0); ImageDraw.Draw(m).text((4, 4), t, font=f, fill=int(255 * on)); m = m.rotate(turn, expand=True, resample=Image.BICUBIC); art.paste(m, (round(x * k - m.width / 2), round(y * k - m.height / 2)), m)
    far = math.hypot(MW, MH); foot = (x0, y1)
    def ray(a):  # hoeklijn vanuit de hoek linksonder, tot de rand
        c, s = math.cos(math.radians(a)), math.sin(math.radians(a)); n = min((x1 - x0) / max(c, .001), (y1 - y0) / max(s, .001)); line(*foot, x0 + c * n, y1 - s * n, .22, .62)
    for a in (30, 45, 60): ray(a)
    n = int((x1 - x0) / 5) + 1; m = int((y1 - y0) / 5) + 1
    for i in range(n): x = x0 + i * 5; line(x, y0, x, y1, .20 if i % 10 == 0 else .14, .80 if i % 10 == 0 else .50 if i % 2 == 0 else .16)
    for j in range(m): y = y1 - j * 5; line(x0, y, x1, y, .20 if j % 10 == 0 else .14, .80 if j % 10 == 0 else .50 if j % 2 == 0 else .16)
    line(x0, y0, x0, y1, .42, .92); line(x0, y1, x1, y1, .42, .92)
    if not tall: line(x0, y0, x1, y0, .42, .92); line(x1, y0, x1, y1, .42, .92)
    for j in range(int(y1 - y0) + 1): line(x0, y1 - j, x0 + (3.2 if j % 10 == 0 else 2.4 if j % 5 == 0 else 1.5), y1 - j, .14, .85)
    for i in range(int(x1 - x0) + 1): line(x0 + i, y1, x0 + i, y1 - (3.2 if i % 10 == 0 else 2.4 if i % 5 == 0 else 1.5), .14, .85)
    for j in range(1, int((y1 - y0) / 10) + 1): say(str(j), x0 - 2.9, y1 - j * 10, 2.5, .88)
    for i in range(1, int((x1 - x0) / 10) + 1): say(str(i), x0 + i * 10, y1 + 3.0, 2.5, .88)
    def bare(ax, ay, bx, by): g.rectangle([ax * k, ay * k, bx * k, by * k], fill=0)
    if tall: bare(110.6, 200.4, 120.6, 231); say('GRAADJE', 113.2, 215, 4.4, .82, 90); say('450 × 300 mm', 118.2, 215, 2.6, .75, 90)
    else: bare(MW - 86, MH - 48, MW - 38, MH - 24); say('GRAADJE', MW - 62, MH - 40, 9, .85); say('450 × 300 mm', MW - 62, MH - 30, 4.4, .8)
    ink = np.asarray(art.resize((nx, ny), Image.LANCZOS), np.float32) / 255
    worn = np.clip(1 - .30 * step(.6, 2.2, noise(9, .3, 1.0)) - .10 * noise(40, 3, 1.5).clip(0), 0, 1)
    pebble = noise(.55, .16, .2); cloud = noise(120, 14, 1.8)
    cuts = Image.new('L', (nx * ss, ny * ss), 0); g = ImageDraw.Draw(cuts)
    for _ in range(int(MW * MH / 640)):
        x, y = rng.uniform(0, MW), rng.uniform(0, MH); a = rng.choice([0, 90, 90, 45, 60]) + rng.normal() * (3 if rng.random() < .6 else 24); l = rng.lognormal(3.2, .7); c, s = math.cos(math.radians(a)), math.sin(math.radians(a))
        g.line([(x * k, y * k), ((x + c * l) * k, (y + s * l) * k)], fill=int(rng.uniform(40, 200)), width=max(1, round(.09 * k)))
    cut = nd.gaussian_filter(np.asarray(cuts.resize((nx, ny), Image.LANCZOS), np.float32) / 255, .5)
    c = mix(rgb(24, 104, 82), rgb(34, 120, 95), np.clip(.5 + .18 * cloud + .10 * pebble, 0, 1)); c = mix(c, rgb(206, 224, 186), np.clip(ink * worn, 0, 1) * .88); c = mix(c, rgb(110, 168, 146), cut * .55)
    return c, .012 * pebble - .05 * cut + .05 * noise(140, 30, 2), .50 + .05 * pebble

def leisteen():
    """Gekloofde leisteen: dunne lagen die in schollen zijn afgebroken, met scherpe randjes."""
    base = 1.15 * noise(95, 7, 1.9, sx=1.2, sy=.8, turn=.5) + .15 * noise(9, .7, 1.5); rag = .11 * noise(5, .25, 1.2); lvl = base * 1.35 + rag; f = lvl - np.floor(lvl)
    layers = np.floor(lvl) + step(.0, .10 + .22 * step(-1, 1, noise(50, 6, 1.8)), f); tilt = f * .22
    fine, grain, streak = noise(7, .3, 1.3, sx=1.4, sy=.75, turn=.5), noise(.7, .13, .4), noise(30, .5, 1.3, sx=.35, sy=1.7, turn=.5)
    hgt = .30 * layers + .10 * tilt + .050 * fine + .014 * grain
    odd = np.modf(np.abs(np.sin(np.floor(lvl) * 7.13) * 91.7))[0]; edge = np.exp(-f / .05) * .5
    t = np.clip(.42 + .16 * odd + .11 * streak + .09 * fine + .07 * grain, 0, 1.2); c = mix(rgb(40, 45, 52), rgb(82, 90, 99), t); c = mix(c, rgb(122, 130, 138), np.clip(edge * (.4 + .3 * fine), 0, .5))
    c = mix(c, rgb(104, 88, 72), np.clip(.30 * step(1.1, 2.4, noise(45, 1.5, 1.6)), 0, 1))
    return c, hgt, np.clip(.50 + .05 * fine + .05 * grain, .3, .8)

SEAMS = [(3.1, None), (118.6, None)] if tall else [(11., 11.), (MW - 11., MH - 11.)]
def leer():
    """Cognackleurig leer met een fijne nerf: hobbeltjes met plooien ertussen, en een gestikte rand."""
    cell = 1.05; a, b = int(MW / cell) + 6, int(MH / cell) + 6; jx, jy = np.meshgrid(np.arange(a), np.arange(b)); warp = .55 * noise(30, 9, 2.2), .55 * noise(30, 9, 2.2)
    pts = np.stack([jx.ravel(), jy.ravel()], -1) * cell - 3 * cell + rng.uniform(-.47, .47, (a * b, 2)) * cell
    d, _ = cKDTree(pts).query(np.stack([X + warp[0], (Y + warp[1]) * .94], -1).reshape(-1, 2), k=3, workers=-1); d = d.reshape(ny, nx, 3).astype(np.float32)
    deep = .55 + .45 * step(-1.2, 1.2, noise(9, 1.5, 1.4)); ridge = 1 - (1 - step(-.05, .34, d[..., 1] - d[..., 0])) * deep; dome = ridge * (1 - .75 * (d[..., 0] / cell) ** 2)
    size = .75 + .25 * step(-1.2, 1.2, noise(40, 6, 1.6)); crease = step(1.9, 3.2, noise(20, .6, 1.5, sx=.6, sy=2.4, turn=.9)) * .7; soft, tiny, patina = noise(130, 22, 2), noise(.35, .11, .3), noise(70, 4, 1.7)
    hgt = .135 * dome * size + .004 * tiny - .05 * crease + .22 * soft
    t = np.clip(.50 + .15 * patina + .07 * tiny, 0, 1); c = mix(rgb(142, 78, 38), rgb(178, 106, 58), t); c = mix(c, rgb(98, 46, 18), np.clip((1 - ridge) * .50 + .30 * crease, 0, .8))
    line = np.full((ny, nx), 99., np.float32)  # afstand tot het stiksel
    if tall:
        for x, _ in SEAMS: line = np.minimum(line, np.abs(X - x))
    else:
        (ax, ay), (bx, by) = SEAMS; r = 9; q = np.abs(X - MW / 2) - (bx - ax) / 2 + r, np.abs(Y - MH / 2) - (by - ay) / 2 + r; line = np.abs(np.hypot(q[0].clip(0), q[1].clip(0)) + np.minimum(np.maximum(*q), 0) - r)
    press = np.exp(-(line / .75) ** 2); hgt -= .42 * press; c = mix(c, c * .62, press * .8)
    return c, hgt, np.clip(.36 + .34 * (1 - ridge) + .03 * tiny, .2, .85)

# ---------- Stiksel ----------
def stitches(mat, hgt):
    pitch, long, thick = 4.4, 3.5, .40; n, m = 14, 26; path = []
    if tall:
        for x, _ in SEAMS: path += [(x, y, math.pi / 2) for y in np.arange(-1, MH + 4, pitch)]
    else:
        (ax, ay), (bx, by) = SEAMS; r = 9; sides = [((ax + r, ay), (bx - r, ay)), ((bx, ay + r), (bx, by - r)), ((bx - r, by), (ax + r, by)), ((ax, by - r), (ax, ay + r))]; hub = [(bx - r, ay + r), (bx - r, by - r), (ax + r, by - r), (ax + r, ay + r)]; dense = []
        for i, (p, q) in enumerate(sides):
            l = math.dist(p, q); dense += [(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t) for t in np.linspace(0, 1, int(l * 5))]; a0 = -math.pi / 2 + i * math.pi / 2; dense += [(hub[i][0] + r * math.cos(a), hub[i][1] + r * math.sin(a)) for a in np.linspace(a0, a0 + math.pi / 2, 70)]
        dense = np.array(dense); go = np.r_[0, np.cumsum(np.hypot(*np.diff(dense, axis=0).T))]; count = round(go[-1] / pitch)
        for s in np.arange(count) * go[-1] / count: p, q = [np.array([np.interp(s + e, go, dense[:, k]) for k in (0, 1)]) for e in (-.3, .3)]; path.append((*(p + q) / 2, math.atan2(q[1] - p[1], q[0] - p[0])))
    a = np.linspace(0, 2 * np.pi, n, endpoint=False); t = np.linspace(-1, 1, m); body = np.sqrt(np.clip(1 - np.abs(t) ** 5, .02, 1)); twist = 1 + .10 * np.cos(2 * a[None] - t[:, None] * 13)
    v = np.stack([np.broadcast_to((t * long / 2)[:, None], (m, n)), np.cos(a)[None] * body[:, None] * thick * twist, np.sin(a)[None] * body[:, None] * thick * twist + (.10 - .55 * np.abs(t) ** 4)[:, None]], -1)
    proto = mesh('steek', v.reshape(-1, 3) * PX * U, quads(m, n, True), mat); proto.hide_render = True
    for x, y, turn in path:
        z = float(look(hgt, np.array([x]), np.array([y]))[0]); o = bpy.data.objects.new('steek', proto.data); sc.collection.objects.link(o)
        o.location = (*pos(x * PX, y * PX, H), (z + .16) * PX * U); o.rotation_euler = (0, 0, -turn + .16 + rng.normal() * .025); o.scale = (1 + rng.normal() * .02, 1, 1)

# ---------- Bouwen ----------
col, hgt, rough = {'eiken': eiken, 'marmer': marmer, 'snijmat': snijmat, 'leisteen': leisteen, 'leer': leer}[kind](); hgt = hgt - np.median(hgt)
def picture(name, a):
    if a.ndim == 2: a = np.repeat(a[..., None], 3, -1)
    img = bpy.data.images.new(name, nx, ny, alpha=True, float_buffer=True); img.colorspace_settings.name = 'Non-Color'
    img.pixels.foreach_set(np.concatenate([a, np.ones((ny, nx, 1))], -1).astype(np.float32)[::-1].ravel()); img.pack(); return img
top = node_mat(kind, (1, 1, 1), .5, coat={'eiken': .12, 'marmer': .5}.get(kind, 0), sss={'marmer': .10, 'snijmat': .06}.get(kind, 0), spec={'leer': .45, 'leisteen': .42}.get(kind, .5))
nt = top.node_tree; b = nt.nodes['Principled BSDF']; co = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1 / ((nx) / scale * U), 1 / ((ny) / scale * U), 1); nt.links.new(co.outputs['Object'], mp.inputs[0])
if kind == 'marmer': b.inputs['Subsurface Radius'].default_value = (.5, .5, .5); b.inputs['Coat Roughness'].default_value = .06
for name, a in (('Base Color', col), ('Roughness', rough)):
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = picture(name, a); t.interpolation = 'Linear'; t.extension = 'EXTEND'; nt.links.new(mp.outputs[0], t.inputs[0]); nt.links.new(t.outputs[0], b.inputs[name])
mesh('blad', np.stack([X * PX * U, (MH - Y) * PX * U, hgt * PX * U], -1).reshape(-1, 3), quads(ny, nx), top)
if kind == 'leer': stitches(node_mat('garen', tuple(rgb(236, 214, 176)), .62, bump=(20., .25)), hgt)

# Een paar schroefjes, netjes op een rij gelegd zoals je dat doet als je een telefoon openmaakt
black = node_mat('zwart', (.018, .019, .021), .34, metal=.55, bump=(6, .05)); silver = node_mat('zilver', (.66, .67, .69), .24, metal=1.)
v, q = screw_mesh(black, True); protos = [mesh('s1', v, q, black), mesh('s2', v, q, silver)]
for p in protos: p.hide_render = True
if tall: spots = [(352 + (j % 2) * 18, 300 + (j // 2) * 24, j % 5 == 3) for j in range(6)] + [(361 + (j % 2) * 15 - 6, 760 + j * 25, j != 1) for j in range(4)]
else: spots = [(728 + (j % 4) * 26, 250 + (j // 4) * 34, (j * 7) % 5 < 2) for j in range(11)] + [(742 + (j % 2) * 34, 640 + j * 24, j % 2) for j in range(4)]
for x, y, shiny in spots:
    x, y = x + rng.normal() * 1.1, y + rng.normal() * 1.1; z = float(look(hgt, np.array([x / PX]), np.array([y / PX]))[0]) * PX
    o = bpy.data.objects.new('schroef', protos[int(shiny)].data); sc.collection.objects.link(o); size = .95 if tall else 1.05
    o.location = (*pos(x, y, H), (z + 3.6 * size) * U); o.rotation_euler = mathutils.Euler((math.radians(82), 0, math.radians(180 + rng.normal() * 13))); o.scale = (size,) * 3
# Stofjes: zonder stof lijkt het nep
dust = bpy.data.materials.new('stof'); dust.use_nodes = True; dust.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*{'marmer': (.45, .45, .45), 'eiken': (.75, .68, .58)}.get(kind, (.62, .62, .60)), 1)
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1); p = bpy.context.object; p.data.materials.append(dust); p.hide_render = True
for _ in range(int(W * H / (9000 if kind in ('marmer', 'eiken') else 5200))):
    x, y = rng.random() * W, rng.random() * H; z = float(hgt[int(y * scale), int(x * scale)]) * PX; o = bpy.data.objects.new('d', p.data); sc.collection.objects.link(o); s = .035 * rng.lognormal(0, .42) / 1.3
    o.location = (*pos(x, y, H), z * U); o.scale = (s * (1 + rng.random()), s, s * .5); o.rotation_euler = (0, 0, rng.random() * 6)
shoot(W, H, out, scale, samples)
