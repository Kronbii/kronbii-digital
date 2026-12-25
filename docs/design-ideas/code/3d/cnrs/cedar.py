"""
CNRS-L: a cedar of Lebanon on a mountain crest, the flag flying beside it, and
a small weather station: the country, and research done for it.
Transparent behind, so it stands on the page itself in either look.
"""
import os, random, sys
os.environ["S"] = "1"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from studio import *
from mathutils import noise

HERE = os.path.dirname(os.path.abspath(__file__))
FRAMES = 48  # one round of the wind
random.seed(int(os.environ.get("SEED", "5")))
U = random.uniform

# ------------------------------------------------------------ the crest
def ground(x, y):
    r2 = (x / 2.9) ** 2 + (y / 1.9) ** 2
    h = 0.62 * math.exp(-1.15 * r2) - 0.30 * r2
    p = Vector((x, y, 3.1))
    crag = noise.ridged_multi_fractal(p * 0.85, 0.9, 2.1, 6, 1.0, 2.0)
    fine = noise.fractal(p * 3.2, 1.0, 2.0, 5)
    k = min(1.0, max(0.0, (x * x + y * y) ** 0.5 / 1.1))
    z = h + 0.24 * (crag - 1.1) * (0.35 + 0.65 * k) + 0.05 * fine
    # beds: the rock breaks in steps, and in blocks along them
    bed = 0.17
    tilt = 0.12 * x + 0.05 * y
    q = (z + tilt) / bed + 0.45 * noise.noise(Vector((x * 1.3, y * 1.3, 4)))
    f = q - math.floor(q)
    step = math.floor(q) + min(1.0, max(0.0, (f - 0.62) / 0.30)) ** 1.0
    z = z * 0.34 + 0.66 * ((step - 0.45 * noise.noise(Vector((x * 1.3, y * 1.3, 4)))) * bed - tilt)
    d, _ = noise.voronoi(Vector((x * 2.6, y * 2.6, z * 2.0)))
    return z - 0.055 * max(0.0, 1 - (d[1] - d[0]) / 0.09)


N = 300
bm = bmesh.new()
grid = []
for j in range(N):
    row = []
    for i in range(N):
        x, y = (i / (N - 1) - 0.5) * 7.6, (j / (N - 1) - 0.5) * 5.0
        row.append(bm.verts.new((x + 0.05 * noise.noise(Vector((x * 4, y * 4, 9))), y, ground(x, y))))
    grid.append(row)
for j in range(N - 1):
    for i in range(N - 1):
        bm.faces.new((grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]))
ROCK = mat("limestone", "#a39d8c", 0.88)
t = ROCK.node_tree
n_ = t.nodes.new
geo, sep, co = n_("ShaderNodeNewGeometry"), n_("ShaderNodeSeparateXYZ"), n_("ShaderNodeTexCoord")
nz, nz2, ad, rp, mx, st, bp = n_("ShaderNodeTexNoise"), n_("ShaderNodeTexNoise"), n_("ShaderNodeMath"), n_("ShaderNodeValToRGB"), n_("ShaderNodeMix"), n_("ShaderNodeValToRGB"), n_("ShaderNodeBump")
nz.inputs["Scale"].default_value, nz.inputs["Detail"].default_value = 2.6, 6
nz2.inputs["Scale"].default_value, nz2.inputs["Detail"].default_value, nz2.inputs["Roughness"].default_value = 5.0, 12, 0.72
ad.operation = "MULTIPLY_ADD"
ad.inputs[1].default_value = 0.62
rp.color_ramp.elements[0].position, rp.color_ramp.elements[1].position = 0.80, 0.90
st.color_ramp.elements[0].position, st.color_ramp.elements[0].color = 0.30, (*lin("#77766d"), 1)
st.color_ramp.elements[1].position, st.color_ramp.elements[1].color = 0.68, (*lin("#d3d1c6"), 1)
mx.data_type = "RGBA"
mx.inputs[7].default_value = (*lin("#eef1ee"), 1)
bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = 0.85, 0.06
for a, b in (
    (geo.outputs["Normal"], sep.inputs[0]), (co.outputs["Object"], nz.inputs["Vector"]), (co.outputs["Object"], nz2.inputs["Vector"]),
    (sep.outputs["Z"], ad.inputs[0]), (nz.outputs["Fac"], ad.inputs[2]),
    (ad.outputs[0], rp.inputs["Fac"]), (nz2.outputs["Fac"], st.inputs["Fac"]), (st.outputs["Color"], mx.inputs[6]), (rp.outputs["Color"], mx.inputs[0]),
    (mx.outputs[2], bsdf(ROCK).inputs["Base Color"]), (nz2.outputs["Fac"], bp.inputs["Height"]), (bp.outputs["Normal"], bsdf(ROCK).inputs["Normal"]),
):
    t.links.new(a, b)
