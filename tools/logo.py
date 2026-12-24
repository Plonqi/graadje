"""Rekent het logo van Graadje door met Blender (Cycles): een telefoon van glas met een warme plek,
en een ringetje. Samen lees je 0 graden. Ze liggen op dezelfde siliconen mat als in de app.

   pip install bpy pillow numpy          (Python 3.13)
   python tools/logo.py /tmp/logo 8 256  (map, px per dp, lichtstralen per pixel)
   python tools/logo-app.py /tmp/logo    (maakt er de iconen van)

   Maten in dp op het vlak van 108 bij 108 van een Android-icoon; 72 daarvan is te zien,
   en alleen de middelste cirkel van 66 is op elk toestel vrij. y loopt omhoog."""
import sys, os, math
import numpy as np, bpy, mathutils
out, scale, samples = os.path.abspath(sys.argv[1]), float(sys.argv[2]), int(sys.argv[3]); os.makedirs(out, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
PHONE = dict(x=46.8, y=54, hw=17.2, hh=28.4, r=10.2)
RING = dict(x=73.3, y=70.6, r=5.3, w=1.95)

# ---------- Materialen ----------
def mat(name, color, rough, **more):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Roughness'].default_value = rough
    for k, v in more.items(): b.inputs[k.replace('_', ' ')].default_value = v
    return m
def silicone():
    m = mat('siliconen', (.0095, .318, .735), .46, Subsurface_Weight=.22, Subsurface_Radius=(.05, .25, .5), Subsurface_Scale=1.2); m.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = .42
    nt = m.node_tree; co = nt.nodes.new('ShaderNodeTexCoord'); n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 3.; p = nt.nodes.new('ShaderNodeBump'); p.inputs['Strength'].default_value = .08; p.inputs['Distance'].default_value = .06
    nt.links.new(co.outputs['Object'], n.inputs['Vector']); nt.links.new(n.outputs[0], p.inputs['Height']); nt.links.new(p.outputs[0], nt.nodes['Principled BSDF'].inputs['Normal']); return m
glass = mat('glas', (1, 1, 1), .0, Transmission_Weight=1., IOR=1.46)
def let_through(m, tint):
    """Licht valt door het glas heen op de mat: de schaduw is bijna helder."""
    nt = m.node_tree; o = nt.nodes['Material Output']; p = nt.nodes.new('ShaderNodeLightPath'); c = nt.nodes.new('ShaderNodeBsdfTransparent'); c.inputs[0].default_value = (tint, tint, tint, 1); x = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(p.outputs['Is Shadow Ray'], x.inputs[0]); nt.links.new(nt.nodes['Principled BSDF'].outputs[0], x.inputs[1]); nt.links.new(c.outputs[0], x.inputs[2]); nt.links.new(x.outputs[0], o.inputs[0])
let_through(glass, .5)
white = mat('wit', (.95, .97, 1), .35, Emission_Color=(.9, .95, 1, 1), Emission_Strength=.13)
def picture(name, img, power):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); t = nt.nodes.new('ShaderNodeTexImage'); t.image = img; e = nt.nodes.new('ShaderNodeEmission'); e.inputs[1].default_value = power; o = nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(t.outputs[0], e.inputs[0]); nt.links.new(e.outputs[0], o.inputs[0]); return m

# ---------- Vormen ----------
def add(name, verts, faces, m, smooth=True):
    d = bpy.data.meshes.new(name); d.from_pydata([tuple(map(float, v)) for v in verts], [], [tuple(map(int, f)) for f in faces]); d.update(); d.materials.append(m)
    if smooth: d.polygons.foreach_set('use_smooth', np.ones(len(d.polygons), bool))
    o = bpy.data.objects.new(name, d); sc.collection.objects.link(o); return o
def outline(hw, hh, r, n=48):
    """Rechthoek met hoeken die vloeiend beginnen, zoals bij een echte telefoon."""
    r = max(r, .05); a = np.linspace(0, np.pi / 2, n); k = 2.35; c, s = np.cos(a) ** (2 / k), np.sin(a) ** (2 / k); pts = []
    for sx, sy, fx in ((1, 1, 1), (-1, 1, -1), (-1, -1, 1), (1, -1, -1)):
        x, y = hw - r + r * c, hh - r + r * s; q = np.stack([sx * x, sy * y], -1); pts.append(q if fx == 1 else q[::-1])
    return np.concatenate(pts)
