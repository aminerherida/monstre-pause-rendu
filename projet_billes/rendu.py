# LA GUEULE : rendu.py video a b sortie | rendu.py img t1,t2,... sortie
import numpy as np, numba as nb, cv2, sys, subprocess, json
from sim import CX,CY,R,MX,MY,RM,TH,HUB,LX,LY,SL,r,G,T1,T2,T3
cv2.setNumThreads(1)
WW,HH,FPS=1080,1920,60
Z=np.load('sim.npz'); X=Z['X'];HU=Z['H'];N=Z['N'];O=np.concatenate([[0],np.cumsum(N)]);GG=Z['g']; NS=len(N)
EV=json.load(open('ev.json')); CL=[e for e in EV if e[0]=='clap']; RT=[e[1] for e in EV if e[0]=='rate']
TE=NS/FPS; FIN=4.0; NF=NS+int(FIN*FPS); FULL=max(c[3] for c in CL)
def hsv(h,s=.72,v=1.): # teintes neon, perceptuellement plus egales
    h=np.asarray(h)*6; k=lambda n:(n+h)%6
    f=lambda n:v-v*s*np.clip(np.minimum(k(n),4-k(n)),0,1)
    return np.stack([f(1),f(3),f(5)],-1)  # BGR
@nb.njit(cache=True,fastmath=True)
def billes(im,x,c,rad,halo,al):
    for i in range(len(x)):
        px,py=x[i]; m=rad*3.4 if halo>0 else rad+1.5
        x0=max(int(px-m),0);x1=min(int(px+m)+2,1080);y0=max(int(py-m),0);y1=min(int(py+m)+2,1920)
        for yy in range(y0,y1):
            for xx in range(x0,x1):
                dx=xx+.5-px; dy=yy+.5-py; d=np.sqrt(dx*dx+dy*dy)
                a=min(max(rad+.5-d,0.),1.)*al
                if halo>0 and d<m:
                    w=(1-d/m)**2*halo*al
                    for k in range(3): im[yy,xx,k]+=c[i,k]*w*(1-a)
                if a>0:
                    q=d/rad; sh=1.05-.62*q*q
                    hx=dx+rad*.34; hy=dy+rad*.38; hh=max(0.,1-np.sqrt(hx*hx+hy*hy)/(rad*.5))
                    for k in range(3):
                        col=c[i,k]*sh+hh*.75
                        im[yy,xx,k]=im[yy,xx,k]*(1-a)+min(col,1.)*a
def acier(w,h,vert=False,lo=.42,hi=.80):
    n=w if vert else h; u=np.linspace(0,1,n)
    p=lo+(hi-lo)*(np.exp(-((u-.32)/.2)**2)+.25*np.exp(-((u-.85)/.09)**2))
    a=np.tile(p,(h,1)) if vert else np.tile(p[:,None],(1,w))
    a=a+np.random.default_rng(1).normal(0,.008,(1,w) if vert else (h,1))
    return np.stack([a*1.07,a*1.0,a*.96],-1).astype(np.float32)
def vis(a,x,y,q=4):
    cv2.circle(a,(int(x),int(y)),q,(.28,.26,.25),-1,cv2.LINE_AA); cv2.circle(a,(int(x)-1,int(y)-1),max(q-2,1),(.62,.6,.57),-1,cv2.LINE_AA)

