"""
The engine of Rami's simulator (ICE-matlab-simulator), cut open. Bore, stroke,
rods, valves and flywheel are its own numbers; pistons, valve lifts, the burn
and the gas temperature are read from its saved run, degree by degree. One turn
of the film is one 720-degree cycle, so it loops.
"""
import json, math, os, sys
os.environ["S"] = "0.0125"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from studio import *

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(f"{HERE}/data.json"))
FRAMES = 160
BORE, CR, ROD = D["bore"] * 1000, D["crank_length"] * 1000, D["coupler_length"] * 1000
RV, RF, TF = D["d_valve"] * 500, D["flywheel_radius"] * 1000, D["flywheel_thickness"] * 1000
OFFSET = {0: 0, 1: 540, 2: 180, 3: 360}  # fires 1-3-4-2
P = 98.0  # between cylinders
XS = [(k - 1.5) * P for k in range(4)]
CROWN = 32.0
DECK = CR + ROD + CROWN + 2 * CR / 8.8  # compression ratio 9.8
R = BORE / 2


def at(key, phi):
    a = D[key]
    f = (phi - 1.0) % 720
    i = int(f)
    t = f - i
    return a[i] * (1 - t) + a[(i + 1) % 720] * t


def grain(m, scale, depth, strength):
    t = m.node_tree
    co, nz, bp = t.nodes.new("ShaderNodeTexCoord"), t.nodes.new("ShaderNodeTexNoise"), t.nodes.new("ShaderNodeBump")
    nz.inputs["Scale"].default_value, nz.inputs["Detail"].default_value = scale, 5
    bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = strength, depth
    for a, b in ((co.outputs["Object"], nz.inputs["Vector"]), (nz.outputs["Fac"], bp.inputs["Height"]), (bp.outputs["Normal"], bsdf(m).inputs["Normal"])):
        t.links.new(a, b)
    return m


CAST = grain(mat("cast aluminium", "#a4a7a0", 0.55, 0.7), 38, 0.010, 0.35)
CUT = mat("cut face", os.environ.get("CUT", "#8f3422"), 0.42, Coat_Weight=0.25, Coat_Roughness=0.3)
LINER = mat("honed liner", "#c9cbca", 0.22, 1.0)
ALU = mat("piston", "#cfd0cc", 0.30, 1.0)
STEEL = mat("ground steel", "#c2c5c6", 0.16, 1.0)
FORGED = grain(mat("forged", "#9b9d9b", 0.36, 0.9), 30, 0.006, 0.25)
RING = mat("ring", "#3b3c3c", 0.35, 1.0)
VALVE = mat("valve", "#a9aaa8", 0.24, 1.0)
SPRING = mat("spring", "#8c7a4a", 0.3, 1.0)
RUBBER = mat("belt", "#17181a", 0.75)
BRASS = mat("plug", "#b8b4a6", 0.3, 1.0)
CERAM = mat("ceramic", "#e9e7dd", 0.35)


def ext(name, loops, plane, a, b, m, parent=None, bevel=0.8, cut=None, res=2):
    """an outline given a depth from a to b; plane xy grows up z, yz along x, xz along y. cut paints the faces at y = 0"""
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions, cu.fill_mode = "2D", "BOTH"
    cu.extrude, cu.bevel_depth, cu.bevel_resolution, cu.offset = ((b - a) / 2 - bevel) * S, bevel * S, res, -bevel * S
    for lp in loops:
        sp = cu.splines.new("POLY")
        sp.points.add(len(lp) - 1)
        for q, p in zip(sp.points, lp):
            q.co = (p[0] * S, p[1] * S, 0, 1)
        sp.use_cyclic_u = True
    o = bpy.data.objects.new(name, cu)
    sc.collection.objects.link(o)
    me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(o)
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    c = (a + b) / 2 * S
    for v in bm.verts:
        u, w, d = v.co
        v.co = {"xy": (u, w, d + c), "yz": (d + c, u, w), "xz": (u, d + c, w)}[plane]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    ob = finish(bpy.data.objects.new(name, me), m, parent, angle=35)
    if cut:
        me.materials.append(cut)
        for p in me.polygons:
            if p.normal.y < -0.97 and abs(p.center.y) < 1.2 * S:
                p.material_index = 1
    return ob