rp.color_ramp.elements[0].position, rp.color_ramp.elements[1].position = float(os.environ.get("SNOW", "1.10")), float(os.environ.get("SNOW", "1.10")) + 0.06
from_bm("crest", bm, ROCK, None, angle=180)

# ------------------------------------------------------------ the cedar
BARK = mat("bark", "#5a4c3f", 0.95)
t = BARK.node_tree
co, mp, nz, rp, bp = t.nodes.new("ShaderNodeTexCoord"), t.nodes.new("ShaderNodeMapping"), t.nodes.new("ShaderNodeTexNoise"), t.nodes.new("ShaderNodeValToRGB"), t.nodes.new("ShaderNodeBump")
mp.inputs["Scale"].default_value = (9, 9, 2.0)
nz.inputs["Scale"].default_value, nz.inputs["Detail"].default_value = 2.2, 8
rp.color_ramp.elements[0].position, rp.color_ramp.elements[0].color = 0.36, (*lin("#362c24"), 1)
rp.color_ramp.elements[1].position, rp.color_ramp.elements[1].color = 0.66, (*lin("#94836f"), 1)
bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = 0.9, 0.05
for a, b in ((co.outputs["Object"], mp.inputs["Vector"]), (mp.outputs["Vector"], nz.inputs["Vector"]), (nz.outputs["Fac"], rp.inputs["Fac"]), (rp.outputs["Color"], bsdf(BARK).inputs["Base Color"]), (nz.outputs["Fac"], bp.inputs["Height"]), (bp.outputs["Normal"], bsdf(BARK).inputs["Normal"])):
    t.links.new(a, b)


def limb(points, radii, sides=14):
    """a branch: a tube through the points"""
    bm = bmesh.new()
    rings = []
    for i, (p, r) in enumerate(zip(points, radii)):
        d = (points[min(i + 1, len(points) - 1)] - points[max(i - 1, 0)]).normalized()
        q = d.to_track_quat("Z", "X").to_matrix()
        rings.append([bm.verts.new(p + q @ Vector((math.cos(a) * r, math.sin(a) * r, 0)) * (1 + 0.16 * noise.noise(p * 5 + Vector((math.cos(a), math.sin(a), 0)) * 1.6))) for a in (k * 2 * math.pi / sides for k in range(sides))])
    for a, b in zip(rings, rings[1:]):
        for k in range(sides):
            bm.faces.new((a[k], a[(k + 1) % sides], b[(k + 1) % sides], b[k]))
    return from_bm("limb", bm, BARK, None, angle=180)


tufts = [[], [], []]  # where the needles go, by size


def leaf(p, up, size):
    tufts[0 if size < 0.9 else 1 if size < 1.1 else 2].append((p, up))


