import sys,os,time;T0=time.time();HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
from film import *
from film import P2
a=sys.argv[sys.argv.index('--')+1:];plan=int(a[0]);frames=[float(x) for x in a[1].split(',')] if ':' not in a[1] else None;W=int(a[2]);SPP=int(a[3])
t0,t1=PLANS[plan]
if frames is None:
    i,n,pas=map(int,a[1].split(':'));F=list(range(i,n,pas))
else:F=[round((t0+(t1-t0)*x)*FPS) for x in frames]
bpy.ops.wm.read_factory_settings(use_empty=True);S=setup(W,W*16//9,SPP,(.006,.01,.022));S.render.fps=FPS;S.render.use_motion_blur=True;S.render.motion_blur_shutter=.45;S.render.use_persistent_data=True;S.view_settings.exposure=.9
os.makedirs(HERE+'/img',exist_ok=True)
gens=plan!=8 and plan!=3
print('t0',time.time()-T0);ng=salon(1 if plan==9 else 0)
if gens:
    print('salon',time.time()-T0);AF=dict(zip(F,photos('f_sit_chair_idle_neutral_01',[40+f/FPS*30 for f in F])));AM=dict(zip(F,photos('m_walk_slow_01' if plan==2 else 'm_sit_chair_idle_neutral_01',[8+(f/FPS-t0)*30 if plan==2 else 60+f/FPS*30 for f in F])));print('anims',time.time()-T0)
    H=Perso('Male_Adult_08',False,-.47,.10,.10,-.085);C=Perso('Female_Adult_09',True,.47,.10,-.10,-.10)
    tas('n_coussin',-.17,.2,-.02,.5,.40,.14,ng,.02,9)
    if plan==2:
        pp=[AM[f].pose.bones['Bip01 Pelvis'].head for f in F];print('marche',[tuple(round(v,2) for v in AM[F[0]].matrix_world@p) for p in (pp[0],pp[-1])])
        H.x,H.y,H.cap,H.dz=-1.0,-1.72,math.pi/2,.03
        sac=uni('sac',(.006,.006,.008),.28);bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=48,radius=1);bag=bpy.context.object;bag.data.materials.append(sac);bag.data.shade_smooth()
        from mathutils import noise
        for v in bag.data.vertices:
            an=math.atan2(v.co.y,v.co.x);z=v.co.z;rr=(max(0,1-z*z)**.42)*(1 if z<.2 else 1-.88*((z-.2)/.8)**1.1);p=Vector((math.cos(an)*.17*rr,math.sin(an)*.14*rr,-.30+z*.26));n=noise.noise(p*9)*.022+abs(noise.noise(p*21))*.018+.006*math.sin(an*11)*max(0,z);v.co=p+Vector((math.cos(an),math.sin(an),0))*n
    # telephones
    tel=[]
    if plan in(1,2,4,6):
        for pe in((H,C) if plan!=2 else (C,)):
            te=telephone(Matrix());l=bpy.data.lights.new('te','POINT');l.color=(.5,.72,1);l.energy=.55;l.shadow_soft_size=.05;lo=link(bpy.data.objects.new('te',l));tel.append((pe,te,lo))
cible={}
if plan==3:
    # thermometre mural givre
    x,y,z=-1.05,.945,1.5;boite(x-.06,x+.067,y-.02,y,z-.21,z+.21,uni('bois',(.16,.08,.04),.5),.008);boite(x-.045,x+.052,y-.024,y-.02,z-.19,z+.19,uni('email',(.72,.72,.68),.35),.002)
    n=uni('encre',(.02,.02,.03),.6)
    for g in range(-10,31):
        zz=z-.13+(g+10)*.0072;L=.018 if g%10==0 else .011 if g%5==0 else .006;boite(x+.007,x+.007+L,y-.0250,y-.0242,zz-.0004,zz+.0004,n,0)
        if g%10==0:
            cu=bpy.data.curves.new('t','FONT');cu.body=str(g);cu.size=.016;cu.align_x='LEFT';cu.align_y='CENTER';cu.materials.append(n);o=link(bpy.data.objects.new('t',cu));o.location=(x+.027,y-.0252,zz);o.rotation_euler=(math.pi/2,0,0)
    ro=uni('alcool',(.75,.01,.01),.25,0,.25);bpy.ops.mesh.primitive_uv_sphere_add(radius=.0085,location=(x,y-.028,z-.148));bpy.context.object.data.materials.append(ro);bpy.context.object.data.shade_smooth()
    bpy.ops.mesh.primitive_cylinder_add(radius=.0024,depth=1,location=(x,y-.028,z));col=bpy.context.object;col.data.materials.append(ro)
    vt=glace('verre');bpy.ops.mesh.primitive_cylinder_add(radius=.0046,depth=.31,location=(x,y-.028,z+.012));bpy.context.object.data.materials.append(vt)
    tas('n_th',x-.066,x+.066,y-.035,y+.002,z+.207,.05,ng,.006,4);area((x+.5,y-.7,z+.35),(x,y,z),3.2,.35,(1,.72,.45));area((x-.6,y-.6,z+.2),(x,y,z),2.4,.5,(.5,.7,1))