def arc(cx, cy, r, a0, a1, n=40):
    return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * k / n)), cy + r * math.sin(math.radians(a0 + (a1 - a0) * k / n))) for k in range(n + 1)]


def wall(notches, x0, x1, depth):
    """seen from above: a wall from the cut plane back, with half-round (or deeper) bites out of the cut"""
    pts = [(x0, depth), (x0, 0)]
    for cx, r, deep in notches:
        if deep:
            pts += [(cx - r, 0), (cx - r, deep)] + [(cx + r, deep), (cx + r, 0)]
        else:
            pts += list(reversed(arc(cx, 0, r, 0, 180)))
    return pts + [(x1, 0), (x1, depth)]


X0, X1 = XS[0] - 62, XS[3] + 62
BACK = 66
eng = empty("engine")
# ------------------------------------------------------------ block, head, crankcase: the half behind the cut
ext("block", [wall([(x, R + 3.2, 0) for x in XS], X0, X1, BACK)], "xy", 104, DECK, CAST, eng, cut=CUT)
for x in XS:
    ring = arc(x, 0, R + 3.2, 0, 180) + list(reversed(arc(x, 0, R, 0, 180)))
    ext("liner", [ring], "xy", 98, DECK, LINER, eng, bevel=0.3, cut=LINER)
VX = 19.6
seats = [(x + s * VX, s) for x in XS for s in (-1, 1)]
ext("gasket", [wall([(x, R + 1, 0) for x in XS], X0, X1, BACK)], "xy", DECK, DECK + 1.6, RING, eng, bevel=0.3)
H0 = DECK + 1.6
ext("head floor", [wall([(v, RV - 1.4, 0) for v, _ in seats], X0, X1, BACK)], "xy", H0, H0 + 16, CAST, eng, cut=CUT)
ext("head ports", [wall([(v, RV - 1.4, 46) for v, _ in seats], X0, X1, BACK)], "xy", H0 + 16, H0 + 44, CAST, eng, cut=CUT, bevel=0.5)
ext("head roof", [wall([(v, 6.2, 0) for v, _ in seats], X0, X1, BACK)], "xy", H0 + 44, H0 + 62, CAST, eng, cut=CUT)
for v, _ in seats:
    ext("guide", [arc(v, 0, 6.2, 0, 180) + list(reversed(arc(v, 0, 3.9, 0, 180)))], "xy", H0 + 30, H0 + 68, SPRING, eng, bevel=0.3)
    ext("seat", [arc(v, 0, RV + 1.0, 0, 180) + list(reversed(arc(v, 0, RV - 2.6, 0, 180)))], "xy", H0 - 0.5, H0 + 5, LINER, eng, bevel=0.3)
ROOF = H0 + 62
ext("rail", [[(X0, BACK), (X0, 46), (X1, 46), (X1, BACK)]], "xy", ROOF, ROOF + 24, CAST, eng)
# crankcase: a back wall, a bulkhead at each main bearing, the pan
ext("case back", [[(X0, -86), (X1, -86), (X1, 104), (X0, 104)]], "xz", BACK - 9, BACK, CAST, eng)
MAINS = [XS[0] - P / 2, *[x + P / 2 for x in XS]]
for x in MAINS:
    o = [(BACK - 8, 104), (0, 104), (0, 29)] + [(p[0], p[1]) for p in reversed(arc(0, 0, 29, -90, 90))] + [(0, -29), (0, -58), (22, -70), (BACK - 8, -82)]
    ext("bulkhead", [o], "yz", x - 10, x + 10, CAST, eng, cut=CUT)
    ext("shell", [arc(0, 0, 29, -90, 90) + list(reversed(arc(0, 0, 26.2, -90, 90)))], "yz", x - 9.4, x + 9.4, SPRING, eng, bevel=0.2)