S=2; rng=np.random.default_rng(7)
yy,xx=np.mgrid[0:HH*S,0:WW*S].astype(np.float32); xx=(xx+.5)/S-CX; yy=(yy+.5)/S; d=np.hypot(xx,yy-CY)
def an(e0,e): return np.clip((e/2-abs(d-e0))*S+.5,0,1)
def red(a): return cv2.resize(a.astype(np.float32),(WW,HH),interpolation=cv2.INTER_AREA)
RING=red(np.maximum(an(R+3,4),an(R+13,3.4)*.8))
surf=LY-(abs(xx)-LX)*SL; MB=np.clip((R-d)*S+.5,0,1)*np.clip((yy-surf)*S+.5,0,1)*(abs(xx)>LX-12)+np.clip((R-d)*S+.5,0,1)*(abs(xx)<=LX-12)*(yy>MY)
MB=np.clip(MB,0,1); ton=.40-.10*abs(xx)/R+.05*np.cos(xx/30); ton*=1-.55*np.clip((yy-LY)/330,0,1)
ro=np.hypot(xx,yy-MY); ton*=1-.6*np.exp(-np.maximum(ro-RM,0)/26)        # ombre autour du monstre
ton+=.42*np.exp(-((yy-surf-2.5)/2.3)**2)
for jx in (300,392): ton-=.14*np.exp(-((abs(xx)-jx)/1.5)**2)*(yy>surf+4)
BASE=red(np.stack([ton*1.12,ton,ton*.92],-1)*MB[...,None]); MB=red(MB); del xx,yy,surf,ton,ro,d
# ---- pieces du monstre (cadre 640x640 centre sur la charniere), dessinees x3
K=3; Q=640; c0=Q/2
Y,XX=np.mgrid[0:Q*K,0:Q*K].astype(np.float32); XX=(XX+.5)/K-c0; Y=(Y+.5)/K-c0; ro=np.hypot(XX,Y); ph=np.arctan2(XX,-Y)
def petit(a): return cv2.resize(a.astype(np.float32),(Q,Q),interpolation=cv2.INTER_AREA)
def bord(z): return np.clip(z*K+.5,0,1)
def dents(coef):
    # dents triangulaires le long du bord vertical x=0, pointes vers -x
    al=np.zeros((Q*K,Q*K),np.float32); sh=np.zeros_like(al)
    for i in range(5):
        y0=-(78+34*i+(17 if coef else 0)); h=17; L=40 if i<4 else 32
        if y0-h<-RM+8: continue
        t=np.clip(1-abs(Y-y0)/h,0,1)*L; m=bord(np.minimum(t+XX,2-XX))*(abs(Y-y0)<h)
        al=np.maximum(al,m); sh=np.where(m>0,.70+.30*np.clip((y0-Y)/h+.3,-1,1)+.12*np.clip(-XX/L,0,1),sh)
    return al,sh
def machoire(coef):
    # machoire droite, bord du haut a la verticale
    sect=bord(XX)*(ph<2.7)*bord(RM-ro); 
    u=ro/RM; lum=.50+.34*np.exp(-((u-.60)/.16)**2)*(.55+.45*np.cos(ph-.9))-.28*np.clip((u-.80)/.2,0,1)**1.4-.14*np.clip(ph-1.2,0,2)
    col=np.stack([lum*.17,lum*.13,lum*1.18],-1)                                   # laque rouge
    spec=np.exp(-((u-.77)/.035)**2)*np.exp(-((ph-.75)/.42)**2)*.75; col+=spec[...,None]
    acier_=.52+.36*np.exp(-((ph*RM-30)/40)**2); 
    jante=np.maximum(bord(ro-(RM-17)),bord(16-XX)*(Y<0)); a2=(.46+.40*np.cos((ph-.5)*1.7)*.6+.10*np.sin(ro*.9))[...,None]*np.array([1.05,1.,.95]); col=col*(1-jante[...,None])+a2*jante[...,None]
    li=np.exp(-((ro-(RM-18))/1.1)**2)+np.exp(-((XX-17)/1.1)**2)*(Y<0); col*=1-.6*np.clip(li,0,1)[...,None]
    li=np.exp(-((ro-(RM-1.8))/1.4)**2); col+=.30*li[...,None]
    for a in np.arange(.22,2.5,.27):
        for px,py in ((np.sin(a)*(RM-8.5),-np.cos(a)*(RM-8.5)),): 
            q=np.hypot(XX-px,Y-py); m=bord(4.2-q); col=col*(1-m[...,None])+(.30+.45*np.clip(1-np.hypot(XX-px+1.2,Y-py+1.4)/4,0,1))[...,None]*m[...,None]
    da,ds=dents(coef); al=np.maximum(sect,da); dm=da*(1-sect); col=col*(1-dm[...,None])+(ds[...,None]*np.array([.94,1.,1.03]))*dm[...,None]
    dt_=np.dstack([petit(ds[...,None]*np.array([.94,1.,1.03])*da[...,None]),petit(da)])
    return np.dstack([petit(col*al[...,None]),petit(al)]),dt_