if plan==8:
    gl=glace('g8');x,y=-.42,-.1
    for i,(dx,h,r) in enumerate(((0,.30,.022),(.075,.16,.014),(-.07,.21,.016),(.14,.24,.018),(-.15,.13,.013),(.03,.11,.01))):
        n=20;K=16;P=np.zeros((n,K,3));uv=np.zeros((n,K,2))
        for a1 in range(n):
            q=a1/(n-1);rr=r*(1-q)**.8*(1+.13*math.sin(q*26+i))+.0022
            for b1 in range(K):an=b1/K*2*math.pi;P[a1,b1]=(x+dx+rr*math.cos(an)+.004*math.sin(q*7+i),y+.05*(i%3)+rr*math.sin(an),2.795-h*q)
        o=grille(P[::-1],uv,'st',gl);o.modifiers.new('s','SUBSURF').render_levels=1
    tas('n_pl',-1.6,.8,-.9,.9,2.79,-.05,ng,.03,8)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.0068,segments=32,ring_count=20);gt=bpy.context.object;gt.data.materials.append(gl);gt.data.shade_smooth()
    area((x+.7,y-.5,2.35),(x,y,2.6),7,.5,(1,.62,.3));area((x-.8,y+.7,2.4),(x,y,2.6),9,.5,(.5,.7,1))
