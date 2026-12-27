"""Hickory temple hero — procedural Blender build (flat-emission line art, dot halftone).
Run inside Blender (bpy): renders hero.png, exploded layer PNGs and hero.glb into public/.
"""
import bpy, bmesh, math, os, random
from mathutils import Vector

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public")
MODELS = os.path.join(OUT, "models")
os.makedirs(MODELS, exist_ok=True)
random.seed(11)

# ---------- clean ----------
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
for coll in (bpy.data.meshes, bpy.data.materials, bpy.data.cameras, bpy.data.lights, bpy.data.curves):
    for b in list(coll):
        if b.users == 0:
            coll.remove(b)

# ---------- helpers ----------
def srgb2lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def hexcol(h):
    h = h.lstrip("#")
    return tuple(srgb2lin(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4))

MATS = {}
def mat(name, hex_):
    if name in MATS: return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*hexcol(hex_), 1)
    em.inputs["Strength"].default_value = 1.0
    nt.links.new(em.outputs[0], out.inputs[0])
    m["glb_hex"] = hex_
    MATS[name] = m
    return m

# glTF export uses Principled BSDF; add a parallel principled material only for export later.
INK      = mat("ink", "#2b2b27")
INK_SOFT = mat("ink_soft", "#4a4a44")
CREAM    = mat("cream", "#fdfcf7")
CREAM_2  = mat("cream2", "#f3f0e6")
LAV_LINE = mat("lav_line", "#8f86c8")
LAV_DOT  = mat("lav_dot", "#9383e6")
LAV_BG   = mat("lav_bg", "#ece7fb")
TEAL_DOT = mat("teal_dot", "#8ccfd6")
TEAL_LINE= mat("teal_line", "#7db6bd")
GREEN_DOT= mat("green_dot", "#84c58e")

LAYER = {"cur": "base"}
def register(o):
    o["layer"] = LAYER["cur"]
    return o

def new_mesh_obj(name, verts, faces, material):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    if material: me.materials.append(material)
    return register(ob)

def box(name, cx, cy, z, sx, sy, sz, material, wire=True, wire_mat=None, thickness=0.014):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(cx, cy, z + sz / 2))
    o = bpy.context.object; o.name = name; o.scale = (sx, sy, sz)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.data.materials.append(material); register(o)
    if wire:
        w = o.copy(); w.data = o.data.copy(); w.name = name + "_w"
        bpy.context.collection.objects.link(w); register(w)
        w.data.materials.clear(); w.data.materials.append(wire_mat or INK)
        for p in w.data.polygons: p.material_index = 0
        m = w.modifiers.new("wire", "WIREFRAME"); m.thickness = thickness; m.use_replace = True; m.use_even_offset = True
    return o

def cylinder(name, cx, cy, z, r1, r2, h, material, wire=True, segments=18, thickness=0.012, wire_mat=None):
    bpy.ops.mesh.primitive_cone_add(vertices=segments, radius1=r1, radius2=r2, depth=h, location=(cx, cy, z + h / 2), end_fill_type='NGON')
    o = bpy.context.object; o.name = name; o.data.materials.append(material); register(o)
    if wire:
        w = o.copy(); w.data = o.data.copy(); w.name = name + "_w"
        bpy.context.collection.objects.link(w); register(w)
        w.data.materials.clear(); w.data.materials.append(wire_mat or INK)
        m = w.modifiers.new("wire", "WIREFRAME"); m.thickness = thickness; m.use_replace = True; m.use_even_offset = True
    return o

def wire_copy(o, material=INK, thickness=0.014, name=None):
    w = o.copy(); w.data = o.data.copy(); w.name = (name or o.name) + "_w"
    bpy.context.collection.objects.link(w); register(w)
    w.data.materials.clear(); w.data.materials.append(material)
    for p in w.data.polygons: p.material_index = 0
    m = w.modifiers.new("wire", "WIREFRAME"); m.thickness = thickness; m.use_replace = True; m.use_even_offset = True
    return w

