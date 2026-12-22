import sys,os;HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
from gens import *
FPS=24
def ease(a,b,t,t0,t1):
    k=min(1,max(0,(t-t0)/(t1-t0)));k=k*k*k*(k*(6*k-15)+10);return a+(b-a)*k
def bruit(t,g=0): return math.sin(t*1.1+g)*.5+math.sin(t*2.3+g*2.1)*.3+math.sin(t*.53+g*.7)*.4
def cligne(t,g=0):
    for c in np.cumsum(np.random.default_rng(int(g)).uniform(2.2,4.2,12)):
        if abs(t-c)<.13:return 1-abs(t-c)/.13
    return 0
# levres : (debut,fin,visemes)
def levres(t,mots):
    o={}
    for a,b,vis in mots:
        n=len(vis);d=(b-a)/n
        for i,v in enumerate(vis):
            c=a+d*(i+.5);w=max(0,1-abs(t-c)/(d*.95));w=w*w*(3-2*w)
            for k,x in v.items():o[k]=o.get(k,0)+x*w
    return o
AA={'JawOpen':.42,'MouthLowerDownLeft':.25,'MouthLowerDownRight':.25};EE={'JawOpen':.16,'MouthStretchLeft':.25,'MouthStretchRight':.25};MM={'MouthClose':.12,'MouthPressLeft':.5,'MouthPressRight':.5};CH={'JawOpen':.1,'MouthFunnel':.5,'MouthPucker':.25};OO={'JawOpen':.24,'MouthPucker':.55,'MouthFunnel':.2};TT={'JawOpen':.08,'MouthUpperUpLeft':.15,'MouthUpperUpRight':.15};RR={'JawOpen':.22}
P2=14.1
JT=[(P2+7.2,P2+7.84,[CH,EE,TT,EE,MM])]
RE=[(P2+14.56,P2+15.05,[RR,EE,MM,EE,TT]),(P2+15.2,P2+16.24,[CH,EE,AA,TT,OO,RR,TT,RR,OO,AA])]
PLANS={ # debut, fin
 1:(0,4.3),2:(4.3,6.3),3:(6.3,10.3),4:(10.3,14.1),5:(14.1,17.6),6:(17.6,19.4),7:(19.4,23.1),8:(23.1,26.0),9:(26.0,31.2)}
def gltf(n,loc,rz=0,sc=1,q=.6,snow=True):
    old=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=f'{HERE}/ph/{n}/{n}.gltf');new=[o for o in bpy.data.objects if o not in old]
    e=bpy.data.objects.new(n,None);link(e)
    for o in new:
        if o.parent is None:o.parent=e
        if snow and o.type=='MESH':
            for m in o.data.materials:
                if m and not m.get('ng'):neige(m,q);m['ng']=1
    e.location=loc;e.rotation_euler=(0,0,rz);e.scale=(sc,)*3;return e
def surf(nom,tex,ech,teinte=(1,1,1),rug=None,bu=.004):
    m=bpy.data.materials.new(nom);m.use_nodes=True;nt=m.node_tree;N=nt.nodes;L=nt.links;b=N['Principled BSDF'];g=N.new('ShaderNodeNewGeometry');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(ech,)*3;L.new(g.outputs['Position'],mp.inputs[0])
    def T(k,d):
        t=N.new('ShaderNodeTexImage');t.image=img(f'{HERE}/ph/tex/{tex}_{k}.jpg',d);t.projection='BOX';t.projection_blend=.2;L.new(mp.outputs[0],t.inputs[0]);return t
    d=T('diff',False);x=N.new('ShaderNodeMix');x.data_type='RGBA';x.blend_type='MULTIPLY';x.inputs[0].default_value=1;L.new(d.outputs[0],x.inputs[6]);x.inputs[7].default_value=(*teinte,1);L.new(x.outputs[2],b.inputs['Base Color'])
    w=N.new('ShaderNodeRGBToBW');L.new(d.outputs[0],w.inputs[0]);bm=N.new('ShaderNodeBump');bm.inputs['Distance'].default_value=bu;L.new(w.outputs[0],bm.inputs['Height']);L.new(bm.outputs[0],b.inputs['Normal'])
    if rug is None:L.new(T('rough',True).outputs[0],b.inputs['Roughness'])
    else:b.inputs['Roughness'].default_value=rug
    return m
