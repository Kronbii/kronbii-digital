"""
CNRS-L: the range of it, as real equipment in its real materials: Rami's own
quad (from the rotor film), a field station, a dish, a camera, sensors, a
circuit board, a computer. A=case (fitted in a field case), A=laid (set out in
order on the page itself).
"""
import json, os, random, runpy, sys
os.environ["S"] = "1"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from studio import *

HERE = os.path.dirname(os.path.abspath(__file__))
A = os.environ.get("A", "case")


def matte(name, color, rough=0.6):
    """fine-blasted: a hair of grain, no shine"""
    m = mat(name, color, rough)
    t = m.node_tree
    co, nz, bp = t.nodes.new("ShaderNodeTexCoord"), t.nodes.new("ShaderNodeTexNoise"), t.nodes.new("ShaderNodeBump")
    nz.inputs["Scale"].default_value, nz.inputs["Detail"].default_value = 160, 3
    bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = 0.07, 0.003
    for a, b in ((co.outputs["Object"], nz.inputs["Vector"]), (nz.outputs["Fac"], bp.inputs["Height"]), (bp.outputs["Normal"], bsdf(m).inputs["Normal"])):
        t.links.new(a, b)
    return m


PALE = matte("powder coat", "#c4c6c1", 0.42)
OLIVE = matte("grey door", "#aeb1ab", 0.42)
MASK = mat("solder mask", "#124a2c", 0.28, Coat_Weight=0.5, Coat_Roughness=0.15)
BLACK = mat("anodised", "#1b1c1c", 0.36, 0.75)
SATIN = matte("satin", "#5b5e5c", 0.46)
bsdf(SATIN).inputs["Metallic"].default_value = 0.85
STEEL = mat("stainless", "#b9bcbc", 0.24, 1.0)
DEEP = matte("foam", "#1c1d1a", 0.95)
SHELL = matte("case shell", "#3a3d30", 0.5)
DARK = matte("graphite", "#2a2c26", 0.5)
ALU = mat("satin metal", "#cfd1ca", 0.3, 1.0)
BRASS = mat("brass", "#c39a52", 0.3, 1.0)
GLASS = mat("glass", "#0b1012", 0.05, Coat_Weight=1.0, Coat_Roughness=0.03)
CELL = mat("cells", "#141c2c", 0.34, Coat_Weight=0.35, Coat_Roughness=0.25)


def rr(x0, y0, x1, y1, r, n=9):
    out = []
    for cx, cy, a0 in ((x1 - r, y1 - r, 0), (x0 + r, y1 - r, 90), (x0 + r, y0 + r, 180), (x1 - r, y0 + r, 270)):
        out += [(cx + r * math.cos(math.radians(a0 + 90 * k / n)), cy + r * math.sin(math.radians(a0 + 90 * k / n))) for k in range(n + 1)]
    return out


def disc(cx, cy, r, n=72):
    return [(cx + r * math.cos(2 * math.pi * k / n), cy + r * math.sin(2 * math.pi * k / n)) for k in range(n)]


def plate(name, loops, z0, z1, bevel, m, parent=None, res=4):
    """flat outlines (the first one outside, the rest holes) given a thickness, edges rounded"""
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions, cu.fill_mode = "2D", "BOTH"
    cu.extrude, cu.bevel_depth, cu.bevel_resolution, cu.offset = (z1 - z0) / 2 - bevel, bevel, res, -bevel
    for lp in loops:
        sp = cu.splines.new("POLY")
        sp.points.add(len(lp) - 1)
        for q, p in zip(sp.points, lp):
            q.co = (p[0], p[1], 0, 1)
        sp.use_cyclic_u = True
    o = bpy.data.objects.new(name, cu)
    sc.collection.objects.link(o)
    me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(o)
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.translate(bm, vec=(0, 0, (z0 + z1) / 2), verts=bm.verts)
    bm.to_mesh(me)
    bm.free()
    return finish(bpy.data.objects.new(name, me), m, parent, angle=40)


def slab(name, x0, y0, z0, x1, y1, z1, r, bevel, m, parent=None):
    return plate(name, [rr(x0, y0, x1, y1, r)], z0, z1, bevel, m, parent)


def lens(parent, at, r, deep, m=None):
    """a barrel with its rings and glass, looking along -y"""
    e = empty("lens", parent)
    e.location = at
    e.rotation_euler = (math.radians(90), 0, 0)
    d = deep
    lathe("barrel", [(0, 0), (r * 0.94, 0), (r * 0.94, d * 0.30), (r * 0.89, d * 0.33), (r * 0.89, d * 0.40), (r, d * 0.43), (r, d * 0.96), (r * 0.97, d), (r * 0.84, d), (r * 0.80, d * 0.90), (0, d * 0.90)], m or DARK, e, n=72)
    lathe("ring", [(r * 0.80, d * 0.905), (r * 0.80, d * 0.955), (r * 0.62, d * 0.915), (r * 0.62, d * 0.905)], ALU, e, n=72)
    lathe("glass", [(0, d * 0.99), (r * 0.25, d * 0.982), (r * 0.48, d * 0.955), (r * 0.63, d * 0.91)], GLASS, e, n=72)
    return e


# ------------------------------------------------------------ the things; each stands on z = 0, facing -y
def quad():
    """Rami's 5-inch quad, as in the film"""
    e, h = empty("quad"), empty("quad scale")
    h.parent = e
    with bpy.data.libraries.load(f"{HERE}/quad.blend") as (src, dst):
        dst.objects = src.objects
    pts = []
    for o in dst.objects:
        sc.collection.objects.link(o)
    bpy.context.view_layer.update()
    for o in dst.objects:
        if o.type == "MESH":
            pts += [o.matrix_world @ Vector(c) for c in o.bound_box]
        if o.parent is None:
            o.parent = h
    lo = [min(p[i] for p in pts) for i in range(3)]
    k = 1.0 / (max(p[0] for p in pts) - lo[0])
    h.scale, h.location = (k, k, k), (0, 0, -lo[2] * k)
    return e


