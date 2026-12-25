"""
CNRS-L as one solid thing: V=wood (a cedar in flat plates of cedar wood),
V=stone (the cedar cut through a limestone block), V=bronze (a survey marker,
the cedar on it). Nothing else in the picture; it stands on the page.
"""
import os, random, sys
os.environ["S"] = "1"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from studio import *
from mathutils.geometry import interpolate_bezier as bez

V = os.environ.get("V", "wood")


def nodes(m):
    return m.node_tree, m.node_tree.nodes.new, m.node_tree.links.new, bsdf(m)


def ramp(t, stops):
    r = t.nodes.new("ShaderNodeValToRGB")
    for k, (p, c) in enumerate(stops):
        e = r.color_ramp.elements[k] if k < 2 else r.color_ramp.elements.new(p)
        e.position, e.color = p, (*lin(c), 1)
    return r


def stone(name, lo="#aaa595", hi="#d8d4c7", rough=0.78):
    """honed limestone: quiet, a fine grain, a few darker flecks"""
    m = mat(name, hi, rough)
    t, n, L, b = nodes(m)
    co, big, fine, mix, bp = n("ShaderNodeTexCoord"), n("ShaderNodeTexNoise"), n("ShaderNodeTexNoise"), n("ShaderNodeMath"), n("ShaderNodeBump")
    big.inputs["Scale"].default_value, big.inputs["Detail"].default_value, big.inputs["Distortion"].default_value = 1.1, 6, 0.6
    fine.inputs["Scale"].default_value, fine.inputs["Detail"].default_value, fine.inputs["Roughness"].default_value = 34, 8, 0.75
    mix.operation = "MULTIPLY_ADD"
    mix.inputs[1].default_value = 0.55
    sc_ = n("ShaderNodeMath"); sc_.operation = "MULTIPLY"; sc_.inputs[1].default_value = 0.45
    r = ramp(t, ((0.34, lo), (0.62, hi)))
    bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = 0.16, 0.012
    for a, c in ((co.outputs["Object"], big.inputs["Vector"]), (co.outputs["Object"], fine.inputs["Vector"]), (big.outputs["Fac"], sc_.inputs[0]), (fine.outputs["Fac"], mix.inputs[0]), (sc_.outputs[0], mix.inputs[2]), (mix.outputs[0], r.inputs["Fac"]), (r.outputs["Color"], b.inputs["Base Color"]), (fine.outputs["Fac"], bp.inputs["Height"]), (bp.outputs["Normal"], b.inputs["Normal"])):
        L(a, c)
    return m


def wood(name, stops, rough=0.42):
    """one plank: long rings, wandering a little, and fine fibres; oiled"""
    m = mat(name, stops[1][1], rough, Coat_Weight=0.10, Coat_Roughness=0.4)
    t, n, L, b = nodes(m)
    co, oi, sh, mp, wv, fb, mp2, mx, bp = n("ShaderNodeTexCoord"), n("ShaderNodeObjectInfo"), n("ShaderNodeVectorMath"), n("ShaderNodeMapping"), n("ShaderNodeTexWave"), n("ShaderNodeTexNoise"), n("ShaderNodeMapping"), n("ShaderNodeMix"), n("ShaderNodeBump")
    sh.operation = "MULTIPLY_ADD"
    sh.inputs[1].default_value = (0, 3.0, 1.3)
    mp.inputs["Scale"].default_value = (0.16, 1.0, 1.0)
    mp.inputs["Rotation"].default_value = (0.25, 0.05, 0.06)
    wv.wave_type, wv.rings_direction = "RINGS", "X"
    wv.inputs["Scale"].default_value, wv.inputs["Distortion"].default_value, wv.inputs["Detail"].default_value, wv.inputs["Detail Scale"].default_value = 1.7, 2.4, 3, 1.1
    mp2.inputs["Scale"].default_value = (1.6, 46, 46)
    fb.inputs["Scale"].default_value, fb.inputs["Detail"].default_value = 1.5, 4
    r1, r2 = ramp(t, stops), ramp(t, ((0.3, "#8d8d8d"), (0.7, "#ffffff")))
    mx.data_type, mx.blend_type = "RGBA", "MULTIPLY"
    mx.inputs[0].default_value = 0.42
    bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = 0.10, 0.004
    for a, c in ((oi.outputs["Random"], sh.inputs[0]), (co.outputs["Object"], sh.inputs[2]), (sh.outputs[0], mp.inputs["Vector"]), (mp.outputs["Vector"], wv.inputs["Vector"]), (wv.outputs["Color"], r1.inputs["Fac"]), (co.outputs["Object"], mp2.inputs["Vector"]), (mp2.outputs["Vector"], fb.inputs["Vector"]), (fb.outputs["Fac"], r2.inputs["Fac"]), (r1.outputs["Color"], mx.inputs[6]), (r2.outputs["Color"], mx.inputs[7]), (mx.outputs[2], b.inputs["Base Color"]), (fb.outputs["Fac"], bp.inputs["Height"]), (bp.outputs["Normal"], b.inputs["Normal"])):
        L(a, c)
    return m


