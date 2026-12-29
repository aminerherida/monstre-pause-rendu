# LE COULOIR : bras qui tourne, couloir d'une bille au bord, pointe au bout ; chaque bille eclatee en redonne plusieurs a l'interieur
import numpy as np, numba as nb, time, json, sys, os
K=1.96; CX,CY,R=540.,930.,490.; RI=449.; r=16.; G=900.; FPS=60; SUB=8; NMAX=2500; HW=2.; HA=15.; LA=R-HA-3
TT0,TT1=2.2,1.45
F1=np.radians(167.6); F2=np.radians(270.)
CAP=np.array([52.,233.])*K; RC=20.; TIP=np.array([86.,222.])*K; FT=np.arctan2(TIP[0],-TIP[1])-(r+1)/469.
def crochet():
    u=np.linspace(0,np.pi/2,26); A=np.stack([-112-117*np.cos(u),150*np.sin(u)],1); w=np.linspace(0,.625,10)[1:]; B=np.stack([-112+111*np.sin(w),150-111*(1-np.cos(w))],1)
    o=np.concatenate([A,B])*K; o[0]=(-RI,0); return o
CR=crochet()
@nb.njit(cache=True,fastmath=True)
def pas(x,v,side,n,al,om,dt,hits,CR,pop):
    rr=2*r; gw=int(1080/rr)+2; gh=int(1920/rr)+2; sa=np.sin(al); ca=-np.cos(al)
    e0=.80 if n<8 else .35; ser=np.zeros(n)
    for i in range(n):
        v[i,1]+=G*dt; x[i,0]+=v[i,0]*dt; x[i,1]+=v[i,1]*dt
    for it in range(4 if n>1 else 1):
        if n==1: gh=1; gw=1
        head=-np.ones((gh,gw),np.int32); nxt=-np.ones(n,np.int32)
        for i in range(n):
            a=min(max(int((x[i,0]+CX)/rr),0),gw-1); b=min(max(int((x[i,1]+CY)/rr),0),gh-1); nxt[i]=head[b,a]; head[b,a]=i
        for i in range(n):
            a=min(max(int((x[i,0]+CX)/rr),0),gw-1); b=min(max(int((x[i,1]+CY)/rr),0),gh-1)
            for bb in range(max(b-1,0),min(b+2,gh)):
                for aa in range(max(a-1,0),min(a+2,gw)):
                    j=head[bb,aa]
                    while j>=0:
                        if j>i and side[i]==side[j]:
                            dx=x[j,0]-x[i,0]; dy=x[j,1]-x[i,1]; d2=dx*dx+dy*dy
                            if d2<rr*rr:
                                if d2<1e-4: dx=.02*(i%7-3); dy=.02; d2=dx*dx+dy*dy
                                d=np.sqrt(d2); nx=dx/d; ny=dy/d; ov=rr-d; p=min(ov*.42,3.)
                                if it==0: ser[i]=max(ser[i],ov); ser[j]=max(ser[j],ov)
                                x[i,0]-=nx*p; x[i,1]-=ny*p; x[j,0]+=nx*p; x[j,1]+=ny*p
                                vn=(v[j,0]-v[i,0])*nx+(v[j,1]-v[i,1])*ny; bi=min(max(ov-1.,0.)*25,170.)
                                if vn<bi:
                                    e=.45 if vn<-120 else 0.
                                    q=max(-(1+e)*vn,bi-vn)*.5
                                    v[i,0]-=nx*q; v[i,1]-=ny*q; v[j,0]+=nx*q; v[j,1]+=ny*q
                                    if vn<-200: hits[0]+=1
                        j=nxt[j]
        for i in range(n):
            # bras (pousse des deux cotes, laisse filer si la pression est trop forte)
            s=x[i,0]*sa+x[i,1]*ca; s=min(max(s,0.),LA); dx=x[i,0]-s*sa; dy=x[i,1]-s*ca; d=np.sqrt(dx*dx+dy*dy)+1e-6
            if d<HA+r:
                nx=dx/d; ny=dy/d; p=min(HA+r-d,7.); ch=ser[i]>4. and (side[i]==1 or (x[i,0]<0 and x[i,1]>0 and x[i,0]**2+x[i,1]**2>(RI-70)**2))
                if ch: continue_=True
                else: continue_=False
                if not continue_:
                    x[i,0]+=nx*p; x[i,1]+=ny*p
                ux=-om*s*ca; uy=om*s*sa
                vn=(v[i,0]-ux)*nx+(v[i,1]-uy)*ny
                if vn<0 and not continue_:
                    e=.35 if vn<-120 else 0.
                    v[i,0]-=(1+e)*vn*nx; v[i,1]-=(1+e)*vn*ny
                    if vn<-200: hits[1]+=1
            # murs
            for et in range(3):
                X=x[i,0];Y=x[i,1];d=np.sqrt(X*X+Y*Y)+1e-6; fi=np.arctan2(X,-Y)
                if fi<0: fi+=2*np.pi
                libre=F1<fi<F2; nx=0.;ny=0.;pen=0.
                if libre: side[i]=0
                elif fi>=F2 and fi<F2+.12 and side[i]==0 and d>RI: side[i]=1
                if et==0:
                    if libre:
                        best=1e9; nk=len(CR)-1 if (X<-20*K+r and -10-r<Y<153*K+r) else 0
                        for k in range(nk):
                            ax=CR[k,0];ay=CR[k,1];bx=CR[k+1,0]-ax;by=CR[k+1,1]-ay; u=min(max(((X-ax)*bx+(Y-ay)*by)/(bx*bx+by*by),0.),1.)
                            ex=X-ax-u*bx; ey=Y-ay-u*by; q=np.sqrt(ex*ex+ey*ey)+1e-6
                            if q<best: best=q; nx=ex/q; ny=ey/q
                        pen=HW+r-best
                    elif side[i]==0: pen=d-(RI-HW-r); nx=-X/d; ny=-Y/d
                    else: pen=RI+HW+r-d; nx=X/d; ny=Y/d
                elif et==1:
                    if side[i]==0:
                        ex=X-CAP[0];ey=Y-CAP[1];q=np.sqrt(ex*ex+ey*ey)+1e-6; pen=RC+r-q; nx=ex/q; ny=ey/q
                else: pen=d-(R-r); nx=-X/d; ny=-Y/d
                if pen>0:
                    x[i,0]+=nx*pen; x[i,1]+=ny*pen; vn=v[i,0]*nx+v[i,1]*ny
                    if vn<0:
                        e=e0 if vn<-100 else 0.
                        v[i,0]-=(1+e)*vn*nx; v[i,1]-=(1+e)*vn*ny
                        if vn<-200: hits[1]+=1
    m=0
    for i in range(n):
        s2=v[i,0]**2+v[i,1]**2
        if s2>2400.**2: q=2400/np.sqrt(s2); v[i,0]*=q; v[i,1]*=q
        if side[i]==1:
            fi=np.arctan2(x[i,0],-x[i,1])
            if fi>FT and fi<F1+.05: pop[m]=i; m+=1
    return m