ext("pan flange", [[(X0, 0), (X1, 0), (X1, BACK + 6), (X0, BACK + 6)], [(X0 + 10, 10), (X0 + 10, BACK - 8), (X1 - 10, BACK - 8), (X1 - 10, 10)]], "xy", -94, -86, CAST, eng, cut=CUT)
ext("pan", [[(X0 + 4, -94), (X1 - 4, -94), (X1 - 14, -132), (X0 + 14, -132)]], "xz", BACK - 6, BACK, FORGED, eng)
ext("pan floor", [[(X0 + 14, 0), (X1 - 14, 0), (X1 - 14, BACK), (X0 + 14, BACK)]], "xy", -135, -130, FORGED, eng, cut=CUT)
for x, k in ((X0 + 9, 1), (X1 - 9, -1)):
    ext("pan end", [[(0, -94), (BACK, -94), (BACK, -134), (0, -134)]], "yz", x - 3, x + 3, FORGED, eng, cut=CUT)
for x in (X0 + 3, X1 - 3):
    ext("end", [[(BACK, 104), (0, 104), (0, 30)] + list(reversed(arc(0, 0, 30, -90, 90))) + [(0, -30), (0, -86), (BACK, -86)]], "yz", x - 3, x + 3, CAST, eng, cut=CUT)

# ------------------------------------------------------------ the crankshaft
crank = empty("crank", eng)
THROW = [0, 180, 180, 0]
for x in MAINS:
    cyl("main", (x - 15, 0, 0), (x + 15, 0, 0), 26, STEEL, crank, bevel=1)
for x, th in zip(XS, THROW):
    e = empty("throw", crank)
    e.rotation_euler = (math.radians(th), 0, 0)
    cyl("pin", (x - 17, 0, CR), (x + 17, 0, CR), 23, STEEL, e, bevel=1)
    web = arc(0, CR, 31, 12, 168, 24) + arc(0, 0, 68, 205, 335, 40)
    for s in (-1, 1):
        a, b = sorted((x + s * 17, x + s * 34))
        ext("web", [web], "yz", a, b, FORGED, e, bevel=2.2)
cyl("nose", (X0 - 34, 0, 0), (MAINS[0], 0, 0), 17, STEEL, crank, bevel=1)
fw = X1 + 14
for r0, r1, a, b, m in ((0, RF - 4, 0, TF, FORGED), (0, RF, 6, TF - 22, STEEL)):
    f = lathe("flywheel", [(0, a), (r1 - 2, a), (r1, a + 2), (r1, b - 2), (r1 - 2, b), (0, b)], m, crank, n=160)
    f.rotation_euler, f.location = (0, math.radians(90), 0), Vector((fw, 0, 0)) * S
for k in range(8):
    a = k * math.pi / 4
    cyl("bolt", (fw - 6, 28 * math.cos(a), 28 * math.sin(a)), (fw + 1, 28 * math.cos(a), 28 * math.sin(a)), 5, STEEL, crank, n=6, bevel=0.5)

# ------------------------------------------------------------ pistons and rods
pistons, rods = [], []
for x in XS:
    p = empty("piston", eng)
    r = R - 0.35
    prof = [(0, CROWN), (r - 1.2, CROWN), (r - 0.3, CROWN - 1)]
    for z in (CROWN - 6.5, CROWN - 12, CROWN - 18):
        prof += [(r - 0.3, z + 1.2), (r - 3.4, z + 1.2), (r - 3.4, z - 1.2), (r - 0.2, z - 1.2)]
    prof += [(r, CROWN - 22), (r, -26), (r - 1, -27.5), (r - 5, -27.5), (r - 5.5, -10), (r - 9, 6), (0, 9)]
    lathe("body", prof, ALU, p, n=128)
    for z in (CROWN - 6.5, CROWN - 12, CROWN - 18):
        lathe("ring", [(r - 3.3, z - 1), (r + 0.25, z - 1), (r + 0.25, z + 1), (r - 3.3, z + 1)], RING, p, n=128)
    # the pin runs along the crankshaft
    cyl("wrist pin", (-R + 6, 0, 0), (R - 6, 0, 0), 10.5, STEEL, p, bevel=1)
    p.location.x = x * S
    pistons.append(p)
    q = empty("rod", eng)
    q.location.x = x * S
    outline = arc(0, ROD, 17, -52, 232, 40) + [(-10.5, ROD - 26), (-13.5, 44)] + arc(0, 0, 34, 128, 412, 60) + [(13.5, 44), (10.5, ROD - 26)]
    ext("rod", [outline, arc(0, 0, 23.4, 0, 351, 60), arc(0, ROD, 10.7, 0, 351, 40)], "yz", -11, 11, FORGED, q, bevel=1.6)
    for s in (-1, 1):  # the waist of the beam
        ext("beam", [[(-6.0, 50), (6.0, 50), (4.6, ROD - 28), (-4.6, ROD - 28)]], "yz", 10.2 * s - 0.9, 10.2 * s + 0.9, RING, q, bevel=0.6)
    rods.append(q)

