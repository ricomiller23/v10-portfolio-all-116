"""
Headless Blender Procedural AAA Asset Generator for Royal Backgammon 3D.
Run via:
  blender --background --python scripts/generate_assets.py

Coordinate mapping note (Blender Z-up -> glTF/Three.js Y-up):
  Blender +X  ==>  Three.js +X  (Left -> Right)
  Blender +Y  ==>  Three.js -Z  (Towards Black / Top rail)
  Blender -Y  ==>  Three.js +Z  (Towards White / Bottom rail)
  Blender +Z  ==>  Three.js +Y  (Upward height)
"""

import os
import math
import bpy
import bmesh

OUTPUT_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "public", "models", "backgammon_set.glb")
)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def srgb_channel_to_linear(c: float) -> float:
    if c <= 0.04045:
        return c / 12.92
    return ((c + 0.055) / 1.055) ** 2.4


def hex_to_linear_rgba(hex_str: str, alpha: float = 1.0):
    h = hex_str.lstrip("#")
    r = int(h[0:2], 16) / 255.0
    g = int(h[2:4], 16) / 255.0
    b = int(h[4:6], 16) / 255.0
    return (
        srgb_channel_to_linear(r),
        srgb_channel_to_linear(g),
        srgb_channel_to_linear(b),
        alpha,
    )


def make_pbr_material(
    name: str,
    base_color=(0.8, 0.8, 0.8, 1.0),
    metallic=0.0,
    roughness=0.4,
    coat_weight=0.0,
    coat_roughness=0.1,
):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    bsdf = nodes.get("Principled BSDF")
    if bsdf is None:
        bsdf = nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = base_color
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat_weight
        bsdf.inputs["Coat Roughness"].default_value = coat_roughness
    elif "Clearcoat" in bsdf.inputs:
        bsdf.inputs["Clearcoat"].default_value = coat_weight
        bsdf.inputs["Clearcoat Roughness"].default_value = coat_roughness
    return mat


def add_box(bm, x0, x1, y0, y1, z0, z1, uv_mode="world", uv_scale=0.18):
    uv_layer = bm.loops.layers.uv.verify()
    verts = [
        bm.verts.new((x0, y0, z0)),
        bm.verts.new((x1, y0, z0)),
        bm.verts.new((x1, y1, z0)),
        bm.verts.new((x0, y1, z0)),
        bm.verts.new((x0, y0, z1)),
        bm.verts.new((x1, y0, z1)),
        bm.verts.new((x1, y1, z1)),
        bm.verts.new((x0, y1, z1)),
    ]
    faces_defs = [
        ((0, 3, 2, 1), "xy"),  # bottom (-Z)
        ((4, 5, 6, 7), "xy"),  # top (+Z)
        ((0, 1, 5, 4), "xz"),  # front (-Y)
        ((2, 3, 7, 6), "xz"),  # back (+Y)
        ((1, 2, 6, 5), "yz"),  # right (+X)
        ((3, 0, 4, 7), "yz"),  # left (-X)
    ]
    dx = max(1e-5, x1 - x0)
    dy = max(1e-5, y1 - y0)
    dz = max(1e-5, z1 - z0)

    for idxs, plane in faces_defs:
        face = bm.faces.new([verts[i] for i in idxs])
        for loop in face.loops:
            co = loop.vert.co
            if uv_mode == "unit":
                if plane == "xy":
                    loop[uv_layer].uv = ((co.x - x0) / dx, (co.y - y0) / dy)
                elif plane == "xz":
                    loop[uv_layer].uv = ((co.x - x0) / dx, (co.z - z0) / dz)
                else:
                    loop[uv_layer].uv = ((co.y - y0) / dy, (co.z - z0) / dz)
            else:
                if plane == "xy":
                    loop[uv_layer].uv = (co.x * uv_scale, co.y * uv_scale)
                elif plane == "xz":
                    loop[uv_layer].uv = (co.x * uv_scale, co.z * uv_scale)
                else:
                    loop[uv_layer].uv = (co.y * uv_scale, co.z * uv_scale)


