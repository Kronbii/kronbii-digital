"""
The seesaw rig of Rami's drone-control bootcamp: a 60 cm beam on two bearings
with a motor and a 10-inch propeller at each end. Sizes from its build notes,
the printed parts are its own STL files, and the beam moves as his simulator
and his rate-and-angle controller move it, in real time.
"""
import json, math, os, sys
os.environ["S"] = "0.0078"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from studio import *

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(f"{HERE}/data.json"))
FRAMES = len(D["theta"])

PRINT = printed("printed part", "#2f322d", 0.5)
PRINT2 = printed("printed block", "#59603a", 0.5)
ALU = mat("aluminium tube", "#cfd1cf", 0.28, 1.0)
STEEL = mat("steel", "#b9bcbd", 0.22, 1.0)
def birch(name, up):
    """birch plywood: a pale, quiet grain along the board"""
    m = plywood(name, "#d8c19a", "#bd9d6e")
    mp = next(n for n in m.node_tree.nodes if n.type == "MAPPING")
    mp.inputs["Scale"].default_value = (9, 9, 0.35) if up else (0.35, 9, 9)
    nz = next(n for n in m.node_tree.nodes if n.type == "TEX_NOISE")
    nz.inputs["Distortion"].default_value, nz.inputs["Scale"].default_value = 0.35, 2.0
    return m


WOOD, EDGE = birch("birch", False), birch("birch, upright", True)
RUBBER = mat("rubber", "#1b1c1d", 0.8)
BELL = mat("motor bell", "#2a2b2e", 0.25, 0.9)
BASE = mat("motor base", "#c4c6c6", 0.3, 1.0)
COPPER = mat("winding", "#b5622c", 0.35, 0.9)
PROP = mat("propeller", "#24262a", 0.32)
PCB = mat("board", "#1d3f6e", 0.4, Coat_Weight=0.5)
CHIP = mat("chip", "#141416", 0.45)
GOLD = mat("pins", "#c9a24a", 0.28, 1.0)
WHITE = mat("white plastic", "#e9e9e2", 0.45)
SHRINK = mat("heat shrink", "#22262b", 0.35)
RED = mat("emergency stop", "#b3261a", 0.28, Coat_Weight=0.6, Coat_Roughness=0.15)
YELLOW = mat("stop box", "#8b8e86", 0.45)
W_RED, W_BLK, W_YEL = mat("red wire", "#a3281c", 0.4), mat("black wire", "#17181a", 0.4), mat("yellow wire", "#c79a1c", 0.4)

AX = 280.0
root = empty("rig")
# ------------------------------------------------------------ the stand
box("base", (-200, -125, -18), (200, 125, 0), WOOD, root, bevel=1.6)
for s in (-1, 1):
    a, b = sorted((s * 30, s * 48))
    box("upright", (-40, a, 0), (40, b, 320), EDGE, root, bevel=1.4)
    o = stl("bearing block", f"{HERE}/stl/bearing_block.stl", PRINT2, root)
    o.rotation_euler, o.location = (math.radians(90 if s < 0 else -90), 0, 0), Vector((0, s * 48, AX)) * S
    for i in (-17, 17):
        for j in (-17, 17):
            ball("screw", (i, s * 57.4, AX + j), 3.6, STEEL, root)
    lathe("bearing", [(4.2, 0), (6.4, 0), (6.6, 0.6), (9.0, 0.6), (9.2, 0), (10.9, 0), (10.9, 6), (4.2, 6)], STEEL, root).matrix_basis = Matrix.Translation(Vector((0, s * 57.9, AX)) * S) @ Euler((math.radians(-90 if s > 0 else 90), 0, 0)).to_matrix().to_4x4() @ Matrix.Translation((0, 0, -6 * S))
    for k in (-1, 1):  # brackets that hold the uprights square
        box("angle", (k * 40 - 14, s * 48, 0) if s > 0 else (k * 40 - 14, -48 - 26, 0), (k * 40 + 14, s * 48 + 26, 2.4) if s > 0 else (k * 40 + 14, -48, 2.4), STEEL, root, bevel=0.5) if False else None
for s in (-1, 1):  # what the beam lands on at 30 degrees
    x = s * 180
    box("post", (x - 17, -17, 0), (x + 17, 17, 146), EDGE, root, bevel=1.2)
    lathe("stop", [(0, 146), (15, 146), (16, 147), (14, 160), (12, 162), (0, 162)], RUBBER, root).location.x = x * S

