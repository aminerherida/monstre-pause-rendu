import bpy,os,math,random
import numpy as np
from mathutils import Vector,Matrix,Quaternion
from mathutils.bvhtree import BVHTree
from lib import *
def link(o): bpy.context.collection.objects.link(o);return o
def charge_anim(f):
    old=set(bpy.data.objects);bpy.ops.import_scene.fbx(filepath=f'{HERE}/anims/{f}.fbx');new=[o for o in bpy.data.objects if o not in old]
    a=[o for o in new if o.type=='ARMATURE'][0]
    for o in new:o.hide_render=True
    return a
def tissu(nom,tex,coul,ech=6,bump=.004,cotes=0,poil=.6):
    m=bpy.data.materials.new(nom);m.use_nodes=True;nt=m.node_tree;N=nt.nodes;L=nt.links;b=N['Principled BSDF']
    co=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(ech,)*3;L.new(co.outputs['UV'],mp.inputs[0])
    def T(k,d):
        t=N.new('ShaderNodeTexImage');t.image=img(f'{HERE}/ph/tex/{tex}_{k}.jpg',d);L.new(mp.outputs[0],t.inputs[0]);return t
    d=T('diff',False);bw=N.new('ShaderNodeRGBToBW');L.new(d.outputs[0],bw.inputs[0])
    mr=N.new('ShaderNodeMapRange');L.new(bw.outputs[0],mr.inputs[0]);mr.inputs[1].default_value=.05;mr.inputs[2].default_value=.6;mr.inputs[3].default_value=.45;mr.inputs[4].default_value=1.35
    mx=N.new('ShaderNodeVectorMath');mx.operation='SCALE';mx.inputs[0].default_value=coul;L.new(mr.outputs[0],mx.inputs['Scale']);L.new(mx.outputs[0],b.inputs['Base Color'])
    bu=N.new('ShaderNodeBump');bu.inputs['Distance'].default_value=bump;bu.inputs['Strength'].default_value=.9;h=bw.outputs[0]
    if cotes:
        s=N.new('ShaderNodeSeparateXYZ');L.new(co.outputs['UV'],s.inputs[0]);mu=N.new('ShaderNodeMath');mu.operation='MULTIPLY';mu.inputs[1].default_value=cotes*2*math.pi;L.new(s.outputs[0],mu.inputs[0]);si=N.new('ShaderNodeMath');si.operation='SINE';L.new(mu.outputs[0],si.inputs[0]);ad=N.new('ShaderNodeMath');ad.operation='MULTIPLY_ADD';ad.inputs[1].default_value=.7;L.new(si.outputs[0],ad.inputs[0]);L.new(bw.outputs[0],ad.inputs[2]);h=ad.outputs[0]
    L.new(h,bu.inputs['Height']);L.new(bu.outputs[0],b.inputs['Normal']);b.inputs['Roughness'].default_value=.95;b.inputs['Sheen Weight'].default_value=poil;b.inputs['Sheen Roughness'].default_value=.45;b.inputs['Sheen Tint'].default_value=(*[min(1,c*1.6+.1) for c in coul],1);b.inputs['Specular IOR Level'].default_value=.15
    neige(m,.35);return m
def neige(m,q=.6,seuil=.55):
    """saupoudre de neige ce qui regarde vers le haut"""
    nt=m.node_tree;N=nt.nodes;L=nt.links;out=[n for n in N if n.type=='OUTPUT_MATERIAL'][0]
    if not out.inputs[0].links:return
    src=out.inputs[0].links[0].from_socket;g=N.new('ShaderNodeNewGeometry');s=N.new('ShaderNodeSeparateXYZ');L.new(g.outputs['Normal'],s.inputs[0])
    no=N.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=38;no.inputs['Detail'].default_value=8;no.inputs['Roughness'].default_value=.7;L.new(g.outputs['Position'],no.inputs[0])
    a=N.new('ShaderNodeMath');a.operation='MULTIPLY_ADD';a.inputs[1].default_value=1.5;L.new(no.outputs[0],a.inputs[0]);L.new(s.outputs[2],a.inputs[2])
    r=N.new('ShaderNodeMapRange');L.new(a.outputs[0],r.inputs[0]);k=seuil+1.35-q;r.inputs[1].default_value=k;r.inputs[2].default_value=k+.12
    w=N.new('ShaderNodeBsdfPrincipled');w.inputs['Base Color'].default_value=(.86,.9,.96,1);w.inputs['Roughness'].default_value=.6;w.inputs['Subsurface Weight'].default_value=.3;w.inputs['Subsurface Scale'].default_value=.01
    x=N.new('ShaderNodeMixShader');L.new(r.outputs[0],x.inputs[0]);L.new(src,x.inputs[1]);L.new(w.outputs[0],x.inputs[2]);L.new(x.outputs[0],out.inputs[0])