TX, TY = 0.0, 0.05
base = Vector((TX, TY, ground(TX, TY) - 0.12))
H = 3.05
trunk = [base + Vector((0.10 * math.sin(k / 9 * 2.3) + 0.03 * k / 9, 0.05 * math.sin(k / 9 * 4), H * k / 9)) for k in range(10)]
limb(trunk, [0.37, 0.275, 0.24, 0.225, 0.19, 0.145, 0.115, 0.08, 0.05, 0.015], 22)
for k in range(7):  # the roots, gripping the rock
    a = k * 0.9 + U(-0.2, 0.2)
    d = Vector((math.cos(a), math.sin(a), 0))
    pts = [base + Vector((0, 0, 0.26)) + d * 0.12]
    for s in (0.24, 0.38, 0.56, 0.78):
        q = base + d * s
        pts.append(Vector((q.x, q.y, ground(q.x, q.y) + (0.05 if s < 0.6 else -0.05))))
    limb(pts, [0.11, 0.10, 0.07, 0.045, 0.02], 10)


def along(t_):
    i = min(int(t_ * 9), 8)
    return trunk[i].lerp(trunk[i + 1], t_ * 9 - i)


# the storeys: flat, wide, one over the other, as an old cedar grows
storeys = [(0.37, 1.50, 6), (0.48, 1.92, 7), (0.60, 1.80, 7), (0.715, 1.55, 7), (0.815, 1.22, 7), (0.895, 0.88, 6), (0.96, 0.52, 6)]
turn = 0.4
for lev, (h, reach, n) in enumerate(storeys):
    turn += 0.55
    for b in range(n):
        a = turn + b * 2 * math.pi / n + U(-0.22, 0.22)
        L = reach * U(0.72, 1.08)
        d = Vector((math.cos(a), math.sin(a), 0))
        s = along(min(0.99, h + U(-0.022, 0.022)))
        rise = U(0.05, 0.16) + 0.10 * (1 - h)
        pts, side = [], Vector((-d.y, d.x, 0)) * U(-0.16, 0.16)
        for k in range(8):
            f = k / 7
            pts.append(s + d * L * f + side * math.sin(f * 3.0) + Vector((0, 0, rise * math.sin(f * 1.75) + 0.02 * math.sin(f * 9 + b))))
        limb(pts, [0.075 * (1 - 0.86 * f / 7) * (0.7 + 0.5 * L / 1.7) for f in range(8)], 9)
        # its shelf of green: side shoots in the flat, tufts standing on them
        for k in range(int(26 * L)):
            f = U(0.24, 1.0)
            i = min(int(f * 7), 6)
            p0 = pts[i].lerp(pts[i + 1], f * 7 - i)
            aa = a + random.choice((-1, 1)) * U(0.45, 1.25)
            w = Vector((math.cos(aa), math.sin(aa), 0))
            sl = L * U(0.14, 0.36) * (1.15 - 0.55 * f)
            p1 = p0 + w * sl + Vector((0, 0, U(-0.015, 0.045)))
            if k % 3 == 0:
                limb([p0, p0.lerp(p1, 0.5) + Vector((0, 0, 0.012)), p1], [0.014, 0.010, 0.004], 5)
            for m in range(int(9 + 34 * sl)):
                g = U(0.08, 1.05)
                q = p0.lerp(p1, g) + Vector((U(-1, 1), U(-1, 1), 0)) * 0.045 + Vector((0, 0, U(-0.012, 0.035)))
                leaf(q, (Vector((U(-0.55, 0.55), U(-0.55, 0.55), 1))).normalized(), U(0.75, 1.25))
print("tufts", [len(x) for x in tufts])

NEEDLE = mat("needles", "#40552c", 0.62, 0.0, Subsurface_Weight=0.0)
t = NEEDLE.node_tree
oi, rp = t.nodes.new("ShaderNodeObjectInfo"), t.nodes.new("ShaderNodeValToRGB")
for k, (pos, c) in enumerate(((0.0, "#33492a"), (0.55, "#566f38"), (1.0, "#93a557"))):
    e = rp.color_ramp.elements[k] if k < 2 else rp.color_ramp.elements.new(pos)
    e.position, e.color = pos, (*lin(c), 1)
