"""Emblème Exelium en couches (Blender Cycles, sans fichier externe).
blender -b -P rendus/embleme.py -- <dossier> <largeur> <hauteur> <échantillons> <t,t,...>
t = position dans le récit (0 à 5) ; o:<0-1> orbite de l'accueil, g:<0-1> un pas d'engrenage, b:<0-1> souffle des braises.
Reprise possible : une image déjà calculée est sautée."""
import bpy, math, random, sys, os
from mathutils import Vector, Matrix
A = sys.argv[sys.argv.index('--') + 1:]
OUT, W, H, SPP, TS = A[0], int(A[1]), int(A[2]), int(A[3]), A[4].split(',')
PORTRAIT = H > W
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
random.seed(7)

# ---------- matières
def mat(name, color=(.8, .8, .8), metal=0., rough=.5, **k):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = rough
    for n, v in k.items(): b.inputs[n.replace('_', ' ')].default_value = v
    return m, m.node_tree, b
def add(t, kind, **k):
    n = t.nodes.new(kind)
    for a, v in k.items(): setattr(n, a, v)
    return n
def ramp(t, src, stops):
    r = add(t, 'ShaderNodeValToRGB'); e = r.color_ramp.elements
    while len(e) < len(stops): e.new(.5)
    for i, (p, c) in enumerate(stops): e[i].position = p; e[i].color = (*c, 1) if len(c) == 3 else c
    t.links.new(src, r.inputs[0]); return r
def coords(t, scale):
    c = add(t, 'ShaderNodeTexCoord'); m = add(t, 'ShaderNodeMapping'); m.inputs['Scale'].default_value = scale
    t.links.new(c.outputs['Object'], m.inputs[0]); return m.outputs[0]
