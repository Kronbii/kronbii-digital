"""
CNRS-L: the range of it. One family of solid things (a drone, a field station,
a dish, a camera, sensors, a circuit board, a computer), all cut from the same
matter, set out neatly: A=tray (fitted in one block), A=shelf (a niche each),
A=plinths. Lebanon is a small woven tab.
"""
import os, random, runpy, sys
os.environ["S"] = "1"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from studio import *

HERE = os.path.dirname(os.path.abspath(__file__))
A = os.environ.get("A", "tray")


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


PALE = matte("pale", "#dcdbd0", 0.55)
OLIVE = matte("olive", "#737d43", 0.55)
DEEP = matte("deep olive", "#4b5230", 0.62)
DARK = matte("graphite", "#2a2c26", 0.5)
ALU = mat("satin metal", "#cfd1ca", 0.3, 1.0)
BRASS = mat("brass", "#c39a52", 0.3, 1.0)
GLASS = mat("glass", "#0b1012", 0.05, Coat_Weight=1.0, Coat_Roughness=0.03)
CELL = mat("cells", "#1d2430", 0.16, Coat_Weight=1.0, Coat_Roughness=0.06)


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
def drone(m=PALE):
    e = empty("drone")
    slab("belly", -0.20, -0.30, 0.27, 0.20, 0.30, 0.40, 0.12, 0.045, m, e)
    slab("back", -0.145, -0.235, 0.385, 0.145, 0.235, 0.455, 0.09, 0.03, OLIVE, e)
    slab("catch", -0.05, -0.06, 0.45, 0.05, 0.10, 0.462, 0.03, 0.005, DARK, e)
    for sx in (-1, 1):
        for sy in (-1, 1):
            tip = Vector((0.56 * sx, 0.46 * sy, 0.36))
            cyl("arm", (0.13 * sx, 0.17 * sy, 0.335), tip, 0.042, m, e, r2=0.032, bevel=0)
            h = lathe("motor", [(0, -0.085), (0.056, -0.085), (0.066, -0.075), (0.066, 0.03), (0.060, 0.036), (0.066, 0.042), (0.066, 0.085), (0.054, 0.10), (0, 0.10)], m, e, n=56)
            h.location = tip
            lathe("hub", [(0, 0.10), (0.030, 0.10), (0.030, 0.128), (0.018, 0.14), (0, 0.14)], DARK, e, n=40).location = tip
            bm = bmesh.new()
            for k in (0, 1):
                rings = []
                for j in range(15):
                    f = j / 14
                    R = 0.02 + 0.31 * f
                    c = 0.030 + 0.034 * math.sin(math.pi * min(1, f * 1.15)) ** 0.8 - 0.022 * f * f
                    if j == 14:
                        c *= 0.45
                    pit = math.radians(26 - 17 * f)
                    rings.append([bm.verts.new(Matrix.Rotation(k * math.pi, 3, "Z") @ Vector((R, u * c * math.cos(pit) * 1, u * c * math.sin(pit) + w))) for u, w in ((-1, 0), (-0.3, 0.005), (0.4, 0.004), (1, 0), (0.3, -0.003), (-0.4, -0.003))])
                for a, b in zip(rings, rings[1:]):
                    for q in range(6):
                        bm.faces.new((a[q], a[(q + 1) % 6], b[(q + 1) % 6], b[q]))
                bm.faces.new(rings[-1])
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            pr = from_bm("prop", bm, DARK, e, angle=60)
            pr.location = tip + Vector((0, 0, 0.122))
            pr.rotation_euler = (0, 0, math.radians(38 * sx * sy + (90 if sy > 0 else 0)))
        wire("skid", [(0.15 * sx, -0.14, 0.30), (0.22 * sx, -0.18, 0.14), (0.25 * sx, -0.30, 0.018), (0.25 * sx, 0.0, 0.018), (0.25 * sx, 0.30, 0.018), (0.22 * sx, 0.18, 0.14), (0.15 * sx, 0.14, 0.30)], 0.016, DARK, e)
    ball("gimbal", (0, -0.25, 0.225), 0.058, DARK, e)
    slab("eye", -0.062, -0.335, 0.150, 0.062, -0.215, 0.245, 0.03, 0.02, m, e)
    lens(e, (0, -0.325, 0.197), 0.036, 0.05)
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
    lathe("base", [(0, 0), (0.235, 0), (0.245, 0.01), (0.245, 0.10), (0.235, 0.112), (0, 0.112)], PALE, e)
    lathe("window", [(0, 0.112), (0.222, 0.112), (0.222, 0.25), (0, 0.25)], GLASS, e)
    lathe("top", [(0, 0.25), (0.235, 0.25), (0.245, 0.262), (0.245, 0.30), (0.230, 0.335), (0.19, 0.350), (0, 0.352)], OLIVE, e)
    cyl("socket", (0.0, 0.23, 0.055), (0.0, 0.30, 0.055), 0.032, DARK, e, bevel=0.004)
    return e


