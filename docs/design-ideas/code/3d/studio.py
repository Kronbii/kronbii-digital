"""The studio every 3D picture of the site is taken in: materials, light, camera, saving. After rotor/quad.py."""
import math, os, sys
import bpy, bmesh
from mathutils import Vector, Matrix, Euler

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
S = float(os.environ.get("S", "0.0125"))  # millimetres to scene units


def lin(h):
    h = h.lstrip("#")
    c = [int(h[i : i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]


def mat(name, color, rough=0.5, metal=0.0, glow=0.0, **kw):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (*lin(color), 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if glow:
        b.inputs["Emission Color"].default_value = (*lin(color), 1)
        b.inputs["Emission Strength"].default_value = glow
    for k, v in kw.items():
        b.inputs[k.replace("_", " ")].default_value = v
    return m


def bsdf(m):
    return next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")


def printed(name, color, rough=0.55, layer=0.28):
    """plastic from a printer: the fine lines of its layers, across Z"""
    m = mat(name, color, rough)
    t = m.node_tree
    co = t.nodes.new("ShaderNodeTexCoord")
    wv = t.nodes.new("ShaderNodeTexWave")
    wv.bands_direction = "Z"
    wv.inputs["Scale"].default_value = 1 / (layer * S * 6)
    bp = t.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = 0.10
    bp.inputs["Distance"].default_value = 0.004
    t.links.new(co.outputs["Object"], wv.inputs["Vector"])
    t.links.new(wv.outputs["Color"], bp.inputs["Height"])
    t.links.new(bp.outputs["Normal"], bsdf(m).inputs["Normal"])
    return m


def plywood(name, face="#cdab78", dark="#a57f4e"):
    m = mat(name, face, 0.5, Coat_Weight=0.12, Coat_Roughness=0.35)
    t = m.node_tree
    co = t.nodes.new("ShaderNodeTexCoord")
    mp = t.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (0.5, 7.0, 7.0)
    nz = t.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = 2.2
    nz.inputs["Detail"].default_value = 7
    nz.inputs["Distortion"].default_value = 0.8
    rp = t.nodes.new("ShaderNodeValToRGB")
    rp.color_ramp.elements[0].position, rp.color_ramp.elements[0].color = 0.36, (*lin(dark), 1)
    rp.color_ramp.elements[1].position, rp.color_ramp.elements[1].color = 0.62, (*lin(face), 1)
    for a, b in ((co.outputs["Object"], mp.inputs["Vector"]), (mp.outputs["Vector"], nz.inputs["Vector"]), (nz.outputs["Fac"], rp.inputs["Fac"]), (rp.outputs["Color"], bsdf(m).inputs["Base Color"])):
        t.links.new(a, b)
    return m


def empty(name, parent=None):
    o = bpy.data.objects.new(name, None)
    sc.collection.objects.link(o)
    o.parent = parent
    return o


def finish(o, m, parent=None, bevel=0.0, seg=3, angle=35):
    if o.name not in sc.collection.objects:
        sc.collection.objects.link(o)
    o.data.materials.clear()
    o.data.materials.append(m)
    o.parent = parent
    if bevel:
        b = o.modifiers.new("b", "BEVEL")
        b.width, b.segments, b.limit_method, b.angle_limit = bevel * S, seg, "ANGLE", math.radians(angle)
    for p in o.data.polygons:
        p.use_smooth = True
    try:
        o.data.set_sharp_from_angle(angle=math.radians(angle))
    except Exception:
        pass
    w = o.modifiers.new("n", "WEIGHTED_NORMAL")
    w.keep_sharp = True
    return o


def from_bm(name, bm, m, parent=None, **kw):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    return finish(bpy.data.objects.new(name, me), m, parent, **kw)


def box(name, lo, hi, m, parent=None, bevel=1.0, seg=3):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    lo, hi = Vector(lo), Vector(hi)
    for v in bm.verts:
        v.co = Vector([(lo[i] + hi[i]) / 2 + v.co[i] * (hi[i] - lo[i]) for i in range(3)]) * S
    return from_bm(name, bm, m, parent, bevel=bevel, seg=seg)


def cyl(name, a, b, r, m, parent=None, r2=None, n=64, bevel=0.6):
    """a round bar from a to b"""
    a, b = Vector(a) * S, Vector(b) * S
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r * S, radius2=(r if r2 is None else r2) * S, depth=(b - a).length)
    q = (b - a).to_track_quat("Z", "Y").to_matrix().to_4x4()
    bmesh.ops.transform(bm, matrix=Matrix.Translation((a + b) / 2) @ q, verts=bm.verts)
    return from_bm(name, bm, m, parent, bevel=bevel)


def ball(name, c, r, m, parent=None):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=48, v_segments=24, radius=r * S)
    bmesh.ops.translate(bm, vec=Vector(c) * S, verts=bm.verts)
    return from_bm(name, bm, m, parent)


def lathe(name, profile, m, parent=None, n=96, axis="Z"):
    """a turned part: (radius, height) pairs, about its axis"""
    bm = bmesh.new()
    rings = []
    for r, z in profile:
        rings.append([bm.verts.new(Vector((r * math.cos(k * 2 * math.pi / n), r * math.sin(k * 2 * math.pi / n), z)) * S) for k in range(n)])
    for a, b in zip(rings, rings[1:]):
        for k in range(n):
            bm.faces.new((a[k], a[(k + 1) % n], b[(k + 1) % n], b[k]))
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return from_bm(name, bm, m, parent, angle=28)


def stl(name, path, m, parent=None, bevel=0.35):
    bpy.ops.wm.stl_import(filepath=path, global_scale=S)
    o = bpy.context.selected_objects[0]
    o.name = name
    o.data.transform(o.matrix_basis)  # the importer leaves its scale on the object
    o.matrix_basis = Matrix.Identity(4)
    for c in list(o.users_collection):
        c.objects.unlink(o)
    bm = bmesh.new()
    bm.from_mesh(o.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4 * S * 10)
    bmesh.ops.dissolve_limit(bm, angle_limit=math.radians(0.6), verts=bm.verts, edges=bm.edges)
    bm.to_mesh(o.data)
    bm.free()
    return finish(o, m, parent, bevel=bevel, seg=2, angle=32)


def wire(name, pts, r, m, parent=None):
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth, cu.bevel_resolution, cu.resolution_u = r * S, 4, 24
    sp = cu.splines.new("NURBS")
    sp.points.add(len(pts) - 1)
    for p, q in zip(sp.points, pts):
        p.co = (*(Vector(q) * S), 1)
    sp.use_endpoint_u, sp.order_u = True, 4
    o = bpy.data.objects.new(name, cu)
    sc.collection.objects.link(o)
    o.data.materials.append(m)
    o.parent = parent
    return o


# ------------------------------------------------------------ the room
def room(edge="#454a33", mid="#c6cab0", at=(0.62, 0.60), spread=(1.05, 0.95), ambient=0.55, ambient_color="#c6cab4"):
    w = bpy.data.worlds.new("w")
    sc.world = w
    w.use_nodes = True
    nt = w.node_tree
    nt.nodes.clear()
    N, L = nt.nodes.new, nt.links.new
    out, mix, path = N("ShaderNodeOutputWorld"), N("ShaderNodeMixShader"), N("ShaderNodeLightPath")
    amb, seen = N("ShaderNodeBackground"), N("ShaderNodeBackground")
    amb.inputs["Color"].default_value = (*lin(ambient_color), 1)
    amb.inputs["Strength"].default_value = ambient
    tc, mp, s2, gr, rp = N("ShaderNodeTexCoord"), N("ShaderNodeMapping"), N("ShaderNodeMapping"), N("ShaderNodeTexGradient"), N("ShaderNodeValToRGB")
    mp.inputs["Location"].default_value = (-at[0], -at[1], 0)
    s2.inputs["Scale"].default_value = (*spread, 1)
    gr.gradient_type = "SPHERICAL"
    rp.color_ramp.interpolation = "EASE"
    e = rp.color_ramp.elements
    e[0].position, e[0].color = 0.0, (*lin(edge), 1)
    e[1].position, e[1].color = 0.95, (*lin(mid), 1)
    for a, b in ((tc.outputs["Window"], mp.inputs["Vector"]), (mp.outputs["Vector"], s2.inputs["Vector"]), (s2.outputs["Vector"], gr.inputs["Vector"]), (gr.outputs["Color"], rp.inputs["Fac"]), (rp.outputs["Color"], seen.inputs["Color"]), (path.outputs["Is Camera Ray"], mix.inputs[0]), (amb.outputs[0], mix.inputs[1]), (seen.outputs[0], mix.inputs[2]), (mix.outputs[0], out.inputs["Surface"])):
        L(a, b)


def area(loc, size, power, color, target=(0, 0, 0)):
    li = bpy.data.lights.new("a", "AREA")
    li.shape, li.size, li.size_y, li.energy, li.color = "RECTANGLE", *size, power, lin(color)
    o = bpy.data.objects.new("a", li)
    o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    o.visible_camera = False
    sc.collection.objects.link(o)
    return o


def studio(k=1.0):
    area((-3.5, 6.5, 7.0), (7, 3), 2600 * k, "#f4f6e6")
    area((8.5, 2.5, 6.0), (3, 5), 1100 * k, "#fff0da")
    area((-6, -6, 3.0), (3, 6), 700 * k, "#d3dbb0")
    area((3, -8, -2.5), (6, 3), 260 * k, "#e8ecd2")


def camera(loc, look, lens=88, stop=2.0, focus=None):
    c = bpy.data.cameras.new("c")
    c.lens = lens
    o = bpy.data.objects.new("c", c)
    sc.collection.objects.link(o)
    sc.camera = o
    o.location = loc
    o.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    c.dof.use_dof = True
    c.dof.aperture_fstop = stop
    c.dof.focus_distance = (Vector(focus or look) - Vector(loc)).length
    return o


def engine(size, samples, exposure=0.12):
    sc.render.engine = "CYCLES"
    cy = sc.cycles
    cy.use_denoising = cy.use_adaptive_sampling = True
    cy.adaptive_threshold = 0.03
    cy.max_bounces = cy.transmission_bounces = 6
    cy.caustics_reflective = cy.caustics_refractive = False
    cy.samples = int(samples)
    sc.render.threads_mode, sc.render.threads = "FIXED", int(os.environ.get("THREADS", "6"))
    sc.view_settings.view_transform, sc.view_settings.look = "Khronos PBR Neutral", "None"
    sc.view_settings.exposure = exposure
    sc.render.image_settings.file_format = "PNG"
    sc.render.use_persistent_data = True
    sc.render.resolution_x, sc.render.resolution_y = (int(v) for v in size.split("x"))


def save(path):
    """to a side file, flushed, then in place: a power cut leaves whole frames only"""
    tmp = path + ".part.png"
    sc.render.filepath = tmp
    bpy.ops.render.render(write_still=True)
    fd = os.open(tmp, os.O_RDONLY)
    os.fsync(fd)
    os.close(fd)
    os.replace(tmp, path)


def run(pose, frames):
    """still <n> <out> [WxH] [samples] | film <dir> [WxH] [samples] [first] [last]"""
    a = sys.argv[sys.argv.index("--") + 1 :]
    if a[0] == "still":
        engine(a[3] if len(a) > 3 else "960x600", a[4] if len(a) > 4 else 40)
        pose(int(a[1]))
        save(a[2])
        return
    d = a[1]
    os.makedirs(d, exist_ok=True)
    engine(a[2] if len(a) > 2 else "960x600", a[3] if len(a) > 3 else 36)
    lo, hi = int(a[4]) if len(a) > 4 else 0, int(a[5]) if len(a) > 5 else frames
    for i in range(lo, hi):
        f = f"{d}/{i:04d}.png"
        if not os.path.exists(f):
            pose(i)
            save(f)
            print("frame", i, flush=True)
