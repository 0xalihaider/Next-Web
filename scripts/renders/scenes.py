"""Models and lights the home page's five scenes with Blender's Python module (bpy), on this computer.

One world for all five: near-black aubergine, one soft rose light from the upper left, a cool-white rim from behind, thin
lines of light for work passing between systems, and coral once, where a person decides. The things in them are the parts
of software: windows, tasks, connected steps, layers. No words, no invented screens.

  python scenes.py <out-folder> <scale 0..1> <samples> [scene ...]
"""
import math, os, sys
import bpy
from mathutils import Vector

OUT, SCALE, SAMPLES = sys.argv[1], float(sys.argv[2]), int(sys.argv[3])
SIZES = {'hero': (2880, 1160), 'agents': (1200, 1600), 'automation': (1200, 1600), 'applications': (1200, 1600), 'software': (1200, 1600)}

# Linear values of the brand's aubergine, paper and coral.
INK, WINE, PAPER, CORAL, ROSE = (.018, .006, .013), (.10, .018, .045), (.93, .88, .90), (1, .035, .075), (1, .42, .52)


def material(name, colour, rough=.4, metal=0, emit=0, glass=0, coat=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*colour, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    b.inputs['Transmission Weight'].default_value = glass
    b.inputs['Coat Weight'].default_value = coat
    b.inputs['IOR'].default_value = 1.25 if glass else 1.5
    if emit:
        b.inputs['Emission Color'].default_value = (*colour, 1)
        b.inputs['Emission Strength'].default_value = emit
    return m


def start():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    w = bpy.data.worlds.new('w')
    s.world = w
    w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (.010, .003, .007, 1)
    return {
        'body': material('body', (.030, .008, .018), .30, coat=.6),
        'part': material('part', (.115, .022, .055), .42),
        'lift': material('lift', (.36, .15, .22), .4),
        'glass': material('glass', (.62, .30, .42), .16, glass=.94),
        'floor': material('floor', (.006, .002, .004), .30),
        'light': material('light', PAPER, emit=1.9),
        'soft': material('soft', (.62, .16, .24), emit=.8),
        'screen': material('screen', (.40, .07, .13), .4, emit=.55),
        'coral': material('coral', CORAL, emit=1.15),
    }


def box(size, at, mat, bevel=.02, parent=None, turn=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=at, rotation=turn)
    o = bpy.context.object
    o.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel:
        b = o.modifiers.new('b', 'BEVEL')
        b.width, b.segments = min(bevel, min(size) * .45), 3
    o.data.materials.append(mat)
    o.parent = parent
    return o


def empty(at, turn=(0, 0, 0)):
    o = bpy.data.objects.new('e', None)
    o.location, o.rotation_euler = at, [math.radians(a) for a in turn]
    bpy.context.scene.collection.objects.link(o)
    return o


def thread(points, mat, radius=.012, smooth=True, parent=None):
    c = bpy.data.curves.new('t', 'CURVE')
    c.dimensions, c.bevel_depth, c.bevel_resolution = '3D', radius, 3
    if smooth:
        s = c.splines.new('BEZIER')
        s.bezier_points.add(len(points) - 1)
        for b, p in zip(s.bezier_points, points):
            b.co = p
            b.handle_left_type = b.handle_right_type = 'AUTO'
        s.resolution_u = 24
    else:
        s = c.splines.new('POLY')
        s.points.add(len(points) - 1)
        for b, p in zip(s.points, points): b.co = (*p, 1)
    o = bpy.data.objects.new('t', c)
    o.data.materials.append(mat)
    o.parent = parent
    bpy.context.scene.collection.objects.link(o)
    return o


def area(at, look, size, power, colour):
    l = bpy.data.lights.new('a', 'AREA')
    l.shape, l.size, l.size_y = 'RECTANGLE', *size
    l.energy, l.color = power, colour
    o = bpy.data.objects.new('a', l)
    o.location = at
    o.rotation_euler = (Vector(look) - Vector(at)).to_track_quat('-Z', 'Y').to_euler()
    o.visible_camera = False
    bpy.context.scene.collection.objects.link(o)


def camera(at, look, lens, focus, stop, shift=(0, 0)):
    c = bpy.data.cameras.new('c')
    c.lens, c.shift_x, c.shift_y = lens, *shift
    c.dof.use_dof, c.dof.aperture_fstop = True, stop
    c.dof.focus_distance = (Vector(focus) - Vector(at)).length
    o = bpy.data.objects.new('c', c)
    o.location = at
    o.rotation_euler = (Vector(look) - Vector(at)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.collection.objects.link(o)
    bpy.context.scene.camera = o


def window(m, w, h, at, turn, parts, body='body', bar=True, depth=.07):
    """A thin upright panel facing -Y. parts: (x, z, width, height, material) in shares of its face, from the top left."""
    e = empty(at, turn)
    box((w, depth, h), (0, 0, 0), m[body], .035, e)
    f = -depth / 2
    if bar:
        box((w * .94, .012, .012), (0, f, h / 2 - h * .11), m['lift'], 0, e)
        for i in range(3): box((.045, .02, .045), (-w / 2 + w * .05 + i * .085, f, h / 2 - h * .055), m['lift'], .008, e)
    for x, z, pw, ph, mat in parts:
        box((pw * w, .035, ph * h), (-w / 2 + (x + pw / 2) * w, f - .012, h / 2 - (z + ph / 2) * h), m[mat], .012, e)
    return e


def hero():
    m = start()
    bpy.ops.mesh.primitive_plane_add(size=90, location=(0, 0, 0))
    bpy.context.object.data.materials.append(m['floor'])
    faces = [
        [(.05, .17, .24, .72, 'part'), (.34, .17, .61, .32, 'screen'), (.34, .55, .28, .34, 'part'), (.67, .55, .28, .34, 'part')],
        [(.05, .17, .9, .10, 'lift')] + [(.05, .33 + i * .15, .9, .10, 'screen' if i == 1 else 'part') for i in range(4)],
        [(.05, .17, .43, .72, 'screen'), (.53, .17, .42, .2, 'part'), (.53, .43, .42, .2, 'part'), (.53, .69, .42, .2, 'part')],
        [(.05, .17, .9, .36, 'part'), (.05, .6, .27, .29, 'part'), (.365, .6, .27, .29, 'screen'), (.68, .6, .27, .29, 'part')],
    ]
    # The windows stand in a row that runs away to the right, each turned to face the reader.
    row = lambda x: .10 * x
    for i in range(8):
        x = -4.6 + i * 3.0
        window(m, 2.7, 2.1, (x, row(x), 1.10), (0, 0, -52), faces[i % 4])
    # Work passes through every window on parallel lines. One of them waits, in coral, for a person.
    for k, z in enumerate((.50, .80, 1.10, 1.40, 1.70)):
        p = lambda x: (x, row(x) - .75 + k * .34, z)
        if k == 2:
            thread([p(-14), p(-1.6)], m['light'], .014, False)
            thread([p(-1.6), p(1.4)], m['coral'], .042, False)
            thread([p(1.4), p(24)], m['soft'], .010, False)
        else:
            thread([p(-14), p(24)], m['light' if k % 2 else 'soft'], .010, False)
    area((-9, -7, 6), (-2, 0, 1), (5, 3), 420, ROSE)
    area((4, 9, 6), (3, 0, 1), (12, 1), 900, (1, .84, .88))
    area((14, -5, 3), (8, 1, 1), (4, 3), 420, (1, .28, .4))
    camera((-7.4, -7.6, 1.9), (-.35, .2, 1.13), 40, (-1.6, 0, 1.1), 1.4)


def agents():
    m = start()
    e = empty((0, 0, 0), (-24, 0, 22))
    for i in range(5):
        z, y = 1.75 - i * .78, -i * .34
        held = i == 3
        box((2.9, .13, .60), (0, y, z), m['body'], .04, e)
        f = y - .08
        box((.30, .03, .30), (-1.13, f, z), m['coral' if held else 'part'], .02, e)
        if i < 3: thread([(-1.22, f - .03, z), (-1.15, f - .03, z - .075), (-1.02, f - .03, z + .085)], m['light'], .02, False, e)
        box(((1.5, 1.15, 1.35, 1.5, 1.05)[i], .03, .07), (-.75 + (1.5, 1.15, 1.35, 1.5, 1.05)[i] / 2, f, z + .10), m['lift' if i < 4 else 'part'], .01, e)
        box((.8, .03, .055), (-.35, f, z - .10), m['part'], .01, e)
    # The agent: a lit square, working down the list.
    box((.42, .42, .42), (1.62, -1.25, .55), m['soft'], .03, e)
    for i in range(4):
        z, y = 1.75 - i * .78, -i * .34
        thread([(1.62, -1.25, .55), (1.75, -.9 - i * .1, (z + .55) / 2), (1.46, y - .02, z)], m['light' if i < 3 else 'coral'], .010, True, e)
    lights()
    camera((-.35, -9.2, 1.5), (.15, 0, .92), 55, (.3, -1.1, .4), 1.6)


def lights(k=1):
    area((-4, -4, 5), (0, 0, 0), (3, 3), 200 * k, ROSE)
    area((3, 4, 3.5), (0, 0, 0), (4, 1.5), 560 * k, (1, .86, .9))
    area((4, -3, -2.5), (0, 0, -.5), (3, 2), 90 * k, (1, .25, .38))


def automation():
    m = start()
    e = empty((-.05, 0, -.25), (-10, 0, 26))
    e.scale = (.86, .86, 1.12)
    steps = {'a': (-1.75, .1, 1.35), 'b': (-.1, -.1, .72), 'c': (1.6, .25, 1.30), 'd': (1.45, -.55, -.10), 'f': (-1.35, -.55, -.55), 'g': (.25, -.9, -1.25)}
    for n, (x, y, z) in steps.items():
        w = 1.22
        box((w, .15, .72), (x, y, z), m['body'], .045, e)
        f = y - .09
        box((.24, .035, .24), (x - w / 2 + .24, f, z + .10), m['coral' if n == 'd' else 'lift'], .02, e)
        box((.52, .03, .065), (x + .16, f, z + .15), m['lift'], .01, e)
        box((.36, .03, .05), (x + .08, f, z + .03), m['part'], .01, e)
        box((w - .2, .03, .05), (x, f, z - .20), m['part'], .01, e)
        for s in (-1, 1): box((.09, .09, .09), (x + s * w / 2, y, z), m['light'], .02, e)
    def link(p, q, mat='light', r=.016):
        a, b = steps[p], steps[q]
        A, B = (a[0] + .61, a[1], a[2]), (b[0] - .61, b[1], b[2])
        d = max(.45, abs(B[0] - A[0]) * .5)
        c = bpy.data.curves.new('l', 'CURVE')
        c.dimensions, c.bevel_depth, c.bevel_resolution = '3D', r, 3
        s = c.splines.new('BEZIER')
        s.bezier_points.add(1)
        for pt, co, h in ((s.bezier_points[0], A, d), (s.bezier_points[1], B, -d)):
            pt.handle_left_type = pt.handle_right_type = 'FREE'
            pt.co, pt.handle_left, pt.handle_right = co, (co[0] - abs(h), co[1], co[2]), (co[0] + abs(h), co[1], co[2])
        s.resolution_u = 40
        o = bpy.data.objects.new('l', c)
        o.data.materials.append(m[mat])
        o.parent = e
        bpy.context.scene.collection.objects.link(o)
    link('a', 'b'); link('b', 'c'); link('b', 'd', 'coral', .02); link('f', 'g'); link('f', 'd', 'soft', .012)
    thread([(-6, 1.2, 1.9), (-3.4, .5, 1.35), (-2.36, .1, 1.35)], m['light'], .016, True, e)
    thread([(-5, .8, -.9), (-3, -.2, -.55), (-1.96, -.55, -.55)], m['soft'], .014, True, e)
    thread([(.86, -.9, -1.25), (2.2, -.8, -1.25), (5, .5, -1.9)], m['light'], .016, True, e)
    thread([(2.21, .25, 1.30), (3.4, .6, 1.3), (6, 2, 1.0)], m['light'], .016, True, e)
    lights(1.05)
    camera((-.3, -8.6, .9), (.05, 0, .92), 48, (.2, -.7, .3), 1.5)


def applications():
    m = start()
    bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, -1.75))
    bpy.context.object.data.materials.append(m['floor'])
    window(m, 3.7, 2.45, (.25, .7, -.35), (0, 0, 16), [(.04, .16, .2, .78, 'part'), (.28, .16, .68, .36, 'screen'), (.28, .57, .2, .37, 'part'), (.52, .57, .2, .37, 'part'), (.76, .57, .2, .37, 'part')])
    window(m, 1.45, 1.95, (-1.05, -.55, -.75), (0, 0, 24), [(.08, .16, .84, .30, 'screen'), (.08, .51, .39, .20, 'part'), (.53, .51, .39, .20, 'part'), (.08, .76, .84, .15, 'part')])
    window(m, .82, 1.62, (.75, -1.25, -.93), (0, 0, 8), [(.1, .13, .8, .27, 'screen'), (.1, .45, .8, .09, 'lift'), (.1, .58, .8, .09, 'part'), (.1, .71, .8, .06, 'part'), (.1, .82, .8, .10, 'coral')], bar=False)
    lights(1.0)
    area((0, 3.5, .4), (0, 0, -.4), (5, .5), 160, (1, .5, .6))
    camera((-.55, -8.4, .35), (0, 0, .62), 50, (.2, -1.1, -.8), 1.8)