def slr():
    """a camera on its back, its lens up; one unit is a millimetre before `put` scales it"""
    e, c = empty("slr"), empty("lay")
    c.parent, c.rotation_euler = e, (0, math.radians(-90), 0)
    c.location = (0, 0, 30)
    skin, body_, rub = mat("skin", "#101112", 0.72), mat("shell", "#1a1b1d", 0.38, 0.1), mat("rubber", "#0b0b0b", 0.8)
    box("body", (-30, -68, 9), (24, 66, 98), skin, c, bevel=9, seg=6)
    box("front", (18, -46, 14), (30, 56, 94), body_, c, bevel=7, seg=5)
    box("grip", (6, -72, 11), (44, -42, 92), skin, c, bevel=12, seg=7)
    box("prism", (-26, -26, 90), (34, 30, 122), body_, c, bevel=12, seg=6)
    box("shoe", (-18, -9, 121), (2, 11, 124), STEEL, c, bevel=0.6)
    cyl("shutter", (22, -56, 91), (24, -56, 97), 7, STEEL, c)
    cyl("dial", (-8, 50, 97), (-8, 50, 105), 13, body_, c)
    l = empty("barrel", c)
    l.location, l.rotation_euler = (30, 2, 54), (0, math.radians(90), 0)
    lathe("tube", [(30, 0), (35, 2), (35, 22), (33.5, 23), (33.5, 25), (36, 26), (36, 62), (34, 64), (34, 72), (37, 78), (37, 92), (36, 94), (33, 94), (33, 88), (31, 80), (0, 80)], body_, l)
    for a, b in ((30, 58), (80, 90)):
        bm = bmesh.new()
        for k in range(72):
            bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Rotation(k * 2 * math.pi / 72, 4, "Z") @ Matrix.Translation((37.2, 0, (a + b) / 2)) @ Matrix.Diagonal((2.0, 1.9, b - a, 1)))
        from_bm("ribs", bm, rub, l, bevel=0.3)
    lathe("line", [(36.2, 73), (36.8, 73.4), (36.8, 75.2), (36.2, 75.6)], mat("red line", "#b3261c", 0.35), l)
    lathe("front glass", [(0, 89), (10, 88.4), (20, 86.6), (28, 83.8), (31, 82)], mat("coated glass", "#0a1420", 0.03, Coat_Weight=1.0, Coat_Roughness=0.02, Coat_Tint=(0.5, 0.75, 1, 1)), l)
    return e


def station(flat=False):
    e = empty("station")
    lathe("foot", [(0, 0), (0.24, 0), (0.25, 0.01), (0.25, 0.035), (0.235, 0.05), (0.07, 0.055), (0.05, 0.10), (0, 0.10)], PALE, e)
    cyl("mast", (0, 0, 0.05), (0, 0, 1.62), 0.026, ALU, e, bevel=0)
    slab("box", -0.17, -0.20, 0.42, 0.17, -0.03, 0.86, 0.03, 0.018, PALE, e)
    slab("door", -0.145, -0.212, 0.45, 0.145, -0.195, 0.83, 0.02, 0.005, OLIVE, e)
    cyl("latch", (0.11, -0.21, 0.64), (0.11, -0.228, 0.64), 0.018, ALU, e, bevel=0.003)
    for x in (-0.08, 0.0, 0.08):
        cyl("gland", (x, -0.115, 0.425), (x, -0.115, 0.385), 0.018, DARK, e, bevel=0.003)
    wire("lead", [(0, -0.115, 0.39), (0, -0.115, 0.28), (0.02, -0.05, 0.24), (0.035, -0.02, 0.34), (0.034, -0.01, 0.9), (0.034, -0.01, 1.1)], 0.008, DARK, e)
    p = empty("panel", e)
    p.location, p.rotation_euler = ((0, -0.06, 1.14), (math.radians(90), 0, 0)) if flat else ((0, -0.09, 1.17), (math.radians(42), 0, 0))
    slab("frame", -0.32, -0.21, -0.014, 0.32, 0.21, 0.012, 0.012, 0.005, ALU, p)
    for i in range(4):
        for j in range(3):
            slab("cell", -0.300 + i * 0.151, -0.192 + j * 0.129, 0.010, -0.300 + i * 0.151 + 0.147, -0.192 + j * 0.129 + 0.125, 0.0145, 0.012, 0.001, CELL, p)
    cyl("strut", (0, -0.01, 1.05), (0, -0.09, 1.16), 0.014, DARK, e, bevel=0)
    cyl("bar", (-0.20, 0, 1.47), (0.20, 0, 1.47), 0.014, ALU, e, bevel=0)
    lathe("dome", [(0, 0), (0.075, 0), (0.080, 0.01), (0.080, 0.035), (0.070, 0.06), (0.045, 0.082), (0, 0.092)], PALE, e).location = (-0.20, 0, 1.485)
    cyl("aerial", (0.20, 0, 1.47), (0.20, 0, 1.56), 0.018, DARK, e, bevel=0.003)
    cyl("aerial tip", (0.20, 0, 1.55), (0.20, 0, 1.86), 0.010, DARK, e, bevel=0.003)
    lathe("cap", [(0, 0), (0.03, 0), (0.03, 0.02), (0, 0.03)], DARK, e).location = (0, 0, 1.62)
    return e


def camera_(foot=True):
    e = empty("camera")
    slab("body", -0.17, -0.27, 0.28, 0.17, 0.27, 0.58, 0.05, 0.03, PALE, e)
    slab("roof", -0.185, -0.36, 0.585, 0.185, 0.25, 0.612, 0.05, 0.010, OLIVE, e)
    lens(e, (0, -0.265, 0.43), 0.125, 0.17)
    for s in (-1, 1):
        for k in range(5):
            slab("fin", 0.168 * s - 0.006, 0.02 + k * 0.04, 0.34, 0.168 * s + 0.006, 0.036 + k * 0.04, 0.52, 0.004, 0.002, DARK, e)
    cyl("plug", (0.07, 0.27, 0.40), (0.07, 0.33, 0.40), 0.035, DARK, e, bevel=0.004)
    if foot:
        cyl("neck", (0, 0.03, 0.05), (0, 0.03, 0.29), 0.045, ALU, e, bevel=0.004)
        lathe("knuckle", [(0, 0.17), (0.07, 0.17), (0.075, 0.18), (0.075, 0.23), (0.07, 0.24), (0, 0.24)], DARK, e).location = (0, 0.03, 0)
        lathe("foot", [(0, 0), (0.17, 0), (0.18, 0.01), (0.18, 0.04), (0.165, 0.055), (0, 0.055)], PALE, e).location = (0, 0.03, 0)
    return e