@nb.njit(cache=True)
def essai(x0,y0,vx,vy,al0,om0,CR):
    # une bille seule : numero du passage du bras (en bas) ou elle est prise ; distance mini aux passages rates
    x=np.array([[x0,y0]]); v=np.array([[vx,vy]]); side=np.zeros(1,np.int8); pop=np.zeros(4,np.int64); hits=np.zeros(2,np.int64); al=al0; k=0; t=0.; dt=1/480; ph=(al-np.radians(215.))/(2*np.pi); tp=0.
    while t<8.6:
        al+=om0*dt; t+=dt; m=pas(x,v,side,1,al,om0,dt,hits,CR,pop); q=(al-np.radians(215.))/(2*np.pi)
        if np.floor(q)>np.floor(ph): k+=1
        ph=q
        if m>0: return k,t,tp
        if side[0]==1 and tp==0.:
            tp=t
            if k!=3: return k,t,tp
        if k>3: return k,t,tp
    return 0,t,tp
def periode(t): return float(np.interp(t,[7,14,52],[TT0,2.0,TT1]))
AL0=np.radians(100.)
def cherche():
    rng=np.random.default_rng(4); best=None; essai(50.,-200.,0.,0.,AL0,2.8,CR); t0=time.time()
    for q in range(9000):
        if time.time()-t0>9: break
        c=(rng.uniform(-230,230),rng.uniform(-300,60),rng.uniform(-160,160),rng.uniform(-260,60))
        if np.hypot(c[0],c[1])<60: continue
        k,t,tp=essai(*c,AL0,2*np.pi/TT0,CR)
        if k==3 and tp>0 and t>tp+.2:
            if best is None or t<best[0]: best=(t,tp,c)
    return best