def dots(name, origin, u, v, nu, nv, size, material, mask=None, off=0.004, normal=None):
    """Grid of small square dots on the plane origin + a*u + b*v (a,b in 0..1). mask(a,b) -> 0..1 scales size."""
    origin = Vector(origin); u = Vector(u); v = Vector(v)
    n = Vector(normal).normalized() if normal else u.cross(v).normalized()
    uu = u.normalized(); vv = v.normalized()
    verts = []; faces = []
    for i in range(nu):
        for j in range(nv):
            a = (i + 0.5) / nu; b = (j + 0.5) / nv
            m = 1.0 if mask is None else mask(a, b)
            if m <= 0.05: continue
            s = size * m
            c = origin + u * a + v * b + n * off
            base = len(verts)
            verts += [tuple(c - uu * s - vv * s), tuple(c + uu * s - vv * s), tuple(c + uu * s + vv * s), tuple(c - uu * s + vv * s)]
            faces.append((base, base + 1, base + 2, base + 3))
    return new_mesh_obj(name, verts, faces, material)

def quad(name, pts, material):
    return new_mesh_obj(name, [tuple(p) for p in pts], [(0, 1, 2, 3)], material)

def tri(name, pts, material):
    return new_mesh_obj(name, [tuple(p) for p in pts], [(0, 1, 2)], material)

# ---------- dimensions ----------
SLAB_H = 0.16
ZB = SLAB_H * 3           # 0.48 base top
COL_H = 2.02
ZT = ZB + COL_H           # column top 2.50
ARCH_H = 0.30
ZA = ZT + ARCH_H          # architrave top 2.80
CELLA_TOP = ZB + 1.88     # 2.36
SLAB_Z = ZA + 0.06        # ceiling slab 2.86
EAVE_Z = SLAB_Z + 0.12 + 0.10   # roof cornice top -> eave 3.08
RIDGE_Z = EAVE_Z + 0.95
HL, HW = 2.95, 2.05       # roof half length / half width at eave

# ---------- L1 base ----------
LAYER["cur"] = "base"
for k, (sx, sy) in enumerate([(7.5, 5.7), (7.2, 5.4), (6.9, 5.1)]):
    box(f"base{k}", 0, 0, k * SLAB_H, sx, sy, SLAB_H, CREAM)
top = SLAB_H * 3
dots("base_dots", (-3.24, -2.24, top), (6.48, 0, 0), (0, 4.48, 0), 36, 25, 0.052, GREEN_DOT)

# ---------- L2 columns + architrave ----------
LAYER["cur"] = "cols"
xs = [-2.72, -1.63, -0.545, 0.545, 1.63, 2.72]
ys = [-1.86, -0.62, 0.62, 1.86]
col_pos = [(x, ys[0]) for x in xs] + [(x, ys[-1]) for x in xs] + [(xs[0], y) for y in ys[1:-1]] + [(xs[-1], y) for y in ys[1:-1]]
for i, (x, y) in enumerate(col_pos):
    n = f"col{i}"
    box(n + "_plinth", x, y, ZB, 0.46, 0.46, 0.09, CREAM, thickness=0.011)
    cylinder(n + "_torus", x, y, ZB + 0.09, 0.21, 0.20, 0.09, CREAM_2, thickness=0.011)
    cylinder(n + "_shaft", x, y, ZB + 0.18, 0.168, 0.146, 1.66, CREAM, segments=16, thickness=0.010)
    cylinder(n + "_ech", x, y, ZB + 1.84, 0.17, 0.215, 0.08, CREAM_2, thickness=0.011)
    box(n + "_abacus", x, y, ZB + 1.92, 0.50, 0.50, 0.10, CREAM, thickness=0.011)