def slab(name, box, inset, z0, height, bezel, m, foot=.9, dome=0.):
    """Bolle plak: loopt aan de rand rond weg."""
    rings = []; turn = lambda i, z: np.column_stack([outline(box['hw'] - i, box['hh'] - i, box['r'] - i * .9) + (box['x'], box['y']), np.full(192, z)])
    for t in np.linspace(0, 1, 7)[:-1]: rings.append(turn(inset + foot * (1 - math.sin(t * math.pi / 2)), z0 + foot * (1 - math.cos(t * math.pi / 2))))
    for t in np.linspace(0, 1, 40): rings.append(turn(inset + bezel * (1 - math.cos(t * math.pi / 2)) , z0 + foot + (height - foot) * math.sin(t * math.pi / 2)))
    left = box['hw'] - inset - bezel  # het midden bolt nog heel licht door, zodat de lamp er een boog in tekent
    for t in np.linspace(0, 1, 16)[1:]: rings.append(turn(inset + bezel + (left - .1) * t, z0 + height + dome * (1 - (1 - t) ** 2)))
    n = 192; v = np.concatenate(rings); f = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(len(rings) - 1) for j in range(n)]
    return add(name, v, f + [tuple(range(n))[::-1], tuple(range(len(v) - n, len(v)))], m)
def hoop(name, box, w, z0, height, m, n=160, k=40):
    a = np.linspace(0, 2 * np.pi, n, endpoint=False); b = np.linspace(0, 2 * np.pi, k, endpoint=False); e = 2.3; v = []
    for q in b:
        c, s = math.cos(q), math.sin(q); rr = box['r'] + w * math.copysign(abs(c) ** (2 / e), c); z = z0 + height / 2 * (1 + math.copysign(abs(s) ** (2 / e), s)); v.append(np.column_stack([box['x'] + rr * np.cos(a), box['y'] + rr * np.sin(a), np.full(n, z)]))
    return add(name, np.concatenate(v), [(i * n + j, i * n + (j + 1) % n, ((i + 1) % k) * n + (j + 1) % n, ((i + 1) % k) * n + j) for i in range(k) for j in range(n)], m)

# De mat
g = np.linspace(-14, 122, 545); X, Y = np.meshgrid(g, g); step = lambda d, soft: (lambda t: t * t * t * (t * (t * 6 - 15) + 10))(np.clip(.5 - d / (2 * soft), 0, 1))
def rounded(x0, y0, x1, y1, r): qx, qy = np.abs(X - (x0 + x1) / 2) - (x1 - x0) / 2 + r, np.abs(Y - (y0 + y1) / 2) - (y1 - y0) / 2 + r; return np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r
Z = np.zeros_like(X)
for i in range(6):  # de vakjes voor de schroeven, zoals rechts op de mat in de app
    for j in range(9): Z -= 1.5 * step(rounded(66.6 + i * 7.3, 53.6 - j * 7.3, 72.6 + i * 7.3, 59.6 - j * 7.3, 1.5), .6)
n = len(g); floor = add('mat', np.stack([X, Y, Z], -1).reshape(-1, 3), [(i * n + j, i * n + j + 1, (i + 1) * n + j + 1, (i + 1) * n + j) for i in range(n - 1) for j in range(n - 1)], silicone())