def puck():
    """a scanning sensor"""
    e = empty("puck")
    lathe("base", [(0, 0), (0.235, 0), (0.245, 0.01), (0.245, 0.10), (0.235, 0.112), (0, 0.112)], BLACK, e)
    lathe("window", [(0, 0.112), (0.222, 0.112), (0.222, 0.25), (0, 0.25)], GLASS, e)
    lathe("top", [(0, 0.25), (0.235, 0.25), (0.245, 0.262), (0.245, 0.30), (0.230, 0.335), (0.19, 0.350), (0, 0.352)], SATIN, e)
    cyl("socket", (0.0, 0.23, 0.055), (0.0, 0.30, 0.055), 0.032, DARK, e, bevel=0.004)
    return e


def probe(h=0.62):
    """a sensor made to go in the ground or a wall"""
    e = empty("probe")
    lathe("tip", [(0, 0), (0.035, 0.0), (0.07, 0.03), (0.07, 0.22), (0.066, 0.225), (0.066, 0.235), (0.07, 0.24)], ALU, e)
    for k in range(5):
        lathe("slot", [(0.0705, 0.06 + k * 0.028), (0.0715, 0.062 + k * 0.028), (0.0715, 0.072 + k * 0.028), (0.0705, 0.074 + k * 0.028)], DARK, e)
    lathe("body", [(0.07, 0.24), (0.088, 0.25), (0.088, h - 0.10), (0.080, h - 0.085), (0.080, h - 0.06), (0.088, h - 0.05), (0.088, h - 0.01), (0.075, h), (0, h)], STEEL, e)
    lathe("band", [(0.0885, 0.36), (0.0905, 0.363), (0.0905, 0.397), (0.0885, 0.40)], BLACK, e)
    cyl("gland", (0, 0, h), (0, 0, h + 0.06), 0.03, DARK, e, bevel=0.005)
    return e


def board(m=MASK):
    """lies on its back, parts up"""
    e = empty("board")
    W, H, T = 0.62, 0.42, 0.045
    holes = [disc(x, y, 0.028, 32) for x in (-W + 0.07, W - 0.07) for y in (-H + 0.07, H - 0.07)]
    plate("pcb", [rr(-W, -H, W, H, 0.05), *holes], 0, T, 0.006, m, e, res=2)
    for x in (-W + 0.07, W - 0.07):
        for y in (-H + 0.07, H - 0.07):
            plate("eye", [disc(x, y, 0.045, 40), disc(x, y, 0.029, 40)], T - 0.002, T + 0.003, 0.001, BRASS, e, res=1)
    slab("chip", -0.16, -0.12, T, 0.12, 0.16, T + 0.04, 0.012, 0.006, DARK, e)
    cyl("dot", (-0.125, 0.125, T + 0.038), (-0.125, 0.125, T + 0.0405), 0.013, PALE, e, bevel=0)
    for k in range(11):
        t_ = -0.135 + k * 0.0235
        for s in (0, 1):
            box("leg", (t_ - 0.004, (-0.152 if s == 0 else 0.158), T), (t_ + 0.004, (-0.118 if s == 0 else 0.192), T + 0.012), ALU, e, bevel=0)
            box("leg", ((-0.192 if s == 0 else 0.118), t_ + 0.017 - 0.004, T), ((-0.158 if s == 0 else 0.152), t_ + 0.017 + 0.004, T + 0.012), ALU, e, bevel=0)
    slab("can", 0.24, 0.02, T, 0.52, 0.28, T + 0.055, 0.015, 0.008, ALU, e)
    slab("usb", -0.10, -H - 0.03, T, 0.06, -H + 0.12, T + 0.06, 0.02, 0.006, ALU, e)
    slab("mouth", -0.075, -H - 0.034, T + 0.016, 0.035, -H - 0.02, T + 0.046, 0.006, 0.002, DARK, e)
    slab("header", -0.44, H - 0.115, T, 0.16, H - 0.045, T + 0.05, 0.004, 0.003, DARK, e)
    for k in range(13):
        for j in (0, 1):
            x, y = -0.42 + k * 0.0465, H - 0.098 + j * 0.036
            box("pin", (x - 0.0065, y - 0.0065, T + 0.045), (x + 0.0065, y + 0.0065, T + 0.15), BRASS, e, bevel=0.002)
    for x, y, r, h in ((-0.40, 0.10, 0.052, 0.12), (-0.40, -0.04, 0.052, 0.12), (-0.40, -0.19, 0.036, 0.09)):
        lathe("cap", [(0, 0), (r, 0), (r, h * 0.12), (r * 0.93, h * 0.17), (r, h * 0.22), (r, h * 0.95), (r * 0.92, h), (0, h)], ALU, e, n=40).location = (x, y, T)
        lathe("band", [(r * 1.004, h * 0.55), (r * 1.004, h * 0.95)], DARK, e, n=40).location = (x, y, T)
    random.seed(2)
    for x0, y0, n, sx, sy in ((0.22, -0.10, 5, 0.062, 0), (0.22, -0.16, 5, 0.062, 0), (0.24, -0.27, 4, 0.0, -0.0)):
        for k in range(n if sx else 1):
            x = x0 + k * sx
            box("part", (x - 0.017, y0 - 0.011, T), (x + 0.017, y0 + 0.011, T + 0.018), PALE if k % 2 else DARK, e, bevel=0.002)
    slab("relay", 0.20, -0.36, T, 0.40, -0.23, T + 0.10, 0.01, 0.008, PALE, e)
    slab("small", -0.30, -0.33, T, -0.17, -0.22, T + 0.03, 0.008, 0.004, DARK, e)
    return e


