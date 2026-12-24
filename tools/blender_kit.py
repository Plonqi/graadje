"""Gedeeld gereedschap van mat.py en tafel.py: modellen, materialen, het studiolicht en de camera in Blender."""
import math, os
import numpy as np, bpy
U = 0.1  # 10 px op een scherm van 390 breed = 1 eenheid in Blender
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ---------- Modellen ----------
def mesh(name, verts, faces, mat, smooth=True):
    m = bpy.data.meshes.new(name); nv, nf = len(verts), len(faces); k = faces.shape[1]
    m.vertices.add(nv); m.vertices.foreach_set('co', np.asarray(verts, np.float32).ravel()); m.loops.add(nf * k); m.loops.foreach_set('vertex_index', np.asarray(faces, np.int32).ravel())
    m.polygons.add(nf); m.polygons.foreach_set('loop_start', np.arange(0, nf * k, k, dtype=np.int32)); 
    if smooth: m.polygons.foreach_set('use_smooth', np.ones(nf, bool))
    m.update(); m.validate(); m.materials.append(mat); o = bpy.data.objects.new(name, m); sc.collection.objects.link(o); return o
def quads(ny, nx, wrap=False):
    i, j = np.meshgrid(np.arange(ny - 1), np.arange(nx if wrap else nx - 1), indexing='ij'); j2 = (j + 1) % nx
    return np.stack([i * nx + j, (i + 1) * nx + j, (i + 1) * nx + j2, i * nx + j2], -1).reshape(-1, 4)
def pos(x, y, H): return x * U, (H - y) * U

def node_mat(name, color, rough, metal=0., sss=0., noise=None, bump=None, coat=0., spec=.5):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; b.inputs['Specular IOR Level'].default_value = spec
    if sss: b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = (.05, .25, .5); b.inputs['Subsurface Scale'].default_value = .35
    if coat: b.inputs['Coat Weight'].default_value = coat
    co = nt.nodes.new('ShaderNodeTexCoord')
    def tex(s, detail=6, stretch=None):
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = s; n.inputs['Detail'].default_value = detail
        if stretch: mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = stretch; nt.links.new(co.outputs['Object'], mp.inputs[0]); nt.links.new(mp.outputs[0], n.inputs['Vector'])
        else: nt.links.new(co.outputs['Object'], n.inputs['Vector'])
        return n
    if noise:
        n = tex(noise[0], stretch=noise[3] if len(noise) > 3 else None); r = nt.nodes.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value = .3; r.inputs['From Max'].default_value = .7; r.inputs['To Min'].default_value = noise[1]; r.inputs['To Max'].default_value = noise[2]
        nt.links.new(n.outputs[0], r.inputs[0]); nt.links.new(r.outputs[0], b.inputs['Roughness'])
    if bump:
        n = tex(bump[0], 4, bump[2] if len(bump) > 2 else None); p = nt.nodes.new('ShaderNodeBump'); p.inputs['Strength'].default_value = bump[1]; p.inputs['Distance'].default_value = .02; nt.links.new(n.outputs[0], p.inputs['Height']); nt.links.new(p.outputs[0], b.inputs['Normal'])
    return m

def screw_mesh(mat, black):
    """Bolkop met kruisgleuf, plus schacht met schroefdraad. Top op z=0, as omlaag."""
    R, n, m = 4.4, 96, 40; r = np.linspace(0, 1, m) ** .8; a = np.linspace(0, 2 * np.pi, n, endpoint=False); rr, aa = np.meshgrid(r, a, indexing='ij'); x, y = rr * np.cos(aa) * R, rr * np.sin(aa) * R
    z = -1.5 * rr ** 2.4 - np.where(rr > .93, (rr - .93) * 16, 0)
    arm = np.maximum(np.minimum(np.abs(x), np.abs(y)) - .52, np.maximum(np.abs(x), np.abs(y)) - 2.55); z -= 2.1 * np.clip(.5 - arm / .5, 0, 1)
    head = np.stack([x, y, z], -1); rings = [head]
    zs = np.linspace(-2.7, -14, 150); body = []
    for q in zs:
        th = .5 + .5 * np.cos(a - q * 2 * np.pi / 1.35); rad = np.where(q > -4.2, 4.35 if q > -3.4 else 2.1, 2.0 + .75 * th) * (1 if q > -12.6 else max(.15, (q + 14.1) / 1.5)); body.append(np.stack([rad * np.cos(a), rad * np.sin(a), np.full(n, q)], -1))
    v = np.concatenate([head, np.array(body)], 0); return v.reshape(-1, 3) * U, quads(v.shape[0], n, True)