def noise(t, vec, scale, detail=6, rough=.6):
    n = add(t, 'ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail; n.inputs['Roughness'].default_value = rough
    t.links.new(vec, n.inputs['Vector']); return n.outputs['Fac']
def bump(t, b, h, strength, dist=.02, prev=None):
    n = add(t, 'ShaderNodeBump'); n.inputs['Strength'].default_value = strength; n.inputs['Distance'].default_value = dist
    t.links.new(h, n.inputs['Height'])
    if prev: t.links.new(prev, n.inputs['Normal'])
    t.links.new(n.outputs[0], b.inputs['Normal']); return n.outputs[0]

def brushed(name, color, rough, stretch=(1.2, 60, 1.2), scale=3):
    m, t, b = mat(name, color, 1, rough)
    g = noise(t, coords(t, stretch), scale, 8, .7)
    r = add(t, 'ShaderNodeMapRange'); r.inputs[3].default_value = rough - .1; r.inputs[4].default_value = rough + .16
    t.links.new(g, r.inputs[0]); t.links.new(r.outputs[0], b.inputs['Roughness'])
    n = bump(t, b, g, .10, .01)
    bump(t, b, noise(t, coords(t, (1, 1, 1)), 90, 3), .05, .004, n)
    return m
steel = brushed('acier', (.63, .66, .69), .3)
dark = brushed('acier sombre', (.10, .125, .16), .34, (1, 1, 1), 40)
brass = brushed('laiton', (.80, .50, .19), .28, (1, 1, 1), 60)
blue, bt, bb = mat('email bleu', (.0, .17, .42), .55, .3, Coat_Weight=1., Coat_Roughness=.04)
bump(bt, bb, noise(bt, coords(bt, (1, 1, 1)), 160, 2), .10, .004)
black, _, _ = mat('polymere', (.012, .014, .018), 0, .42)
gold, _, _ = mat('or', (.95, .62, .25), 1, .25)
board, ct, cb = mat('circuit', (.004, .022, .055), 0, .35, Coat_Weight=.5, Coat_Roughness=.15)
glow, gt, gb = mat('lueur', (0, 0, 0), 0, .4); gb.inputs['Emission Color'].default_value = (.05, .5, 1, 1); gb.inputs['Emission Strength'].default_value = 6

# ---------- géométrie, axe Z vers l'avant
def empty(name):
    o = bpy.data.objects.new(name, None); S.collection.objects.link(o); return o
def keep(o, m, parent, z=0, smooth=True):
    if m: o.data.materials.clear(); o.data.materials.append(m)
    o.parent = parent; o.location.z += z
    if smooth and o.type == 'MESH':
        for p in o.data.polygons: p.use_smooth = True
    return o
def bevel(o, w, seg=4):
    b = o.modifiers.new('b', 'BEVEL'); b.width = w; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(35); b.harden_normals = True
    return o
def revolve(name, prof, m, parent, z=0, n=192):
    """profil [(r, z)] tourné autour de Z"""
    v, f = [], []
    for i in range(n):
        a = 2 * math.pi * i / n
        v += [(r * math.cos(a), r * math.sin(a), h) for r, h in prof]
    k = len(prof)
    for i in range(n):
        for j in range(k):
            f.append((i * k + j, ((i + 1) % n) * k + j, ((i + 1) % n) * k + (j + 1) % k, i * k + (j + 1) % k))
    me = bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.update(); o = bpy.data.objects.new(name, me); S.collection.objects.link(o)
    keep(o, m, parent, z); return bevel(o, .022, 3)
def disc(name, r, h, m, parent, z=0, w=.03):
    bpy.ops.mesh.primitive_cylinder_add(vertices=256, radius=r, depth=h); o = bpy.context.object; o.name = name
    keep(o, m, parent, z); return bevel(o, w)
def box(sx, sy, sz, m, parent, loc, w=.012):
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object; o.scale = (sx, sy, sz); bpy.ops.object.transform_apply(location=False, rotation=False)
    o.location = loc; return bevel(keep(o, m, parent, 0, False), w, 2)

E_PATHS = ["48 238 | 50 130 140 28 270 28 | 360 28 432 78 470 140 | 486 172 462 195 432 195 | 410 195 398 188 388 172 | 365 130 325 103 275 103 | 225 103 185 135 165 180 | 110 178 70 200 48 238",
           "150 243 | L 485 243 | 470 262 445 298 400 298 | L 147 298 | 147 360 200 405 262 405 | 310 405 345 395 375 372 | 392 357 420 352 445 357 | 480 368 485 400 465 425 | 420 478 340 506 262 506 | 140 506 57 425 57 335 | 57 285 95 243 150 243"]
def e_curve(name, depth, bev, m, parent, z):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = depth; cu.bevel_depth = bev; cu.bevel_resolution = 4; cu.resolution_u = 40
    P = lambda x, y: ((float(x) - 269) / 100, (277 - float(y)) / 100, 0)
    for path in E_PATHS:
        segs = [s.split() for s in path.split('|')]; pts = [[P(*segs[0]), None, None]]
        for s in segs[1:]:
            if s[0] == 'L':
                a, q = Vector(pts[-1][0]), Vector(P(s[1], s[2])); pts[-1][2] = a.lerp(q, .33); pts.append([q, a.lerp(q, .67), None])
            else: pts[-1][2] = P(s[0], s[1]); pts.append([P(s[4], s[5]), P(s[2], s[3]), None])
        pts[0][1] = pts[-1][1]; pts.pop()
        sp = cu.splines.new('BEZIER'); sp.use_cyclic_u = True; sp.bezier_points.add(len(pts) - 1)
        for b, (c, l, r) in zip(sp.bezier_points, pts): b.co = c; b.handle_left_type = b.handle_right_type = 'FREE'; b.handle_left = l; b.handle_right = r
    o = bpy.data.objects.new(name, cu); S.collection.objects.link(o); cu.materials.append(m); o.parent = parent; o.location.z = z; return o

R = 2.62
root = empty('racine')
# 1. la lettre
gE = empty('g lettre'); gE.parent = root
e_curve('e', .17, .035, steel, gE, .2)
# 2. le disque émaillé et son cerclage
gD = empty('g disque'); gD.parent = root
disc('email', R - .02, .16, blue, gD, -.10)
revolve('cerclage', [(R, -.24), (R + .16, -.24), (R + .16, .06), (R + .10, .12), (R + .02, .12), (R, .02)], steel, gD)
# 3. l'écran rond
gS = empty('g ecran'); gS.parent = root
revolve('monture', [(R - .10, -.16), (R + .12, -.16), (R + .12, .10), (R - .02, .10), (R - .10, .04)], dark, gS)
screen, st, sb = mat('ecran', (.002, .004, .008), 0, .25, Specular_IOR_Level=.12)
bpy.ops.mesh.primitive_circle_add(vertices=256, radius=R - .10, fill_type='NGON'); scr = keep(bpy.context.object, screen, gS, 0, False)
IMG = {}
def screen_tex():
    here = os.path.dirname(os.path.abspath(__file__)); tc = add(st, 'ShaderNodeTexCoord'); mp = add(st, 'ShaderNodeMapping')
    mp.inputs['Location'].default_value = (.5, .5, 0); k = 1 / (2 * (R - .10)); mp.inputs['Scale'].default_value = (k, k, 1); st.links.new(tc.outputs['Object'], mp.inputs[0])
    out = []
    for f in ('ecran-logiciel.png', 'ecran-web.png'):
        p = os.path.join(here, f); i = add(st, 'ShaderNodeTexImage', extension='CLIP')
        if os.path.exists(p): i.image = bpy.data.images.load(p)
        st.links.new(mp.outputs[0], i.inputs[0]); out.append(i)
    mx = add(st, 'ShaderNodeMix', data_type='RGBA'); st.links.new(out[0].outputs[0], mx.inputs[6]); st.links.new(out[1].outputs[0], mx.inputs[7])
    st.links.new(mx.outputs[2], sb.inputs['Emission Color']); return mx.inputs[0]
screen_mix = screen_tex()
# 4. la mécanique : train planétaire sur circuit
gM = empty('g mecanique'); gM.parent = root
disc('circuit', R - .12, .08, board, gM, -.30, .01)
revolve('carter', [(R - .14, -.36), (R + .12, -.36), (R + .12, .12), (R - .02, .12), (R - .14, .04)], dark, gM)
def gear(name, n, mod, h, m, parent, hole=.0, inner=False, body=None):
    r = n * mod / 2; ra, rf = (r + mod, r - 1.2 * mod); prof = []
    for i in range(n):
        for f, q in ((-.30, 0), (-.23, .35), (-.13, 1), (.13, 1), (.23, .35), (.30, 0)):
            a = 2 * math.pi * (i + f) / n; rr = rf + (ra - rf) * q if not inner else ra + .2 * mod - (ra - rf) * q; prof.append((rr * math.cos(a), rr * math.sin(a)))
    k = len(prof); other = body if inner else hole
    v = [(x, y, z) for z in (-h / 2, h / 2) for x, y in prof]; c = []
    for z in (-h / 2, h / 2):
        for x, y in prof: l = math.hypot(x, y); c.append((x / l * other, y / l * other, z))
    f = []
    for i in range(k):
        j = (i + 1) % k; a, b_, c0, d = i, j, k + j, k + i; e0 = 2 * k
        f += [(a, b_, c0, d), (k + i, k + j, e0 + k + j, e0 + k + i), (j, i, e0 + i, e0 + j), (e0 + j, e0 + i, e0 + k + i, e0 + k + j)]
    me = bpy.data.meshes.new(name); me.from_pydata(v + c, [], f); me.update(); me.validate()
    import bmesh; bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); S.collection.objects.link(o); keep(o, m, parent, 0, False); return bevel(o, .010, 2)