def dish(up=48, foot=True):
    e = empty("dish")
    if foot:
      lathe("foot", [(0, 0), (0.21, 0), (0.22, 0.01), (0.22, 0.04), (0.205, 0.055), (0.06, 0.06), (0.045, 0.10), (0, 0.10)], PALE, e)
    if foot:
        cyl("post", (0, 0, 0.05), (0, 0, 0.42), 0.036, ALU, e, bevel=0)
    h = empty("head", e)
    h.location, h.rotation_euler = (0, 0, 0.47), (math.radians(90 - up), 0, 0)
    if foot:
        ball("joint", (0, 0, 0), 0.07, DARK, h)
    R, dp = 0.50, 0.16
    prof = [(R * k / 26, 0.09 + dp * (k / 26) ** 2) for k in range(27)]
    lathe("bowl", prof + [(R + 0.012, 0.09 + dp + 0.004), (R + 0.012, 0.09 + dp - 0.014)] + [(r, z - 0.026) for r, z in reversed(prof[:-1])], PALE, h, n=128)
    f = Vector((0, 0, 0.09 + dp + 0.24))
    for k in range(3):
        a = math.radians(90 + 120 * k)
        cyl("strut", (0.93 * R * math.cos(a), 0.93 * R * math.sin(a), 0.09 + dp * 0.88), f, 0.009, DARK, h, bevel=0)
    lathe("feed", [(0, -0.075), (0.042, -0.075), (0.05, -0.06), (0.034, 0.0), (0.034, 0.05), (0.026, 0.06), (0, 0.06)], OLIVE, h).location = f
    lathe("hub", [(0, 0.0), (0.09, 0.0), (0.10, 0.02), (0.10, 0.075), (0, 0.085)], DARK, h)
    return e


def computer():
    """a rugged machine that runs the rest"""
    e = empty("computer")
    slab("case", -0.46, -0.30, 0.035, 0.46, 0.30, 0.37, 0.03, 0.014, BLACK, e)
    for k in range(17):
        slab("fin", -0.40 + k * 0.05 - 0.008, -0.26, 0.365, -0.40 + k * 0.05 + 0.008, 0.26, 0.405, 0.005, 0.003, BLACK, e)
    slab("face", -0.42, -0.308, 0.075, 0.42, -0.295, 0.335, 0.03, 0.004, DARK, e)
    for k in range(3):
        slab("bay", -0.385 + k * 0.17, -0.318, 0.10, -0.235 + k * 0.17, -0.302, 0.31, 0.012, 0.004, BLACK, e)
        cyl("pull", (-0.31 + k * 0.17 - 0.04, -0.326, 0.14), (-0.31 + k * 0.17 + 0.04, -0.326, 0.14), 0.007, ALU, e, bevel=0)
    for k in range(3):
        cyl("port", (0.19 + k * 0.085, -0.300, 0.16), (0.19 + k * 0.085, -0.322, 0.16), 0.030, ALU, e, bevel=0.003)
        cyl("hole", (0.19 + k * 0.085, -0.322, 0.16), (0.19 + k * 0.085, -0.3235, 0.16), 0.019, DARK, e, bevel=0)
    cyl("knob", (0.355, -0.300, 0.265), (0.355, -0.325, 0.265), 0.028, BLACK, e, bevel=0.004)
    for x in (-0.36, 0.36):
        for y in (-0.2, 0.2):
            cyl("foot", (x, y, 0), (x, y, 0.045), 0.045, DARK, e, bevel=0.004)
    return e


GOLD = mat("gold plate", "#e0b154", 0.24, 1.0)
CEDAR_MASK = mat("cedar mask", "#0f5a33", 0.26, Coat_Weight=0.6, Coat_Roughness=0.12)
COPPER = mat("copper under the mask", "#2f8f58", 0.30, 0.35, Coat_Weight=0.6, Coat_Roughness=0.12)


def cedar_board():
    """a circuit board cut as the flag's cedar (cedar_board.py): 2 units tall, lies on its back, parts up"""
    e = empty("cedar board")
    d = json.load(open(f"{HERE}/cedar_board.json"))
    T = 0.045
    plate("cedar pcb", [d["outline"], *[disc(x, y, 0.013, 28) for x, y in d["holes"]]], 0, T, 0.006, CEDAR_MASK, e, res=2)
    plate("rim", d["rim"], T - 0.002, T + 0.0016, 0.0005, GOLD, e, res=1)
    for x, y in d["holes"]:
        plate("eye", [disc(x, y, 0.024, 36), disc(x, y, 0.0135, 36)], T - 0.002, T + 0.003, 0.001, GOLD, e, res=1)
    bm = bmesh.new()
    for t in d["traces"]:  # a flat strip along each lane, round at its corners
        for (ax, ay), (bx, by) in zip(t, t[1:]):
            L = math.hypot(bx - ax, by - ay)
            nx, ny = -(by - ay) / L * 0.0044, (bx - ax) / L * 0.0044
            bm.faces.new([bm.verts.new((x, y, T + 0.0024)) for x, y in ((ax - nx, ay - ny), (bx - nx, by - ny), (bx + nx, by + ny), (ax + nx, ay + ny))])
        for x, y in t[1:-1]:
            bm.faces.new([bm.verts.new((*p, T + 0.0025)) for p in disc(x, y, 0.0044, 12)])
    from_bm("lanes", bm, COPPER, e).modifiers.clear()
    for x, y, r in d["pads"]:
        plate("pad", [disc(x, y, r, 40), disc(x, y, r * 0.42, 24)], T - 0.002, T + 0.0045, 0.0015, GOLD, e, res=1)
        cyl("via", (x, y, T + 0.0005), (x, y, T + 0.0012), r * 0.42, BLACK, e, bevel=0)
    for x in d["fingers"]:
        slab("contact", x - 0.0135, -0.995, T - 0.002, x + 0.0135, -0.872, T + 0.004, 0.006, 0.0012, GOLD, e)
    cx, cy, h = d["chip"]
    slab("chip", cx - h, cy - h, T, cx + h, cy + h, T + 0.034, 0.010, 0.005, DARK, e)
    cyl("dot", (cx - h + 0.022, cy + h - 0.022, T + 0.0335), (cx - h + 0.022, cy + h - 0.022, T + 0.0350), 0.008, PALE, e, bevel=0)
    for t in d["traces"]:  # a leg wherever a lane meets the chip
        for x, y in (t[0], t[-1]):
            if max(abs(x - cx), abs(y - cy)) < h + 0.05:
                sx, sy = (0.018, 0.005) if abs(x - cx) > abs(y - cy) else (0.005, 0.018)
                box("leg", (x - sx, y - sy, T), (x + sx, y + sy, T + 0.010), ALU, e, bevel=0)
    # a few small parts, where a real one has them
    for x, y, a in ((-0.10, 0.80, 0), (0.10, 0.80, 0), (-0.10, 0.50, 90), (0.10, 0.50, 90), (-0.16, -0.32, 90), (0.16, -0.32, 90)):
        p = empty("part", e)
        p.location, p.rotation_euler = (x, y, T), (0, 0, math.radians(a))
        box("body", (-0.012, -0.010, 0), (0.012, 0.010, 0.014), DARK, p, bevel=0.0015)
        for s in (-1, 1):
            box("end", (s * 0.016 - 0.006, -0.0105, 0), (s * 0.016 + 0.006, 0.0105, 0.0145), ALU, p, bevel=0.0015)
    return e