t.links.new(oi.outputs["Random"], rp.inputs["Fac"])
t.links.new(rp.outputs["Color"], bsdf(NEEDLE).inputs["Base Color"])


def tuft(size):
    bm = bmesh.new()
    for k in range(26):
        a, e = k * 2.39996, U(0.12, 1.25)
        d = Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e)))
        s = d.cross(Vector((0, 0, 1))).normalized() * 0.0042 * size
        L = 0.062 * size * U(0.8, 1.15)
        v = [bm.verts.new(q) for q in (-s, s, d * L * 0.7 + s * 0.8, d * L, d * L * 0.7 - s * 0.8)]
        bm.faces.new(v)
    return from_bm("tuft", bm, NEEDLE, None, angle=180)


for k, size in enumerate((0.85, 1.05, 1.28)):
    me = bpy.data.meshes.new("spots")
    me.from_pydata([p for p, _ in tufts[k]], [], [])
    me.update()
    # which way each stands is carried by its own small face
    vs, fs = [], []
    for p, up in tufts[k]:
        x = up.orthogonal().normalized()
        x.rotate(Matrix.Rotation(U(0, 6.28), 3, up))
        y = up.cross(x)
        i = len(vs)
        vs += [p + x * 0.004, p + y * 0.004, p - x * 0.004, p - y * 0.004]
        fs.append((i, i + 1, i + 2, i + 3))
    me = bpy.data.meshes.new("faces")
    me.from_pydata(vs, [], fs)
    me.update()
    o = bpy.data.objects.new("shelf", me)
    sc.collection.objects.link(o)
    o.instance_type = "FACES"
    o.show_instancer_for_render = False
    c = tuft(size)
    c.parent = o

SCRUB = mat("scrub", "#6f7440", 0.8)
bm = bmesh.new()
for _ in range(520):
    x, y = U(-3.2, 3.4), U(-1.9, 0.6)
    z = ground(x, y)
    if z > (ground(x + 0.09, y) + ground(x - 0.09, y) + ground(x, y + 0.09) + ground(x, y - 0.09)) / 4 + 0.004 or noise.noise(Vector((x * 1.1, y * 1.1, 2))) < 0.02:
        continue
    for k in range(16):
        a, e, L = U(0, 6.28), U(0.7, 1.45), U(0.05, 0.12)
        d = Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e)))
        s = d.cross(Vector((0, 0, 1))).normalized() * 0.0035
        o = Vector((x + U(-0.03, 0.03), y + U(-0.03, 0.03), z - 0.01))
        bm.faces.new([bm.verts.new(v) for v in (o - s, o + s, o + d * L)])
from_bm("scrub", bm, SCRUB, None, angle=180)