@nb.njit(cache=True,fastmath=True)
def fondre(x,hue,side,n,k):
    # les couleurs voisines se fondent doucement : vagues arc-en-ciel au lieu de confettis
    c=np.cos(hue[:n]*2*np.pi); s=np.sin(hue[:n]*2*np.pi); R2=(2.7*r)**2; o=hue[:n].copy()
    for i in range(n):
        a=0.;b=0.;m=0
        for j in range(n):
            if j!=i and side[i]==side[j]:
                dx=x[j,0]-x[i,0]; dy=x[j,1]-x[i,1]
                if dx*dx+dy*dy<R2: a+=c[j]; b+=s[j]; m+=1
        if m: 
            q=np.sqrt(a*a+b*b)+1e-9; p=c[i]+k*a/q; w=s[i]+k*b/q; o[i]=(np.arctan2(w,p)/(2*np.pi))%1
    hue[:n]=o
def simuler(c,cible,tmax=80,seed=2,TEXP=62.):
    rng=np.random.default_rng(seed); x=np.zeros((NMAX,2)); v=np.zeros((NMAX,2)); hue=np.zeros(NMAX); side=np.zeros(NMAX,np.int8); pop=np.zeros(NMAX,np.int64)
    x[0]=c[:2]; v[0]=c[2:]; n=1; al=AL0; F=[]; ev=[]; hits=np.zeros(2,np.int64); dt=1/FPS/SUB; exp=None; f=0; t1=None; np_=0; tr=0
    while True:
        t=f/FPS; hits[:]=0; F.append((x[:n].astype(np.float32).copy(),hue[:n].astype(np.float32).copy(),side[:n].copy(),al))
        for s in range(SUB):
            ts=t+s*dt; om=2*np.pi/periode(ts)
            if exp is not None: om*=1-.9*np.clip((ts-exp+1.5)/.8,0,1)
            al+=om*dt; m=pas(x,v,side,n,al,om,dt,hits,CR,pop)
            if m:
                if t1 is None: t1=ts
                idx=list(pop[:m]); nn=0; h0=hue[idx].copy(); keep=np.ones(n,bool); keep[idx]=False; p=n-m
                for A in (x,v,hue,side): A[:p]=A[:n][keep]
                n=p
                for a in range(m):
                    man=cible(ts)-n; k=7 if np_==0 else (int(np.clip(2+man/12,2,5)) if man>0 else 1); np_+=1; hh=(ts-t1)/13.%1
                    for b in range(k):
                        if n>=NMAX: break
                        w=2*np.pi*b/k+rng.uniform(0,1); an=np.radians(147.); q=rng.uniform(5,24)
                        x[n]=(395*np.sin(an)+q*np.cos(w),-395*np.cos(an)+q*np.sin(w)); sp=rng.uniform(80,320); v[n]=(-150+sp*np.cos(w),-230+sp*np.sin(w)); hue[n]=hh; side[n]=0; n+=1
                    ev.append(('pop',ts,k,n,float(h0[a]),float(hh)))
        if n>12: fondre(x,hue,side,n,.022)
        ev.append(('h',t,int(hits.sum()),n)); f+=1
        if exp is None and n>=cible(99)-14 and t>TEXP-1.6: exp=t+1.6
        if (exp is not None and t>=exp) or t>tmax: break
    return F,ev,exp
def cible(t): return float(np.interp(t,[7,10,14,20,30,40,50,60,64,99],[7,18,48,115,235,370,540,740,865,880]))
if __name__=='__main__':
    t0=time.time(); b=json.load(open('depart.json')) if os.path.exists('depart.json') else cherche(); print('depart',b,round(time.time()-t0),flush=True)
    if b is None: sys.exit()
    json.dump(b,open('depart.json','w'))
    F,ev,exp=simuler(b[2],cible); P=[e for e in ev if e[0]=='pop']; print('1er pop',P[0][1],'pops',len(P),'explosion',exp,'billes',len(F[-1][0]),'calcul',round(time.time()-t0))
    print([(t,len(F[min(t*60,len(F)-1)][0])) for t in range(6,82,4) if t*60<len(F)])
    np.savez_compressed('sim.npz',X=np.concatenate([a[0] for a in F])+np.float32([CX,CY]),H=np.concatenate([a[1] for a in F]),N=np.array([len(a[0]) for a in F]),al=np.array([a[3] for a in F]),exp=exp or 0)
    json.dump(ev,open('ev.json','w'))
    print('chevauchement couloir', [(t,int(F[int(t*60)][2].sum())) for t in range(20,64,6)]); print('couloir max',max(int(a[2].sum()) for a in F)); d=[np.hypot(a[0][:,0],a[0][:,1]) for a in F]; print('hors cercle',max(int((q>R-r+2).sum()) for q in d),'dans le mur',max(int(((abs(q-RI)<r-3)&((np.arctan2(a[0][:,0],-a[0][:,1])%(2*np.pi)<F1-.06)|(np.arctan2(a[0][:,0],-a[0][:,1])%(2*np.pi)>F2+.02))).sum()) for a,q in zip(F,d)))