MOD = .1; NS, NP = 18, 14; NR = NS + 2 * NP
sun = gear('soleil', NS, MOD, .26, brass, gM, .34); ring = gear('couronne', NR, MOD, .22, steel, gM, inner=True, body=R - .12)
planets = []
for i in range(3):
    p = gear('satellite', NP, MOD, .24, steel, gM, .20); a = 2 * math.pi * (3, 24, 46)[i] / (NS + NR); rr = (NS + NP) * MOD / 2
    planets.append((p, a, rr))
    ax = disc('axe', .185, .34, dark, p, .02, .02); disc('vis', .10, .02, brass, p, .19, .008)
revolve('moyeu', [(.0001, -.2), (.33, -.2), (.33, .18), (.24, .22), (.0001, .22)], dark, gM, 0, 96)
# circuit visible entre les satellites
for i in range(150):
    a = random.uniform(0, 2 * math.pi); r = random.uniform(.6, 2.2); x, y = round(r * math.cos(a) / .11) * .11, round(r * math.sin(a) / .11) * .11
    L = random.choice((.33, .55, .88)); dx, dy = random.choice(((1, 0), (0, 1)))
    if math.hypot(x + dx * L, y + dy * L) > 2.25: continue
    box(.022 + dx * L, .022 + dy * L, .006, gold, gM, (x + dx * L / 2, y + dy * L / 2, -.257), .001)