# ------------------------------------------------------------ valves, springs, camshaft
TIP = ROOF + 40
CAMZ, BASE = TIP + 15, 15.0
valves, springs = [], []
for k, (vx, s) in enumerate(seats):
    v = empty("valve", eng)
    v.location = Vector((vx, 0, 0)) * S
    z = H0 - 0.8
    lathe("valve", [(0, z), (RV - 1.2, z), (RV, z + 1.2), (RV - 0.4, z + 2.4), (RV - 5, z + 5), (7.5, z + 11), (4.2, z + 20), (3.5, z + 30), (3.5, TIP - 1), (3.0, TIP), (0, TIP)], VALVE, v, n=72)
    lathe("retainer", [(3.6, TIP - 9), (12.5, TIP - 9), (13.5, TIP - 8), (13.5, TIP - 5.5), (8, TIP - 3.5), (3.6, TIP - 3.5)], STEEL, v, n=56)
    valves.append(v)
    h = TIP - 9 - ROOF - 1
    sp = empty("spring", eng)
    sp.location = Vector((vx, 0, ROOF + 1)) * S
    turns = 5.5
    wire("coil", [(10.6 * math.cos(a), 10.6 * math.sin(a), 1.2 + (h - 2.4) * f) for f, a in ((j / 110, 2 * math.pi * turns * j / 110) for j in range(111))], 1.55, SPRING, sp)
    springs.append((sp, h))