# ------------------------------------------------------------ the flag
PX, PY = 2.12, -0.75
foot = Vector((PX, PY, ground(PX, PY) - 0.05))
POLE = mat("pole", "#d9dbd6", 0.28, 0.9)
GOLD = mat("finial", "#b99346", 0.25, 1.0)
TOP = 2.45
cyl("pole", foot, foot + Vector((0, 0, TOP)), 0.020, POLE, r2=0.015, bevel=0)
ball("finial", foot + Vector((0, 0, TOP + 0.03)), 0.036, GOLD)
cyl("collar", foot + Vector((0, 0, -0.02)), foot + Vector((0, 0, 0.12)), 0.045, mat("collar", "#3b3d38", 0.5, 0.7), bevel=0.006)
FW, FH = 1.14, 0.76
CLOTH = mat("flag", "#ffffff", 0.7, 0.0, Sheen_Weight=0.25)
t = CLOTH.node_tree
im = t.nodes.new("ShaderNodeTexImage")
im.image = bpy.data.images.load(f"{HERE}/flag.png")
im.extension = "EXTEND"
t.links.new(im.outputs["Color"], bsdf(CLOTH).inputs["Base Color"])
tr, mxs = t.nodes.new("ShaderNodeBsdfTranslucent"), t.nodes.new("ShaderNodeMixShader")
mxs.inputs[0].default_value = 0.28
out = next(n for n in t.nodes if n.type == "OUTPUT_MATERIAL")
t.links.new(im.outputs["Color"], tr.inputs["Color"])
t.links.new(bsdf(CLOTH).outputs[0], mxs.inputs[1])
t.links.new(tr.outputs[0], mxs.inputs[2])
t.links.new(mxs.outputs[0], out.inputs["Surface"])
GX, GY = 90, 48
fm = bpy.data.meshes.new("flag")
fm.from_pydata([(0, 0, 0)] * (GX * GY), [], [(j * GX + i, j * GX + i + 1, (j + 1) * GX + i + 1, (j + 1) * GX + i) for j in range(GY - 1) for i in range(GX - 1)])
uv = fm.uv_layers.new(name="uv")
for poly in fm.polygons:
    for li in poly.loop_indices:
        v = fm.loops[li].vertex_index
        uv.data[li].uv = ((v % GX) / (GX - 1), (v // GX) / (GY - 1))
flag = finish(bpy.data.objects.new("flag", fm), CLOTH, None, angle=180)
flag.modifiers.clear()
WIND = Vector((0.94, -0.34, 0)).normalized()
ACROSS = Vector((0.34, 0.94, 0))
flag.location = foot + Vector((0.02, 0, TOP - 0.06 - FH))


def wave(ph):
    """the cloth at one moment of the wind: folds running to the free end, growing on the way"""
    co = [0.0] * (GX * GY * 3)
    for j in range(GY):
        v = j / (GY - 1)
        x = y = 0.0
        prev = None
        for i in range(GX):
            u = i / (GX - 1)
            amp = 0.125 * u ** 0.8
            w = amp * math.sin(9.2 * u - ph + 0.9 * (1 - v)) + 0.045 * u * math.sin(17.0 * u - 2 * ph + 2.3 * v) + 0.03 * u * math.sin(5 * v + ph)
            if prev is not None:
                dw = w - prev
                x += math.sqrt(max((FW / (GX - 1)) ** 2 - dw * dw, 1e-7))
            prev = w
            sag = -0.17 * u * u * (0.75 + 0.25 * (1 - v)) + 0.012 * math.sin(6 * u - ph) * u
            p = WIND * x + ACROSS * w + Vector((0, 0, v * FH + sag))
            k = (j * GX + i) * 3
            co[k : k + 3] = p
    fm.vertices.foreach_set("co", co)
    fm.update()


# ------------------------------------------------------------ the station
WX, WY = -1.62, -1.00
g = Vector((WX, WY, ground(WX, WY)))
ALU = mat("mast", "#c9ccc8", 0.3, 0.9)
WHITE = mat("shield", "#eceee8", 0.42)
PANEL = mat("solar cells", "#141d33", 0.12, 0.2, Coat_Weight=1.0)
BOXC = mat("logger", "#d5d8cf", 0.45)
head = g + Vector((0, 0, 1.42))
cyl("mast", g - Vector((0, 0, 0.1)), head, 0.017, ALU, bevel=0)
for a in (0.5, 2.6, 4.7):
    q = Vector((WX + 0.30 * math.cos(a), WY + 0.30 * math.sin(a), 0))
    q.z = ground(q.x, q.y) - 0.03
    cyl("stay", g + Vector((0, 0, 0.55)), q, 0.009, ALU, bevel=0)
cyl("arm", head + Vector((-0.24, 0.0, -0.06)), head + Vector((0.24, 0.0, -0.06)), 0.010, ALU, bevel=0)
cups = empty("cups")
cups.location = head + Vector((-0.24, 0, 0.075))
cyl("spindle", head + Vector((-0.24, 0, -0.06)), head + Vector((-0.24, 0, 0.075)), 0.011, mat("dark", "#22241f", 0.5), bevel=0)
CUP = mat("cup", "#1c1e1a", 0.45)
for k in range(3):
    a = k * 2 * math.pi / 3
    d = Vector((math.cos(a), math.sin(a), 0))
    cyl("spoke", (0, 0, 0), d * 0.085, 0.004, CUP, cups, bevel=0)
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=20, v_segments=12, radius=0.030)
    tang = Vector((-d.y, d.x, 0))
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=tang, clear_outer=True)
    bmesh.ops.translate(bm, vec=d * 0.105, verts=bm.verts)
    o = from_bm("cup", bm, CUP, cups, angle=180)
    o.modifiers.new("t", "SOLIDIFY").thickness = 0.003
