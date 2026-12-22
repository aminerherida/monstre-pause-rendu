import bpy,os,math
from mathutils import Vector
HERE=os.path.dirname(os.path.abspath(__file__))
def img(p,data=False):
    i=bpy.data.images.load(p,check_existing=True)
    if data:i.colorspace_settings.name='Non-Color'
    return i
def mat_part(m,d,pre,part):
    nt=m.node_tree;nt.nodes.clear();N=nt.nodes;L=nt.links
    out=N.new('ShaderNodeOutputMaterial');b=N.new('ShaderNodeBsdfPrincipled');L.new(b.outputs[0],out.inputs[0])
    def T(n,data=False):
        t=N.new('ShaderNodeTexImage');t.image=img(f'{d}/{pre}_{n}.png',data);t.interpolation='Cubic';return t
    if part=='opacity':
        c=T('opacity_color');L.new(c.outputs[0],b.inputs['Base Color']);L.new(c.outputs[1],b.inputs['Alpha']);b.inputs['Roughness'].default_value=.42;b.inputs['Specular IOR Level'].default_value=.35;return
    c=T(part+'_color');n=T(part+'_normal',True);s=T(part+'_specular',True)
    nm=N.new('ShaderNodeNormalMap');nm.inputs['Strength'].default_value=.75 if part=='head' and pre[0]=='f' else 1;L.new(n.outputs[0],nm.inputs['Color'])
    co=N.new('ShaderNodeTexCoord');vo=N.new('ShaderNodeTexVoronoi');no=N.new('ShaderNodeTexNoise');bu=N.new('ShaderNodeBump')
    L.new(co.outputs['UV'],vo.inputs[0]);L.new(co.outputs['UV'],no.inputs[0])
    head=part=='head'
    vo.inputs['Scale'].default_value=420 if head else 700;no.inputs['Scale'].default_value=260 if head else 500;no.inputs['Detail'].default_value=6
    mx=N.new('ShaderNodeMath');mx.operation='ADD';L.new(vo.outputs['Distance'],mx.inputs[0]);L.new(no.outputs[0],mx.inputs[1]);L.new(mx.outputs[0],bu.inputs['Height'])
    bu.inputs['Strength'].default_value=.16 if head else .3;bu.inputs['Distance'].default_value=.0006 if head else .0012
    L.new(nm.outputs[0],bu.inputs['Normal']);L.new(bu.outputs[0],b.inputs['Normal'])
    L.new(c.outputs[0],b.inputs['Base Color'])
    r=N.new('ShaderNodeMapRange');L.new(s.outputs[0],r.inputs[0]);r.inputs[1].default_value=0;r.inputs[2].default_value=.6
    if head:
        r.inputs[3].default_value=.62;r.inputs[4].default_value=.34
        b.inputs['Subsurface Weight'].default_value=.22;b.inputs['Subsurface Radius'].default_value=(1,.35,.2) if pre[0]=='m' else (1,.42,.28);b.inputs['Subsurface Scale'].default_value=.006
        b.inputs['Specular IOR Level'].default_value=.45
    else:
        r.inputs[3].default_value=.92;r.inputs[4].default_value=.55;b.inputs['Sheen Weight'].default_value=.25;b.inputs['Sheen Roughness'].default_value=.4
    L.new(r.outputs[0],b.inputs['Roughness'])
def human(a):
    d=f'{HERE}/avatars/{a}';pre=[f for f in os.listdir(d) if f.endswith('_head_color.png')][0].split('_')[0]
    old=set(bpy.data.objects);bpy.ops.import_scene.fbx(filepath=f'{d}/{a}_facial.fbx');new=[o for o in bpy.data.objects if o not in old]
    arm=[o for o in new if o.type=='ARMATURE'][0];me=[o for o in new if o.type=='MESH'][0]
    arm.animation_data_clear()
    for m in me.data.materials:
        m.use_nodes=True;mat_part(m,d,pre,'opacity' if 'opacity' in m.name else 'head' if 'head' in m.name else 'body')
    me.data.shade_smooth() if hasattr(me.data,'shade_smooth') else None
    s=me.modifiers.new('sub','SUBSURF');s.levels=0;s.render_levels=1
    return arm,me
def area(loc,to,e,size,col):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.size=size;l.color=col;o=bpy.data.objects.new('a',l);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def cam(loc,to,lens,f=2.0):
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    c.lens=lens;c.sensor_fit='VERTICAL';c.sensor_height=36;c.dof.use_dof=True;c.dof.focus_distance=(Vector(to)-Vector(loc)).length;c.dof.aperture_fstop=f;bpy.context.scene.camera=o;return o
def setup(w,h,spp,world=(.01,.014,.03)):
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=spp;s.cycles.use_denoising=True;s.cycles.denoiser='OPENIMAGEDENOISE';s.cycles.use_adaptive_sampling=True;s.cycles.max_bounces=6;s.cycles.transparent_max_bounces=16
    s.render.resolution_x=w;s.render.resolution_y=h;s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
    W=bpy.data.worlds.new('w');s.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(*world,1);W.node_tree.nodes['Background'].inputs[1].default_value=1;return s