def finalize_mesh_object(name: str, bm: bmesh.types.BMesh, material, bevel_width=0.0, bevel_segments=2, shade_smooth=True):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name + "_Mesh")
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(material)

    if bevel_width > 0.0:
        bev = obj.modifiers.new(name="Bevel", type="BEVEL")
        bev.width = bevel_width
        bev.segments = bevel_segments
        bev.limit_method = "ANGLE"
        bev.angle_limit = math.radians(32.0)
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=bev.name)

    if shade_smooth:
        for poly in obj.data.polygons:
            poly.use_smooth = True

    return obj


def build_board_cabinet(mat_walnut, mat_felt, mat_tray_velvet, mat_brass):
    """
    Symmetric Luxury Tournament Backgammon Attache Case:
      Total X: [-9.45, +9.45]
      Total Y (Blender, maps to -Z..+Z in Three.js): [-6.20, +6.20]
      Cabinet Base Z (Blender height): [-0.42, 0.0] under wells, rails up to +0.52
    """
    bm_wood = bmesh.new()

    # Solid bottom slab under entire case (-0.42 .. -0.02)
    add_box(bm_wood, -9.45, 9.45, -6.20, 6.20, -0.42, -0.02, uv_mode="world", uv_scale=0.14)

    # Top and Bottom outer perimeter rails (Y: [5.60, 6.20] and [-6.20, -5.60])
    add_box(bm_wood, -9.45, 9.45, 5.60, 6.20, -0.02, 0.52, uv_mode="world", uv_scale=0.16)
    add_box(bm_wood, -9.45, 9.45, -6.20, -5.60, -0.02, 0.52, uv_mode="world", uv_scale=0.16)

    # Leftmost outer wall & Rightmost outer wall
    add_box(bm_wood, -9.45, -8.90, -5.60, 5.60, -0.02, 0.52, uv_mode="world", uv_scale=0.16)
    add_box(bm_wood, 8.90, 9.45, -5.60, 5.60, -0.02, 0.52, uv_mode="world", uv_scale=0.16)

    # Inner dividers separating Side Trays from Playing Wells
    add_box(bm_wood, -7.60, -7.25, -5.60, 5.60, -0.02, 0.52, uv_mode="world", uv_scale=0.16)
    add_box(bm_wood, 7.25, 7.60, -5.60, 5.60, -0.02, 0.52, uv_mode="world", uv_scale=0.16)

    # Central Bar (X: [-0.65, +0.65], slightly proud & flat top at Z=0.50)
    add_box(bm_wood, -0.65, 0.65, -5.60, 5.60, -0.02, 0.50, uv_mode="world", uv_scale=0.16)

    # Mid-dividers inside Left Accessory Tray & Right Bear-Off Tray (Y: [-0.38, +0.38])
    add_box(bm_wood, -8.90, -7.60, -0.38, 0.38, -0.02, 0.46, uv_mode="world", uv_scale=0.16)
    add_box(bm_wood, 7.60, 8.90, -0.38, 0.38, -0.02, 0.46, uv_mode="world", uv_scale=0.16)

    finalize_mesh_object("Board_Wood_Cabinet", bm_wood, mat_walnut, bevel_width=0.035, bevel_segments=3)

    # Tournament Emerald Baize Playing Wells (top surface strictly at Z = 0.0, unit UVs per well for rich baize shading)
    bm_felt = bmesh.new()
    # Left Well: X [-7.25, -0.65], Y [-5.60, +5.60], Z [-0.02, 0.0]
    add_box(bm_felt, -7.25, -0.65, -5.60, 5.60, -0.02, 0.0, uv_mode="unit")
    # Right Well: X [+0.65, +7.25], Y [-5.60, +5.60], Z [-0.02, 0.0]
    add_box(bm_felt, 0.65, 7.25, -5.60, 5.60, -0.02, 0.0, uv_mode="unit")
    finalize_mesh_object("Board_Felt_Surface", bm_felt, mat_felt, bevel_width=0.0, shade_smooth=False)

    # Side Tray Velvet Linings
    bm_velvet = bmesh.new()
    for x0, x1 in [(-8.90, -7.60), (7.60, 8.90)]:
        add_box(bm_velvet, x0, x1, 0.38, 5.60, -0.02, 0.01, uv_mode="unit")
        add_box(bm_velvet, x0, x1, -5.60, -0.38, -0.02, 0.01, uv_mode="unit")
    finalize_mesh_object("Board_Tray_Velvet", bm_velvet, mat_tray_velvet, bevel_width=0.0, shade_smooth=False)

    # Brass Hardware: Central Bar Hinges, Corner Caps, and Clasps
    bm_brass = bmesh.new()
    # Central Bar Seam Strip & Two Luxury Piano Hinges
    add_box(bm_brass, -0.03, 0.03, -5.60, 5.60, 0.495, 0.512)
    for hy in (-3.60, 3.60):
        add_box(bm_brass, -0.26, 0.26, hy - 0.55, hy + 0.55, 0.498, 0.525)

    # 4 Brass Corner Protectors
    for sx in (-1, 1):
        for sy in (-1, 1):
            cx = sx * 9.45
            cy = sy * 6.20
            x_a, x_b = sorted([cx, cx - sx * 0.65])
            y_a, y_b = sorted([cy, cy - sy * 0.65])
            add_box(bm_brass, x_a, x_b, cy - sy * 0.08 if sy > 0 else cy, cy if sy > 0 else cy - sy * 0.08, 0.44, 0.535)
            add_box(bm_brass, cx - sx * 0.08 if sx > 0 else cx, cx if sx > 0 else cx - sx * 0.08, y_a, y_b, 0.44, 0.535)
            add_box(bm_brass, x_a, x_b, y_a, y_b, 0.515, 0.535)

    # Front & Back Brass Attache Clasps (on +/-Y outer faces)
    for sy in (-1, 1):
        for cx in (-3.95, 3.95):
            y0 = 6.18 if sy > 0 else -6.26
            y1 = 6.26 if sy > 0 else -6.18
            add_box(bm_brass, cx - 0.35, cx + 0.35, y0, y1, 0.05, 0.36)

    finalize_mesh_object("Board_Brass_Hardware", bm_brass, mat_brass, bevel_width=0.012, bevel_segments=2)