def software():
    m = start()
    e = empty((0, 0, 0), (0, 0, 33))
    for i in range(4):
        z = 1.0 - i * .82
        box((2.7, 2.7, .09), (0, 0, z), m['glass' if i in (0, 2) else 'body'], .035, e)
        t = z + .045
        grid = [
            [(-.65, 0, 1.0, 2.2, 'lift', .06), (.62, .62, 1.0, .95, 'part', .06), (.62, -.62, 1.0, .95, 'part', .06)],
            [(-.85, .85, .6, .6, 'part', .22), (0, .85, .6, .6, 'part', .14), (.85, .85, .6, .6, 'lift', .28), (-.85, 0, .6, .6, 'lift', .14), (.85, 0, .6, .6, 'part', .2), (-.85, -.85, .6, .6, 'part', .28), (0, -.85, .6, .6, 'part', .2), (.85, -.85, .6, .6, 'part', .12), (0, 0, .6, .6, 'coral', .24)],
            [(-.8, y, .8, .5, 'part', .10) for y in (-.85, 0, .85)] + [(.45, y, 1.3, .5, 'lift', .10) for y in (-.85, 0, .85)],
            [(0, y, 2.3, .28, 'part', .08) for y in (-1, -.5, 0, .5, 1)],
        ][i]
        for x, y, w, d, mat, h in grid: box((w, d, h), (x, y, t + h / 2), m[mat], .02, e)
    for x, y in ((-1.2, -1.2), (1.2, -1.2), (1.2, 1.2), (-1.2, 1.2), (.3, -1.2), (-.45, -1.2)):
        thread([(x, y, 2.9), (x, y, -4)], m['light' if abs(x) > 1 else 'soft'], .010, False, e)
    lights(1.1)
    area((0, 0, 4), (0, 0, 0), (3, 3), 130, ROSE)
    camera((-.2, -8.2, 3.5), (0, 0, .42), 48, (0, -1.2, .3), 1.8)


