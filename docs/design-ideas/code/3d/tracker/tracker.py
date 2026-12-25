"""
Rami's barn-door star tracker, from his own CAD (star-tracker/cad), at night.
The board opens at the angle its firmware drives, and the sky turns with it
about the same axis: that is what the machine is for.
"""
import os, random, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from studio import *

HERE = os.path.dirname(os.path.abspath(__file__))
FRAMES = 150
OPEN = (7.0, 31.0)  # the board, degrees
R, ROLLER = 200.0, 22.0
LATITUDE = 34.0  # the hinge points at the pole, as high as Lebanon is north

PLA = printed("printed olive", "#808a4c")
PLA2 = printed("printed dark", "#2a2d24")
WOOD = plywood("birch")
STEEL = mat("steel", "#c3c6cc", 0.2, 1.0)
SCREW = mat("screw", "#b8a06a", 0.28, 1.0)
DARK = mat("black", "#121314", 0.42)
SKIN = mat("camera skin", "#0e0f10", 0.75)
SHELL = mat("camera shell", "#1a1b1d", 0.36, 0.1)
RUB = mat("rubber ring", "#090909", 0.85)
GLASS = mat("front glass", "#0a1016", 0.03, 0.0, Coat_Weight=1.0, Coat_Roughness=0.02, Coat_Tint=(0.55, 0.75, 0.9, 1))
RED = mat("red ring", "#c4281c", 0.3)
LED = mat("led", "#ff3b1f", 0.3, 0.0, 6.0)

all_ = empty("all")
top = empty("top", all_)
car = empty("carriage", all_)
hinge_h = 40.0

# ---- what stays
box("bottom board", (-30, -60, -52), (245, 135, -40), WOOD, all_, bevel=1.2)
stl("fixed", f"{HERE}/stl/fixed.stl", PLA, all_)
stl("box", f"{HERE}/stl/box.stl", PLA2, all_)
lid = stl("lid", f"{HERE}/stl/lid.stl", PLA2, all_)
lid.location.z = 36 * S
ball("led", (138, 70, 0.6), 1.6, LED, all_)
cyl("hinge shaft", (0, -65, 0), (0, 65, 0), 4, STEEL, all_)
cyl("coupler", (R, 100, -40), (R, 100, -15), 9.5, STEEL, all_)
cyl("motor", (R - 0, 100, -92), (R, 100, -53), 26, DARK, all_, n=4, bevel=3)
for s in (-1, 1):
    cyl("rod", (R + 30 * s, 100, -38), (R + 30 * s, 100, 212), 4, STEEL, all_)
# the lead screw, with its thread
bm = bmesh.new()
n, turns, pr = 24, 125, []
for k in range(n * turns + 1):
    a = k * 2 * math.pi / n
    z = -28 + k / n * 2.0
    pr.append([bm.verts.new(Vector((R + r * math.cos(a), 100 + r * math.sin(a), z + dz)) * S) for r, dz in ((3.0, 0), (4.0, 0.6), (4.0, 1.3), (3.0, 2.0))])
for a, b in zip(pr, pr[1:]):
    for j in range(3):
        bm.faces.new((a[j], a[j + 1], b[j + 1], b[j]))
from_bm("screw", bm, SCREW, all_)
# three wooden legs under it
for a in (100, 215, 335):
    d = Vector((math.cos(math.radians(a)), math.sin(math.radians(a)), 0))
    c = Vector((108, 36, -60))
    # upright whatever the tilt: the legs are placed in the world, below
cyl("plate", (108, 36, -66), (108, 36, -52), 34, SHELL, all_)

# ---- what rides the screw
stl("carriage", f"{HERE}/stl/carriage.stl", PLA, car)
cyl("roller", (0, -3.5, 0), (0, 3.5, 0), 11, STEEL, car)