# architrave ring (4 beams) + dentils
ArX, ArY, bw = 3.08, 2.08, 0.34
box("arch_f", 0, -ArY + bw / 2, ZT, 2 * ArX, bw, ARCH_H, CREAM)
box("arch_b", 0, ArY - bw / 2, ZT, 2 * ArX, bw, ARCH_H, CREAM)
box("arch_l", -ArX + bw / 2, 0, ZT, bw, 2 * ArY - 2 * bw + 0.02, ARCH_H, CREAM)
box("arch_r", ArX - bw / 2, 0, ZT, bw, 2 * ArY - 2 * bw + 0.02, ARCH_H, CREAM)
# dentil / triglyph vertical marks on the two visible faces
for side in ("f", "l"):
    span = 2 * ArX - 0.5 if side == "f" else 2 * ArY - 0.5
    cnt = int(span / 0.24)
    for i in range(cnt + 1):
        t = -span / 2 + i * span / cnt
        if side == "f":
            box(f"dent_f{i}", t, -ArY - 0.004, ZT + 0.05, 0.024, 0.012, ARCH_H - 0.10, INK, wire=False)
        else:
            box(f"dent_l{i}", -ArX - 0.004, t, ZT + 0.05, 0.012, 0.024, ARCH_H - 0.10, INK, wire=False)

# ---------- L3 cella ----------
LAYER["cur"] = "cella"
cx_, cy_ = 2.25, 1.36
box("cella_body", 0, 0, ZB, 2 * cx_, 2 * cy_, CELLA_TOP - ZB, CREAM, wire=False)
# teal glazed panels on the two visible walls (and others)
dots("cella_f", (-cx_ + 0.12, -cy_ - 0.004, ZB + 0.18), (2 * cx_ - 0.24, 0, 0), (0, 0, CELLA_TOP - ZB - 0.42), 18, 7, 0.07, TEAL_DOT)
dots("cella_l", (-cx_ - 0.004, -cy_ + 0.12, ZB + 0.18), (0, 2 * cy_ - 0.24, 0), (0, 0, CELLA_TOP - ZB - 0.42), 11, 7, 0.07, TEAL_DOT)
box("cella_cornice", 0, 0, CELLA_TOP, 2 * cx_ + 0.34, 2 * cy_ + 0.34, 0.10, CREAM)
dots("cella_top", (-cx_ + 0.1, -cy_ + 0.1, CELLA_TOP + 0.10), (2 * cx_ - 0.2, 0, 0), (0, 2 * cy_ - 0.2, 0), 22, 13, 0.062, TEAL_DOT)

# ---------- L4 ceiling slab ----------
LAYER["cur"] = "slab"
box("slab_plate", 0, 0, SLAB_Z, 2 * 3.26, 2 * 2.26, 0.12, CREAM)
dots("slab_dots", (-3.06, -2.06, SLAB_Z + 0.12), (6.12, 0, 0), (0, 4.12, 0), 34, 23, 0.05, TEAL_DOT)

# ---------- L5 roof ----------
LAYER["cur"] = "roof"
box("roof_cornice", 0, 0, EAVE_Z - 0.10, 6.56, 4.56, 0.10, CREAM)
# prism
rv = [(-HL, -HW, EAVE_Z), (HL, -HW, EAVE_Z), (HL, HW, EAVE_Z), (-HL, HW, EAVE_Z), (-HL, 0, RIDGE_Z), (HL, 0, RIDGE_Z)]
rf = [(0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5), (0, 3, 2, 1)]
roof = new_mesh_obj("roof_prism", rv, rf, CREAM)
roof.data.materials.append(CREAM); roof.data.materials.append(LAV_BG)
roof.data.polygons[0].material_index = 0
roof.data.polygons[1].material_index = 0
roof.data.polygons[2].material_index = 1   # front pediment (-X)
roof.data.polygons[3].material_index = 0
roof.data.polygons[4].material_index = 0
wire_copy(roof, LAV_LINE, 0.016)

