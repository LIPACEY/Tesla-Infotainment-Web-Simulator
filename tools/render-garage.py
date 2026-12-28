"""Generate the four demo camera feeds from one original underground garage.
Uses bpy 5.2 in an isolated Python 3.13 environment. Rendered cars are the
project's Highland GLB, see public/models/highland/CREDITS.md.
Run with a temporary output directory, then process with camera-finish.py.
"""
import bpy as B
from math import pi, radians
from mathutils import Vector
from pathlib import Path
import sys
import random

root=Path(__file__).resolve().parents[1]
out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
preview='--draft' in sys.argv
random.seed(291)
B.ops.wm.read_factory_settings(use_empty=True)
sc=B.context.scene
sc.render.engine='CYCLES'
sc.cycles.samples=5 if preview else 28
sc.cycles.use_denoising=True
sc.cycles.max_bounces=4
sc.cycles.diffuse_bounces=2
sc.cycles.glossy_bounces=3
sc.cycles.sample_clamp_indirect=4
sc.render.resolution_percentage=50 if preview else 100
sc.render.image_settings.file_format='PNG'
sc.render.film_transparent=False
sc.render.use_persistent_data=True
sc.view_settings.view_transform='AgX'
sc.view_settings.look='AgX - Medium High Contrast'
sc.view_settings.exposure=-.24
sc.world=B.data.worlds.new("Concrete garage")
sc.world.color=(.14,.16,.18)
try:
    cp=B.context.preferences.addons['cycles'].preferences
    cp.compute_device_type='OPTIX'
    cp.get_devices()
    if any(d.type=='OPTIX' for d in cp.devices):
        for d in cp.devices:d.use=d.type=='OPTIX'
        sc.cycles.device='GPU'
except Exception as e:
    print('Using CPU',e,flush=True)