# ---- what turns with the sky
box("top board", (-15, -55, 20), (275, 55, 32), WOOD, top, bevel=1.2)
stl("top parts", f"{HERE}/stl/top.stl", PLA, top)
box("strike strip", (180, 61.5, 0), (272, 71.5, 2), STEEL, top, bevel=0.3)
cyl("sight", (35, -99, 50), (35, 99, 50), 8, mat("tube", "#1d2126", 0.35, 0.6), top)
lathe_at = empty("ball head", top)
lathe_at.location = Vector((150, 0, 32)) * S
lathe("head", [(0, 0), (22, 0), (22, 4), (19, 6), (19, 26), (16, 30), (0, 30)], SHELL, lathe_at)
ball("ball", (0, 0, 40), 15, STEEL, lathe_at)
cyl("knob", (18, 0, 16), (34, 0, 16), 8, RUB, lathe_at)
cam = empty("dslr", lathe_at)
cam.location = Vector((0, 0, 50)) * S
cam.rotation_euler = Euler((math.radians(float(os.environ.get("ROLL", "0"))), math.radians(-38), math.radians(float(os.environ.get("PAN", "-28")))))
# the camera, its lens along +x
box("quick plate", (-22, -22, 0), (22, 22, 9), RUB, cam, bevel=2)
box("body", (-30, -68, 9), (24, 66, 98), SKIN, cam, bevel=9, seg=6)
box("body front", (18, -46, 14), (30, 56, 94), SHELL, cam, bevel=7, seg=5)
box("grip", (6, -72, 11), (44, -42, 92), SKIN, cam, bevel=12, seg=7)
box("prism", (-26, -26, 90), (34, 30, 122), SHELL, cam, bevel=12, seg=6)
box("shoe", (-18, -9, 121), (2, 11, 124), STEEL, cam, bevel=0.6)
cyl("dial", (-8, 50, 97), (-8, 50, 105), 13, SHELL, cam)
cyl("shutter", (22, -56, 91), (24, -56, 97), 7, STEEL, cam)
lens = empty("lens", cam)
lens.location = Vector((30, 2, 54)) * S
lens.rotation_euler = Euler((0, math.radians(90), 0))
lathe("barrel", [(30, 0), (35, 2), (35, 22), (33.5, 23), (33.5, 25), (36, 26), (36, 62), (34, 64), (34, 72), (37, 78), (37, 116), (36, 118), (33, 118), (33, 112), (31, 104), (0, 104)], SHELL, lens)
for a, b in ((30, 58), (82, 104)):
    bm = bmesh.new()
    for k in range(72):
        t = k * 2 * math.pi / 72
        bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Rotation(t, 4, "Z") @ Matrix.Translation(Vector((37.2, 0, (a + b) / 2)) * S) @ Matrix.Diagonal((2.0 * S, 1.9 * S, (b - a) * S, 1)))
    from_bm("grip ring", bm, RUB, lens, bevel=0.3)
lathe("red", [(36.2, 73), (36.7, 73.4), (36.7, 75.2), (36.2, 75.6)], RED, lens)
lathe("glass", [(0, 113), (10, 112.4), (20, 110.6), (28, 107.8), (31, 106)], GLASS, lens)

# tilt the lot: the hinge at the pole
all_.rotation_euler = Euler((math.radians(LATITUDE), 0, 0))
mid = Vector((118, 20, 40)) * S
all_.location = -(all_.rotation_euler.to_matrix() @ mid)
bpy.context.view_layer.update()
foot = all_.matrix_world @ (Vector((108, 36, -66)) * S)
for a in (75, 200, 320):
    d = Vector((math.cos(math.radians(a)), math.sin(math.radians(a)), 0))
    p = foot + d * 0.32
    q = foot + d * 3.2 + Vector((0, 0, -8))
    cyl("leg", p / S, q / S, 13, plywood("leg", "#8a6a42", "#6d5130"), None, r2=11, bevel=1)
    cyl("cuff", p / S - (q - p).normalized() * 4 / 1, (p + (q - p).normalized() * 0.5) / S, 17, SHELL)
ball("crown", foot / S - Vector((0, 0, 14)), 36, SHELL)

# ---- the sky: points on a far shell, turning about the hinge
sky = empty("sky")
random.seed(8)
axis = (all_.rotation_euler.to_matrix() @ Vector((0, 1, 0))).normalized()
FAR = 70.0
stars = [[], [], []]
CAMLOC = Vector(eval(os.environ.get("CAM", "(5.6, -8.8, 2.2)")))
LOOK = Vector(eval(os.environ.get("LOOK", "(0.1, 0, 0.35)")))
for _ in range(5200):
    v = Vector([random.gauss(0, 1) for _ in range(3)]).normalized()
    m = random.random() ** 5
    stars[0 if m < 0.55 else 1 if m < 0.88 else 2].append((v * FAR, 0.030 + 0.115 * m))
for k, (g, c) in enumerate((("#dfe6d2", 1.1), ("#fff3dc", 3.0), ("#ffffff", 7.0))):
    mm = mat(f"star{k}", g, 1, 0, c)
    bm = bmesh.new()
    for v, r in stars[k]:
        bmesh.ops.create_icosphere(bm, subdivisions=1, radius=r, matrix=Matrix.Translation(v))
    o = from_bm(f"stars{k}", bm, mm, sky)
    o.visible_diffuse = o.visible_glossy = o.visible_shadow = False

# ---- night
room(edge="#0a0a08", mid=os.environ.get("MID", "#2c2b22"), at=(0.60, 0.42), spread=(0.95, 1.0), ambient=0.20, ambient_color="#aab58c")
area((-5.5, 5.5, 6.5), (6, 3), 1900, "#dfe8d6")
area((7.5, 1.5, 5.0), (2.5, 5), 900, "#ffe2b8")
area((-5, -7, 3.0), (3, 5), 260, "#c4d09a")
area((4, -8, -1.5), (5, 3), 130, "#e6e9cf")
camera(CAMLOC, LOOK, lens=float(os.environ.get("LENS", "44")), stop=2.8, focus=(0.2, -0.6, 0.6))


def ease(t):
    return t


def pose(i):
    th = OPEN[0] + (OPEN[1] - OPEN[0]) * ease(i / FRAMES)
    a = math.radians(th)
    top.rotation_euler = Euler((0, -a, 0))
    h = (R * math.sin(a) - ROLLER / 2) / math.cos(a)
    car.location = Vector((R, 67, h)) * S
    # the sky by exactly as much
    sky.matrix_world = Matrix.Rotation(-(a - math.radians(OPEN[0])), 4, axis)


if __name__ == "__main__":
    run(pose, FRAMES)