def probe(h=0.62):
    """a sensor made to go in the ground or a wall"""
    e = empty("probe")
    lathe("tip", [(0, 0), (0.035, 0.0), (0.07, 0.03), (0.07, 0.22), (0.066, 0.225), (0.066, 0.235), (0.07, 0.24)], ALU, e)
    for k in range(5):
        lathe("slot", [(0.0705, 0.06 + k * 0.028), (0.0715, 0.062 + k * 0.028), (0.0715, 0.072 + k * 0.028), (0.0705, 0.074 + k * 0.028)], DARK, e)
    lathe("body", [(0.07, 0.24), (0.088, 0.25), (0.088, h - 0.10), (0.080, h - 0.085), (0.080, h - 0.06), (0.088, h - 0.05), (0.088, h - 0.01), (0.075, h), (0, h)], PALE, e)
    lathe("band", [(0.0885, 0.36), (0.0905, 0.363), (0.0905, 0.397), (0.0885, 0.40)], OLIVE, e)
    cyl("gland", (0, 0, h), (0, 0, h + 0.06), 0.03, DARK, e, bevel=0.005)
    return e


def board(m=OLIVE):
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
    slab("case", -0.46, -0.30, 0.035, 0.46, 0.30, 0.37, 0.05, 0.022, PALE, e)
    for k in range(17):
        slab("fin", -0.40 + k * 0.05 - 0.008, -0.26, 0.365, -0.40 + k * 0.05 + 0.008, 0.26, 0.405, 0.005, 0.003, OLIVE, e)
    slab("face", -0.42, -0.308, 0.075, 0.42, -0.295, 0.335, 0.03, 0.004, DARK, e)
    for k in range(3):
        slab("bay", -0.385 + k * 0.17, -0.318, 0.10, -0.235 + k * 0.17, -0.302, 0.31, 0.012, 0.004, PALE, e)
        cyl("pull", (-0.31 + k * 0.17 - 0.04, -0.326, 0.14), (-0.31 + k * 0.17 + 0.04, -0.326, 0.14), 0.007, ALU, e, bevel=0)
    for k in range(3):
        cyl("port", (0.19 + k * 0.085, -0.300, 0.16), (0.19 + k * 0.085, -0.322, 0.16), 0.030, ALU, e, bevel=0.003)
        cyl("hole", (0.19 + k * 0.085, -0.322, 0.16), (0.19 + k * 0.085, -0.3235, 0.16), 0.019, DARK, e, bevel=0)
    cyl("knob", (0.355, -0.300, 0.265), (0.355, -0.325, 0.265), 0.028, OLIVE, e, bevel=0.004)
    for x in (-0.36, 0.36):
        for y in (-0.2, 0.2):
            cyl("foot", (x, y, 0), (x, y, 0.045), 0.045, DARK, e, bevel=0.004)
    return e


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


if A == "tray":
    root = empty("tray")
    X, Y, r = 2.42, 1.66, 0.09
    pockets = {
        "drone": rr(-2.22, 0.02, -0.52, 1.46, r), "dish": disc(0.31, 0.74, 0.72, 96),
        "camera": rr(1.16, 0.60, 2.22, 1.46, r), "puck": disc(1.46, 0.26, 0.27, 72), "probe": disc(1.94, 0.26, 0.15, 60),
        "station": rr(-2.22, -0.86, 0.28, -0.15, r), "computer": rr(-2.22, -1.46, -1.02, -1.02, r), "small": rr(-0.86, -1.46, 0.28, -1.02, r), "board": rr(0.44, -1.46, 2.22, -0.17, r),
    }
    slab("bottom", -X, -Y, 0, X, Y, 0.17, 0.16, 0.03, DEEP, root)
    plate("top", [rr(-X, -Y, X, Y, 0.16), *pockets.values()], 0.165, 0.46, 0.018, DEEP, root)
    F = 0.17
    put(drone(), (-1.37, 0.72, F), 0, 1.16, parent=root)
    put(dish(90, False), (0.31, 0.74, F - 0.61), 0, 1.24, parent=root)
    put(camera_(False), (1.75, 1.03, F - 0.345), -90, 1.22, None, root)
    put(puck(), (1.46, 0.26, F), 0, 0.96, parent=root)
    put(probe(), (1.94, 0.26, F), 0, 1.0, parent=root)
    put(station(True), (-2.10, -0.505, F + 0.265), 90, 1.04, (-90, 0, 180), root)
    for k, x in enumerate((-1.96, -1.62, -1.28)):
        put(puck(), (x, -1.24, F), 0, 0.6, parent=root)
    put(probe(0.74), (-0.76, -1.24, F + 0.115), -90, 1.22, (-90, 0, 0), root)
    put(board(), (1.33, -0.815, F + 0.02), 0, 1.30, parent=root)
    tab((-1.95, -Y - 0.004, 0.23), 0.33, 0.22, parent=root)
    root.rotation_euler = (0, 0, math.radians(-22))
    floor()
    CAM, LOOK, LENS = (0.9, -11.0, 10.2), (0.12, 0.0, 0.1), 72