for name in sys.argv[4:] or SIZES:
    globals()[name]()
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    s.render.threads_mode, s.render.threads = 'FIXED', int(os.environ.get('THREADS', 2))  # a render on every core can overheat a laptop
    s.cycles.device, s.cycles.samples, s.cycles.use_denoising = 'CPU', SAMPLES, True
    s.cycles.max_bounces, s.cycles.transmission_bounces, s.cycles.sample_clamp_indirect = 5, 5, 4
    s.cycles.adaptive_threshold = .04
    s.render.resolution_x, s.render.resolution_y = SIZES[name]
    s.render.resolution_percentage = round(SCALE * 100)
    s.view_settings.view_transform = 'Standard'
    s.render.image_settings.file_format, s.render.image_settings.color_mode = 'OPEN_EXR', 'RGB'
    s.render.filepath = f'{OUT}/{name}.exr'
    bpy.ops.render.render(write_still=True)
    # The grade below reads plain numbers, so keep them beside the picture.
    import numpy as np
    img = bpy.data.images.load(s.render.filepath)
    px = np.empty(len(img.pixels), dtype=np.float32)
    img.pixels.foreach_get(px)
    np.save(f'{OUT}/{name}.npy', px.reshape(img.size[1], img.size[0], -1)[::-1, :, :3])
    print('rendered', name, flush=True)