# pediment tint (slightly in front of the -X face), inset
tri_pts = [(-HL - 0.012, -HW + 0.12, EAVE_Z + 0.04), (-HL - 0.012, HW - 0.12, EAVE_Z + 0.04), (-HL - 0.012, 0, RIDGE_Z - 0.14)]
tri("pediment_fill", tri_pts, LAV_BG)

# dots on the visible -Y slope (denser centre) and +Y slope
slope_len = math.hypot(HW, RIDGE_Z - EAVE_Z)
def slope_mask(a, b):
    dx = (a - 0.5) / 0.56; dz = (b - 0.50) / 0.62
    d = math.sqrt(dx * dx + dz * dz)
    return max(0.34, min(1.0, 1.12 - d * 0.78))
K = (RIDGE_Z - EAVE_Z) / HW
SL_Y = HW - 0.05
SL_Z = SL_Y * K
dots("roof_dots_front", (-HL + 0.08, -SL_Y, RIDGE_Z - SL_Z), (2 * HL - 0.16, 0, 0), (0, SL_Y, SL_Z), 42, 16, 0.058, LAV_DOT, mask=lambda a, b: slope_mask(a, b))
dots("roof_dots_back", (-HL + 0.08, SL_Y, RIDGE_Z - SL_Z), (2 * HL - 0.16, 0, 0), (0, -SL_Y, SL_Z), 42, 16, 0.050, LAV_DOT, mask=lambda a, b: 0.62 + 0.3 * slope_mask(a, b), normal=(0, 0.41, 0.91))

# tree emblem on the front pediment (YZ plane at x = -HL - 0.02)
LAYER["cur"] = "tree"
def emblem_bar(name, y, z, length, angle_deg, width, material=INK):
    S = 1.34; zc = EAVE_Z + 0.40
    y *= S; z = zc + (z - zc) * S; length *= S; width *= S
    a = math.radians(angle_deg)
    dy, dz = math.cos(a) * length / 2, math.sin(a) * length / 2
    y0, z0 = y - dy, z - dz; y1, z1 = y + dy, z + dz
    w = width / 2
    x0 = -HL - 0.018; x1 = -HL - 0.026
    # bar in YZ plane as 3D box (depth in X)
    verts = [(x0, y0 - w, z0), (x0, y1 - w, z1), (x0, y1 + w, z1), (x0, y0 + w, z0),
             (x1, y0 - w, z0), (x1, y1 - w, z1), (x1, y1 + w, z1), (x1, y0 + w, z0)]
    faces = [(0, 1, 2, 3), (4, 7, 6, 5), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)]
    return new_mesh_obj(name, verts, faces, material)

tz = EAVE_Z + 0.42   # emblem centre height
emblem_bar("tree_trunk", 0, tz - 0.02, 0.44, 82, 0.055)
for k, (ang, ln, oy, oz) in enumerate([(38, 0.34, 0.07, 0.07), (142, 0.34, -0.07, 0.07), (12, 0.30, 0.12, 0.15), (168, 0.30, -0.12, 0.15), (62, 0.26, 0.02, 0.17), (118, 0.26, -0.02, 0.17)]):
    emblem_bar(f"tree_branch{k}", oy, tz + 0.02 + oz, ln, ang, 0.042)
# leaves: small angled tiles around the crown
for k in range(12):
    a = k * math.pi / 6 + 0.25
    ly = math.cos(a) * 0.225; lz = tz + 0.21 + math.sin(a) * 0.17
    emblem_bar(f"tree_leaf{k}", ly, lz, 0.10, k * 30 + 40, 0.05)
emblem_bar("tree_root1", 0.09, tz - 0.26, 0.22, 25, 0.045)
emblem_bar("tree_root2", -0.09, tz - 0.26, 0.22, 155, 0.045)

# ---------- camera / render settings ----------
scene = bpy.context.scene
try:
    scene.render.engine = 'CYCLES'