def cone(h=1.0):
    """a cedar of Lebanon's cone: a barrel of broad thin scales, stands on its foot"""
    e = empty("cone")
    m = mat("cone", "#8d7148", 0.62)
    t = m.node_tree
    vc = t.nodes.new("ShaderNodeVertexColor"); vc.layer_name = "tone"
    rp = t.nodes.new("ShaderNodeValToRGB")
    for k, (pos, c) in enumerate(((0.0, "#4e3a22"), (0.62, "#8f7349"), (1.0, "#cdb488"))):
        q = rp.color_ramp.elements[k] if k < 2 else rp.color_ramp.elements.new(pos)
        q.position, q.color = pos, (*lin(c), 1)
    t.links.new(vc.outputs["Color"], rp.inputs["Fac"]); t.links.new(rp.outputs["Color"], bsdf(m).inputs["Base Color"])
    R = lambda z: 0.30 * h * max(0.02, math.sin(math.pi * min(1, max(0, 0.07 + 0.925 * z / h)))) ** 0.52
    bm = bmesh.new()
    tone = bm.loops.layers.color.new("tone")
    N = 260
    rnd = random.Random(4)
    for k in range(N):
        z = h * (0.02 + 0.965 * (k + 0.5) / N)
        a0, r = k * 2.399963, R(z)
        w, tall, j = 0.19 * h * (0.35 + 0.65 * r / (0.30 * h)), 0.085 * h * (0.45 + 0.55 * r / (0.30 * h)), rnd.uniform(-0.12, 0.12)
        g = []
        U_, V_ = 10, 6
        for v in range(V_ + 1):
            row = []
            for u in range(U_ + 1):
                x = 2 * u / U_ - 1
                top = tall * (1 - 0.42 * abs(x) ** 2.4)
                zz = z - 0.03 * h + top * v / V_
                lift = 0.004 * h + 0.022 * h * (v / V_) ** 1.6 * (1 - 0.35 * x * x)
                rr_ = R(min(max(zz, 0), h)) + lift
                a = a0 + x * w / 2 / max(r, 0.05 * h)
                row.append(bm.verts.new((rr_ * math.cos(a), rr_ * math.sin(a), zz)))
            g.append(row)
        for v in range(V_):
            for u in range(U_):
                f = bm.faces.new((g[v][u], g[v][u + 1], g[v + 1][u + 1], g[v + 1][u]))
                for lp in f.loops:
                    i = v + (1 if lp.vert in g[v + 1] else 0)
                    c = min(1, max(0, (i / V_) ** 3 * 0.55 + 0.45 + j - (0.30 if i < 2 else 0)))
                    lp[tone] = (c, c, c, 1)
    o = from_bm("scales", bm, m, e, angle=60)
    o.modifiers.clear()
    o.modifiers.new("t", "SOLIDIFY").thickness = 0.007 * h
    lathe("core", [(0, 0.0)] + [(R(h * q / 20) * 0.98, h * q / 20) for q in range(21)] + [(0, h * 0.995)], mat("core", "#80643c", 0.8), e)
    return e


NEEDLE = mat("needle", "#56734a", 0.5)
BARK = matte("bark", "#5d4a37", 0.85)