JD,TD=machoire(0); JG=machoire(1)[0][:,::-1]
# gorge : fournaise
u=ro/RM; m=bord(RM-3-ro); gl=np.exp(-(ro/120)**2); GORGE=petit(np.stack([.02+.10*gl,.03+.42*gl,.10+1.0*gl],-1)*m[...,None]); GM=petit(m*np.clip((RM*.93-ro)/(RM*.42),0,1)**.8)
# ventre : plaque sombre devant, avec les yeux
hautp=-6+30*np.exp(-(XX/70)**2)*0-0.00028*XX*XX*0
pl=bord(RM+7-ro)*bord(Y-(18-.20*abs(XX))); pl=np.maximum(pl,bord(HUB-ro))
lum=.27+.20*np.exp(-((abs(XX)-95)/70)**2)*np.clip(1-Y/300,0,1)-.10*np.clip(Y/240,0,1)
col=np.stack([lum*1.22,lum*1.02,lum*.92],-1); ed=np.exp(-((ro-(RM+4))/2.0)**2)*.35+np.exp(-((Y-(20.5-.20*abs(XX)))/1.6)**2)*.55*(ro>HUB); col+=ed[...,None]
for q0,k in ((HUB-2,.4),): col+=(np.exp(-((ro-q0)/1.8)**2)*k)[...,None]
hb=bord(HUB-5-ro); lh=.46+.34*np.clip(-(XX+Y)/70,-1,1)*.8; col=col*(1-hb[...,None])+(lh*hb)[...,None]*np.array([1.04,1.,.96]); 
hx=np.maximum(abs(XX),abs(XX)*.5+abs(Y)*.866); q=bord(19-hx); col=col*(1-q[...,None])+((.30+.25*np.clip((-Y-XX)/26,-1,1))*q)[...,None]
for sx in (-1,1):
    for a in (1.75,2.05,2.35,2.65,2.95): 
        px,py=sx*np.sin(a)*(RM-9),-np.cos(a)*(RM-9); q=bord(4.6-np.hypot(XX-px,Y-py)); col=col*(1-q[...,None])+(q*.62)[...,None]
    q=np.hypot(XX-sx*128,Y-88); b=bord(66-q)*(1-bord(56-q)); col=col*(1-b[...,None])+(b*(.50+.38*np.clip(-(Y-88)/60,-1,1)))[...,None]*np.array([1.04,1.,.95])
    col*=1-.45*(np.exp(-((q-68)/5)**2)*(q>66))[...,None]
PLQ=petit(col*pl[...,None]); PLA=petit(pl)
MT=np.zeros((Q*2,Q*2),np.uint8); s_='@viensdansmaville'; f2=cv2.FONT_HERSHEY_DUPLEX; (tw,th_),_=cv2.getTextSize(s_,f2,1.12,2); cv2.putText(MT,s_,(int(Q-tw/2),int((c0+206)*2)),f2,1.12,255,2,cv2.LINE_AA)
PLQ+=petit(cv2.resize(MT,(Q,Q),interpolation=cv2.INTER_AREA)/255.)[...,None]*np.array([.55,.60,.62],np.float32)
del XX,ro,ph,col,lum,Y
YQ,XQ=np.mgrid[0:Q,0:Q].astype(np.float32); XQ=XQ+.5-c0; YQ=YQ+.5-c0; RQ=np.hypot(XQ,YQ); PQ=abs(np.arctan2(XQ,-YQ))
TR=np.array([3.5])
def regard(t,x,f):
    """cible des yeux, colere 0..1, ouverture"""
    n=len(x) if x is not None else 0
    if n==0: return np.array([CX,300.]),0.
    if n<40: b=x[np.argsort(np.hypot(x[:,0]-MX,x[:,1]-MY))[:1]]; return b[0].astype(np.float64),0.
    return np.array([CX+190*np.sin(t*2.1),560+60*np.sin(t*3.3)]),0.