# ------------------------------------------------------------ what turns
beam = empty("beam", root)
beam.location = Vector((0, 0, AX)) * S
bm = bmesh.new()
o, i, L = 10.0, 8.5, 300.0
ring = lambda x, r: [bm.verts.new(Vector((x, y * r, z * r)) * S) for y, z in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
A, B, C, E_ = ring(-L, o), ring(L, o), ring(-L, i), ring(L, i)
for k in range(4):
    j = (k + 1) % 4
    for q in ((A[k], A[j], B[j], B[k]), (C[j], C[k], E_[k], E_[j]), (A[j], A[k], C[k], C[j]), (B[k], B[j], E_[j], E_[k])):
        bm.faces.new(q)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
from_bm("tube", bm, ALU, beam, bevel=0.9)
cyl("axle", (0, -80, 0), (0, 70, 0), 3.9, STEEL, beam)
c = stl("coupler", f"{HERE}/stl/pot_coupler.stl", PRINT, beam)
c.rotation_euler.x, c.location.y = math.radians(90), -68 * S
for y in (-61.5, -14, 14, 61.5):
    s = 1 if y > 0 else -1
    cyl("nut", (0, y - 3.2, 0), (0, y + 3.2, 0), 7.4, STEEL, beam, n=6, bevel=0.6)
    cyl("washer", (0, y - s * 4.2, 0), (0, y - s * 3.2, 0), 8.5, STEEL, beam, bevel=0.2)
for x in (-30, 30):
    cyl("cg bolt", (x, 0, -66), (x, 0, -8), 3, STEEL, beam)
    for z in (-60, -54.4, -48.8, -43.2):
        cyl("cg nut", (x, 0, z - 2.5), (x, 0, z + 2.5), 5.7, STEEL, beam, n=6, bevel=0.5)
m = stl("imu mount", f"{HERE}/stl/imu_mount.stl", PRINT2, beam)
m.location.z = 10 * S
box("imu board", (-10.5, -8, 18), (10.5, 8, 19.6), PCB, beam, bevel=0.3)
box("imu chip", (-2.2, -4, 19.6), (2.2, 0.4, 20.7), CHIP, beam, bevel=0.2)
for k in range(8):
    box("pin", (-9.2 + k * 2.54, -7.4, 19.6), (-8.5 + k * 2.54, -6.6, 25), GOLD, beam, bevel=0.1)


def blade(bm, hand, a0, z0):
    """half a 10x4.5 propeller: a thin twisted aerofoil, widest a third of the way out"""
    rows = []
    n, k = 26, 9
    for i in range(n + 1):
        t = i / n
        r = 9 + t * 118
        ch = (9 + 17 * math.sin(math.pi * min(1, (t * 1.18 + 0.10)) ** 0.75)) * (1 if t < 0.9 else math.sqrt(max(0.02, 1 - ((t - 0.9) / 0.1) ** 2)))
        pitch = math.atan(114.3 / (2 * math.pi * max(r, 20)))
        th = 2.6 * (1 - 0.75 * t) + 0.4
        up, lo = [], []
        for j in range(k + 1):
            u = j / k
            x = (u - 0.38) * ch
            c = 0.055 * ch * math.sin(math.pi * u)
            h = th * 0.5 * math.sin(math.pi * u ** 0.6)
            for lst, zz in ((up, c + h), (lo, c - h * 0.6)):
                px, pz = x * math.cos(pitch) + zz * math.sin(pitch), -x * math.sin(pitch) + zz * math.cos(pitch)
                y = px * hand
                lst.append(bm.verts.new(Vector((r * math.cos(a0) - y * math.sin(a0), r * math.sin(a0) + y * math.cos(a0), z0 + pz)) * S))
        rows.append((up, lo))
    for (u0, l0), (u1, l1) in zip(rows, rows[1:]):
        for j in range(k):
            bm.faces.new((u0[j], u0[j + 1], u1[j + 1], u1[j]))
            bm.faces.new((l0[j + 1], l0[j], l1[j], l1[j + 1]))


def haze(parent, z):
    """what an eye sees of two blades at five thousand turns a minute: their share of every circle, a little uneven"""
    m = bpy.data.materials.new("spinning")
    m.use_nodes = True
    t = m.node_tree
    t.nodes.clear()
    n, Lk = t.nodes.new, t.links.new
    out, mx, tr, pb = n("ShaderNodeOutputMaterial"), n("ShaderNodeMixShader"), n("ShaderNodeBsdfTransparent"), n("ShaderNodeBsdfPrincipled")
    pb.inputs["Base Color"].default_value, pb.inputs["Roughness"].default_value = (*lin("#2a2c30"), 1), 1.0
    pb.inputs["Specular IOR Level"].default_value = 0.0
    vc = n("ShaderNodeVertexColor")
    vc.layer_name = "a"
    for a, b in ((vc.outputs["Color"], mx.inputs[0]), (tr.outputs[0], mx.inputs[1]), (pb.outputs[0], mx.inputs[2]), (mx.outputs[0], out.inputs["Surface"])):
        Lk(a, b)
    bm = bmesh.new()
    col = bm.loops.layers.float_color.new("a")
    R, T = 40, 144
    vs = [[bm.verts.new(Vector(((9 + 118 * i / R) * math.cos(2 * math.pi * j / T), (9 + 118 * i / R) * math.sin(2 * math.pi * j / T), 0)) * S) for j in range(T)] for i in range(R + 1)]
    def share(i, j):
        t_ = i / R
        r = 9 + 118 * t_
        ch = 9 + 17 * math.sin(math.pi * min(1, (t_ * 1.18 + 0.10)) ** 0.75)
        a = 2 * math.pi * j / T
        lump = 0.45 + 1.25 * (0.5 + 0.5 * math.cos(2 * a)) ** 2.2
        return min(0.9, 2 * ch / (2 * math.pi * r) * lump * (3.0 + 5.5 * t_)) * (1 if t_ < 0.97 else 0.4)
    for i in range(R):
        for j in range(T):
            q = [(i, j), (i, (j + 1) % T), (i + 1, (j + 1) % T), (i + 1, j)]
            f = bm.faces.new([vs[a][b] for a, b in q])
            for lp, (a, b) in zip(f.loops, q):
                c = share(a, b)
                lp[col] = (c, c, c, 1)
    ob = from_bm("haze", bm, m, parent, angle=180)
    ob.location.z = z * S
    return ob


SPIN = os.environ.get("SPIN", "1") == "1"
props = []
for s in (-1, 1):
    e = empty("end", beam)
    e.location = Vector((s * 250, 0, 13)) * S
    m = stl("motor mount", f"{HERE}/stl/motor_mount.stl", PRINT2, e)
    m.rotation_euler.z = math.radians(90)
    for x in (-12, 12):
        cyl("clamp bolt", (x, -16.5, -13), (x, 16.5, -13), 1.5, STEEL, e)
        for y in (-15, 15):
            cyl("clamp head", (x, y - 1.6, -13), (x, y + 1.6, -13), 2.9, STEEL, e, n=6 if y > 0 else 32, bevel=0.3)
    lathe("motor base", [(0, 5), (13.8, 5), (13.8, 8), (12.6, 9.5), (0, 9.5)], BASE, e)
    lathe("windings", [(0, 9.5), (11.2, 9.5), (11.2, 13), (0, 13)], COPPER, e)
    lathe("bell", [(12.0, 11.5), (13.9, 11.5), (13.9, 28), (12.6, 30.5), (6, 32), (0, 32)], BELL, e)
    cyl("shaft", (0, 0, 32), (0, 0, 50), 2.5, STEEL, e)
    lathe("adapter", [(0, 32), (6.5, 32), (6.5, 34.5), (0, 34.5)], STEEL, e)
    lathe("spinner", [(0, 43), (5.6, 43), (5.6, 46), (4.6, 51), (2.0, 54), (0, 54.6)], STEEL, e)
    p = empty("prop", e)
    lathe("hub", [(0, 34.5), (10, 34.5), (10.6, 35.2), (10.6, 42.4), (10, 43), (0, 43)], PROP, p)
    if SPIN:
        haze(p, 39)
    else:
        bm = bmesh.new()
        for a in (0, math.pi):
            blade(bm, s, a, 39)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        from_bm("blades", bm, PROP, p, angle=50)
    props.append(p)
    # the ring guard, level with the propeller on four L-shaped spokes
    for k in range(4):
        w = empty("quarter", e)
        w.rotation_euler.z = math.radians(90 * k)
        stl("guard", f"{HERE}/stl/prop_guard_segment.stl", PRINT, w).location.z = 30 * S
        cyl("flange bolt", (147.5, -5.6, 39), (147.5, -3.9, 39), 2.8, STEEL, w, n=6, bevel=0.3)
        cyl("flange nut", (147.5, 4.1, 39), (147.5, 6.4, 39), 3.1, STEEL, w, n=6, bevel=0.3)
        d = empty("diagonal", e)
        d.rotation_euler.z = math.radians(45 + 90 * k)
        o = stl("spoke", f"{HERE}/stl/prop_guard_spoke.stl", PRINT, d)
        o.rotation_euler.x, o.location = math.radians(90), Vector((0, 5, 5)) * S
        cyl("foot bolt", (35, 0, 9.8), (35, 0, 12.6), 2.8, STEEL, d, bevel=0.3)
        cyl("foot nut", (35, 0, -2.4), (35, 0, 0), 3.1, STEEL, d, n=6, bevel=0.3)
        cyl("ring nut", (147, 0, 39), (149.4, 0, 39), 3.1, STEEL, d, n=6, bevel=0.3)
        cyl("ring bolt", (137.6, 0, 39), (139, 0, 39), 2.8, STEEL, d, bevel=0.2)
    # the speed controller, strapped to the beam, and its wires
    x = s * 118
    box("esc", (x - 26, -12, 10.6), (x + 26, 12, 19), SHRINK, beam, bevel=2.4)
    box("label", (x - 15, -8, 18.9), (x + 15, 8, 19.25), WHITE, beam, bevel=0.1)
    for y, c in ((-6, W_BLK), (0, W_YEL), (6, W_RED)):
        wire("phase", [(x + s * 24, y, 15), (x + s * 40, y, 17), (x + s * 62, y * 1.2, 12.6), (x + s * 92, y * 1.2, 12.6), (s * 230, y * 0.9, 20.5), (s * 240, y * 0.7, 25)], 1.35, c, beam)
    for y, c in ((-5, W_RED), (3, W_BLK)):
        q = s * (9 + y)
        y2 = 17 + (y + 5) * 0.45 + (0 if s > 0 else 1.8)
        wire("supply", [(x - s * 24, y, 15), (x - s * 44, y, 16), (x - s * 66, y, 12.4), (s * 34, y, 12.4), (s * 24, y, 12), (s * 15, y2, 9), (s * 5, y2, 4), (0, y2, -1)], 1.7, c, beam)
        # from the pivot down it hangs still, and runs back to the emergency stop
        z, k = AX, y2 - 19
        wire("supply", [(0, y2, z + 1), (-3, y2, z - 14), (-6 + k, 24, z - 50), (-6 + k, 27, z - 120), (-6 + k, 27.5, z - 200), (-6 + k, 27.5, 14), (-10 + k, 36, 2.2), (-30, 66 + k * 2, 2), (-90, 98 + k * 2, 2), (-160, 104 + k * 2, 2), (-196, 102 + k * 2, 1), (-214, 92 + k * 2, -9), (-232 - k * 2, 50, -16), (-240 - k * 2, -20, -16), (-248 - k * 2, -90, -15), (-253 - k * 1.4, -112, 2), (-254 - k * 1.4, -124, 4)], 1.7, c, root)
    for q in (-46, 42):
        box("tie", (x + s * q - 1.3, -10.7, -10.7), (x + s * q + 1.3, 10.7, 14.6 if q > 0 else 15.4), CHIP, beam, bevel=0.4)

# ------------------------------------------------------------ the sensor that reads the angle, on its bridge over the axle
br = stl("pot bracket", f"{HERE}/stl/pot_bracket.stl", PRINT2, root)
br.rotation_euler.z, br.location = math.pi, Vector((0, -48, AX)) * S
for x in (-34, 34):
    cyl("wood screw", (x, -52, AX), (x, -53.8, AX), 3.6, STEEL, root, bevel=0.6)
Y = -48 - 54.0
cyl("pot body", (0, Y - 10, AX), (0, Y - 0.2, AX), 8.5, STEEL, root, bevel=0.8)
cyl("pot back", (0, Y - 10.8, AX), (0, Y - 10, AX), 7.6, CHIP, root, bevel=0.3)
cyl("pot shaft", (0, Y, AX), (0, Y + 16, AX), 2.9, STEEL, root, bevel=0.2)
box("pot terminals", (-7, Y - 7, AX - 13), (7, Y - 5.6, AX - 6), mat("phenolic", "#7a4a26", 0.6), root, bevel=0.3)
for k, c in ((-1, W_RED), (0, W_YEL), (1, W_BLK)):
    x = k * 4.6
    wire("sensor", [(x, Y - 6.3, AX - 11), (x, Y - 6.6, AX - 22), (x * 0.8, Y + 18, AX - 56), (x * 0.6, -50.6, AX - 88), (x * 0.5, -49.4, AX - 130), (x * 0.5, -49.4, 60), (x * 0.5, -49.6, 18), (8 + x * 0.5, -54, 2.2), (30, -66 - k * 2, 1.4), (58, -80 - k * 2, 1.6), (70, -86 - k * 2.4, 10), (74, -88 - k * 2.6, 16), (79, -90 - k * 2.7, 9)], 0.9, c, root)
for z in (176, 70):
    box("clip", (-5, -51.2, z - 2), (5, -47.8, z + 2), CHIP, root, bevel=0.6)

# ------------------------------------------------------------ the Arduino on its breadboard, and the emergency stop
bb = empty("bench", root)
bb.location, bb.rotation_euler.z = Vector((112, -84, 0)) * S, math.radians(4)
box("breadboard", (-41, -27, 0.4), (41, 27, 9), WHITE, bb, bevel=0.8)
box("groove", (-40, -1.4, 8.4), (40, 1.4, 9.06), mat("groove", "#c9c9c0", 0.6), bb, bevel=0.1)
for y in (-24.2, 24.2):
    box("rail", (-38, y - 0.4, 8.9), (38, y + 0.4, 9.1), W_RED if y < 0 else mat("blue", "#2c4f8a", 0.5), bb, bevel=0.05)
box("nano", (-32, -9, 13), (13, 9, 14.6), mat("nano", "#17466b", 0.38, Coat_Weight=0.5), bb, bevel=0.3)
box("mcu", (-13, -3.6, 14.6), (-5.6, 3.6, 15.8), CHIP, bb, bevel=0.2)
box("usb", (-34, -4, 14.4), (-26, 4, 18), STEEL, bb, bevel=0.5)
for y in (-7.6, 7.6):
    box("header", (-30, y - 1.2, 10), (11, y + 1.2, 13), CHIP, bb, bevel=0.2)
    for k in range(15):
        box("pin", (-29 + k * 2.75, y - 0.35, 14.6), (-28.3 + k * 2.75, y + 0.35, 15.6), GOLD, bb, bevel=0.05)
for k, (c, y0) in enumerate(((W_YEL, 15), (W_BLK, 18), (W_RED, 21))):
    wire("signal", [(22 - k * 6, y0, 9), (22 - k * 6, y0, 24), (4 - k * 10, y0 + 18, 34), (-40 - k * 6, y0 + 52, 16), (-78 - k * 4, 62 + k * 3, 3), (-88 - k * 3, 90, 2.2), (-70, 200, 2.2)], 0.9, c, bb)
es = empty("stop", root)
es.location, es.rotation_euler.z = Vector((-262, -150, -18)) * S, math.radians(-14)
box("stop box", (-36, -36, 0), (36, 36, 50), YELLOW, es, bevel=5, seg=5)
lathe("collar", [(0, 50), (16, 50), (16, 55), (14.5, 56), (0, 56)], CHIP, es)
lathe("mushroom", [(0, 56), (12, 56), (12, 62), (19, 64), (20, 67), (19, 72), (14, 76), (7, 77.6), (0, 78)], RED, es)
wire("cable", [(-34, 0, 18), (-52, 0, 15), (-80, 6, 3), (-150, 40, 3), (-300, 60, 3), (-700, 90, 3)], 3.4, W_BLK, es)


# ------------------------------------------------------------ the picture
root.location = Vector((0, 0, 18)) * S
if os.environ.get("GROUND"):
    root.hide_viewport = root.hide_render = True
    for o in [root, *root.children_recursive]:
        o.hide_render = True
else:
    f = box("floor", (-3000, -3000, -10), (3000, 3000, 0), mat("floor", "#c9ccb8", 0.9), None, bevel=0)
    f.is_shadow_catcher = True
    sc.render.film_transparent = True
room(edge="#454a35", mid="#c2c6ac", at=(0.52, 0.52), spread=(0.95, 0.9), ambient=0.55)
studio(0.8)
AZ, EL, DIST = float(os.environ.get("AZ", "-27")), float(os.environ.get("EL", "15")), 17.0
a, e = math.radians(AZ), math.radians(EL)
look = Vector(eval(os.environ.get("LOOK", "(0.0, 0, 1.55)")))
camera(look + Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))) * DIST, look, lens=float(os.environ.get("LENS", "80")), stop=4.0, focus=(-0.3, -0.5, 2.2))
turn = [0.0, 0.0]


def pose(i):
    beam.rotation_euler = (0, math.radians(D["theta"][i]), 0)
    # motor 1 is on the left; its end goes up for a positive angle
    for k, p in enumerate(props):
        us = D["us1" if k == 0 else "us2"][i]
        p.rotation_euler.z = (1 if k else -1) * i * (0.9 + (us - 1350) / 900)


if __name__ == "__main__":
    run(pose, FRAMES)