def build_marquetry_points(mat_cream, mat_crimson):
    """
    24 inlaid marquetry triangles matching Three.js point coordinates:
      Three.js +Z (White bottom rail) == Blender -Y (y_base = -5.58, tip_y = -0.78)
      Three.js -Z (Black top rail)    == Blender +Y (y_base = +5.58, tip_y = +0.78)
    Standard alternating colors:
      Point 1 (Bottom Rightmost, X=+6.70, Blender Y=-5.58): Dark/Crimson (1)
      Point 2: Golden-Amber/Cream (2), ..., alternating 1..24!
    Includes normalized local UVs:
      u in [0..1] across local half-width at each cross-section so procedural border pin-lines
      follow the tapered triangle edges cleanly from base (v=0) to tip (v=1).
    """
    right_x = [1.20 + i * 1.10 for i in range(6)]       # [1.20, 2.30, 3.40, 4.50, 5.60, 6.70]
    left_x = [-6.70 + i * 1.10 for i in range(6)]       # [-6.70, -5.60, -4.50, -3.40, -2.30, -1.20]

    point_defs = []
    # Points 1..6: Bottom Right, right-to-left
    for idx, x in enumerate(reversed(right_x), start=1):
        point_defs.append((idx, x, -5.58, -0.78))
    # Points 7..12: Bottom Left, right-to-left
    for idx, x in enumerate(reversed(left_x), start=7):
        point_defs.append((idx, x, -5.58, -0.78))
    # Points 13..18: Top Left, left-to-right
    for idx, x in enumerate(left_x, start=13):
        point_defs.append((idx, x, 5.58, 0.78))
    # Points 19..24: Top Right, left-to-right
    for idx, x in enumerate(right_x, start=19):
        point_defs.append((idx, x, 5.58, 0.78))

    bm_crimson = bmesh.new()
    bm_cream = bmesh.new()
    uv_crimson = bm_crimson.loops.layers.uv.verify()
    uv_cream = bm_cream.loops.layers.uv.verify()

    half_w = 0.50
    tip_half_w = 0.028  # Crisp marquetry spear tip
    z0, z1 = 0.0, 0.020

    for pt_num, cx, y_base, y_tip in point_defs:
        is_crimson = (pt_num % 2 == 1)
        bm = bm_crimson if is_crimson else bm_cream
        uv_layer = uv_crimson if is_crimson else uv_cream

        strips = 16
        sign = 1.0 if y_base < 0 else -1.0
        bot_rows = []
        top_rows = []
        for s in range(strips + 1):
            t = s / strips
            hw = half_w * (1.0 - t) + tip_half_w * t
            py = y_base * (1.0 - t) + y_tip * t
            # Order left->right relative to point direction so top face normal is +Z
            x_left = cx - sign * hw
            x_right = cx + sign * hw
            bot_rows.append((bm.verts.new((x_left, py, z0)), bm.verts.new((x_right, py, z0)), t))
            top_rows.append((bm.verts.new((x_left, py, z1)), bm.verts.new((x_right, py, z1)), t))

        for s in range(strips):
            tl0, tr0, t0 = top_rows[s]
            tl1, tr1, t1 = top_rows[s + 1]
            bl0, br0, _ = bot_rows[s]
            bl1, br1, _ = bot_rows[s + 1]

            # Top marquetry face (+Z normal)
            ft = bm.faces.new([tl0, tr0, tr1, tl1])
            for loop, uv in zip(ft.loops, [(0.0, t0), (1.0, t0), (1.0, t1), (0.0, t1)]):
                loop[uv_layer].uv = uv

            # Bottom hidden face (-Z normal)
            fb = bm.faces.new([bl1, br1, br0, bl0])
            for loop, uv in zip(fb.loops, [(0.0, t1), (1.0, t1), (1.0, t0), (0.0, t0)]):
                loop[uv_layer].uv = uv

            # Left & right side walls mapped to dark outer trim (u=0)
            fl = bm.faces.new([bl0, tl0, tl1, bl1])
            fr = bm.faces.new([br1, tr1, tr0, br0])
            for f_side in (fl, fr):
                for loop in f_side.loops:
                    loop[uv_layer].uv = (0.0, 0.5)

        # Base cap & spear-tip cap
        f_base = bm.faces.new([bot_rows[0][1], top_rows[0][1], top_rows[0][0], bot_rows[0][0]])
        f_tip = bm.faces.new([bot_rows[-1][0], top_rows[-1][0], top_rows[-1][1], bot_rows[-1][1]])
        for f_cap in (f_base, f_tip):
            for loop in f_cap.loops:
                loop[uv_layer].uv = (0.0, 0.5)

    finalize_mesh_object("Points_Crimson", bm_crimson, mat_crimson, bevel_width=0.005, bevel_segments=2, shade_smooth=False)
    finalize_mesh_object("Points_Cream", bm_cream, mat_cream, bevel_width=0.005, bevel_segments=2, shade_smooth=False)