def poils(nom,brins,r,coul,mel):
    n=len(brins);k=brins.shape[1];h=bpy.data.hair_curves.new(nom);h.add_curves([k]*n);h.attributes['position'].data.foreach_set('vector',brins.reshape(-1).astype(np.float32))
    ra=h.attributes.get('radius') or h.attributes.new('radius','FLOAT','POINT');t=np.linspace(1,.25,k);ra.data.foreach_set('value',np.tile(t*r,n).astype(np.float32))
    m=bpy.data.materials.new(nom);m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();b=nt.nodes.new('ShaderNodeBsdfHairPrincipled');o=nt.nodes.new('ShaderNodeOutputMaterial');nt.links.new(b.outputs[0],o.inputs[0])
    b.parametrization='MELANIN';b.inputs['Melanin'].default_value=mel;b.inputs['Melanin Redness'].default_value=coul;b.inputs['Roughness'].default_value=.32;b.inputs['Radial Roughness'].default_value=.4;b.inputs['Random Color'].default_value=.25
    i=nt.nodes.new('ShaderNodeHairInfo');nt.links.new(i.outputs['Random'],b.inputs['Random']);h.materials.append(m);return link(bpy.data.objects.new(nom,h))
def maille(nom,V,F,uv,m):
    me=bpy.data.meshes.new(nom);me.from_pydata([tuple(v) for v in V],[],F);u=me.uv_layers.new()
    for l in me.loops:u.data[l.index].uv=uv[l.vertex_index]
    me.materials.append(m);me.shade_smooth();return link(bpy.data.objects.new(nom,me))
def grille(P,uv,nom,m,ferme=True):
    a,b=P.shape[:2];F=[]
    for i in range(a-1):
        for j in range(b-(0 if ferme else 1)):F.append((i*b+j,i*b+(j+1)%b,(i+1)*b+(j+1)%b,(i+1)*b+j))
    return maille(nom,P.reshape(-1,3),F,uv.reshape(-1,2),m)
class Os:
    def __init__(s,m):s.matrix=m;s.head=m.translation.copy()
class Photo:
    def __init__(s,W,d):s.matrix_world=W;s.pose=s;s.bones={k:Os(m) for k,m in d.items()}