def oeil(P,A,cx,cy,sx,cib,col,paup,tilt,taille):
    # P image du monstre ; globe + iris + pupille + paupiere
    y0,y1,x0,x1=int(cy)-62,int(cy)+63,int(cx)-62,int(cx)+63; yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32); dx=xx+.5-cx; dy=yy+.5-cy; q=np.hypot(dx,dy)
    g=np.clip(56-q,0,1); z=P[y0:y1,x0:x1]
    glob=(1.0-.42*(q/56)**2.2)[...,None]*np.array([.90,.96,1.0]); 
    dv=cib-np.array([cx,cy]); L=np.hypot(*dv)+1e-6; dv=dv/L*min(24.,L*.12); ix=dx-dv[0]; iy=dy-dv[1]; qi=np.hypot(ix,iy)
    iris=np.clip(30-qi,0,1); ci=np.array(col)*(.55+.65*np.clip(qi/30,0,1))[...,None]*(1+.10*np.sin(np.arctan2(iy,ix)*14))[...,None]
    glob=glob*(1-iris[...,None])+ci*iris[...,None]; pu=np.clip(taille-qi,0,1); glob=glob*(1-pu[...,None])
    hl=np.clip(7-np.hypot(ix+9,iy+10),0,1); glob=glob*(1-hl[...,None])+hl[...,None]
    bordp=-56+112*paup+ -sx*dx*tilt; lid=np.clip(bordp-dy,0,1); cl=(.36+.20*np.clip(-dy/56,-1,1)+.4*np.exp(-((dy-bordp+3)/2.)**2))[...,None]*np.array([.16,.13,1.15]); 
    glob=glob*(1-.5*np.exp(-np.clip(dy-bordp,0,99)/7)[...,None]); glob=glob*(1-lid[...,None])+cl*lid[...,None]
    z*=1-g[...,None]; z+=glob*g[...,None]
def monstre(th,t,cib,col,paup,tilt,taille,feu):
    """renvoie (fond gorge, masque), (devant, alpha) dans le cadre 640"""
    P=np.zeros((Q,Q,3),np.float32); A=np.zeros((Q,Q),np.float32)
    for J,sg in ((JD,1),(JG,-1)):
        M=cv2.getRotationMatrix2D((c0-.5,c0-.5),-np.degrees(th)*sg,1); W=cv2.warpAffine(J,M,(Q,Q),flags=cv2.INTER_LINEAR); a=W[...,3]
        P*=1-a[...,None]; P+=W[...,:3]; A[:]=A+a*(1-A)
    W=cv2.warpAffine(TD,cv2.getRotationMatrix2D((c0-.5,c0-.5),-np.degrees(th),1),(Q,Q)); a=W[...,3]; P*=1-a[...,None]; P+=W[...,:3]; A[:]=A+a*(1-A)
    # sous les dents l'interieur eclaire les bords
    P*=1-PLA[...,None]; P+=PLQ; A[:]=A+PLA*(1-A)
    for sx in (-1,1): oeil(P,A,c0+sx*128,c0+88,sx,cib-np.array([MX-c0,MY-c0]),col,paup,tilt,taille)
    return P,A
def poser(im,P,A,ox=0.,oy=0.,al=1.):
    M=np.float32([[1,0,ox-np.floor(ox)],[0,1,oy-np.floor(oy)]]); x0=int(MX-c0+np.floor(ox)); y0=int(MY-c0+np.floor(oy))
    if abs(ox%1)+abs(oy%1)>.02: P=cv2.warpAffine(P,M,(Q,Q)); A=cv2.warpAffine(A,M,(Q,Q))
    z=im[y0:y0+Q,x0:x0+Q]; h,w=z.shape[:2]; z*=1-A[:h,:w,None]*al; z+=P[:h,:w]*al
ETI=[]
for k,c in enumerate(CL):
    m=int(min(26+c[2]*.4,110)); a=rng.uniform(-1.2,1.2,m); s=rng.uniform(250,1250,m); ETI.append((c[1],np.stack([np.sin(a)*s,-np.cos(a)*s,rng.uniform(.25,.65,m)],1),((k+1)*.095)%1))