def build_checker_template(name: str, mat_body, mat_ring, offset_x: float):
    """
    Lathe-turned luxury tournament checker (radius=0.46, height=0.22),
    bottom resting at Z=0 in local space, with recessed dish & central 24k brass ring.
    """
    profile = [
        (0.00, 0.00),
        (0.42, 0.00),
        (0.455, 0.025),
        (0.460, 0.11),
        (0.455, 0.195),
        (0.415, 0.220),
        (0.355, 0.220),
        (0.330, 0.190),
        (0.245, 0.186),
        (0.232, 0.202),
        (0.203, 0.202),
        (0.190, 0.185),
        (0.080, 0.182),
        (0.00, 0.182),
    ]

    segs = 64
    bm = bmesh.new()
    rings = []
    for r, z in profile:
        if r == 0.0:
            v = bm.verts.new((0.0, 0.0, z))
            rings.append([v])
        else:
            ring_verts = []
            for s in range(segs):
                ang = (2.0 * math.pi * s) / segs
                ring_verts.append(bm.verts.new((r * math.cos(ang), r * math.sin(ang), z)))
            rings.append(ring_verts)

    for idx in range(len(rings) - 1):
        r_a = rings[idx]
        r_b = rings[idx + 1]
        if len(r_a) == 1:
            center_v = r_a[0]
            for s in range(segs):
                sn = (s + 1) % segs
                bm.faces.new([center_v, r_b[sn], r_b[s]])
        elif len(r_b) == 1:
            center_v = r_b[0]
            for s in range(segs):
                sn = (s + 1) % segs
                bm.faces.new([r_a[s], r_a[sn], center_v])
        else:
            for s in range(segs):
                sn = (s + 1) % segs
                bm.faces.new([r_a[s], r_a[sn], r_b[sn], r_b[s]])

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name + "_Mesh")
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat_body)
    obj.data.materials.append(mat_ring)

    # Assign brass inlay material to the raised inner ring AND subtle outer bevel accent
    for poly in obj.data.polygons:
        poly.use_smooth = True
        cz = poly.center.z
        cr = math.hypot(poly.center.x, poly.center.y)
        if 0.193 <= cz <= 0.205 and 0.195 <= cr <= 0.242:
            poly.material_index = 1
        else:
            poly.material_index = 0

    obj.location = (offset_x, 0.0, -5.0)
    return obj