def sprig(L=2.6, seed=5, side=7):
    """a branch of cedar lying along +x: needles in rosettes on short spurs, finer twigs to both sides"""
    e = empty("sprig")
    rnd = random.Random(seed)
    bm = bmesh.new()
    def rosette(p, up, size):
        x = up.orthogonal().normalized(); y = up.cross(x)
        for k in range(34):
            a, el = k * 2.39996, rnd.uniform(0.10, 1.25)
            d = (x * math.cos(a) + y * math.sin(a)) * math.cos(el) + up * math.sin(el)
            if p.z + d.z * size < 0.012: d.z = (0.012 - p.z) / size
            s = d.cross(up).normalized() * 0.0048
            l = size * rnd.uniform(0.8, 1.12)
            n = s.cross(d).normalized() * 0.004
            q = [p + s, p + n, p - s]
            r = [v + d * l * 0.75 for v in q]
            q, r, tip = [bm.verts.new(v) for v in q], [bm.verts.new(v) for v in r], bm.verts.new(p + d * l)
            for i in range(3):
                bm.faces.new((q[i], q[(i + 1) % 3], r[(i + 1) % 3], r[i])); bm.faces.new((r[i], r[(i + 1) % 3], tip))
    def twig(pts, r0, r1, step, size):
        cu = bpy.data.curves.new("twig", "CURVE"); cu.dimensions, cu.bevel_depth, cu.bevel_resolution = "3D", 1.0, 3
        sp = cu.splines.new("POLY"); sp.points.add(len(pts) - 1)
        for i, (q, p) in enumerate(zip(sp.points, pts)):
            q.co, q.radius = (*p, 1), r0 + (r1 - r0) * i / (len(pts) - 1)
        o = bpy.data.objects.new("twig", cu); sc.collection.objects.link(o); o.data.materials.append(BARK); o.parent = e
        acc, k = 0.0, 0
        for a, b in zip(pts, pts[1:]):
            seg = (b - a).length
            while acc < seg:
                p, d = a.lerp(b, acc / seg), (b - a).normalized()
                w = d.cross(Vector((0, 0, 1))).normalized()
                phi = (0.25, 2.9, 1.5, 0.75, 2.3)[k % 5] + rnd.uniform(-0.25, 0.25)
                up = (w * math.cos(phi) + Vector((0, 0, 1)) * math.sin(phi) + d * 0.35).normalized()
                rosette(p + up * 0.03, up, size * rnd.uniform(0.85, 1.1)); k += 1; acc += step
            acc -= seg
        rosette(pts[-1], (pts[-1] - pts[-2]).normalized(), size)
    main = [Vector((L * q / 14, 0.06 * math.sin(q / 14 * 3.4) * L / 2.6, 0.10 + 0.015 * math.sin(q))) for q in range(15)]
    twig(main, 0.034, 0.010, 0.125, 0.165)
    for k in range(side):
        q = 0.16 + 0.70 * k / max(1, side - 1); i = int(q * 14); s = 1 if k % 2 else -1
        a = main[i].lerp(main[i + 1], q * 14 - i); l = 0.80 * (1 - 0.62 * q) * rnd.uniform(0.85, 1.1)
        an = math.radians(48) * s
        twig([a + Vector((math.cos(an - s * 0.28 * v) * l * v, math.sin(an - s * 0.28 * v) * l * v, 0.03 * math.sin(v * 3))) for v in (0, 0.25, 0.5, 0.75, 1.0)], 0.015, 0.006, 0.105, 0.15)
    from_bm("needles", bm, NEEDLE, e, angle=180).modifiers.clear()
    return e


def lead(a, b, up=0.12, r=0.015, m=None, bend=0.5):
    """a cable on the ground from a to b, leaving a and arriving at b along x"""
    (ax, ay, az), (bx, by, bz) = a, b
    mx = ax + (bx - ax) * bend
    s = 1 if mx < bx else -1
    slab("plug", bx - 0.055, by - 0.036, bz - 0.022, bx + 0.055, by + 0.036, bz + 0.040, 0.008, 0.006, PALE, root)
    slab("plug lip", bx - s * 0.065 - 0.012, by - 0.028, bz - 0.014, bx - s * 0.065 + 0.012, by + 0.028, bz + 0.030, 0.006, 0.004, DARK, root)
    bx -= s * 0.07
    wire("lead", [a, (ax + (mx - ax) * 0.5, ay, max(0.02, az * 0.5)), (mx, ay, 0.02), (mx, by, 0.02), (bx + (mx - bx) * 0.45, by, 0.05), (bx + (mx - bx) * 0.12, by, bz + 0.03), b], r, m or DARK, root)


def tab(at, w=0.36, h=0.24, rot=(90, 0, 0), parent=None):
    """the flag, a woven tab"""
    me = bpy.data.meshes.new("tab")
    me.from_pydata([(-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0)], [], [(0, 1, 2, 3)])
    uv = me.uv_layers.new(name="uv")
    for l, c in zip(uv.data, ((0, 0), (1, 0), (1, 1), (0, 1))):
        l.uv = c
    m = mat("weave", "#ffffff", 0.85)
    im = m.node_tree.nodes.new("ShaderNodeTexImage")
    im.image = bpy.data.images.load(f"{HERE}/flag.png")
    m.node_tree.links.new(im.outputs["Color"], bsdf(m).inputs["Base Color"])
    o = finish(bpy.data.objects.new("tab", me), m, parent)
    o.modifiers.clear()
    o.modifiers.new("t", "SOLIDIFY").thickness = 0.012
    o.location, o.rotation_euler = at, tuple(math.radians(v) for v in rot)
    return o


def patch(at, w, h, parent):
    """the flag as a woven patch lying on the ground, with a stitched edge; one like it is on Rami's backpack"""
    e = empty("patch", parent)
    e.location = at
    slab("backing", -w / 2, -h / 2, 0, w / 2, h / 2, 0.020, 0.022, 0.006, mat("backing", "#e9e8e2", 0.9), e)
    t = tab((0, 0, 0.0225), w - 0.05, h - 0.05, (0, 0, 0), e)
    t.modifiers.clear()
    m = t.data.materials[0].node_tree  # the weave: fine ribs across
    co, wv, bp = m.nodes.new("ShaderNodeTexCoord"), m.nodes.new("ShaderNodeTexWave"), m.nodes.new("ShaderNodeBump")
    wv.inputs["Scale"].default_value, wv.bands_direction = 34, "DIAGONAL"
    bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = 0.35, 0.004
    m.links.new(co.outputs["Object"], wv.inputs["Vector"]); m.links.new(wv.outputs["Color"], bp.inputs["Height"])
    m.links.new(bp.outputs["Normal"], bsdf(t.data.materials[0]).inputs["Normal"])
    bm = bmesh.new()  # the stitched edge: short threads, side by side
    n = 0
    path = rr(-w / 2 + 0.012, -h / 2 + 0.012, w / 2 - 0.012, h / 2 - 0.012, 0.02)
    path = [Vector((*p, 0.018)) for p in path] + [Vector((*path[0], 0.018))]
    for a, b in zip(path, path[1:]):
        L = (b - a).length
        for k in range(max(1, int(L / 0.0105))):
            p = a.lerp(b, (k + 0.5) / max(1, int(L / 0.0105)))
            q = (b - a).to_track_quat("Y", "Z").to_matrix().to_4x4()
            bmesh.ops.create_uvsphere(bm, u_segments=8, v_segments=5, radius=1, matrix=Matrix.Translation(p) @ q @ Matrix.Diagonal((0.022, 0.0062, 0.011, 1)))
    from_bm("stitches", bm, mat("thread", "#c02129", 0.6), e, angle=180).modifiers.clear()
    return e