# ------------------------------------------------------------ the cedar's outline, drawn once, clean
TIERS = [((0.135, 0.868), (0.052, 0.852)), ((0.25, 0.722), (0.078, 0.704)), ((0.35, 0.570), (0.098, 0.552)), ((0.435, 0.412), (0.110, 0.396)), ((0.50, 0.248), (0.046, 0.262))]


def cedar(w=1.0, h=1.0, r=0.017):
    """right side from the top down: a drooping arch out to each rounded tip, a flatter one back in; then mirrored"""
    P = [Vector((0, 1))]
    at = Vector((0.0, 1.0))
    for (tx, ty), (nx, ny) in TIERS:
        a, tip = at, Vector((tx, ty))
        d = tip - a
        P += [Vector(p) for p in bez(a, a + Vector((d.x * 0.30, d.y * 0.62)), tip + Vector((-d.x * 0.34, -d.y * 0.14)), tip, 18)][1:]
        c = tip + Vector((-r * 0.2, -r))
        P += [c + Vector((math.cos(k), math.sin(k))) * r for k in (1.15 - j * 0.42 for j in range(1, 8))]
        back = Vector((nx, ny))
        s = P[-1]
        P += [Vector(p) for p in bez(s, s + Vector(((nx - s.x) * 0.4, 0.016)), back + Vector(((s.x - nx) * 0.35, 0.010)), back, 12)][1:]
        at = back
    P += [Vector(p) for p in bez(at, Vector((0.040, 0.13)), Vector((0.055, 0.045)), Vector((0.135, 0.0)), 16)][1:]
    L_ = [Vector((-p.x, p.y)) for p in reversed(P[1:])]
    return [Vector((p.x * w, p.y * h)) for p in P + L_]


def plate(name, loops, thick, bevel, m, parent=None, res=6):
    """flat outlines given a thickness, their edges rounded"""
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions, cu.fill_mode = "2D", "BOTH"
    cu.extrude, cu.bevel_depth, cu.bevel_resolution, cu.offset = thick / 2 - bevel, bevel, res, -bevel
    for lp in loops:
        sp = cu.splines.new("POLY")
        sp.points.add(len(lp) - 1)
        for q, p in zip(sp.points, lp):
            q.co = (p[0], p[1], 0, 1)
        sp.use_cyclic_u = True
    o = bpy.data.objects.new(name, cu)
    sc.collection.objects.link(o)
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    bpy.data.objects.remove(o)
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    return finish(bpy.data.objects.new(name, me), m, parent, angle=40)


def rounded(x0, y0, x1, y1, r, n=10):
    out = []
    for cx, cy, a0 in ((x1 - r, y1 - r, 0), (x0 + r, y1 - r, 90), (x0 + r, y0 + r, 180), (x1 - r, y0 + r, 270)):
        out += [Vector((cx + r * math.cos(math.radians(a0 + 90 * k / n)), cy + r * math.sin(math.radians(a0 + 90 * k / n)))) for k in range(n + 1)]
    return out


def floor(z=0.0):
    o = box("floor", (-14, -14, z - 0.1), (14, 14, z), mat("floor", "#cfd0c4", 0.9), None, bevel=0)
    o.is_shadow_catcher = True


LIME = stone("limestone")
CAM, LOOK, LENS, FOC = (1.6, -12.0, 2.9), (0.35, 0, 1.42), 72, None