def build_die_template(mat_die_body, mat_die_pip):
    """
    Precision beveled casino die (size 0.52) with 3D spherical pip indents/inserts.
    Face mapping in Three.js after glTF Y-up export:
      Blender +Z -> Three.js +Y : 1 pip
      Blender -Z -> Three.js -Y : 6 pips
      Blender +X -> Three.js +X : 2 pips
      Blender -X -> Three.js -X : 5 pips
      Blender -Y -> Three.js +Z : 3 pips
      Blender +Y -> Three.js -Z : 4 pips
    """
    bpy.ops.mesh.primitive_cube_add(size=0.52, location=(0.0, 0.0, 0.0))
    die_obj = bpy.context.active_object
    die_obj.name = "Die_Template"

    bev = die_obj.modifiers.new(name="Bevel", type="BEVEL")
    bev.width = 0.065
    bev.segments = 4
    bpy.ops.object.modifier_apply(modifier=bev.name)

    die_obj.data.materials.append(mat_die_body)
    die_obj.data.materials.append(mat_die_pip)
    for p in die_obj.data.polygons:
        p.use_smooth = True
        p.material_index = 0

    s = 0.258
    d = 0.125
    pip_layouts = [
        ((0, 0, 1), [(0, 0)]),
        ((0, 0, -1), [(-d, -d), (-d, 0), (-d, d), (d, -d), (d, 0), (d, d)]),
        ((1, 0, 0), [(-d, -d), (d, d)]),
        ((-1, 0, 0), [(-d, -d), (-d, d), (0, 0), (d, -d), (d, d)]),
        ((0, -1, 0), [(-d, -d), (0, 0), (d, d)]),
        ((0, 1, 0), [(-d, -d), (-d, d), (d, -d), (d, d)]),
    ]

    pip_objs = []
    for normal, offsets in pip_layouts:
        nx, ny, nz = normal
        for u, v in offsets:
            if nz != 0:
                pos = (u, v, nz * s)
                scale = (0.044, 0.044, 0.015)
            elif nx != 0:
                pos = (nx * s, u, v)
                scale = (0.015, 0.044, 0.044)
            else:
                pos = (u, ny * s, v)
                scale = (0.044, 0.015, 0.044)

            bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=1.0, location=pos)
            p_obj = bpy.context.active_object
            p_obj.scale = scale
            bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
            p_obj.data.materials.append(mat_die_pip)
            for poly in p_obj.data.polygons:
                poly.use_smooth = True
            pip_objs.append(p_obj)

    bpy.ops.object.select_all(action="DESELECT")
    die_obj.select_set(True)
    for po in pip_objs:
        po.select_set(True)
    bpy.context.view_layer.objects.active = die_obj
    bpy.ops.object.join()

    die_obj.location = (0.0, 0.0, -5.0)
    return die_obj