except Exception:
    pass
scene.cycles.samples = 24
scene.cycles.use_denoising = False
scene.cycles.max_bounces = 0
scene.cycles.transparent_max_bounces = 12
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.view_settings.view_transform = 'Standard'
try: scene.view_settings.look = 'None'
except Exception: pass
world = bpy.data.worlds.new("W"); scene.world = world; world.use_nodes = True
bg = next(n for n in world.node_tree.nodes if n.type == 'BACKGROUND')
bg.inputs[0].default_value = (0, 0, 0, 1); bg.inputs[1].default_value = 0.0

bpy.ops.object.camera_add()
cam = bpy.context.object; cam.name = "TempleCam"; cam.data.type = 'ORTHO'
scene.camera = cam
CAM_DIR = Vector((-1.34, -1.0, 0.80)).normalized()   # from target towards camera

def set_cam(target, ortho_scale, dist=40.0):
    t = Vector(target)
    cam.location = t + CAM_DIR * dist
    cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler()
    cam.data.ortho_scale = ortho_scale

OFFSETS = {"base": -0.92, "cols": 0.0, "cella": 0.92, "slab": 1.74, "roof": 2.92}
LAYERS = ["base", "cols", "cella", "slab", "roof"]

def apply_offsets(exploded):
    for o in bpy.data.objects:
        if o.type != 'MESH': continue
        lay = o.get("layer")
        if not lay: continue
        off = OFFSETS.get(lay, 0.0) if exploded else 0.0
        if not o.get("_based"):
            o["_bz"] = o.location.z; o["_based"] = 1
        o.location.z = o["_bz"] + off

def render(path, res):
    scene.render.resolution_x, scene.render.resolution_y = res
    scene.render.resolution_percentage = 100
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)

# 1) hero assembled
apply_offsets(False)
set_cam((0.18, 0.10, 1.98), 9.3)
render(os.path.join(OUT, "temple-hero.png"), (1300, 1200))

# 2) exploded layer renders (legacy PNG layers, kept for reference)
apply_offsets(True)
set_cam((0.25, 0.20, 2.95), 11.4)
for lay in LAYERS:
    for o in bpy.data.objects:
        if o.type == 'MESH':
            o.hide_render = (o.get("layer") != lay)
    render(os.path.join(OUT, f"layer-{lay}.png"), (1360, 1500))

# 2b) tour step composites: real 3D occlusion (front columns stay in front of the
#     cella), per-layer opacity and lifted parts. This is what the tour displays.
apply_offsets(False)
for o in bpy.data.objects:
    if o.type == 'MESH': o.hide_render = False
meshes = [o for o in bpy.data.objects if o.type == 'MESH']
for o in meshes:
    o["_bx"], o["_by"], o["_bz"] = o.location.x, o.location.y, o.location.z
orig_mats = {o.name: [m for m in o.data.materials] for o in meshes}

_faded = {}
def faded(m, op):
    if op >= 0.999: return m
    key = (m.name, round(op, 3))
    if key in _faded: return _faded[key]
    mm = m.copy(); mm.name = f"{m.name}~{op:.2f}"
    nt = mm.node_tree
    out = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL')
    em = next(n for n in nt.nodes if n.type == 'EMISSION')
    tr = nt.nodes.new('ShaderNodeBsdfTransparent')
    mix = nt.nodes.new('ShaderNodeMixShader')
    # Mix Shader: Fac=0 → emission (input 1), Fac=1 → transparent (input 2)
    mix.inputs[0].default_value = 1.0 - op
    nt.links.new(em.outputs[0], mix.inputs[1])
    nt.links.new(tr.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs[0])
    _faded[key] = mm
    return mm