if V == "wood":
    WOOD = wood("cedar wood", ((0.0, "#8a5230"), (0.5, "#b57a4a"), (1.0, "#cf9a66")))
    random.seed(4)

    def pebble(rx, ry, ph):
        n = 120
        out = []
        for k in range(n):
            a = 2 * math.pi * k / n
            e = 2.35
            c, s = math.cos(a), math.sin(a)
            q = (abs(c) ** e + abs(s) ** e) ** (-1 / e)
            q *= 1 + 0.050 * math.sin(2 * a + ph) + 0.040 * math.sin(3 * a + 1.7 * ph)
            out.append((rx * q * c, ry * q * s))
        return out

    # height, half width, half depth, how far off the trunk's line
    for k, (z, rx, ry, dx, dy) in enumerate(((0.98, 1.34, 0.80, 0.22, 0.0), (1.33, 1.50, 0.88, -0.20, 0.05), (1.68, 1.26, 0.78, 0.26, -0.03), (2.01, 1.08, 0.68, -0.16, 0.04), (2.32, 0.80, 0.54, 0.14, 0.0), (2.60, 0.50, 0.38, -0.05, 0.0))):
        o = plate(f"plate{k}", [pebble(rx, ry, k * 1.9)], 0.165, 0.080, WOOD, res=10)
        o.location = (dx, dy, z)
        o.rotation_euler = (0, math.radians((-1.4, 1.2, -1.0, 1.3, -0.8, 0)[k]), math.radians((4, -6, 9, -3, 6, 0)[k]))
    lathe("trunk", [(0, 0.22), (0.36, 0.22), (0.30, 0.30), (0.235, 0.46), (0.20, 0.70), (0.185, 1.0), (0.165, 1.5), (0.13, 2.1), (0.09, 2.62), (0, 2.62)], WOOD, n=96)
    plate("block", [rounded(-1.02, -0.62, 1.02, 0.62, 0.05)], 0.24, 0.022, LIME).location = (0.02, 0, 0.12)
    floor()

elif V == "stone":
    BW, BH, BD = 2.35, 2.95, 0.74
    C = [Vector((p.x, p.y + 0.30)) for p in cedar(1.86, 2.30)]
    o = plate("block", [rounded(-BW / 2, 0, BW / 2, BH, 0.035), C], BD, 0.016, LIME, res=3)
    o.rotation_euler = (math.radians(90), 0, math.radians(float(os.environ.get("TURN", "24"))))
    o.location = (0.05, 0, 0)
    floor()

elif V == "bronze":
    BRONZE = mat("bronze", "#a8834a", 0.34, 1.0)
    t, n, L, b = nodes(BRONZE)
    co, nz, r, rr = n("ShaderNodeTexCoord"), n("ShaderNodeTexNoise"), ramp(BRONZE.node_tree, ((0.35, "#80602f"), (0.65, "#b8935a"))), n("ShaderNodeMapRange")
    nz.inputs["Scale"].default_value, nz.inputs["Detail"].default_value = 2.4, 8
    rr.inputs[3].default_value, rr.inputs[4].default_value = 0.26, 0.46
    for a, c in ((co.outputs["Object"], nz.inputs["Vector"]), (nz.outputs["Fac"], r.inputs["Fac"]), (r.outputs["Color"], b.inputs["Base Color"]), (nz.outputs["Fac"], rr.inputs[0]), (rr.outputs[0], b.inputs["Roughness"])):
        L(a, c)
    root = empty("marker")
    B = 2.9
    plate("block", [rounded(-B / 2, -B / 2, B / 2, B / 2, 0.06)], 0.82, 0.026, LIME, root, res=4).location = (0, 0, 0.41)
    lathe("disc", [(0, 0.86), (1.03, 0.86), (1.05, 0.865), (1.07, 0.895), (1.10, 0.905), (1.16, 0.905), (1.19, 0.892), (1.20, 0.86), (1.20, 0.80)], BRONZE, root, n=160)
    C = [Vector((p.x, p.y - 0.80)) for p in cedar(1.36, 1.60)]
    plate("cedar", [C], 0.10, 0.018, BRONZE, root, res=4).location = (0, 0, 0.868)
    root.rotation_euler = (0, 0, math.radians(float(os.environ.get("TURN", "-24"))))
    floor()
    CAM, LOOK, LENS = (1.0, -9.6, 8.6), (0.32, 0.05, 0.42), 78

w = bpy.data.worlds.new("w")
sc.world = w
w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs["Color"].default_value = (*lin("#d3d8cc"), 1)
bg.inputs["Strength"].default_value = 0.55
area((-6.0, -4.0, 6.5), (3.0, 3.0), 1150, "#fff1dc", (0, 0, 1.2))
area((6.5, 3.5, 5.0), (3, 5), 520, "#eef2e4", (0, 0, 1.4))
area((-2.0, 6.5, 6.5), (6, 2), 700, "#f6f7ee", (0, 0, 1.4))
sc.render.film_transparent = True
camera(CAM, LOOK, lens=LENS, stop=11)


def pose(i):
    pass


if __name__ == "__main__":
    sc.render.use_persistent_data = False
    run(pose, 1)