def put(o, at, turn=0, k=1.0, lay=None, parent=None):
    """set a thing down: where, which way round, how large; lay = tipped over (degrees about x, y)"""
    h = empty("at", parent)
    h.location, h.rotation_euler, h.scale = at, (0, 0, math.radians(turn)), (k, k, k)
    o.parent = h
    if lay:
        o.rotation_euler = tuple(math.radians(v) for v in lay)
    return h


def floor():
    o = box("floor", (-16, -16, -0.1), (16, 16, 0), mat("floor", "#cfd0c4", 0.9), None, bevel=0)
    o.is_shadow_catcher = True


if A == "case":
    root = empty("case")
    X, Y, r = 2.42, 1.66, 0.09
    pockets = [
        rr(-2.24, 0.00, -0.50, 1.48, r), disc(0.33, 0.74, 0.70, 96), rr(1.18, 0.56, 2.24, 1.48, r), disc(1.47, 0.24, 0.27, 72), disc(1.97, 0.24, 0.17, 60),
        rr(-2.24, -0.86, 0.28, -0.15, r), rr(-2.24, -1.48, -1.02, -1.02, r), rr(-0.86, -1.48, 0.28, -1.02, r), rr(0.44, -1.48, 2.24, -0.17, r),
    ]
    F = 0.20
    slab("foam floor", -X, -Y, 0.06, X, Y, F, 0.14, 0.02, DEEP, root)
    plate("foam", [rr(-X, -Y, X, Y, 0.14), *pockets], F - 0.005, 0.50, 0.010, DEEP, root)
    # the shell: a wall, its lip, ribs, latches and a handle
    W = 0.13
    slab("shell floor", -X - W, -Y - W, 0, X + W, Y + W, 0.10, 0.26, 0.04, SHELL, root)
    plate("shell", [rr(-X - W, -Y - W, X + W, Y + W, 0.26, 14), rr(-X, -Y, X, Y, 0.14, 14)], 0.05, 0.545, 0.020, SHELL, root)
    plate("lip", [rr(-X - W - 0.05, -Y - W - 0.05, X + W + 0.05, Y + W + 0.05, 0.30, 14), rr(-X - 0.045, -Y - 0.045, X + 0.045, Y + 0.045, 0.17, 14)], 0.44, 0.535, 0.022, SHELL, root)
    plate("seal", [rr(-X - 0.085, -Y - 0.085, X + 0.085, Y + 0.085, 0.20, 14), rr(-X - 0.050, -Y - 0.050, X + 0.050, Y + 0.050, 0.17, 14)], 0.52, 0.556, 0.008, mat("rubber seal", "#0c0c0b", 0.7), root)
    for x in (-1.45, 1.45):
        slab("latch", x - 0.20, -Y - W - 0.105, 0.16, x + 0.20, -Y - W + 0.01, 0.50, 0.03, 0.018, matte("latch", "#23251e", 0.45), root)
        slab("latch pull", x - 0.15, -Y - W - 0.130, 0.20, x + 0.15, -Y - W - 0.09, 0.32, 0.02, 0.012, SHELL, root)
        cyl("latch pin", (x - 0.21, -Y - W - 0.07, 0.42), (x + 0.21, -Y - W - 0.07, 0.42), 0.020, STEEL, root, bevel=0.003)
    for x in (-0.36, 0.36):
        slab("handle foot", x - 0.06, -Y - W - 0.10, 0.20, x + 0.06, -Y - W + 0.01, 0.38, 0.02, 0.012, matte("latch", "#23251e", 0.45), root)
    cyl("handle", (-0.42, -Y - W - 0.13, 0.27), (0.42, -Y - W - 0.13, 0.27), 0.055, matte("grip", "#1a1b17", 0.7), root, bevel=0.02)
    for x in (-X - W, X + W):
        for y in (-1.0, -0.35, 0.35, 1.0):
            slab("rib", x - 0.035, y - 0.05, 0.08, x + 0.035, y + 0.05, 0.46, 0.02, 0.015, SHELL, root)
    put(quad(), (-1.37, 0.72, F), 0, 1.84, parent=root)
    tab((-2.02, -Y - W - 0.004, 0.27), 0.33, 0.22, parent=root)
    put(dish(90, False), (0.33, 0.74, F - 0.58), 0, 1.20, parent=root)
    put(slr(), (1.72, 0.955, F), -90, 0.0061, parent=root)
    put(puck(), (1.47, 0.24, F), 0, 0.98, parent=root)
    put(probe(), (1.97, 0.24, F), 0, 1.05, parent=root)
    put(station(True), (-2.12, -0.505, F + 0.265), 90, 1.04, (-90, 0, 180), root)
    for k, x in enumerate((-1.94, -1.63, -1.32)):
        put(puck(), (x, -1.25, F), 0, 0.56, parent=root)
    for k, y in enumerate((-1.15, -1.36)):
        put(probe(0.74), (-0.76, y, F + 0.09), -90, 1.18 if k == 0 else 1.05, (-90, 0, 0), root)
    put(board(), (1.34, -0.825, F + 0.10), 0, 1.30, parent=root)
    root.rotation_euler = (0, 0, math.radians(float(os.environ.get("TURN", "18"))))
    floor()
    CAM, LOOK, LENS = (-0.5, -10.4, 10.8), (0.0, -0.08, 0.1), 68