vane = empty("vane")
vane.location = head + Vector((0.24, 0, 0.05))
cyl("post", head + Vector((0.24, 0, -0.06)), head + Vector((0.24, 0, 0.05)), 0.008, ALU, bevel=0)
cyl("needle", (-0.10, 0, 0), (0.12, 0, 0), 0.006, CUP, vane, bevel=0)
box("fin", (0.07, -0.002, -0.035), (0.16, 0.002, 0.045), CUP, vane, bevel=0.0)
vane.rotation_euler = Euler((0, 0, math.atan2(WIND.y, WIND.x)))
for k in range(7):  # the thermometer's white louvres
    lathe("louvre", [(0.03, 0), (0.072, -0.012), (0.074, -0.008), (0.03, 0.006)], WHITE, None, n=40).location = g + Vector((0.12, -0.02, 0.86 + k * 0.024))
cyl("holder", g + Vector((0, 0, 0.90)), g + Vector((0.12, -0.02, 0.90)), 0.008, ALU, bevel=0)
box("logger", (WX - 0.075, WY - 0.10, g.z + 0.50), (WX + 0.075, WY - 0.02, g.z + 0.72), BOXC, None, bevel=0.012)
sp = empty("panel")
sp.location = g + Vector((-0.02, -0.10, 1.06))
sp.rotation_euler = Euler((math.radians(48), 0, math.radians(-18)))
box("cells", (-0.17, -0.11, 0), (0.17, 0.11, 0.012), PANEL, sp, bevel=0.003)
box("frame", (-0.178, -0.118, -0.008), (0.178, 0.118, 0.004), ALU, sp, bevel=0.003)
for k in range(1, 6):
    box("line", (-0.17 + k * 0.0567, -0.11, 0.0121), (-0.1685 + k * 0.0567, 0.11, 0.0126), ALU, sp, bevel=0)

# ------------------------------------------------------------ the light: late sun from the left, sky above
w = bpy.data.worlds.new("w")
sc.world = w
w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs["Color"].default_value = (*lin("#cfd8d6"), 1)
bg.inputs["Strength"].default_value = 0.80
sun = bpy.data.lights.new("sun", "SUN")
sun.energy, sun.angle, sun.color = 4.6, math.radians(2.2), lin("#ffeccb")
so = bpy.data.objects.new("sun", sun)
so.rotation_euler = Vector((0.62, 0.50, -0.62)).to_track_quat("-Z", "Y").to_euler()
sc.collection.objects.link(so)
area((4.5, 3.5, 3.5), (3, 3), 160, "#dfe8ff")
sc.render.film_transparent = True
camera(eval(os.environ.get("CAM", "(0.5, -11.5, 2.3)")), eval(os.environ.get("LOOK", "(0.16, 0, 1.52)")), lens=float(os.environ.get("LENS", "62")), stop=8, focus=(0.4, -0.3, 1.6))


def pose(i):
    ph = 2 * math.pi * i / FRAMES
    wave(ph)
    cups.rotation_euler = Euler((0, 0, -ph * 2))


if __name__ == "__main__":
    sc.render.use_persistent_data = False
    run(pose, FRAMES)