for t in RT:
    m=16; a=rng.uniform(-1.3,1.3,m); s=rng.uniform(150,560,m); ETI.append((t,np.stack([np.sin(a)*s,-np.cos(a)*s,rng.uniform(.12,.3,m)],1),.12))
NSEG=150; sa=np.arange(NSEG)/NSEG*2*np.pi; sv=rng.uniform(500,1500,NSEG); sw=rng.uniform(-9,9,NSEG); sj=rng.uniform(-.25,.25,NSEG); sl=rng.uniform(5,11,NSEG)
last=X[O[NS-1]:O[NS]].astype(np.float64); lh=HU[O[NS-1]:O[NS]]
u=last-np.array([CX,1010.]); du=np.hypot(u[:,0],u[:,1])+1; u/=du[:,None]
bv=u*(rng.uniform(500,1750,len(last))*(.65+.5*du/600))[:,None]+rng.normal(0,130,last.shape); bv[:,1]-=260
# eclats du monstre (Voronoi)
NE=30; ge=np.stack([rng.uniform(-RM,RM,NE),rng.uniform(-RM,RM,NE)],1); VO=np.argmin(np.stack([(XQ-a)**2+(YQ-b)**2 for a,b in ge]),0)
OEIL0=(np.minimum(np.hypot(XQ-128,YQ-88),np.hypot(XQ+128,YQ-88))<57)
ev_=ge/(np.hypot(ge[:,0],ge[:,1])[:,None]+30)*rng.uniform(500,1100,NE)[:,None]; ev_[:,1]-=420; ew=rng.uniform(-260,260,NE)
P0_=None
def tex_fin():
    global P0_
    if P0_ is None: P0_=monstre(.28,0,np.array([CX,300.]),(.1,.15,1.),0.,0.,7.,1.)
    return P0_
def lerp(a,b,u): return a+(b-a)*float(np.clip(u,0,1))
def scene(im,f,t,al,x,n):
    th=GG[f] if f<NS else TH
    tc=min([t-c[1] for c in CL if t>=c[1]] or [9]); tr=min([t-a for a in RT if t>=a] or [9]); kc=max([i for i,c in enumerate(CL) if t>=c[1]] or [0])
    plein=float(np.clip((n-1800)/(FULL-1800),0,1))
    im*=1-MB[...,None]*al; im+=BASE*al
    # gorge visible
    y0,x0=int(MY-c0),int(MX-c0); z=im[y0:y0+Q,x0:x0+Q]; vu=GM*np.clip((th+.06-PQ)*RQ+.5,0,1)*al if th>.01 else GM*0
    vu=np.maximum(vu,GM*(RQ<HUB)); feu=.62+.10*np.sin(t*9)+.5*np.exp(-tc*3)+.5*plein; z*=1-vu[...,None]; z+=GORGE*(vu*feu)[...,None]
    return th,tc,tr,kc,plein