for i in range(16):
    a = 2 * math.pi * i / 16; box(.2, .13, .06, black, gM, (1.35 * math.cos(a), 1.35 * math.sin(a), -.23))
# 5. la rondelle de bois marquée au fer
gW = empty('g bois'); gW.parent = root
def wood():
    m, t, b = mat('bois de bout', (.5, .3, .15), 0, .62)
    vec = coords(t, (1, 1, .35)); warp = noise(t, vec, 1.1, 5, .5)
    sep = add(t, 'ShaderNodeSeparateXYZ'); t.links.new(vec, sep.inputs[0])
    M = lambda op, a, b_=None: (lambda n: ([t.links.new(x, n.inputs[i]) if hasattr(x, 'node') else setattr(n.inputs[i], 'default_value', x) for i, x in enumerate((a, b_)) if x is not None], n.outputs[0])[1])(add(t, 'ShaderNodeMath', operation=op))
    cx, cy = M('SUBTRACT', sep.outputs[0], .35), M('SUBTRACT', sep.outputs[1], -.22)
    rad = M('SQRT', M('ADD', M('MULTIPLY', cx, cx), M('MULTIPLY', cy, cy)))
    rr = M('ADD', rad, M('MULTIPLY', warp, .55)); rr = M('ADD', rr, M('MULTIPLY', noise(t, vec, 9, 3), .03))
    phase = M('MULTIPLY', rr, 15); saw = M('FRACT', phase)
    ringc = ramp(t, saw, [(0, (.62, .43, .25)), (.5, (.53, .34, .18)), (.86, (.30, .165, .075)), (1, (.58, .39, .22))])
    heart = ramp(t, rad, [(0, (.55, .42, .36)), (.42, (.72, .58, .48)), (.62, (1, 1, 1)), (1, (1.0, .96, .9))]); heart.color_ramp.elements[2].position = .7
    t.nodes.remove(heart)
    ang = add(t, 'ShaderNodeMath', operation='ARCTAN2'); t.links.new(cy, ang.inputs[0]); t.links.new(cx, ang.inputs[1])
    comb = add(t, 'ShaderNodeCombineXYZ'); t.links.new(M('MULTIPLY', ang.outputs[0], 34), comb.inputs[0]); t.links.new(M('MULTIPLY', rad, 1.3), comb.inputs[1])
    ray = noise(t, comb.outputs[0], 2.2, 4, .6)                      # rayons médullaires
    fine = noise(t, vec, 70, 4, .7)
    mix = add(t, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY'); mix.inputs[0].default_value = .75
    t.links.new(ringc.outputs[0], mix.inputs[6]); t.links.new(ramp(t, ray, [(.3, (.55, .5, .46)), (.62, (1.1, 1.06, 1))]).outputs[0], mix.inputs[7])
    mix2 = add(t, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY'); mix2.inputs[0].default_value = .55
    t.links.new(mix.outputs[2], mix2.inputs[6]); t.links.new(ramp(t, fine, [(.35, (.45, .4, .36)), (.65, (1.15, 1.1, 1.05))]).outputs[0], mix2.inputs[7])
    comb2 = add(t, 'ShaderNodeCombineXYZ'); t.links.new(M('MULTIPLY', ang.outputs[0], 2.6), comb2.inputs[0]); t.links.new(M('MULTIPLY', rad, .22), comb2.inputs[1])
    fente = ramp(t, noise(t, comb2.outputs[0], 1.15, 2, .4), [(.488, (1, 1, 1)), (.499, (.03, .03, .03)), (.503, (.03, .03, .03)), (.514, (1, 1, 1))])   # fentes de séchage
    tache = ramp(t, noise(t, vec, .55, 4, .6), [(.3, (.55, .50, .46)), (.7, (1.08, 1.04, 1))])
    sale = add(t, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY'); sale.inputs[0].default_value = 1; t.links.new(mix2.outputs[2], sale.inputs[6]); t.links.new(tache.outputs[0], sale.inputs[7])
    fin = add(t, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY'); fin.inputs[0].default_value = 1; t.links.new(sale.outputs[2], fin.inputs[6]); t.links.new(fente.outputs[0], fin.inputs[7])
    t.links.new(fin.outputs[2], b.inputs['Base Color'])
    n = bump(t, b, saw, .05, .02); n = bump(t, b, ray, .35, .025, n); n = bump(t, b, fine, .4, .014, n); bump(t, b, fente.outputs[0], .9, .06, n)
    return m
def bark():
    m, t, b = mat('ecorce', (.1, .06, .035), 0, .9); v = coords(t, (1, 1, .55)); n1 = noise(t, v, 5, 10, .68)
    t.links.new(ramp(t, n1, [(.35, (.018, .011, .007)), (.55, (.09, .052, .03)), (.72, (.22, .15, .10))]).outputs[0], b.inputs['Base Color']); bump(t, b, n1, 1, .12); return m
woodm, barkm = wood(), bark()
def log(r, h, parent, loc=(0, 0, 0), seed=0, brand=False):
    rnd = random.Random(seed); n = 220; ph = [(k, rnd.uniform(0, 6.3), rnd.uniform(.004, .022) * (3 / k) ** .5) for k in (2, 3, 5, 9, 17, 31)]
    def rad(a): return r * (1 + sum(am * math.sin(k * a + p) for k, p, am in ph))
    v = [];
    for z in (h / 2, h / 2 - .03, -h / 2):
        for i in range(n):
            a = 2 * math.pi * i / n; q = rad(a) * (.985 if z == h / 2 else 1); v.append((q * math.cos(a), q * math.sin(a), z))
    inner = len(v)
    for i in range(n): a = 2 * math.pi * i / n; q = rad(a) * .945; v.append((q * math.cos(a), q * math.sin(a), h / 2 + .004))
    f, mi = [], []
    for i in range(n):
        j = (i + 1) % n; f += [(n + i, n + j, j, i), (2 * n + i, 2 * n + j, n + j, n + i), (i, j, inner + j, inner + i)]; mi += [1, 1, 1]
    f.append(tuple(inner + i for i in range(n))); mi.append(0)
    me = bpy.data.meshes.new('buche'); me.from_pydata(v, [], f); me.materials.append(woodm); me.materials.append(barkm)
    for p, q in zip(me.polygons, mi): p.material_index = q; p.use_smooth = q == 1
    o = bpy.data.objects.new('buche', me); S.collection.objects.link(o); o.parent = parent; o.location = loc; return o
main = log(R + .22, 1.5, gW, (0, 0, -.85), 3)
char, ht, hb = mat('marque au fer', (.012, .007, .005), 0, .85)
ev = coords(ht, (1, 1, 1)); emap = next(n for n in ht.nodes if n.type == 'MAPPING'); hn = noise(ht, ev, 3.2, 8, .7); bump(ht, hb, hn, .8, .05)
ember = ramp(ht, hn, [(.56, (0, 0, 0)), (.66, (.7, .14, .002)), (.80, (1, .48, .02))]); ht.links.new(ember.outputs[0], hb.inputs['Emission Color'])
brand = e_curve('marque', .012, .006, char, gW, -.09)
# pile autour, visible au chapitre bois
gP = empty('g pile'); gP.parent = root; sd = 20
for (x, y, r) in ((-5.1, .4, 2.1), (4.7, 1.3, 1.75), (4.4, -2.9, 2.2), (-3.7, -3.9, 2.0), (.5, -4.9, 1.95), (-2.9, 4.3, 1.9), (1.4, 4.6, 1.7), (-7.6, -2.6, 1.9), (7.5, -.6, 1.9), (-8.4, 1.8, 1.9), (7.6, 3.6, 2.0), (-6.4, 4.7, 1.8), (4.9, 5.2, 1.8), (-7.2, -6.2, 2), (4.2, -6.9, 1.8), (8.0, -4.6, 1.9)):
    sd += 1; o = log(r, 6, gP, (x, y, -3.4 + random.Random(sd).uniform(-.5, .25)), sd); o.rotation_euler.z = sd

# ---------- lumière
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (.004, .012, .028, 1); bg.inputs[1].default_value = .6
def area(name, loc, size, color, power, target=(0, 0, 0)):
    l = bpy.data.lights.new(name, 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = size; l.color = color; l.energy = power
    o = bpy.data.objects.new(name, l); S.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return l
key = area('cle', (-5, 6, 7), (1.2, 7), (1, .97, .93), 700)
rimL = area('contre bleu', (-8, -2, 1.0), (1, 9), (.05, .42, 1), 1500)
rimR = area('contre droit', (7, 4, .5), (.8, 9), (.12, .55, 1), 1100)
top = area('bande haute', (1, 9, 3), (9, .7), (.75, .88, 1), 520)
low = area('bas', (3, -7, 5), (7, .6), (.10, .4, 1), 260)
face = area('face', (-3, 3, 11), (5, 2.2), (.86, .94, 1), 420)
fire = area('braise', (6, -5, 5), (4, 4), (1, .33, .06), 0)
fire2 = area('braise 2', (-6, 5, 5), (3, 5), (1, .52, .2), 0)

cam = bpy.data.cameras.new('cam'); co = bpy.data.objects.new('cam', cam); S.collection.objects.link(co); S.camera = co; cam.dof.use_dof = True; cam.dof.aperture_fstop = .9; cam.sensor_width = 36
def look(pos, tgt, roll=0):
    z = (Vector(pos) - Vector(tgt)).normalized(); x = Vector((0, 1, 0)).cross(z).normalized(); y = z.cross(x)
    m = Matrix((x, y, z)).transposed().to_4x4() @ Matrix.Rotation(roll, 4, 'Z'); m.translation = Vector(pos); co.matrix_world = m

# ---------- récit : clés interpolées. az/el en degrés, dist, cible, sx = décalage de l'objet à l'écran
#        t :   0 accueil      1 logiciel      2 automatisation   3 web          4 bois         5 demande
K = dict(
  az=   [-32,          30,             -38,              24,           -14,           -26],
  el=   [12,           10,             24,               -8,           8,             14],
  dist= [9.4,          10.6,           8.8,              10.2,         10.8,          13.5],
  zt=   [.1,           .1,             -.2,              .1,           -.2,           0],
  e=    [0,            10,             10,               10,           10,            0],     # avancée de la lettre
  d=    [0,            9.5,            9.5,              9.5,          9.5,           0],     # disque émaillé
  s=    [0,            0,              10,               0,            10,            0],     # écran
  m=    [0,            0,              0,                0,            10,            0],     # mécanique
  lum=  [0,            1,              0,                1,            0,             0],     # écran allumé
  web=  [0,            0,              0,                1,            1,             0],
  feu=  [0,            0,              0,                0,            1,             .0],
  rot=  [0,            .4,             1.6,              2.6,          3,             3])
def kf(name, t):
    a = K[name]; i = min(int(t), len(a) - 2); f = t - i; f = f * f * (3 - 2 * f); return a[i] + (a[i + 1] - a[i]) * f
ring0 = 0
def pose(t, phase=0, orbite=None, souffle=0):
    v = {k: kf(k, t) for k in K}
    if orbite is not None: v['az'] += 26 * (orbite - .5); v['el'] += 5 * math.sin(orbite * math.pi) - 5
    emap.inputs['Location'].default_value = (0, 0, .16 * souffle)
    gE.location.z = v['e']; gD.location.z = v['d']; gS.location.z = v['s'] - .42; gM.location.z = v['m'] - .85; gW.location.z = -1.35
    for g, k in ((gE, 'e'), (gD, 'd'), (gS, 's'), (gM, 'm')):
        hide = v[k] > 7.6
        for o in g.children_recursive: o.hide_render = hide
    f = v['feu']
    for o in list(gW.children_recursive) + list(gP.children_recursive): o.hide_render = t < 3.02
    x = min(1, max(0, (t - 3) / .45)); gP.location.z = -11 * (1 - x) ** 2; gW.location.z -= 5 * (1 - x) ** 2
    a = v['rot'] * 2.2 + phase * 2 * math.pi / NS; sun.rotation_euler.z = a
    for p, a0, rr in planets:
        p.location.x, p.location.y = rr * math.cos(a0), rr * math.sin(a0); p.rotation_euler.z = -a * NS / NP + a0 * (1 + NS / NP) + math.pi / NP + math.pi
    ring.rotation_euler.z = -a * NS / NR + ring0
    sb.inputs['Emission Strength'].default_value = 1.15 * v['lum']; screen_mix.default_value = 1 if t >= 2 else 0
    b = 1 - f; face.energy = 420 * b + 60 * f; key.energy = 700 * b + 420 * f; key.color = (1, .97 - .1 * f, .93 - .22 * f)
    rimL.energy = 1500 * b; rimR.energy = 1100 * b; top.energy = 520 * b + 90 * f; low.energy = 260 * b; fire.energy = 520 * f; fire2.energy = 520 * f; fire2.color = (1, .78, .55)
    hb.inputs['Emission Strength'].default_value = 1.6 * f; bg.inputs[0].default_value = (.004 + .016 * f, .012 - .006 * f, .028 - .026 * f, 1)
    az, el = math.radians(v['az']), math.radians(v['el']); d = v['dist'] * (1.6 if PORTRAIT else 1); tz = v['zt']
    tgt = Vector((0, 0, tz)); pos = tgt + Vector((math.sin(az) * math.cos(el), math.sin(el), math.cos(az) * math.cos(el))) * d; look(pos, tgt)
    cam.lens = 46
    cam.shift_x, cam.shift_y = (0, -.175) if PORTRAIT else (-.17 * (1 if t <= 4 else kfs(t)), 0)
    cam.dof.focus_distance = d - 1.2
def kfs(t): f = t - 4; f = f * f * (3 - 2 * f); return 1 - 2 * f

R_ = S.render; R_.engine = 'CYCLES'; R_.resolution_x, R_.resolution_y = W, H; R_.image_settings.file_format = 'PNG'
C = S.cycles
if sys.platform == 'darwin':
    p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
    for d in p.devices: d.use = d.type == 'METAL'
    C.device = 'GPU'
else: C.device = 'CPU'
C.samples = SPP; C.use_denoising = True; C.denoiser = 'OPENIMAGEDENOISE'; C.use_adaptive_sampling = True; C.adaptive_threshold = .03; C.max_bounces = 6; C.sample_clamp_indirect = 6
R_.use_persistent_data = True; S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast'
import time, zlib, struct, numpy as np
# Le débruitage d'une grande image dépasse la mémoire du Home Lab (4 Go) : au-delà de MPX_MAX pixels, l'image est calculée
# en bandes qui se recouvrent, puis assemblée avec un fondu. Même taille et mêmes échantillons.
MPX_MAX, RECOUVRE = int(os.environ.get('MPX_MAX', 1200000)), 64
def bandes():
    """découpe le grand côté : [(début, fin)] en pixels, recouvrement compris"""
    long, court = max(W, H), min(W, H); n = 1
    while True:
        b = [(max(0, round(long * i / n) - RECOUVRE), min(long, round(long * (i + 1) / n) + RECOUVRE)) for i in range(n)]
        if n == 1 and W * H <= MPX_MAX or n > 1 and max(z - a for a, z in b) * court <= MPX_MAX or n >= 12: return b
        n += 1
bord = lambda n, long: min(1, (n + .25) / long)            # Blender tronque au pixel : le quart évite un décalage d'arrondi
def lire(f):
    i = bpy.data.images.load(f); i.colorspace_settings.name = 'Non-Color'; w_, h_ = i.size
    a = np.empty(w_ * h_ * 4, np.float32); i.pixels.foreach_get(a); bpy.data.images.remove(i)
    return a.reshape(h_, w_, 4)[::-1, :, :3] * 255           # première ligne en haut
def ecrire(f, a):
    a = np.clip(np.rint(a), 0, 255).astype(np.uint8); h_, w_, _ = a.shape
    bloc = lambda t, d: struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d))
    brut = np.hstack([np.zeros((h_, 1), np.uint8), a.reshape(h_, -1)]).tobytes()
    with open(f, 'wb') as o: o.write(b'\x89PNG\r\n\x1a\n' + bloc(b'IHDR', struct.pack('>IIBBBBB', w_, h_, 8, 2, 0, 0, 0)) + bloc(b'IDAT', zlib.compress(brut, 6)) + bloc(b'IEND', b''))
def calculer(tmp):
    bs = bandes()
    if len(bs) == 1: R_.use_border = False; R_.filepath = tmp; bpy.ops.render.render(write_still=True); return
    R_.use_border = R_.use_crop_to_border = True; axe = 1 if W >= H else 0; long = max(W, H)
    total, poids = np.zeros((H, W, 3), np.float32), np.zeros(long, np.float32); morceau = tmp[:-4] + '.bande.png'
    for k, (a, z) in enumerate(bs):
        q = time.time()
        R_.border_min_x, R_.border_max_x, R_.border_min_y, R_.border_max_y = (bord(a, W), bord(z, W), 0, 1) if axe else (0, 1, bord(H - z, H), bord(H - a, H))
        R_.filepath = morceau; bpy.ops.render.render(write_still=True); im = lire(morceau); os.remove(morceau)
        assert im.shape[axe] == z - a and im.shape[1 - axe] == min(W, H), ('taille de bande', im.shape, a, z)
        x = np.arange(a, z) + .5; p = np.ones(z - a, np.float32)
        if a > 0: p = np.minimum(p, np.clip((x - a) / (2 * RECOUVRE), 0, 1))
        if z < long: p = np.minimum(p, np.clip((z - x) / (2 * RECOUVRE), 0, 1))
        if axe: total[:, a:z] += im * p[None, :, None]
        else: total[a:z] += im * p[:, None, None]
        poids[a:z] += p; print('RENDU bande', f'{k + 1}/{len(bs)}', round(time.time() - q, 1), 's', flush=True)
    ecrire(tmp, total / (poids[None, :, None] if axe else poids[:, None, None]))
os.makedirs(OUT, exist_ok=True)
for a in TS:
    kind, x = a.split(':') if ':' in a else ('t', a); x = float(x)
    f = os.path.join(OUT, f'{kind}{round(x * 1000):05d}.png')
    if os.path.exists(f): continue
    if kind == 'o': pose(0, orbite=x)
    elif kind == 'g': pose(2, phase=x)
    elif kind == 'b': pose(4, souffle=x)
    else: pose(x)
    tmp = f[:-4] + '.part.png'; q = time.time(); calculer(tmp)
    os.replace(tmp, f)   # une coupure ne laisse jamais une image incomplète sous son nom final
    print('RENDU', a, round(time.time() - q, 1), 's', flush=True)