cam = empty("cam", eng)
cam.location = Vector((0, 0, CAMZ)) * S
cyl("camshaft", (X0 - 34, 0, 0), (X1 - 8, 0, 0), 11, STEEL, cam, bevel=1)
for k, (vx, s) in enumerate(seats):
    key, off = ("lift_in" if s < 0 else "lift_ex"), OFFSET[k // 2]
    lobe = []
    for j in range(180):
        b = j * 2.0  # in the cam's own frame; straight down there at crank angle -2 (b + 90)
        r = BASE + 1000 * at(key, -2 * (b + 90) - off)
        lobe.append((r * math.cos(math.radians(b)), r * math.sin(math.radians(b))))
    ext("lobe", [lobe], "yz", vx - 7, vx + 7, STEEL, cam, bevel=0.8)
for x in MAINS:
    ext("cam bearing", [[(0, ROOF), (0, CAMZ - 11.5)] + arc(0, CAMZ, 11.5, -90, 90, 24) + [(0, CAMZ + 24), (24, CAMZ + 24), (46, CAMZ + 6), (46, ROOF)]], "yz", x - 8 if x > MAINS[0] else x, x + 8 if x < MAINS[-1] else x + 2, CAST, eng, cut=CUT)

# ------------------------------------------------------------ the belt that turns the camshaft at half the speed
BX = X0 - 24
r1, r2 = 24.0, 48.0
def sprocket(name, z, r, parent, holes):
    n = int(r * 0.95)
    pts = []
    for k in range(n):
        for da, rr in ((-0.30, r - 2.2), (-0.17, r), (0.17, r), (0.30, r - 2.2)):
            a = 2 * math.pi * (k + da) / n
            pts.append((rr * math.cos(a), rr * math.sin(a)))
    hs = [arc(r * 0.60 * math.cos(2 * math.pi * k / holes), r * 0.60 * math.sin(2 * math.pi * k / holes), r * 0.17, 0, 345, 23) for k in range(holes)] if holes else []
    ext(name, [pts, *hs], "yz", BX - 10, BX + 10, FORGED, parent, bevel=0.5)
sprocket("crank sprocket", 0, r1, crank, 0)
sprocket("cam sprocket", CAMZ, r2, cam, 6)
def hull(g):
    """round both wheels, the straight runs between them"""
    a = math.degrees(math.asin((r2 - r1) / CAMZ))
    return arc(0, CAMZ, r2 + g, -a, 180 + a, 60) + arc(0, 0, r1 + g, 180 + a, 360 - a, 40)
ext("belt", [hull(3.4), hull(0.4)], "yz", BX - 9, BX + 9, RUBBER, eng, bevel=0.6)
cyl("nose bolt", (X0 - 44, 0, 0), (X0 - 34, 0, 0), 11, STEEL, crank, n=6, bevel=1)
cyl("cam bolt", (X0 - 42, 0, 0), (X0 - 34, 0, 0), 8, STEEL, cam, n=6, bevel=1)

# ------------------------------------------------------------ plugs and the gas
flames = []
for x in XS:
    cyl("plug", (x, 25, H0 - 6), (x, 25, H0 + 10), 5, BRASS, eng, bevel=0.5)
    cyl("plug top", (x, 25, ROOF), (x, 25, ROOF + 44), 6, CERAM, eng, bevel=1)
    m = bpy.data.materials.new("gas")
    m.use_nodes = True
    t = m.node_tree
    t.nodes.clear()
    n, L = t.nodes.new, t.links.new
    out, mx, tr, em, bb, geo, dist, mr, mul = n("ShaderNodeOutputMaterial"), n("ShaderNodeMixShader"), n("ShaderNodeBsdfTransparent"), n("ShaderNodeEmission"), n("ShaderNodeMix"), n("ShaderNodeNewGeometry"), n("ShaderNodeVectorMath"), n("ShaderNodeMapRange"), n("ShaderNodeMath")
    dist.operation, mul.operation = "DISTANCE", "MULTIPLY"
    nz, stir = n("ShaderNodeTexNoise"), n("ShaderNodeMath")
    nz.noise_dimensions, stir.operation = "4D", "MULTIPLY_ADD"
    nz.inputs["Scale"].default_value, nz.inputs["Detail"].default_value = 3.4, 3
    stir.inputs[1].default_value, stir.inputs[2].default_value = 0.0, 0.0
    dist.inputs[1].default_value = Vector((x, 25, H0)) * S
    mr.interpolation_type = "SMOOTHSTEP"
    bb.data_type = "RGBA"
    bb.inputs[6].default_value, bb.inputs[7].default_value = (0.80, 0.045, 0.002, 1), (1.0, 0.44, 0.05, 1)
    mr.inputs[3].default_value, mr.inputs[4].default_value = 1.0, 0.0
    for a, b in ((geo.outputs["Position"], dist.inputs[0]), (geo.outputs["Position"], nz.inputs["Vector"]), (nz.outputs[0], stir.inputs[0]), (dist.outputs["Value"], stir.inputs[2]), (stir.outputs[0], mr.inputs[0]), (mr.outputs[0], mul.inputs[0]), (mr.outputs[0], bb.inputs[0]), (mul.outputs[0], mx.inputs[0]), (tr.outputs[0], mx.inputs[1]), (em.outputs[0], mx.inputs[2]), (bb.outputs[2], em.inputs["Color"]), (mx.outputs[0], out.inputs["Surface"])):
        L(a, b)
    bm = bmesh.new()
    lp = arc(0, 0, R - 0.6, 0, 180, 48)
    lo = [bm.verts.new((px * S, max(py, 0.2) * S, 0)) for px, py in lp]
    hi = [bm.verts.new((px * S, max(py, 0.2) * S, S)) for px, py in lp]
    # only the open side and the crown are skinned: one layer to look through
    bm.faces.new((lo[0], lo[-1], hi[-1], hi[0]))
    bm.faces.new(lo)
    g = from_bm("gas", bm, m, eng, angle=180)
    g.location.x = x * S
    g.visible_shadow = False
    li = bpy.data.lights.new("fire", "POINT")
    li.shadow_soft_size = 14 * S
    lo_ = bpy.data.objects.new("fire", li)
    sc.collection.objects.link(lo_)
    lo_.parent = eng
    flames.append((g, mr, mul, (nz, stir), em, li, lo_, x))

# ------------------------------------------------------------ the picture
eng.location = Vector((-10, 0, -118)) * S
room(edge="#3f442f", mid=os.environ.get("MID", "#c2c6ac"), at=(0.55, 0.58), spread=(1.0, 0.95), ambient=0.42)
studio(0.95)
area((-1.5, -9.5, -1.0), (7, 2.5), 420, "#eef0e2")
bpy.context.view_layer.update()
for f in flames:  # the shader measures in the world, the engine has been moved
    pass
AZ, EL, DIST = float(os.environ.get("AZ", "-24")), float(os.environ.get("EL", "13")), 19.0
a, e = math.radians(AZ), math.radians(EL)
CAM = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))) * DIST
camera(CAM, eval(os.environ.get("LOOK", "(0.10, 0, 0.13)")), lens=float(os.environ.get("LENS", "56")), stop=5.6, focus=(-1.0, -0.2, 0.6))
START = 330.0  # the first frame: cylinder 1 has just lit