# emblem offset (from the roof pediment onto the slab's back-left top face)
TREE_SLAB = (0.72, 0.95, -0.14)
STATES = [
    # Gathered: solid base, rest of the temple ghosted (assembled)
    ("tour-1.png", {}, {"base": 1, "cols": 0.13, "cella": 0.13, "slab": 0.13, "roof": 0.13, "tree": 0.13}, "roof"),
    # Reviewed: columns + cella solid, base/slab/roof ghosted, slab/roof hovering
    ("tour-2.png", {"slab": 0.34, "roof": 0.64}, {"base": 0.24, "cols": 1, "cella": 1, "slab": 0.22, "roof": 0.22, "tree": 0.5}, "slab"),
    # Written up: ceiling slab solid and lifted, the rest ghosted
    ("tour-3.png", {"slab": 0.55, "roof": 0.95}, {"base": 0.28, "cols": 0.30, "cella": 0.30, "slab": 1, "roof": 0.22, "tree": 1}, "slab"),
    # Your approval: body ghosted assembled, roof solid hovering above
    ("tour-4.png", {"roof": 0.60}, {"base": 0.3, "cols": 0.3, "cella": 0.3, "slab": 0.3, "roof": 1, "tree": 1}, "roof"),
]
for fname, dz, op, tree_on in STATES:
    for o in meshes:
        lay = o.get("layer")
        o.location.x, o.location.y = o["_bx"], o["_by"]
        o.location.z = o["_bz"] + dz.get(lay, 0.0)
        if lay == "tree":
            if tree_on == "slab":
                o.location.x += TREE_SLAB[0]; o.location.y += TREE_SLAB[1]
                o.location.z = o["_bz"] + TREE_SLAB[2] + dz.get("slab", 0.0)
            else:
                o.location.z = o["_bz"] + dz.get("roof", 0.0)
        mats = orig_mats[o.name]
        for i, m in enumerate(mats):
            o.data.materials[i] = faded(m, op.get(lay, 1.0))
    render(os.path.join(OUT, fname), (1360, 1500))

# assembled temple at the same layer camera/resolution (true occlusion for the confirmed state)
for o in meshes:
    o.location.x, o.location.y, o.location.z = o["_bx"], o["_by"], o["_bz"]
    mats = orig_mats[o.name]
    for i, m in enumerate(mats):
        o.data.materials[i] = m
for mm in _faded.values():
    bpy.data.materials.remove(mm)
render(os.path.join(OUT, "layers-assembled.png"), (1360, 1500))

# 3) GLB of the assembled temple with Principled materials (for Three.js)
apply_offsets(False)
for o in bpy.data.objects:
    if o.type == 'MESH':
        o.hide_render = False
# swap emission mats -> principled for glTF
for m in list(bpy.data.materials):
    if m.get("glb_hex") is None: continue
    nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    out = nt.nodes.new("ShaderNodeOutputMaterial"); bs = nt.nodes.new("ShaderNodeBsdfPrincipled")
    c = (*hexcol(m["glb_hex"]), 1)
    bs.inputs["Base Color"].default_value = c
    bs.inputs["Roughness"].default_value = 1.0
    for nm in ("Emission Color", "Emission"):
        if nm in bs.inputs:
            bs.inputs[nm].default_value = c; break
    if "Emission Strength" in bs.inputs: bs.inputs["Emission Strength"].default_value = 1.0
    if "Specular IOR Level" in bs.inputs: bs.inputs["Specular IOR Level"].default_value = 0.0
    nt.links.new(bs.outputs[0], out.inputs[0])
bpy.ops.object.select_all(action='DESELECT')
for o in bpy.data.objects:
    if o.type == 'MESH':
        o.select_set(True)
bpy.context.view_layer.objects.active = [o for o in bpy.data.objects if o.type == 'MESH'][0]
bpy.ops.export_scene.gltf(filepath=os.path.join(MODELS, "temple.glb"), export_format='GLB', use_selection=True, export_apply=True)
print("TEMPLE_DONE", sorted(f for f in os.listdir(OUT) if f.endswith(".png")), os.listdir(MODELS))