def build_doubling_cube(mat_lapis, mat_brass):
    bpy.ops.mesh.primitive_cube_add(size=0.64, location=(0.0, 0.0, 0.0))
    cube = bpy.context.active_object
    cube.name = "Doubling_Cube_Template"
    bev = cube.modifiers.new(name="Bevel", type="BEVEL")
    bev.width = 0.075
    bev.segments = 4
    bpy.ops.object.modifier_apply(modifier=bev.name)
    cube.data.materials.append(mat_lapis)
    cube.data.materials.append(mat_brass)
    for p in cube.data.polygons:
        p.use_smooth = True
        nx, ny, nz = abs(p.normal.x), abs(p.normal.y), abs(p.normal.z)
        if max(nx, ny, nz) < 0.85:
            p.material_index = 1
        else:
            p.material_index = 0
    cube.location = (2.0, 0.0, -5.0)
    return cube


def build_leather_dice_cup(mat_leather, mat_felt, mat_brass):
    """
    Tapered stitched leather dice shaker cup sitting in the Left Accessory Tray.
    """
    profile = [
        (0.00, 0.00),
        (0.44, 0.00),
        (0.47, 0.04),
        (0.53, 0.92),
        (0.54, 0.98),
        (0.48, 0.98),
        (0.42, 0.10),
        (0.00, 0.10),
    ]
    segs = 48
    bm = bmesh.new()
    rings = []
    for r, z in profile:
        if r == 0.0:
            rings.append([bm.verts.new((0.0, 0.0, z))])
        else:
            rings.append([
                bm.verts.new((r * math.cos(2.0 * math.pi * s / segs), r * math.sin(2.0 * math.pi * s / segs), z))
                for s in range(segs)
            ])
    for idx in range(len(rings) - 1):
        ra, rb = rings[idx], rings[idx + 1]
        if len(ra) == 1:
            for s in range(segs):
                sn = (s + 1) % segs
                bm.faces.new([ra[0], rb[sn], rb[s]])
        elif len(rb) == 1:
            for s in range(segs):
                sn = (s + 1) % segs
                bm.faces.new([ra[s], ra[sn], rb[0]])
        else:
            for s in range(segs):
                sn = (s + 1) % segs
                bm.faces.new([ra[s], ra[sn], rb[sn], rb[s]])

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("Leather_Dice_Cup_Mesh")
    bm.to_mesh(mesh)
    bm.free()

    cup = bpy.data.objects.new("Leather_Dice_Cup", mesh)
    bpy.context.collection.objects.link(cup)
    cup.data.materials.append(mat_leather)
    cup.data.materials.append(mat_brass)
    cup.data.materials.append(mat_felt)

    for poly in cup.data.polygons:
        poly.use_smooth = True
        cz = poly.center.z
        cr = math.hypot(poly.center.x, poly.center.y)
        if cz > 0.91:
            poly.material_index = 1  # Brass lip
        elif poly.normal.z > 0.4 and cz < 0.25 or (cr < 0.47 and cz > 0.12):
            poly.material_index = 2  # Felt interior
        else:
            poly.material_index = 0

    cup.location = (-8.25, 2.85, 0.01)
    return cup


