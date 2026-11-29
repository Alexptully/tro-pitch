"""Models and renders the trO Personal band: thinner and lower-profile than the event band, no logo, one small light.

Run with Blender's Python module (pip install bpy), from the repo root:
    python3 scripts/renders/personal_band.py public/renders/tro-personal.png
It renders on a transparent background with a soft contact shadow, then trims the image to the band.
"""
import math
import sys
import bpy  # bpy must load before bmesh
import bmesh
from mathutils import Vector

OUT = sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

# Wrist-shaped ellipse, in centimetres.
RX, RY = 3.3, 2.75
HEIGHT = 0.78          # band height along the wrist (the event band is about twice this)
THICK = 0.22           # wall thickness
MODULE_T = -math.pi / 2 - 0.42   # where the slim electronics module sits (front, a little left)
AROUND, PROFILE = 320, 56


def thickness(t):
    d = math.atan2(math.sin(t - MODULE_T), math.cos(t - MODULE_T))
    return THICK + 0.13 * math.exp(-(d / 0.42) ** 2)


def ring_point(t, u, w):
    """u walks the rounded-rectangle cross-section; w is the local wall thickness."""
    c, s = math.cos(u), math.sin(u)
    n = 5.0
    x = math.copysign(abs(c) ** (2 / n), c) * w / 2
    z = math.copysign(abs(s) ** (2 / n), s) * HEIGHT / 2
    centre = Vector((RX * math.cos(t), RY * math.sin(t), 0))
    normal = Vector((RY * math.cos(t), RX * math.sin(t), 0)).normalized()
    return centre + normal * (x + w / 2 - THICK / 2) + Vector((0, 0, z))


mesh = bpy.data.meshes.new("band")
bm = bmesh.new()
grid = []
for i in range(AROUND):
    t = 2 * math.pi * i / AROUND
    w = thickness(t)
    grid.append([bm.verts.new(ring_point(t, 2 * math.pi * j / PROFILE, w)) for j in range(PROFILE)])
for i in range(AROUND):
    for j in range(PROFILE):
        a, b = grid[i][j], grid[(i + 1) % AROUND][j]
        c, d = grid[(i + 1) % AROUND][(j + 1) % PROFILE], grid[i][(j + 1) % PROFILE]
        bm.faces.new((a, b, c, d))
bm.normal_update()
bm.to_mesh(mesh)
bm.free()
band = bpy.data.objects.new("band", mesh)
scene.collection.objects.link(band)
for poly in mesh.polygons:
    poly.use_smooth = True

shell = bpy.data.materials.new("shell")
shell.use_nodes = True
p = shell.node_tree.nodes["Principled BSDF"]
p.inputs["Base Color"].default_value = (0.032, 0.013, 0.012, 1)
p.inputs["Roughness"].default_value = 0.42
p.inputs["Coat Weight"].default_value = 0.35
p.inputs["Coat Roughness"].default_value = 0.25
band.data.materials.append(shell)

# The one status light, flush with the module.
w = thickness(MODULE_T)
led_pos = ring_point(MODULE_T, 0.0, w) + Vector((0, 0, 0.12))
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.03, location=led_pos, segments=24, ring_count=12)
led = bpy.context.object
glow = bpy.data.materials.new("glow")
glow.use_nodes = True
nodes = glow.node_tree.nodes
nodes.clear()
emission = nodes.new("ShaderNodeEmission")
emission.inputs["Color"].default_value = (1.0, 0.78, 0.35, 1)
emission.inputs["Strength"].default_value = 14
out = nodes.new("ShaderNodeOutputMaterial")
glow.node_tree.links.new(emission.outputs[0], out.inputs[0])
led.data.materials.append(glow)

# A faint seam marks the press area, the only other detail on the band.
seam_pos = ring_point(MODULE_T + 0.16, 0.0, thickness(MODULE_T + 0.16))
bpy.ops.mesh.primitive_cube_add(size=1, location=seam_pos)
seam = bpy.context.object
seam.scale = (0.012, 0.012, 0.36)
seam.rotation_euler = (0, 0, MODULE_T + 0.16)
dark = bpy.data.materials.new("seam")
dark.use_nodes = True
dark.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.01, 0.005, 0.005, 1)
seam.data.materials.append(dark)

# Shadow catcher under the band.
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, -HEIGHT / 2))
floor = bpy.context.object
floor.is_shadow_catcher = True

def area_light(name, location, energy, size, color):
    light = bpy.data.lights.new(name, "AREA")
    light.energy, light.size, light.color = energy, size, color
    obj = bpy.data.objects.new(name, light)
    obj.location = location
    obj.rotation_euler = (Vector((0, 0, 0)) - Vector(location)).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(obj)

area_light("key", (-6, -7, 9), 2600, 6, (1.0, 0.88, 0.78))
area_light("fill", (8, -4, 3), 700, 5, (1.0, 0.8, 0.7))
area_light("rim", (2, 9, 5), 1800, 4, (1.0, 0.75, 0.6))

world = bpy.data.worlds.new("world")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.05, 0.03, 0.03, 1)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.6
scene.world = world

cam_data = bpy.data.cameras.new("cam")
cam_data.lens = 52
cam = bpy.data.objects.new("cam", cam_data)
cam.location = (0.6, -11.5, 6.4)
cam.rotation_euler = (Vector((0, 0.2, -0.3)) - cam.location).to_track_quat("-Z", "Y").to_euler()
scene.collection.objects.link(cam)
scene.camera = cam

scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 110
scene.cycles.use_denoising = True
scene.render.film_transparent = True
scene.render.resolution_x, scene.render.resolution_y = 1500, 900
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.render.filepath = OUT
bpy.ops.render.render(write_still=True)


def trim_to_band(path, margin=36, feather=40):
    """Crops to the band and its shadow core, then fades the edges so the cut through the soft shadow never shows."""
    from PIL import Image, ImageChops, ImageDraw, ImageFilter

    image = Image.open(path)
    core = image.split()[3].point(lambda value: 255 if value > 40 else 0)
    left, top, right, bottom = core.getbbox()
    box = (max(left - margin, 0), max(top - margin, 0), min(right + margin, image.width), min(bottom + margin, image.height))
    image = image.crop(box)
    mask = Image.new("L", image.size, 0)
    ImageDraw.Draw(mask).rectangle((feather, feather, image.width - feather, image.height - feather), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(feather / 2))
    image.putalpha(ImageChops.multiply(image.split()[3], mask))
    image.save(path, optimize=True)


trim_to_band(OUT)
print("rendered", OUT)