elif A == "board":
    # laid out, the circuit board cut as the flag's cedar
    root = empty("laid")
    put(quad(), (-1.96, 0.86, 0), 0, 1.90, parent=root)
    put(station(True), (-2.84, -0.42, 0.265), 90, 1.10, (-90, 0, 180), root)
    put(computer(), (-2.28, -1.24, 0), 0, 1.12, parent=root)
    for k, y in enumerate((-1.02, -1.24, -1.46)):
        put(probe(0.74), (-1.48, y, 0.10), -90, 1.10, (-90, 0, 0), root)
    put(dish(90, False), (-0.12, 0.90, -0.60), 0, 1.18, parent=root)
    put(slr(), (-0.06, -0.60, 0), -90, 0.0058, parent=root)
    put(puck(), (-0.26, -1.34, 0), 0, 0.80, parent=root)
    put(puck(), (0.28, -1.34, 0), 0, 0.80, parent=root)
    put(cedar_board(), (1.98, -0.10, 0.02), 0, 1.36, parent=root).scale = (1.36, 1.46, 1.1)
    floor()
    CAM, LOOK, LENS = (0.14, -6.5, 14.6), (0.14, -0.16, 0.0), 82
elif A == "sprig":
    # laid out, with a branch of cedar, its cone and the flag among the equipment
    root = empty("laid")
    D = -0.42
    put(quad(), (-1.46 + D, 0.86, 0), 0, 1.90, parent=root)
    put(dish(90, False), (0.38 + D, 0.82, -0.60), 0, 1.24, parent=root)
    put(slr(), (1.72 + D, 0.72, 0), -90, 0.0068, parent=root)
    put(station(True), (-2.34 + D, -0.42, 0.265), 90, 1.10, (-90, 0, 180), root)
    put(computer(), (-1.78 + D, -1.24, 0), 0, 1.12, parent=root)
    for k, y in enumerate((-1.02, -1.24, -1.46)):
        put(probe(0.74), (-0.98 + D, y, 0.10), -90, 1.10, (-90, 0, 0), root)
    put(puck(), (0.34 + D, -0.40, 0), 0, 1.04, parent=root)
    patch((0.34 + D, -1.24, 0), 0.72, 0.48, root)
    put(board(), (1.62 + D, -0.90, 0.02), 0, 1.24, parent=root)
    put(sprig(2.7, side=9), (2.60, -1.52, 0), 90, 1.02, parent=root)
    put(cone(0.62), (3.02, -1.24, 0.0), 0, 1.0, parent=root)
    floor()
    CAM, LOOK, LENS = (0.08, -7.4, 14.2), (0.08, -0.16, 0.0), 84
elif A == "wired":
    # everything plugged into the cedar
    root = empty("laid")
    Q, V, cx, cy = 1.50, 1.60, 0.0, -0.04
    d = json.load(open(f"{HERE}/cedar_board.json"))
    put(cedar_board(), (cx, cy, 0.02), 0, Q, parent=root).scale = (Q, V, 1.1)
    at_ = lambda i: min(d["pads"], key=lambda p: math.dist(p[:2], i))
    P = lambda x, y: (cx + Q * at_((x, y))[0], cy + V * at_((x, y))[1], 0.02 + 1.1 * 0.05 + 0.022)
    put(quad(), (-2.32, 0.96, 0), 0, 1.62, parent=root)
    put(station(True), (-3.17, -0.24, 0.24), 90, 0.86, (-90, 0, 180), root)
    for k, y in enumerate((-0.96, -1.18, -1.40)):
        put(probe(0.74), (-2.98, y, 0.10), -90, 1.08, (-90, 0, 0), root)
    put(dish(90, False), (2.38, 1.06, -0.56), 0, 1.10, parent=root)
    put(slr(), (2.40, -0.42, 0), -90, 0.0058, parent=root)
    put(puck(), (2.08, -1.20, 0), 0, 0.92, parent=root)
    put(puck(), (2.68, -1.20, 0), 0, 0.92, parent=root)
    lead((-1.92, 0.88, 0.14), P(-0.70, 0.275), bend=0.42)
    lead((-1.76, -0.24, 0.24), P(-0.84, -0.15), bend=0.30)
    lead((-2.12, -0.96, 0.10), P(-0.76, -0.36), bend=0.40)
    lead((-2.12, -1.18, 0.10), P(-0.49, -0.55), bend=0.40)
    lead((1.82, 0.92, 0.06), P(0.70, 0.275), bend=0.42)
    lead((2.02, -0.36, 0.12), P(0.84, -0.15), bend=0.40)
    lead((1.86, -1.16, 0.06), P(0.49, -0.55), bend=0.40)
    floor()
    CAM, LOOK, LENS = (0.0, -6.5, 14.6), (0.0, -0.14, 0.0), 79
else:
    root = empty("laid")
    put(quad(), (-1.42, 0.80, 0), 0, 1.90, parent=root)
    put(dish(90, False), (0.38, 0.74, -0.60), 0, 1.24, parent=root)
    put(slr(), (1.83, 0.72, 0), -90, 0.0068, parent=root)
    put(station(True), (-2.28, -0.47, 0.265), 90, 1.10, (-90, 0, 180), root)
    put(computer(), (-1.72, -1.24, 0), 0, 1.12, parent=root)
    for k, y in enumerate((-1.02, -1.24, -1.46)):
        put(probe(0.74), (-0.92, y, 0.10), -90, 1.10, (-90, 0, 0), root)
    put(puck(), (0.34, -0.42, 0), 0, 1.10, parent=root)
    put(puck(), (0.34, -1.24, 0), 0, 0.80, parent=root)
    put(board(), (1.66, -0.86, 0.02), 0, 1.34, parent=root)
    root.rotation_euler = (0, 0, math.radians(float(os.environ.get("TURN", "0"))))
    floor()
    CAM, LOOK, LENS = (0.0, -8.2, 12.4), (0.0, -0.16, 0.0), 84

w = bpy.data.worlds.new("w")
sc.world = w
w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs["Color"].default_value = (*lin("#dfe2db"), 1)
bg.inputs["Strength"].default_value = 0.70
area((-5.5, -3.5, 7.5), (3.2, 3.2), 900, "#fff3e2", (0, 0, 0.8))
area((6.5, 2.5, 5.5), (3, 5), 380, "#eef2e4", (0, 0, 0.8))
area((-1.5, 7.0, 6.5), (6, 2), 520, "#f6f7ee", (0, 0, 0.8))
sc.render.film_transparent = True
camera(CAM, LOOK, lens=LENS, stop=16)

if __name__ == "__main__":
    sc.render.use_persistent_data = False
    run(lambda i: None, 1)