def image(f):
    t=f/FPS; im=np.zeros((HH,WW,3),np.float32); sh=np.zeros(2)
    if f<NS:
        x=X[O[f]:O[f+1]]; h=HU[O[f]:O[f+1]]; n=len(x)
        th,tc,tr,kc,plein=scene(im,f,t,1.,x,n)
        c=CL[kc][2] if tc<9 else 0; dep=min(4+c*.03,11)
        if tc<.4: a=dep*np.exp(-tc*11); sh=np.array([a*.5*np.sin(tc*95),a*np.cos(tc*80)])
        elif tr<.25: a=3.5*np.exp(-tr*16); sh=np.array([a*np.sin(tr*110),a*np.cos(tr*90)])
        im+=RING[...,None]*np.array([.86-.55*plein,.80-.5*plein,.76+.24*plein],np.float32)
        halo=float(np.clip(.5*(30/max(n,1))**.6,0.045,.5))
        if n: billes(im,x.astype(np.float64),hsv(h),r+5*np.clip((60-n)/54,0,1),halo if n<700 else 0.,1.)
        # humeur : colere apres un rate, surprise a la bouchee, panique a la fin
        col=np.array([.05,.62,1.])*(1-plein)+np.array([.08,.12,1.])*plein
        ve=min(tr,9); paup,tilt=.20,.10
        if ve<1.1: k=min(1,ve/.12)*min(1,(1.1-ve)/.25); paup,tilt=lerp(.20,.36,k),lerp(.10,.42,k)
        fe=th/TH; paup=lerp(.40,paup,fe) if tr>1.1 else paup
        if tc<.7: k=min(1,(.7-tc)/.3); paup=lerp(paup,.0,k); tilt=lerp(tilt,-.05,k)
        paup=lerp(paup,.02,plein); tilt=lerp(tilt,-.10,plein); clig=(t+.9)%3.7
        if clig<.16 and tc>.8 and t>4 and n<1500: paup=max(paup,np.sin(np.pi*clig/.16))
        cib,_=regard(t,x,f); ta=lerp(13,8,plein)+ (4 if tc<.5 else 0)
        gon=plein*(.6+.4*np.sin(t*34)); fi=float(np.clip((t-TE+.95)/.95,0,1)); tb=np.array([np.sin(t*71),np.cos(t*63)])*(2.2*plein**2+7*fi); sh=sh+np.array([np.sin(t*83),np.cos(t*97)])*7*fi**1.5; ta=ta*(1-.45*fi)
        P,A=monstre(th,t,cib,col,paup,tilt,ta,0)
        if tc<.13:   # lueur entre les dents fermees
            g=np.exp(-(XQ/14)**2)*(YQ<-40)*(YQ>-RM)*(1-tc/.2); P+=g[...,None]*np.array([.35,.75,1.],np.float32)*A[...,None]
        poser(im,P,A,*tb)
        if tc<.42:
            co=hsv(ETI[kc][2],.45); q=tc/.42; rad=int(60+q*(230+dep*26)); ov=np.zeros((HH//2,WW//2,3),np.float32)
            cv2.ellipse(ov,(int(CX/2),int((MY-190)/2)),(rad//2,int(rad*.42)),0,180,360,tuple(float(z) for z in co*(1-q)**1.5),3,cv2.LINE_AA); im+=cv2.resize(ov,(WW,HH))*.9
            fl=np.exp(-tc*16)*min(.55+dep*.06,1.1); y0,y1,x0,x1=560,1100,180,900
            Y,XX=np.mgrid[y0:y1,x0:x1]; im[y0:y1,x0:x1]+=(np.exp(-(((XX-CX)/170)**2+((Y-MY+230)/130)**2))[...,None]*(co*.5+.5)*fl).astype(np.float32)
        for te,E,hh in ETI:
            q=t-te
            if 0<=q<.65:
                co=hsv(hh,.4)
                for a,b,l in E:
                    if q<l:
                        z=1-q/l; p=(MX+a*q*(1-.4*q),MY-RM+6+b*q+900*q*q); p2=(p[0]-a*.02,p[1]-(b+1800*q)*.02)
                        cv2.line(im,(int(p[0]*8),int(p[1]*8)),(int(p2[0]*8),int(p2[1]*8)),tuple(float(w*z) for w in co),3,cv2.LINE_AA,3)
    else:
        q=(f-NS)/FPS; fd=float(np.clip(1-(q-1.5)/1.2,0,1)); rv=float(np.clip((q-(FIN-.75))/.7,0,1)); fr=(1-np.exp(-1.3*q))/1.3
        if fd>0:
            im+=BASE*fd*float(np.exp(-3.2*q)); P,A=tex_fin()
            p=last+bv*fr; p[:,1]+=520*q*q; billes(im,p,hsv(lh),r+.5,0.,fd)
            for i in range(NE):
                m=((VO==i)&~OEIL0).astype(np.float32); M=cv2.getRotationMatrix2D((float(ge[i,0]+c0),float(ge[i,1]+c0)),float(ew[i]*q),1); dx,dy=ev_[i]*q; dy+=1000*q*q
                M[0,2]+=dx+MX-c0; M[1,2]+=dy+MY-c0
                if MY+ge[i,1]+dy>HH+260: continue
                a=cv2.warpAffine(A*m,M,(WW,HH)); im*=1-a[...,None]*fd; im+=cv2.warpAffine(P*m[...,None],M,(WW,HH))*fd
            for sx in (-1,1):   # les yeux s'envolent
                m=(np.hypot(XQ-sx*128,YQ-88)<57).astype(np.float32); M=cv2.getRotationMatrix2D((c0+sx*128,c0+88),float(sx*300*q),1+.35*q); M[0,2]+=sx*170*q+MX-c0; M[1,2]+=-1350*q+1050*q*q+MY-c0
                a=cv2.warpAffine(A*m,M,(WW,HH)); im*=1-a[...,None]*fd; im+=cv2.warpAffine(P*m[...,None],M,(WW,HH))*fd
            for i in range(NSEG):
                a=sa[i]; e=np.array([np.cos(a),np.sin(a)]); vv=np.array([np.cos(a+sj[i]),np.sin(a+sj[i])])*sv[i]
                p=np.array([CX,CY])+e*(R+6)+vv*fr*1.25; p[1]+=420*q*q; b=a+np.pi/2+sw[i]*q; w=np.array([np.cos(b),np.sin(b)])*sl[i]
                p1,p2=(p-w)*8,(p+w)*8; cv2.line(im,(int(p1[0]),int(p1[1])),(int(p2[0]),int(p2[1])),(.95*fd,.9*fd,.88*fd),4,cv2.LINE_AA,3)
        z=q-FIN; vy0=(MY-253.4-520-.5*G*T1*T1)/T1; vx0=(MX+36-500)/T1; pb=np.array([[500+vx0*z,520+vy0*z+.5*G*z*z]])
        if rv>0:
            im2=np.zeros_like(im); scene(im2,NS,0.,1.,None,0); im2+=RING[...,None]*np.array([.86,.80,.76],np.float32)
            P,A=monstre(TH,0,pb[0],np.array([.05,.62,1.]),.2,.1,13.,0); poser(im2,P,A); im+=im2*rv
        if q<.7:
            Y,XX=np.mgrid[0:HH:8,0:WW:8]; hl=np.exp(-(((XX-CX)**2+(Y-CY)**2)/(420+900*q)**2)).astype(np.float32); im+=cv2.resize(hl,(WW,HH))[...,None]*np.array([.55,.8,1.],np.float32)*float(np.exp(-q*8))*.6
            sh=np.array([np.sin(q*90),np.cos(q*77)])*18*np.exp(-q*6)
        if q>FIN-.9: billes(im,pb,hsv(np.array([0.])),r+5,.5,float(np.clip((q-FIN+.9)/.3,0,1)))
    pt=cv2.resize(im,(WW//4,HH//4),interpolation=cv2.INTER_AREA); im+=cv2.resize(cv2.GaussianBlur(np.maximum(pt-.4,0),(0,0),6),(WW,HH))*.40
    if abs(sh).max()>.05: im=cv2.warpAffine(im,np.float32([[1,0,sh[0]],[0,1,sh[1]]]),(WW,HH))
    return (np.clip(im,0,1)*255+.5).astype(np.uint8)
if __name__=='__main__':
    if sys.argv[1]=='img':
        T=[float(a) for a in sys.argv[2].split(',')]; L=[cv2.resize(image(min(int(t*FPS),NF-1)),(432,768),interpolation=cv2.INTER_AREA) for t in T]
        m=5; L+= [np.zeros_like(L[0])]*(-len(L)%m); cv2.imwrite(sys.argv[3],np.vstack([np.hstack(L[i:i+m]) for i in range(0,len(L),m)]),[1,88]); print(NF/FPS)
    else:
        a,b=int(sys.argv[2]),min(int(sys.argv[3]),NF)
        p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','60','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-threads','1',sys.argv[4]],stdin=subprocess.PIPE)
        for f in range(a,b): p.stdin.write(image(f).tobytes())
        p.stdin.close(); p.wait(); print('ok',a,b)