# Het scherm onder het glas: wit, met een gloeiende plek waar de processor zit
WARM = [(0, 0xf4f8ff), (.46, 0xf2f6fd), (.56, 0xffe9bd), (.66, 0xffbe45), (.78, 0xff7a22), (.90, 0xf2331f), (1, 0xd81a2e)]
def heat():
    w, h = 300, 500; x, y = np.meshgrid((np.arange(w) + .5) / w, (np.arange(h) + .5) / h); hot = np.exp(-(((x - .60) / .52) ** 2 + ((y - .66) / .36) ** 2)); level = np.clip(.42 + .50 * hot, 0, 1)
    stops = [s for s, _ in WARM]; srgb = np.stack([np.interp(level, stops, [(c >> k & 255) / 255 for _, c in WARM]) for k in (16, 8, 0)], -1); lin = np.where(srgb <= .04045, srgb / 12.92, ((srgb + .055) / 1.055) ** 2.4)
    im = bpy.data.images.new('warmte', w, h, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; im.pixels.foreach_set(np.dstack([lin, np.ones((h, w))]).astype(np.float32).ravel()); im.pack(); return im
def sheet(name, box, inset, z, m):
    o = outline(box['hw'] - inset, box['hh'] - inset, box['r'] - inset * .9) + (box['x'], box['y']); s = add(name, np.column_stack([o, np.full(len(o), z)]), [tuple(range(len(o)))], m, False)
    uv = s.data.uv_layers.new(); hw, hh = box['hw'] - inset, box['hh'] - inset
    for l in s.data.loops: x, y, _ = s.data.vertices[l.vertex_index].co; uv.data[l.index].uv = ((x - box['x'] + hw) / (2 * hw), (y - box['y'] + hh) / (2 * hh))
    return s
BASE, EDGE = 2.6, .8  # heldere glasrand, en daarbinnen een wit lijstje
things = [slab('rug', PHONE, BASE, .15, 1.6, .8, white, .4), sheet('scherm', PHONE, BASE + EDGE, 1.80, picture('warmte', heat(), 1.)),
          slab('glas', PHONE, 0, 1.85, 4.2, 3.6, glass, dome=.9), hoop('ringwit', RING, RING['w'] - 1.45, .15, 1.6, white), hoop('ringglas', RING, RING['w'], 1.85, 4.6, glass)]

# ---------- Licht ----------
W, H = 1024, 512; u, v = np.meshgrid((np.arange(W) + .5) / W, (np.arange(H) + .5) / H); lon, lat = (u - .5) * 2 * np.pi, (.5 - v) * np.pi
d = np.stack([np.cos(lat) * np.cos(lon), np.cos(lat) * np.sin(lon), np.sin(lat)], -1); im = np.ones((H, W, 4), np.float32); im[..., :3] = np.array([.30, .32, .35]) * (.45 + .8 * np.clip(d[..., 2], 0, 1)[..., None])
def panel(at, sx, sy, col, power, soft=.06):
    n = np.array(at, float); n /= np.linalg.norm(n); t = np.cross([0, 0, 1], n); t /= np.linalg.norm(t); b = np.cross(n, t); k = d @ n; a, c = (np.where(k > .05, (d @ q) / np.maximum(k, .05), 9) for q in (t, b))
    im[..., :3] += (np.clip((sx - np.abs(a)) / soft, 0, 1) * np.clip((sy - np.abs(c)) / soft, 0, 1) * power)[..., None] * np.array(col)
panel((-.75, .8, 1.15), .62, .42, (1, .98, .95), 7.5); panel((.95, -.45, .55), .20, .9, (.92, .96, 1), 5.); panel((.1, -.9, .75), .7, .10, (1, 1, 1), 1.6)
# Licht van opzij, laag bij de mat: dat vangt de ronde rand van het glas, linksboven het sterkst.
# Alleen glas ziet het; de mat zelf blijft zo blauw als in de app
low = np.exp(-((lat - .18) / .30) ** 2); toward = lambda deg: np.clip(np.cos(lon - math.radians(deg)), 0, 1)
plain = im.copy(); panel((-.30, .34, 1), .26, .24, (1, 1, 1), 11., .02)  # lamp erboven: de boog in het glas
side = im.copy(); side[..., :3] += (low * (9 * toward(128) ** 2 + 6 * toward(-52) ** 4 + .8))[..., None] * np.array((.95, .98, 1))
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; nt = w.node_tree; back = nt.nodes['Background']; back.inputs[1].default_value = .33
mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'; path = nt.nodes.new('ShaderNodeLightPath'); nt.links.new(path.outputs['Is Diffuse Ray'], mix.inputs['Factor'])
for slot, data in ((6, side), (7, plain)):
    img = bpy.data.images.new('studio', W, H, float_buffer=True); img.pixels.foreach_set(data[::-1].ravel()); img.pack(); t = nt.nodes.new('ShaderNodeTexEnvironment'); t.image = img; nt.links.new(t.outputs[0], mix.inputs[slot])
nt.links.new(mix.outputs[2], back.inputs[0])
s = bpy.data.lights.new('zon', 'SUN'); s.energy = 1.12; s.angle = math.radians(12); s.color = (1, .97, .92); o = bpy.data.objects.new('zon', s); sc.collection.objects.link(o); o.rotation_euler = mathutils.Vector((-.62, .78, 1.12)).to_track_quat('Z', 'Y').to_euler()

# ---------- Opname ----------
cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; cam.ortho_scale = 108; cam.clip_end = 500; o = bpy.data.objects.new('c', cam); sc.collection.objects.link(o); o.location = (54, 54, 100); sc.camera = o
r = sc.render; r.engine = 'CYCLES'; r.resolution_x = r.resolution_y = round(108 * scale); r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; r.image_settings.color_depth = '16'
sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
c = sc.cycles; c.device = 'CPU'; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 14; c.transmission_bounces = 12; c.sample_clamp_indirect = 6; c.caustics_refractive = c.caustics_reflective = True; c.blur_glossy = .3
def shot(name): r.filepath = os.path.join(out, name); bpy.ops.render.render(write_still=True); print('klaar', name)
shot('alles.png')
if len(sys.argv) > 4: sys.exit()  # alleen kijken
for q in things: q.hide_render = True
shot('mat.png')
# Masker: alleen het glas en de ring, op een doorzichtige achtergrond
for q in things: q.hide_render = False; q.data.materials[0] = white
floor.hide_render = True; r.film_transparent = True; c.samples = 32; c.use_denoising = False; shot('vorm.png')