def main():
    clear_scene()

    # Craft AAA Jewel-Toned PBR Materials in true scene-linear RGB (from vivid sRGB hexes)
    mat_walnut = make_pbr_material(
        "Mahogany_Burl_Wood",
        base_color=hex_to_linear_rgba("#2b1108"),
        metallic=0.02,
        roughness=0.28,
        coat_weight=0.45,
        coat_roughness=0.16,
    )
    mat_felt = make_pbr_material(
        "Tournament_Emerald_Suede",
        base_color=hex_to_linear_rgba("#06543a"),
        metallic=0.0,
        roughness=0.92,
    )
    mat_tray_velvet = make_pbr_material(
        "Tray_Dark_Velvet",
        base_color=hex_to_linear_rgba("#032c1e"),
        metallic=0.0,
        roughness=0.95,
    )
    mat_brass = make_pbr_material(
        "Brushed_24k_Brass",
        base_color=hex_to_linear_rgba("#eab649"),
        metallic=0.96,
        roughness=0.20,
    )
    mat_cream_point = make_pbr_material(
        "Marquetry_Cream_Ivory",
        base_color=hex_to_linear_rgba("#df9424"),
        metallic=0.0,
        roughness=0.42,
        coat_weight=0.18,
    )
    mat_crimson_point = make_pbr_material(
        "Marquetry_Crimson_Rosewood",
        base_color=hex_to_linear_rgba("#d91e2e"),
        metallic=0.0,
        roughness=0.40,
        coat_weight=0.18,
    )
    mat_checker_white = make_pbr_material(
        "Checker_Alabaster_Pearl",
        base_color=hex_to_linear_rgba("#fcf9f2"),
        metallic=0.02,
        roughness=0.20,
        coat_weight=0.55,
        coat_roughness=0.12,
    )
    mat_checker_black = make_pbr_material(
        "Checker_Obsidian_Onyx",
        base_color=hex_to_linear_rgba("#0b0e14"),
        metallic=0.05,
        roughness=0.24,
        coat_weight=0.25,
        coat_roughness=0.14,
    )
    mat_die_ivory = make_pbr_material(
        "Casino_Ivory_Die",
        base_color=hex_to_linear_rgba("#fdfaf2"),
        metallic=0.0,
        roughness=0.16,
        coat_weight=0.60,
    )
    mat_die_pip = make_pbr_material(
        "Die_Obsidian_Pip",
        base_color=hex_to_linear_rgba("#090b10"),
        metallic=0.15,
        roughness=0.18,
    )
    mat_lapis = make_pbr_material(
        "Royal_Lapis_Cube",
        base_color=hex_to_linear_rgba("#123ec4"),
        metallic=0.12,
        roughness=0.22,
        coat_weight=0.55,
    )
    mat_leather = make_pbr_material(
        "Saddle_Leather_Cup",
        base_color=hex_to_linear_rgba("#451b0c"),
        metallic=0.0,
        roughness=0.48,
    )

    build_board_cabinet(mat_walnut, mat_felt, mat_tray_velvet, mat_brass)
    build_marquetry_points(mat_cream_point, mat_crimson_point)
    build_checker_template("Checker_White_Template", mat_checker_white, mat_brass, -2.0)
    build_checker_template("Checker_Black_Template", mat_checker_black, mat_brass, -4.0)
    build_die_template(mat_die_ivory, mat_die_pip)
    build_doubling_cube(mat_lapis, mat_brass)
    build_leather_dice_cup(mat_leather, mat_felt, mat_brass)

    os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=OUTPUT_PATH,
        export_format="GLB",
        export_yup=True,
        export_apply=True,
    )
    print(f"[HEADLESS BLENDER] Successfully exported AAA Backgammon GLB to: {OUTPUT_PATH}")


if __name__ == "__main__":
    main()