def photos(f,images):
    """lit les poses de vrais mouvements aux images voulues puis jette l'armature"""
    import time;a=charge_anim(f);W=a.matrix_world.copy();n=a.animation_data.action.frame_range[1];o=[]
    P=lambda k:(bpy.context.scene.frame_set(int(k)),a.matrix_world@a.pose.bones['Bip01 Pelvis'].head)[1]
    dv=P(n)-P(1);dv.z=0;print('cycle',n,tuple(dv))
    for i in images:
        k=i%(n-1)+1;bpy.context.scene.frame_set(int(k),subframe=k%1);o.append(Photo(a.matrix_world.copy(),{b.name:b.matrix.copy() for b in a.pose.bones}));o[-1].dec=dv*(i//(n-1))
    for x in [x for x in bpy.data.objects if x.name.startswith(('Bip01','Motion'))]:bpy.data.objects.remove(x)
    return o
class Perso:
    def __init__(s,avatar,femme,x,y,cap,dz=0):
        s.arm,s.me=human(avatar);s.femme=femme;s.x,s.y,s.cap,s.dz=x,y,cap,dz;s.extra=[]
        bpy.context.view_layer.update();me=s.me.data;W=s.me.matrix_world
        V=np.array([W@v.co for v in me.vertices]);s.V=V
        B=lambda n:(s.arm.matrix_world@s.arm.data.bones['Bip01 '+n].matrix_local).translation;print('os',{k:[round(x,3) for x in B(k)] for k in('Neck','Head','LEye','Spine2','L Clavicle')},'pose',[round(x,3) for x in s.arm.matrix_world@s.arm.pose.bones['Bip01 Neck'].head])
        s.eye=(B('LEye')+B('REye'))/2;s.head=B('Head');s.neck=B('Neck');s.B=B
        uv=me.uv_layers[0].data;mats=[m.name for m in me.materials]
        hi=[i for i,n in enumerate(mats) if 'head' in n][0]
        im=[n.image for n in me.materials[hi].node_tree.nodes if n.type=='TEX_IMAGE' and '_color' in n.image.filepath][0];iw,ih=im.size;px=np.empty(iw*ih*4,np.float32);im.pixels.foreach_get(px);px=px.reshape(ih,iw,4)
        me.calc_loop_triangles();T=[t for t in me.loop_triangles if me.polygons[t.polygon_index].material_index==hi]
        A=np.array([[V[i] for i in t.vertices] for t in T]);U=np.array([[uv[l].uv[:] for l in t.loops] for t in T])
        nr=np.cross(A[:,1]-A[:,0],A[:,2]-A[:,0]);ar=np.linalg.norm(nr,axis=1);nr/=ar[:,None]+1e-12
        s.bvh=BVHTree.FromPolygons([tuple(p) for p in A.reshape(-1,3)],[(3*i,3*i+1,3*i+2) for i in range(len(A))])
        s.c=Vector((s.eye.x,s.eye.y+.085,s.eye.z+.02))
        R=np.random.default_rng(4)
        def tirage(n):
            k=R.choice(len(A),n,p=ar/ar.sum());u,v=R.random(n),R.random(n);f=u+v>1;u[f],v[f]=1-u[f],1-v[f];w=np.stack([1-u-v,u,v],1)
            p=(A[k]*w[:,:,None]).sum(1);q=(U[k]*w[:,:,None]).sum(1);c=px[np.clip((q[:,1]%1*ih).astype(int),0,ih-1),np.clip((q[:,0]%1*iw).astype(int),0,iw-1),:3];return p,nr[k],c.mean(1)
        s.cheveux(tirage,R);s.cartes(mats);s.habits();s.accessoires(R)
        s.rest={b.name:b.matrix_local.copy() for b in s.arm.data.bones};s.hr=s.arm.matrix_world@s.rest['Bip01 Head'];s.nr=s.arm.matrix_world@s.rest['Bip01 Spine2']
        s.rel=[(o,(s.hr if t is True else s.nr).inverted()@o.matrix_world) for o,t in s.extra]
        s.arm.matrix_world.copy()
    def cartes(s,mats):
        import bmesh
        oi=[i for i,n in enumerate(mats) if 'opacity' in n]
        if not oi:return
        b=bmesh.new();b.from_mesh(s.me.data);W=s.me.matrix_world;e=np.array(s.eye);d=[]
        for f in b.faces:
            if f.material_index==oi[0]:
                p=np.array(W@f.calc_center_median())
                if abs(p[2]-e[2])>.022 or p[1]>e[1]+.03:d.append(f)
        bmesh.ops.delete(b,geom=d,context='FACES');b.to_mesh(s.me.data);b.free()
    def cheveux(s,tir,R):
        e=np.array(s.eye);c=np.array(s.c)
        if not s.femme:
            p,n,l=tir(150000);d=p-e;lim=.051+.004*np.sin(d[:,0]*70+1);ok=((d[:,2]>lim)&(d[:,1]>-.03)&((l<.45)|(d[:,1]>.02)|(d[:,2]>.06)))|((d[:,1]>.085)&(d[:,2]>-.045))|((abs(d[:,0])>.05)&(d[:,1]>.045)&(d[:,2]>.012));ok&=~((abs(d[:,0])>.074)&(d[:,2]<.022))
            p,n,d=p[ok][:60000],n[ok][:60000],d[ok][:60000];print('racines',ok.sum())
            h=np.clip((d[:,2]-.02)/.09,0,1)[:,None];L=(.009+.016*h)*R.uniform(.75,1.1,(len(p),1))
            fl=np.stack([.35*np.ones(len(p)),-.55+.9*np.clip((d[:,1]+.02)/.1,0,1),.25-np.where(d[:,1]<.03,.05,1.0)*(1-h[:,0])],1);tou=np.sin(p*[260,230,240]+R.uniform(0,.8,(len(p),1)));P=[p-n*.001];di=n*.7+fl*.5
            for k in range(1,7):
                di=n*(.62-.09*k)+fl*(.4+.17*k)+tou*.22+R.normal(0,.05,p.shape);di/=np.linalg.norm(di,axis=1)[:,None];P.append(P[-1]+di*L/6)
            s.extra.append((poils('chev_h',np.stack(P,1),.00005,.3,.96),True))
        else:
            n=26000;a=R.uniform(-2.35,2.35,n);m=R.integers(0,190,n);am=np.linspace(-2.3,2.3,190)[m]+0;a=am+R.normal(0,.03,n)
            P=[];z0=R.uniform(.03,.075,n);w=[]
            for a1,z in zip(a,z0):
                dr=Vector((math.sin(a1),math.cos(a1),0));h=s.bvh.ray_cast(s.c+Vector((0,0,z-.03))+dr*.4,-dr,.5);w.append(h[0] if h[0] else s.c+dr*.08)
            p=np.array(w);dr=np.stack([np.sin(a),np.cos(a),0*a],1);ph=np.sin(m*12.9898)*43758.5%6.28;L=.225+.03*np.sin(m*3.1)+R.uniform(-.02,.02,n);q=p+dr*R.uniform(.001,.016,n)[:,None];P=[q]
            for k in range(1,22):
                t=k/21;av=np.where(np.abs(a)<1.9,-.22,0)*t;o=dr*(.10*math.sin(t*2.4)-.02)[...,None] if False else dr*(.16*(1-t)*t+.0)
                di=np.stack([o[:,0]+np.sign(np.sin(a))*.10*t+.10*np.sin(t*9+ph),o[:,1]+av+.10*np.cos(t*8+ph*1.7),-np.ones(n)],1);di/=np.linalg.norm(di,axis=1)[:,None];nx=P[-1]+di*(L/21)[:,None]
                ce=p*0+np.array(s.c);cl=(p+dr*.012)*np.array([1,1,0])+nx*np.array([0,0,1]);nx=nx+(cl-nx)*np.array([1,1,0])*.02+R.normal(0,.0006,nx.shape);P.append(nx)
            s.long=np.stack(P,1)
    def habits(s):
        import bmesh
        me=s.me;g={v.index:v.name for v in me.vertex_groups};bi=[i for i,m in enumerate(me.data.materials) if 'body' in m.name][0]
        cou=lambda n:any(k in n for k in('Spine','Clavicle','UpperArm','Forearm','Pelvis'))
        pw=np.zeros(len(me.data.vertices))
        for v in me.data.vertices: pw[v.index]=sum(x.weight for x in v.groups if cou(g[x.group]))
        sel={p.index for p in me.data.polygons if p.material_index==bi and all(pw[i]>.45 for i in p.vertices)}
        o=me.copy();o.data=me.data.copy();link(o);o.name='pull';o.shape_key_clear()
        for ob,garde in((o,True),(me,False)):
            b=bmesh.new();b.from_mesh(ob.data);b.faces.ensure_lookup_table();bmesh.ops.delete(b,geom=[f for f in b.faces if (f.index in sel)!=garde],context='FACES')
            if garde:bmesh.ops.remove_doubles(b,verts=b.verts,dist=.0004/abs(ob.matrix_world.to_scale()[0]))
            b.to_mesh(ob.data);b.free()
        o.data.materials.clear();c=(.045,.07,.13) if not s.femme else (.42,.27,.15)
        o.data.materials.append(tissu('laine'+str(s.femme),'curly_teddy_natural' if s.femme else 'wool_boucle',c,6 if s.femme else 11,.006 if s.femme else .003));
        for p in o.data.polygons:p.material_index=0
        for m in list(o.modifiers):
            if m.type=='SUBSURF':o.modifiers.remove(m)
        a=o.modifiers.new('l','SMOOTH');a.factor=.5;a.iterations=6;a=o.modifiers.new('s','SUBSURF');a.levels=0;a.render_levels=2
        a=o.modifiers.new('d','DISPLACE');a.strength=.034 if s.femme else .028;a.mid_level=0
        t=bpy.data.textures.new('pli'+str(s.femme),'CLOUDS');t.noise_scale=.085;t.noise_depth=2;a=o.modifiers.new('p','DISPLACE');a.texture=t;a.texture_coords='LOCAL';a.strength=.022;a.mid_level=.5
        a=o.modifiers.new('e','SOLIDIFY');a.thickness=.006;s.pull=o
    def accessoires(s,R):
        # echarpe
        e=s.eye;n=s.neck;bas=n.z+.0;K=150;J=40;ax=Vector((n.x,n.y+.0,0));P=np.zeros((K+1,J,3));uv=np.zeros((K+1,J,2))
        mb=BVHTree.FromPolygons([tuple(v) for v in s.V],[tuple(p.vertices) for p in s.me.data.polygons])
        for i in range(K+1):
            t=i/K;a=t*2*math.pi*2.15+.4;dr=Vector((math.sin(a),math.cos(a),0));z=n.z-.012+.036*t+.008*math.sin(a*1.3+1)-.030*max(0,-math.cos(a))
            h=mb.ray_cast(Vector((ax.x,ax.y,z))+dr*.35,-dr,.4);r=min((Vector((ax.x,ax.y,z))-h[0]).length if h[0] else .07,.115);r+=.030+.006*math.sin(a*3)
            for j in range(J):
                b=j/J*2*math.pi;q=.030+.004*math.sin(3*b+a*2)+.003*math.sin(5*b-a*5);P[i,j]=Vector((ax.x,ax.y,z))+dr*(r+math.cos(b)*q*.85)+Vector((0,0,math.sin(b)*q*1.15));uv[i,j]=(j/J*1.0,t*9)
        ec=grille(P,uv,'echarpe',tissu('ech'+str(s.femme),'knitted_fleece',(.70,.62,.50) if s.femme else (.22,.05,.045),2.2,.006,14 if s.femme else 9));m=ec.modifiers.new('s','SUBSURF');m.render_levels=1;s.extra.append((ec,'c'))
        if s.femme:
            A=140;H=46;P=np.zeros((H,A,3));uv=np.zeros((H,A,2));c=s.c
            for i in range(H):
                t=i/(H-1)
                for j in range(A):
                    a=j/A*2*math.pi;el=-.02+t*1.57+(.27*max(0,-math.cos(a))+.0)*(1-t)-.12*max(0,math.cos(a))*(1-t)
                    dr=Vector((math.sin(a)*math.cos(el),math.cos(a)*math.cos(el),math.sin(el)));h=s.bvh.ray_cast(c+dr*.4,-dr,.42);r=(c-h[0]).length if h[0] else .1
                    r=max(r,.088)+.013+.016*math.sin(t*math.pi*.9)+.026*t**3+(.013*max(0,1-abs(t-.12)/.12)**.5 if t<.24 else 0)+.0014*math.cos(a*46)
                    P[i,j]=c+dr*r+Vector((0,.012*t*t,0));uv[i,j]=(j/A*4,t*1.6)
            bo=grille(P,uv,'bonnet',tissu('bon','knitted_fleece',(.36,.055,.05),2,.004,0));m=bo.modifiers.new('s','SUBSURF');m.render_levels=1;s.extra.append((bo,True))
            # cheveux longs pousses hors de l'echarpe et des epaules
            VV=P;dg=bpy.context.evaluated_depsgraph_get();col=BVHTree.FromPolygons([tuple(v) for v in s.V],[tuple(p.vertices) for p in s.me.data.polygons]);L=s.long;ex=ec.data;eb=BVHTree.FromPolygons([tuple(v.co) for v in ex.vertices],[tuple(p.vertices) for p in ex.polygons])
            pu=BVHTree.FromPolygons([tuple(v) for v in s.V],[tuple(p.vertices) for p in s.me.data.polygons])
            c0=np.array([s.neck.x,s.neck.y,0])
            al=np.random.default_rng(1).random(len(L))
            for k in range(3,L.shape[1]):
                z=L[:,k,2];d=L[:,k]-c0;d[:,2]=0;r=np.linalg.norm(d,axis=1);u=d/r[:,None];t=np.clip((s.neck.z+.13-z)/.13,0,1);t=t*t*(3-2*t);rm=.085+.045*t+.014*al;rr=np.maximum(r,rm);L[:,k,:2]=(c0+u*rr[:,None])[:,:2]
            s.extra.append((poils('chev_f',L,.00008,.6,.62),True))
    def pose(s,anims,f,tete=(0,0,0),bras=None,regard=(0,0)):
        """anims: armature source ; tete=(lacet,tangage,roulis) ; bras=(armature,'R',poids)"""
        A=anims;M={}
        AW=A.matrix_world.to_quaternion();SW=s.arm.matrix_world.to_quaternion();cap=Quaternion((0,0,1),s.cap)
        desire={}
        for b in s.arm.data.bones:
            n=b.name;r=s.rest[n]
            if n in A.pose.bones:
                q=cap@(AW@A.pose.bones[n].matrix.to_quaternion())
                if bras and n.startswith('Bip01 '+bras[1]) and any(k in n for k in('UpperArm','Forearm','Hand','Finger')):q=q.slerp(cap@(AW@bras[0].pose.bones[n].matrix.to_quaternion()),bras[2])
            else:q=SW@r.to_quaternion()
            desire[n]=q
        Z=Vector((0,0,1))
        for n,k in(('Bip01 Neck',.4),('Bip01 Head',1)):
            av=cap@Vector((1,0,0));R_=Quaternion(Z,tete[0]*k)@Quaternion(av,tete[1]*k)@Quaternion(cap@Vector((0,1,0)),tete[2]*k);desire[n]=R_@desire[n]
        face=[b.name for b in s.arm.data.bones if b.parent and b.parent.name=='Bip01 Head']
        Wi=s.arm.matrix_world.inverted();Wq=SW;sca=s.arm.matrix_world.to_scale()[0]
        def rec(b,pm):
            n=b.name;r=s.rest[n]
            loc=r if b.parent is None else s.rest[b.parent.name].inverted()@r
            base=pm@loc if b.parent else r
            if n in face:
                m=base
                if n in('Bip01 LEye','Bip01 REye'):
                    Q=Wq.inverted()@(Quaternion((0,0,1),regard[0])@Quaternion(cap@Vector((1,0,0)),regard[1]))@Wq;m=Matrix.Translation(base.translation)@Q.to_matrix().to_4x4()@Matrix.Translation(-base.translation)@base
            else:
                m=(SW.inverted()@desire[n]).to_matrix().to_4x4()
                if b.parent is None:
                    p=A.matrix_world@A.pose.bones[n].head+A.dec;p=cap@Vector((p.x,p.y,0))+Vector((s.x,s.y,p.z+s.dz));m.translation=Wi@p
                else:m.translation=base.translation
            M[n]=m;s.arm.pose.bones[n].matrix_basis=base.inverted()@m
            for c in b.children:rec(c,m)
        rec(s.arm.data.bones['Bip01 Pelvis'],Matrix())
        W=s.arm.matrix_world
        for (o,rel),(_,t) in zip(s.rel,s.extra):
            o.matrix_world=(W@M['Bip01 Head' if t is True else 'Bip01 Spine2'])@rel
        s.M={k:W@m for k,m in M.items()}
        e=(s.M['Bip01 LEye'].translation+s.M['Bip01 REye'].translation)/2;return e
    def visage(s,**k):
        kb=s.me.data.shape_keys.key_blocks
        if not hasattr(s,'nk'):
            s.nk={}
            for x in kb:
                if x.name.startswith('AK_') or x.name in('HB_07_MouthSmile','AU_06_CheekRaiser','AU_15_LipCornerDepressor'):s.nk[x.name.split('_',2)[-1]]=x.name;x.slider_max=2
        for x in kb[1:]:x.value=0
        for n,v in k.items():kb[s.nk[n]].value=v