def boite(x0,x1,y0,y1,z0,z1,m,bev=.006):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2));o=bpy.context.object;o.scale=(x1-x0,y1-y0,z1-z0);bpy.ops.object.transform_apply(location=False,rotation=False);o.data.materials.append(m)
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=2
    return o
def uni(n,c,r=.6,met=0,em=0,tr=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=met;b.inputs['Transmission Weight'].default_value=tr
    if em:b.inputs['Emission Color'].default_value=(*c,1);b.inputs['Emission Strength'].default_value=em
    return m
def glace(n='glace'):
    m=uni(n,(.85,.94,1),.08,0,0,.9);m.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value=1.31;return m
def tas(nom,x0,x1,y0,y1,z,haut,m,pas=.03,seed=0,plat=False):
    """congere : nappe de neige bruitee dont les bords descendent"""
    from mathutils import noise
    nx=int((x1-x0)/pas)+2;ny=int((y1-y0)/pas)+2;V=[];F=[]
    for j in range(ny):
        for i in range(nx):
            x=x0+(x1-x0)*i/(nx-1);y=y0+(y1-y0)*j/(ny-1);h=noise.noise(Vector((x*1.6+seed,y*1.6,seed)))*.55+noise.noise(Vector((x*5+seed,y*5,1)))*.18+noise.noise(Vector((x*19,y*19,seed)))*.045+.55
            if not plat:
                u=2*i/(nx-1)-1;v=2*j/(ny-1)-1;h*=max(0,1-abs(u)**3.2)**.6*max(0,1-abs(v)**3.2)**.6;V.append((x+.03*noise.noise(Vector((y*6,seed,2))),y+.03*noise.noise(Vector((x*6,seed,5))),z+haut*h-.004))
            else:V.append((x,y,z+haut*h+.22*max(0,(y-.35))**2+.05*max(0,abs(x)-1.6)**2))
    for j in range(ny-1):
        for i in range(nx-1):a=j*nx+i;F.append((a,a+1,a+nx+1,a+nx))
    me=bpy.data.meshes.new(nom);me.from_pydata(V,[],F);me.materials.append(m);me.shade_smooth();return link(bpy.data.objects.new(nom,me))
def salon(chaud=0):
    mur=surf('mur','painted_plaster_wall',.7,(.42,.52,.56));sol=surf('sol','herringbone_parquet',.6,(.8,.75,.7));ng=surf('neige','snow_02',.9,(1,1,1),.6,.010);b=ng.node_tree.nodes['Principled BSDF'];ng.node_tree.links.remove(b.inputs['Base Color'].links[0]);b.inputs['Base Color'].default_value=(.84,.89,.96,1);b.inputs['Subsurface Weight'].default_value=.25;b.inputs['Subsurface Scale'].default_value=.02
    bl=uni('blanc',(.62,.64,.64),.45);neige(bl,.75);noir=uni('nuit',(.09,.125,.19),1,0,1.1)
    boite(-3.2,3.2,-5,1.2,-.1,-.02,sol,0);boite(-3.2,.95,.95,1.1,-.1,2.8,mur,0);boite(2.15,3.2,.95,1.1,-.1,2.8,mur,0);boite(.95,2.15,.95,1.1,-.1,.95,mur,0);boite(.95,2.15,.95,1.1,2.3,2.8,mur,0)
    boite(-3.0,-2.9,-5,1.2,-.1,2.8,mur,0);boite(3.1,3.2,-5,1.2,-.1,2.8,mur,0);boite(-3.2,3.2,-5,1.2,2.8,2.9,uni('plafond',(.5,.53,.56),.9),0)
    boite(-3.2,3.2,.925,.95,-.02,.13,bl);boite(-3.2,3.2,.92,.955,2.7,2.8,bl)
    # fenetre
    boite(.6,2.5,1.5,1.52,.5,2.7,noir,0)
    for a in((.93,1.0,.93,2.32),(2.1,2.17,.93,2.32),(.93,2.17,.93,1.0),(.93,2.17,2.25,2.32),(1.53,1.57,.95,2.3),(.95,2.15,1.6,1.63)):boite(a[0],a[1],.9,1.02,a[2],a[3],bl)
    boite(.86,2.24,.82,1.0,.9,.94,bl)
    vit=bpy.data.materials.new('givre');vit.use_nodes=True;nt=vit.node_tree;N=nt.nodes;L=nt.links;b=N['Principled BSDF'];b.inputs['Base Color'].default_value=(.62,.76,.95,1);b.inputs['Roughness'].default_value=.4
    g=N.new('ShaderNodeNewGeometry');v=N.new('ShaderNodeTexVoronoi');v.feature='DISTANCE_TO_EDGE';v.inputs['Scale'].default_value=6;no=N.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=4;no.inputs['Detail'].default_value=9;L.new(g.outputs['Position'],no.inputs[0]);L.new(no.outputs[1],v.inputs[0]);mm=N.new('ShaderNodeMath');mm.operation='MULTIPLY_ADD';mm.inputs[1].default_value=-6;mm.inputs[2].default_value=.95;mm.use_clamp=True;L.new(v.outputs[0],mm.inputs[0]);mm2=N.new('ShaderNodeMath');mm2.operation='MULTIPLY';L.new(mm.outputs[0],mm2.inputs[0]);L.new(no.outputs[0],mm2.inputs[1]);L.new(mm2.outputs[0],b.inputs['Alpha']);boite(.98,2.12,.975,.98,.97,2.28,vit,0)
    tas('n_sol',-3,3.1,-5,.95,-.05,.10,ng,.045,3,True);tas('n_appui',.88,2.22,.80,.96,.94,.09,ng,.02,7)
    # meubles
    gltf('sofa_02',(0,.32,0),0,1.13,.62);gltf('modern_coffee_table_01',(.0,-1.02,0),math.pi/2,.92,.75);tas('n_table',-.52,.52,-1.27,-.78,.355,.075,ng,.022,11)
    gltf('side_table_01',(1.42,.42,0),0,1,.8);gltf('wooden_bookshelf_worn',(-2.1,.66,0),0,.98,.7);tas('n_bib',-2.75,-1.45,.42,.92,2.01,.12,ng,.03,5);gltf('potted_plant_02',(2.45,.35,0),1,1.15,.85)
    gltf('hanging_picture_frame_01',(-.55,.945,1.72),0,.95,.6);gltf('hanging_picture_frame_02',(.12,.945,1.78),0,.85,.6)
    R=random.Random(5)
    for et in(.42,.80,1.18,1.56):   # livres
        x=-2.66
        while x<-1.6:
            w=R.uniform(.02,.05);h=R.uniform(.19,.27)
            if R.random()<.82:
                m=uni('liv',R.choice([(.25,.05,.04),(.05,.09,.16),(.32,.25,.15),(.06,.12,.08),(.42,.38,.32),(.12,.05,.09)]),.7);neige(m,.8);boite(x,x+w,.50,.68,et,et+h,m,.003)
            x+=w+.002
    # lampe : pied + abat-jour
    lai=uni('laiton',(.5,.33,.13),.3,1);bpy.ops.mesh.primitive_cylinder_add(radius=.012,depth=.3,location=(1.42,.42,.70));bpy.context.object.data.materials.append(lai);bpy.ops.mesh.primitive_cylinder_add(radius=.075,depth=.02,location=(1.42,.42,.56));bpy.context.object.data.materials.append(lai)
    aj=bpy.data.materials.new('abat');aj.use_nodes=True;b=aj.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(.85,.62,.36,1);b.inputs['Transmission Weight'].default_value=0;b.inputs['Emission Color'].default_value=(1,.55,.2,1);b.inputs['Emission Strength'].default_value=1.6
    bpy.ops.mesh.primitive_cone_add(vertices=64,radius1=.17,radius2=.12,depth=.22,end_fill_type='NOTHING',location=(1.42,.42,.93));o=bpy.context.object;o.data.materials.append(aj);o.data.shade_smooth()
    l=bpy.data.lights.new('lampe','POINT');l.energy=26+40*chaud;l.color=(1,.6,.28);l.shadow_soft_size=.05;o=link(bpy.data.objects.new('lampe',l));o.location=(1.42,.42,.93)
    gl=glace()
    for i in range(46):  # stalactites sous le plafond et la fenetre
        x,y,z,h=(R.uniform(-2.8,2.9),R.uniform(.3,.9),2.8,R.uniform(.05,.34)) if i<30 else (R.uniform(.9,2.2),.83,.90,R.uniform(.03,.13))
        bpy.ops.mesh.primitive_cone_add(vertices=14,radius1=0,radius2=R.uniform(.008,.02),depth=h,location=(x,y,z-h/2));o=bpy.context.object;o.data.materials.append(gl);o.data.shade_smooth()
    photo()
    # lumieres
    area((1.55,.8,1.7),(0,-1.2,.6),34,1.1,(.42,.62,1));area((-1.9,-3.0,2.6),(0,.2,.9),75,1.8,(.58,.74,1));area((2.6,-1.6,1.7),(0,.1,1),32+45*chaud,.9,(1,.66,.38))
    return ng
def photo():
    p=HERE+'/essais/photo_couple.png'
    if not os.path.exists(p):return
    for x,z,w,h in((-.55,1.72,.44,.66),(.12,1.755,.60,.36)):
        m=bpy.data.materials.new('ph');m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];t=nt.nodes.new('ShaderNodeTexImage');t.image=img(p.replace('photo_couple','photo_c2' if w<.5 else 'photo_large'));nt.links.new(t.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.35
        bpy.ops.mesh.primitive_plane_add(size=1,location=(x,.898,z),rotation=(math.pi/2,0,0));o=bpy.context.object;o.scale=(w,h,1);o.data.materials.append(m)
def flocons(seed,t0,t1,dens=1,zone=(-2.4,2.4,-3.4,.7),v=.55,taille=.0045):
    R=random.Random(seed);m=uni('flocon',(.93,.96,1),.5,0,.12);H=2.8+v*1.5*(t1-t0+1)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=1);b=bpy.context.object;bv=[tuple(x.co) for x in b.data.vertices];bf=[tuple(p.vertices) for p in b.data.polygons];bpy.data.objects.remove(b)
    for c in range(5):
        V=[];F=[]
        for i in range(int(230*dens*H/2.8/5*5/2)):
            x,y,z=R.uniform(zone[0],zone[1]),R.uniform(zone[2],zone[3]),R.uniform(0,H);r=taille*R.uniform(.45,1.25);k=len(V);V+=[(x+p[0]*r,y+p[1]*r*R.uniform(.6,1),z+p[2]*r*.8) for p in bv];F+=[tuple(a+k for a in f) for f in bf]
        me=bpy.data.meshes.new('fl');me.from_pydata(V,[],F);me.materials.append(m);o=link(bpy.data.objects.new('fl',me));vv=v*(.7+.17*c)
        f0,f1=int(t0*FPS)-2,int(t1*FPS)+3
        for f in range(f0,f1+1,3):
            t=(f/FPS)-t0;o.location=(.07*math.sin(t*1.3+c*1.7)+.02*c*t,.05*math.sin(t*.9+c*2.6),-vv*t);o.keyframe_insert('location',frame=f)
def telephone(m4,allume=True):
    c=uni('coque',(.01,.01,.012),.25);e=uni('ecran',(.45,.65,1),.2,0,3.2 if allume else 0);a=boite(-.037,.037,-.077,.077,-.004,.004,c,.0035);b=boite(-.033,.033,-.072,.072,.0042,.0046,e,0);b.parent=a;a.matrix_world=m4;return a