# ---------- Licht ----------
def studio():
    W, H = 2048, 1024; u, v = np.meshgrid((np.arange(W) + .5) / W, (np.arange(H) + .5) / H); lon = (u - .5) * 2 * np.pi; lat = (.5 - v) * np.pi
    d = np.stack([np.cos(lat) * np.cos(lon), np.cos(lat) * np.sin(lon), np.sin(lat)], -1); im = np.zeros((H, W, 4), np.float32); im[..., 3] = 1
    up = np.clip(d[..., 2], 0, 1)[..., None]; im[..., :3] = np.array([.30, .32, .35]) * (.45 + .8 * up)
    def panel(px, py, pz, sx, sy, col, power, soft=.06):  # lichtbak op afstand 1, gericht op het midden
        n = np.array([px, py, pz], float); n /= np.linalg.norm(n); t = np.cross([0, 0, 1], n); t = t / np.linalg.norm(t) if np.linalg.norm(t) > .01 else np.array([1., 0, 0]); b = np.cross(n, t); k = d @ n; ok = k > .05
        a = np.where(ok, (d @ t) / np.maximum(k, .05), 9); c = np.where(ok, (d @ b) / np.maximum(k, .05), 9)
        m = np.clip((sx - np.abs(a)) / soft, 0, 1) * np.clip((sy - np.abs(c)) / soft, 0, 1); im[..., :3] += (m * power)[..., None] * np.array(col)
    panel(-.75, .8, 1.15, .62, .42, (1, .98, .95), 7.5); panel(.95, -.25, .9, .16, .8, (.86, .93, 1), 3.2); panel(.1, -.9, .75, .7, .10, (1, 1, 1), 1.6); panel(-.2, .1, 1.4, .10, .34, (1, 1, 1), 1.5)
    img = bpy.data.images.new('studio', W, H, alpha=True, float_buffer=True); img.pixels.foreach_set(im[::-1].ravel()); img.pack()
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; nt = w.node_tree; t = nt.nodes.new('ShaderNodeTexEnvironment'); t.image = img; nt.links.new(t.outputs[0], nt.nodes['Background'].inputs[0]); nt.nodes['Background'].inputs[1].default_value = .40
    s = bpy.data.lights.new('zon', 'SUN'); s.energy = 1.55; s.angle = math.radians(9); s.color = (1, .97, .92); o = bpy.data.objects.new('zon', s); sc.collection.objects.link(o)
    import mathutils; o.rotation_euler = mathutils.Vector((-.62, .78, 1.12)).to_track_quat('Z', 'Y').to_euler()

# ---------- Camera ----------
def shoot(W, H, out, scale, samples, clear=False):
    """Recht van boven, W bij H px groot. KNIP=x0,y0,x1,y1 rekent alleen dat stuk door."""
    studio()
    cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; cam.ortho_scale = max(W, H) * U; cam.clip_end = 500; o = bpy.data.objects.new('c', cam); sc.collection.objects.link(o); o.location = (W * U / 2, H * U / 2, 100); sc.camera = o
    r = sc.render; r.engine = 'CYCLES'; r.resolution_x, r.resolution_y = round(W * scale), round(H * scale); r.filepath = out; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA' if clear else 'RGB'
    sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'; sc.view_settings.exposure = float(os.environ.get('EXPO', '0'))
    c = sc.cycles; c.device = 'CPU'; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 6; c.diffuse_bounces = 3; c.sample_clamp_indirect = 4
    if os.environ.get('KNIP'):
        x0, y0, x1, y1 = map(float, os.environ['KNIP'].split(',')); r.use_border = r.use_crop_to_border = True; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = x0 / W, x1 / W, 1 - y1 / H, 1 - y0 / H
    bpy.ops.render.render(write_still=True); print('klaar', out)