def rgb(code):
    return tuple((int(code[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1.,)
def material(code,rough=.56,metal=0,bump=0,emission=0):
    mat=B.data.materials.new(code)
    mat.use_nodes=True
    nodes=mat.node_tree.nodes
    bs=nodes.get('Principled BSDF')
    bs.inputs['Base Color'].default_value=rgb(code)
    bs.inputs['Roughness'].default_value=rough
    bs.inputs['Metallic'].default_value=metal
    if emission:
        bs.inputs['Emission Color'].default_value=rgb(code)
        bs.inputs['Emission Strength'].default_value=emission
    if bump:
        link=mat.node_tree.links.new
        tex=nodes.new("ShaderNodeTexCoord")
        noise=nodes.new("ShaderNodeTexNoise")
        noise.inputs['Scale'].default_value=4
        noise.inputs['Detail'].default_value=7
        noise.inputs['Roughness'].default_value=.74
        link(tex.outputs['Object'],noise.inputs['Vector'])
        if code in ('7c8c8e','636f70'):
            mapping=nodes.new('ShaderNodeVectorMath')
            mapping.operation='MULTIPLY'
            mapping.inputs[1].default_value=(44,5.9 if code=='7c8c8e' else 30,1)
            link(tex.outputs['Object'],mapping.inputs[0])
            link(mapping.outputs[0],noise.inputs['Vector'])
            noise.inputs['Scale'].default_value=1.8
            noise.inputs['Detail'].default_value=10
        relief=nodes.new('ShaderNodeBump')
        link(noise.outputs['Fac'],relief.inputs['Height'])
        relief.inputs['Strength'].default_value=bump
        relief.inputs['Distance'].default_value=.07
        link(relief.outputs['Normal'],bs.inputs['Normal'])
        ramp=nodes.new('ShaderNodeValToRGB')
        ramp.color_ramp.elements[0].position=.18
        ramp.color_ramp.elements[1].position=.76
        ramp.color_ramp.elements[0].color=tuple(v*.52 for v in rgb(code)[:3])+(1.,)
        ramp.color_ramp.elements[1].color=rgb(code)
        link(noise.outputs['Fac'],ramp.inputs[0]);link(ramp.outputs[0],bs.inputs['Base Color'])
    return mat
white=material('f6f6ef',.44)
ceiling=material('a3aaa9',.83,0,.39)
plaster=material('d0d6d6',.74,0,.32)
ground=material('7c8c8e',.27,.05,.19)
floor=material('636f70',.34,.02,.16)
blue=material('267080',.4,.06,.125)
dark=material('29363b',.38,.15)
orange=material('f5b732',.48)
pipe=material('c43532',.35,.22)
vent=material('78878a',.42,.43)
soft=material('ebf9ff',.16,0,0,10)
green=material('36fa96',.35,0,0,4)
warning=material('ff543b',.35,0,0,3)
matte=material('202324',.85)
# Shared box geometry reduces scene setup overhead.
shapes={}
def box(x,y,z,l,w,h,mat,angle=0):
    if mat.name not in shapes:
        a=B.data.meshes.new('slab')
        a.from_pydata([(i/2,j/2,k/2)for i in (-1,1)for j in (-1,1)for k in (-1,1)],[],
          [(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)])
        a.materials.append(mat);shapes[mat.name]=a
    o=B.data.objects.new('slab',shapes[mat.name])
    sc.collection.objects.link(o)
    o.location=(x,y,z);o.scale=(l,w,h);o.rotation_euler.z=angle
    return o
def cylinder(x,y,z,r,extent,mat,axis='x'):
    B.ops.mesh.primitive_cylinder_add(vertices=20,radius=r,depth=extent,
        location=(x,y,z),rotation=(pi/2 if axis=='y' else 0,pi/2 if axis=='x' else 0,0))
    o=B.context.object;o.data.materials.append(mat)
    return o
def lettering(s,x,y,z,height,mat,angle=0):
    data=B.data.curves.new(s,'FONT');data.body=s;data.align_x='CENTER';data.align_y='CENTER'
    data.extrude=.002;data.size=height
    o=B.data.objects.new('sign',data)
    sc.collection.objects.link(o)
    o.location=(x,y,z);o.rotation_euler=(pi/2,0,angle);o.data.materials.append(mat)
def light(x,y,z,l,w,watts,color):
    lgt=B.data.lights.new('fluorescent','AREA')
    lgt.shape='RECTANGLE';lgt.size=l;lgt.size_y=w;lgt.energy=watts;lgt.color=color
    obj=B.data.objects.new('fixture',lgt)
    sc.collection.objects.link(obj);obj.location=(x,y,z)
def wall(y,d):
    box(0,y,1.8,42,.36,3.6,plaster)
    box(0,y+.19*d,.5,42,.045,1,blue)
    box(0,y+.2*d,1.12,42,.036,.09,blue)
    for i in [-2,-1,0,1,2]:
        x=i*8.25
        box(x,y+.21*d,1.16,1.48,.09,2.32,dark)
        box(x,y+.267*d,1.145,1.32,.03,2.21,vent)
        for dx in (-.32,.32):box(x+dx,y+.299*d,1.54,.36,.06,.58,dark)
        box(x,y+.26*d,2.57,.56,.08,.18,green)
box(0,1,-.11,44,30,.22,floor)
box(0,3,.0005,44,5.9,.003,ground)
box(0,1,3.72,44,30,.26,ceiling)
wall(11.89,-1);wall(-13.2,1)
box(0,-8.55,.001,40,5.2,.004,ground)
for i in range(-7,8):
    box(i*2.52,-8.48,.012,1.47,.115,.014,orange)
for x in (-11.,-4.125,4.125,11.):
    box(x,-10.9,1.71,.67,.77,3.42,plaster)
    box(x,-10.9,1.02,.68,.78,2.04,blue)
    lettering('B2',x,-10.5,1.54,.35,white,pi)
    cylinder(x+.55,-11,1.71,.091,3.42,pipe,'z')
for x in (-7.8,0,7.8):
    box(x,-11.89,2.18,3.86,.13,.56,dark)
    lettering('<     EXIT        |      B2',x,-11.814,2.18,.28,white,pi)
    for j in (-1,1):box(x+j*1.58,-11.89,2.95,.036,.042,1.02,vent)
for x in [-9,-6,-3,0,3,6,9]:
    box(x,-5.6,.018,1.38,.16,.024,white)
    box(x,-6.88,3.05,1.53,.21,.09,soft)
    light(x,-6.88,2.99,1.6,.2,106,(.87,.94,1))
cylinder(0,-9.16,2.91,.106,40,pipe)
for k in range(-5,6):
    box(-6.4+.63*k,-8.5,.011,.32,4.7,.012,white)
for s in [-1,1]:box(s*21,0,2,.3,27,4,plaster)
for k in range(-7,9):
    x=2.75*(k-.5)
    for y in (-2.53,8.7):
        box(x,y,.004,.082,5.24,.006,white)
        box(x+.36,y+(-1 if y>0 else 1)*2.58,.006,.73,.11,.006,white)
    if (k-2)%3!=0:continue
    for y in (-.38,6.52):
        box(x,y,1.85,.64,.69,3.7,plaster)
        box(x,y,1.21,.656,.706,2.42,blue)
        box(x,y,2.5,.656,.706,.09,blue)
        box(x,y,.09,.68,.73,.18,dark)
        for j in (-1,1):
            for d in (-1,1):
                box(x+.305*j,y+.33*d,.63,.095,.103,1.22,matte)
                for i in range(5):
                    box(x+.305*j,y+.33*d,.2+i*.22,.099,.109,.102,orange)
        for d in (-1,1):
            angle=pi if d>0 else 0
            lettering('B2',x,y+d*.36,1.91,.34,white,angle)
            lettering('0'+str(13+k),x,y+d*.36,1.57,.2,white,angle)
        box(x,y,3.28,.62,20,.66,ceiling)
for y in [-4.6,-1.6,1.36,4.7,7.74,10.65]:
    box(0,y,3.46,43,.37,.32,ceiling)
    for i in range(-5,6):
        x=i*3.92+(1.65 if y<3 else 0)
        box(x,y,3.22,1.61,.22,.11,vent)
        box(x,y,3.159,1.54,.165,.025,soft)
        if abs(x)<14: light(x,y,3.12,1.53,.18,94,(.84,.96,1) if i%3 else (1,.93,.81))
for y,rad,z,m in [(-.4,.085,2.9,pipe),(-.7,.035,2.89,pipe),(3.7,.095,3.15,pipe),(3.35,.058,3.15,dark),(6.7,.08,2.9,pipe),(8.9,.06,3.09,vent)]:
    cylinder(0,y,z,rad,41,m)
    for i in range(-8,9):
        x=i*2.4
        box(x,y,(3.6+z)/2,.037,.042,3.6-z,dark)
        cylinder(x,y,z,rad+.015,.065,vent)
for x in [-10.6,-2.83,5.89,13.1]:
    box(x,2,2.90,.72,19,.39,vent)
    for j in range(17):box(x,j-5,2.90,.743,.049,.414,dark)
for k in range(-7,8):
    x=2.75*k
    for y in (-4.82,10.91):
        for side in [-1,1]:
            box(x+side*.72,y,.05,.57,.14,.10,dark)
            box(x+side*.72,y,.1,.3,.147,.025,orange)
        box(x,y,.004,2.46,.085,.008,white)
        yy=6.6 if y>0 else -.93
        box(x,yy,2.86,.3,.17,.105,dark)
        box(x,yy,2.78,.1,.1,.07,green if k%3 else warning)
        box(x,yy,3.18,.022,.022,.61,vent)
for i in range(-8,9):box(i*2.35,3,.006,1.22,.10,.008,orange)
# Drain channels, expansion joints and painted boundaries.
for y in (-.29,5.88,-6.42):
    box(0,y,.002,42,.098,.005,dark)
    for j in range(-94,95):box(j*.19,y,.006,.151,.077,.006,vent)
for j in range(-6,7):
    box(j*4.3+1.04,0,.0034,.009,29,.0011,dark)
for x in (-1.28,1.28):
    box(x,.19,.006,.1,.49,.007,white)
    box(x*.84,.435,.006,.50,.09,.009,white)
for x in [-6.72,6.96]:
    for y in [-4.4,10.9]:
        box(x,y,.07,.26,.61,.14,dark)
        cylinder(x,y,.47,.083,.82,orange,'z')
        for t in [.49,.68]:cylinder(x,y,t,.087,.097,white,'z')
        cylinder(x,y,.88,.087,.043,matte,'z')
for x in [-8.25,0,8.25]:
    for d in [-1,1]:
        if x==0 and d<0:continue
        y=3+1.41*d
        box(x,y,.006,1.8,.17,.009,white)
        for j in [-1,1]:box(x+.61*d,y+.19*j,.008+.002*j,.69,.16,.009,white,-j*d*.64)
box(0,6.7,2.38,3.31,.11,.57,dark)
for i in (-1,1):box(i*1.28,6.7,2.93,.029,.029,.73,vent)
lettering('B2     |     P     012 - 026      >',0,6.637,2.39,.234,white)
lettering('<      EXIT',0,6.76,2.39,.265,white,pi)
for x in [-13.75,-1.48,8.25]:
    box(x,11.39,1,1.05,.3,1.37,pipe)
    box(x,11.226,1,.9,.029,1.18,white)
    box(x,11.2,1,.85,.027,1.12,pipe)
    lettering('FIRE',x,11.16,1.01,.25,white)
# Paint only the shared exterior material. Glass, wheels and lamps keep
# separate shading. Place instances at slightly different offsets and yaw.
B.ops.import_scene.gltf(filepath=str(root/'public/models/highland/highland.glb'))
B.context.view_layer.update()
meshes=[o for o in sc.objects if o.type=='MESH' and o.get('sourceMaterial') is not None]
paints=[material(t,.21,.36) for t in ['ecf0ef','20282f','9c212d','3c5876','a2a7ac']]
glass=material('16232b',.13,.53)
rim=material('a5a6a7',.24,.75)
tail=material('ab0710',.23,.32)
for o in meshes:
    o.hide_render=True
    if not o.data.materials:continue
    k=o.get('sourceMaterial')
    o.data.materials[0]=glass if k in (5,7,8) else rim if k in (10,12,15) else matte if k in (11,16) else tail if k==13 else o.data.materials[0]
for k,row,idx in [(-6,1,2),(-5,1,0),(-3,1,1),(-2,1,0),(-1,1,3),(1,1,2),(3,1,0),(4,1,4),(5,1,1),(6,1,3),
                  (-5,0,1),(-3,0,2),(-1,0,4),(1,0,0),(2,0,1),(4,0,4),(6,0,0)]:
    parent=B.data.objects.new('parked',None)
    sc.collection.objects.link(parent)
    parent.location=(2.75*k+random.random()*.15-.075,(8.93 if row else -2.77)+random.random()*.15,0)
    parent.rotation_euler.z=(pi/2 if (k+row)%3==0 else -pi/2)+(0 if row else pi)+random.uniform(-.045,.045)
    parent.scale=(random.uniform(.95,1.01),random.uniform(.98,1.04),random.uniform(.98,1.13))
    if row==0 and k==-1:
        parent.rotation_euler.z+=pi
    for original in meshes:
        if original.get('sourceMaterial') in (0,1,2,3,6):continue
        copy=B.data.objects.new('Highland',original.data)
        sc.collection.objects.link(copy)
        copy.parent=parent;copy.matrix_basis=original.matrix_world.copy()
        if original.get('sourceMaterial')==9:
            copy.material_slots[0].link='OBJECT';copy.material_slots[0].material=paints[idx]
    v=box(0,0,0,.02,.459,.144,blue)
    v.parent=parent;v.location=(-2.389,0,.755)
    v=box(0,0,0,.03,.436,.141,dark)
    v.parent=parent;v.location=(2.317,0,.38)
    for sign in (-1,1):
        for j in [-1,1]:
            cap=cylinder(0,0,0,.234,.017,matte,'y')
            cap.parent=parent;cap.location=(1.437*j,.912*sign,.345)
            v=cylinder(0,0,0,.071,.028,rim,'y')
            v.parent=parent;v.location=(1.437*j,.94*sign,.345)
for obj in list(sc.objects):
    if obj.type=='MESH' and obj.name.startswith('slab') and obj.dimensions[2]>.09:
        bevel=obj.modifiers.new('edge','BEVEL');bevel.width=.014;bevel.segments=2
cam=B.data.cameras.new('park')
camera=B.data.objects.new('park',cam)
sc.collection.objects.link(camera);sc.camera=camera
for name,position,facing,fov,dims in [
    ('rear',(0,-.105,.91),(0,1,-.31),112,(1972,1128)),
    ('left',(-1.03,-3.37,.89),(-.47,1,-.355),88,(1152,756)),
    ('right',(1.03,-3.37,.89),(.47,1,-.355),88,(1152,756)),
    ('front',(0,-5.12,.84),(0,-1,-.29),112,(1972,1128))]:
    if sys.argv[2:] and any(s in sys.argv for s in ('rear','left','right','front')) and name not in sys.argv:continue
    camera.location=position
    camera.rotation_euler=Vector(facing).to_track_quat('-Z','Y').to_euler()
    cam.lens=18/__import__('math').tan(radians(fov/2))
    sc.render.resolution_x,sc.render.resolution_y=dims
    sc.render.filepath=str(out/(name+'.png'))
    B.ops.render.render(write_still=True)
    print('Finished',name,flush=True)