elif A == "shelf":
    root = empty("shelf")
    W, H, D, g, t = 1.86, 1.36, 0.60, 0.075, 0.10
    cw, ch = (2 * W - 2 * t - 2 * g) / 3, (2 * H - 2 * t - g) / 2
    cells = [(-W + t + i * (cw + g), -H + t + j * (ch + g)) for j in (1, 0) for i in range(3)]
    o = plate("frame", [rr(-W, -H, W, H, 0.10), *[rr(x, y, x + cw, y + ch, 0.05) for x, y in cells]], -D, D, 0.014, PALE, root)
    slab("back", -W + 0.03, -H + 0.03, -D - 0.05, W - 0.03, H - 0.03, -D + 0.06, 0.08, 0.01, DEEP, root)
    root.rotation_euler = (math.radians(90), 0, math.radians(20))
    root.location = (0, 0, H)
    bpy.context.view_layer.update()
    M = root.matrix_world.copy()

    def niche(o, k, scale, turn=0, dz=0.0, lay=None, dy=0.0):
        x, y = cells[k]
        h = put(o, (0, 0, 0), 0, scale, lay)
        h.matrix_world = Matrix.Translation(M @ Vector((x + cw / 2, y + dz, dy))) @ Matrix.Rotation(math.radians(20 + turn), 4, "Z") @ Matrix.Diagonal((scale, scale, scale, 1))

    niche(drone(), 0, 0.76, -16, 0.10)
    niche(dish(38), 1, 0.96, 18)
    niche(camera_(), 2, 1.32, 24)
    niche(station(), 3, 0.60, 14)
    niche(computer(), 4, 1.02, 0)
    b = board()
    niche(b, 5, 0.86, 0, 0.44, (76, 0, 0))
    niche(puck(), 5, 0.62, 0, 0.0, None, 0.34)
    tab(M @ Vector((W - 0.36, -H + 0.02, D + 0.001)) + Vector((0, 0, 0.03)), 0.105, 0.07, (90, 0, 20))
    floor()
    CAM, LOOK, LENS = (0.4, -12.0, 2.7), (0.22, 0, 1.36), 78
else:
    def plinth(x, y, w, d, h, round_=False):
        if round_:
            lathe("plinth", [(0, 0), (w / 2, 0), (w / 2, h - 0.018), (w / 2 - 0.018, h), (0, h)], PALE, None, n=128).location = (x, y, 0)
        else:
            slab("plinth", x - w / 2, y - d / 2, 0, x + w / 2, y + d / 2, h, 0.03, 0.016, PALE)

    plinth(-0.15, 0.55, 1.75, 1.15, 1.42)
    put(drone(OLIVE and PALE), (-0.15, 0.50, 1.42), -24, 1.25)
    plinth(-1.62, 0.25, 1.05, 1.05, 0.34, True)
    put(station(), (-1.62, 0.25, 0.34), 14, 1.05)
    plinth(1.42, 0.25, 1.15, 1.15, 0.78, True)
    put(dish(42), (1.42, 0.25, 0.78), 26, 1.05)
    plinth(-0.62, -0.72, 1.15, 0.9, 0.52)
    put(camera_(), (-0.62, -0.70, 0.52), 22, 1.05)
    plinth(0.52, -0.72, 0.95, 0.85, 0.80)
    put(puck(), (0.52, -0.74, 0.80), 0, 1.25)
    put(board(), (1.62, -0.78, 0.40), 0, 0.92, (70, 0, 0))
    tab((-0.98, -1.172, 0.36), 0.21, 0.14)
    floor()
    CAM, LOOK, LENS = (1.0, -12.6, 5.2), (0.10, 0, 1.02), 76

w = bpy.data.worlds.new("w")
sc.world = w
w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs["Color"].default_value = (*lin("#d9dcd0"), 1)
bg.inputs["Strength"].default_value = 0.62
area((-5.5, -3.5, 7.5), (3.2, 3.2), 900, "#fff3e2", (0, 0, 0.8))
area((6.5, 2.5, 5.5), (3, 5), 380, "#eef2e4", (0, 0, 0.8))
area((-1.5, 7.0, 6.5), (6, 2), 520, "#f6f7ee", (0, 0, 0.8))
sc.render.film_transparent = True
camera(CAM, LOOK, lens=LENS, stop=16)

if __name__ == "__main__":
    sc.render.use_persistent_data = False
    run(lambda i: None, 1)