print('persos',time.time()-T0);flocons(plan*7,t0,t1,{1:1.5,4:2.2,8:.25,3:.8,9:.5}.get(plan,1.0))
if plan in(5,6,7,9):flocons(plan*7+1,t0,t1,.5,(-1.2,1.2,-1.6,-.2),.5,.0036)
K=cam((0,-3,1),(0,0,.8),40,2.8)
KL=[area((0,-1,1.5),(0,0,1),0.001,.5,(1,.7,.45)),area((0,-1,1.5),(0,0,1),0.001,.8,(.5,.7,1))] if gens else []
def vise(o,l,to):o.location=l;o.rotation_euler=(Vector(to)-Vector(l)).to_track_quat('-Z','Y').to_euler()
def camera(l,to,mm,f):vise(K,l,to);K.data.lens=mm;K.data.dof.focus_distance=(Vector(to)-Vector(l)).length;K.data.dof.aperture_fstop=f
teleph=None
for f in F:
    t=f/FPS;u=(t-t0)/(t1-t0);S.frame_set(f)
    if gens:
        fr=.012*math.sin(t*38)*(.5+.5*math.sin(t*2.1))   # frisson de Claire
        regH=ease(0,1,t,14.5,16.2) if t<19.4 else 1
        regC=0 if t<26 else ease(0,1,t,26.3,27.3)
        eH=H.pose(AM[f],0,(0,.12,0) if plan==2 else (.12+.62*regH+.02*bruit(t),.34*(1-regH)+.06+.015*bruit(t,2),.05*regH+.015*bruit(t,4)),None,(.16*regH,.05*(1-regH)))
        eC=C.pose(AF[f],0,(-.12-.58*regC+.02*bruit(t,5)+fr,.40*(1-regC)+.03+.015*bruit(t,7),-.06*regC+.015*bruit(t,9)),None,(-.12*regC,.08*(1-regC)))
        fH={'MouthSmileLeft':.35*regH,'MouthSmileRight':.35*regH,'LipCornerDepressor':.3*(1-regH),'BrowInnerUp':.15+.55*regH,'EyeBlinkLeft':max(cligne(t,3),.30*(1-regH)+.10),'BrowDownLeft':.1,'BrowDownRight':.1};fH['EyeBlinkRight']=fH['EyeBlinkLeft']
        fC={'BrowInnerUp':.35+.15*regC,'EyeBlinkLeft':max(cligne(t,8),.34*(1-regC)+.17)};fC['EyeBlinkRight']=fC['EyeBlinkLeft']
        so=ease(0,1,t,27.2,29.2);fC.update(MouthSmileLeft=.95*so,MouthSmileRight=.95*so,CheekRaiser=.4*so,LipCornerDepressor=.3*(1-so),MouthPressLeft=.2*(1-so),MouthPressRight=.2*(1-so))
        for k,v in levres(t,JT).items():fH[k]=fH.get(k,0)+v*1.25
        for k,v in levres(t,RE).items():fC[k]=fC.get(k,0)*(1 if 'Smile' in k else .9)+v*(.3 if 'Stretch' in k else .55)
        if t>20:fH['EyeWideLeft']=fH['EyeWideRight']=.1
        H.visage(**fH);C.visage(**fC)
    if gens:
        for pe,te,lo in tel:
            te.hide_render=plan==6
            ha=pe.M['Bip01 R Hand'].translation;ey=eH if pe is H else eC;ha=ha+(ey-ha).normalized()*.055+Vector((0,-.05,.01));te.matrix_world=Matrix.Translation(ha)@(ey-ha).to_track_quat('Z','Y').to_matrix().to_4x4();lo.location=ha+(ey-ha).normalized()*.06
        if plan==2:
            ha=H.M['Bip01 R Finger2'].translation;bag.location=ha+Vector((0,0,.0));bag.rotation_euler=(.10*math.sin(t*6.2),.16*math.sin(t*6.2-.7),.2)
    br=Vector((.004*bruit(t*1.3,1),0,.004*bruit(t*1.1,6)))
    if plan==1:z=ease(0,1,t,-1,5.5);camera(Vector((.42-.30*z,-3.75+.95*z,1.12))+br,(.16-.1*z,.1,.86),34,4)
    if plan==2:xx=H.M['Bip01 Pelvis'].translation.x;camera(Vector((xx*.45+.25,-4.35,1.12))+br*1.5,(xx*.7+.1,0,.92),37,4)
    if plan==3:camera(Vector((-1.05+.16-.05*u,.945-.62+.05*u,1.47))+br*.4,(-1.05,.92,1.47),62,4);h=.004+(ease(19,16.8,t,6.6,10.0)+10)*.0072+.018;h=(19-ease(0,1,t,6.6,7.3)-ease(0,1,t,7.7,8.4)-ease(0,1,t,8.8,9.5)+10)*.0072+.018;col.scale.z=h;col.location.z=1.5-.148+h/2
    if plan==4:camera(Vector((-1.15+.35*u,-2.3+.1*u,.42+.06*u))+br,(0,.05,.95),30,4)
    if plan==5:camera(eH+Vector((.62-.06*u,-1.02,.03))+br,eH+Vector((.0,0,-.06)),62,2.2)
    if plan==6:camera(eC+Vector((-.42,-.88+.05*u,.0))+br,eC+Vector((0,0,-.05)),70,2.2)
    if plan==7:z=ease(0,1,t,19.4,23);camera(eH+Vector((.56-.04*z,-.80+.14*z,.01))+br*.7,eH+Vector((0,0,-.045)),72,2.2)
    if plan==8:
        camera(Vector((-.42+.10,-.1-.72,2.44))+br*.6,(-.42,-.1,2.53),70,3.2);zp=2.495-.0055;r=0
        def goutte(tc):
            k=(t-tc)
            if k<-.7:return None
            return (zp,.35+.65*min(1,(k+.7)/.7)) if k<0 else (zp-4.9*k*k*.55,1)
        g=goutte(P2+10.0);g2=goutte(P2+11.2);w=g2 if g2 else g
        gt.scale=(0,0,0) if not w else (w[1]*.95,w[1]*.95,w[1]*1.12);gt.location=(-.42+.004*math.sin(7),-.1,w[0] if w else 5)
    if plan==9:z=ease(0,1,t,26,31);camera(eC+Vector((-.50+.03*z,-.82+.13*z,.015))+br*.7,eC+Vector((0,0,-.045)),70,2.2)
    if gens:
        s_=eH if plan in(5,7) else eC if plan in(2,6,9) else None
        if s_ is not None:
            d=1 if s_ is eH else -1;ch={7:1.5,9:1.5}.get(plan,1)
            vise(KL[0],s_+Vector((d*.75,-.55,.28)),s_);KL[0].data.energy=4.2*ch;KL[0].data.color=(1,.80,.60);vise(KL[1],s_+Vector((-d*.8,-.6,.35)),s_);KL[1].data.energy=4.6
    # les poses sont posees : ne plus rejouer frame_set (il effacerait), mais flou de bouge des flocons garde
    if gens:
        from bpy_extras.object_utils import world_to_camera_view as wc
        import json
        bpy.context.view_layer.update();pe=H if plan in(5,7) else C;ey=eH if pe is H else eC;hq=pe.M['Bip01 Head'].translation;q=wc(S,K,(pe.M['Bip01 MUpperLip'].translation));fw=wc(S,K,pe.M['Bip01 MUpperLip'].translation+(pe.M['Bip01 MUpperLip'].translation-hq).normalized()*.12);json.dump([q.x,1-q.y,fw.x,1-fw.y],open(f'{HERE}/img/{f:04d}.json','w'))
    S.render.filepath=f'{HERE}/img/{f:04d}.png' if ':' in a[1] else f'{HERE}/essais/f{plan}_{f:04d}.png'
    if os.path.exists(S.render.filepath) and ':' in a[1]:continue
    print('pret',time.time()-T0,flush=True)
    bpy.ops.render.render(write_still=True)