def pose(i):
    th = START + 720.0 * i / FRAMES
    crank.rotation_euler = (math.radians(th), 0, 0)
    cam.rotation_euler = (math.radians(th / 2), 0, 0)
    for k in range(4):
        phi = (th - OFFSET[k]) % 720
        s = 1000 * at("s_length0", phi)
        pistons[k].location.z = s * S
        a = math.radians(phi)
        py, pz = -CR * math.sin(a), CR * math.cos(a)
        rods[k].location = Vector((XS[k], py, pz)) * S
        rods[k].rotation_euler = (math.atan2(py, s - pz), 0, 0)
        for j, key in ((0, "lift_in"), (1, "lift_ex")):
            v = 2 * k + j
            lift = 1000 * at(key, phi)
            valves[v].location.z = -lift * S
            sp, h = springs[v]
            sp.scale.z = (h - lift) / h
        g, mr, mul, bb, em, li, lo_, x = flames[k]
        crown = s + CROWN + 0.4
        g.location.z, g.scale.z = crown * S, DECK + 1.2 - crown
        T = at("temp", phi)
        burned = at("burned", phi) if 325 < phi < 500 else 0.0
        # light only where there is flame or gas hot enough to shine
        hot = max(0.0, min(1.0, (T - 1000) / 1400)) ** 1.35 if 330 <= phi <= 560 else 0.0
        reach = (8 + 104 * min(1.0, burned) ** 0.42) * S if burned > 0 else 0.0
        mr.inputs[1].default_value, mr.inputs[2].default_value = reach * 0.10, max(reach * 1.05, 1e-4)
        nz_, stir = bb
        nz_.inputs["W"].default_value = phi / 46 + 7 * k
        stir.inputs[1].default_value = 0.55 * reach
        mul.inputs[1].default_value = 0.97 * min(1.0, hot * 2.2)
        em.inputs["Strength"].default_value = 0.50 + 0.55 * hot
        li.energy = 26 * hot * min(1.0, burned * 1.6)
        li.color = (1.0, 0.40, 0.10)
        lo_.location = Vector((x, 12, (crown + DECK) / 2)) * S


if __name__ == "__main__":
    # the flame's distance is measured from the plug, wherever the engine stands
    for (g, mr, mul, bb, em, li, lo_, x) in flames:
        d = next(n for n in g.data.materials[0].node_tree.nodes if n.type == "VECT_MATH")
        d.inputs[1].default_value = eng.matrix_world @ (Vector((x, 1, H0 - 4)) * S)
    run(pose, FRAMES)
