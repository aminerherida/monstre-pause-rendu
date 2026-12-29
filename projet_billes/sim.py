# LA SPIRALE D'OR v2 : la pointe fine glisse sous les billes, elles grimpent dans la spirale jusqu'au coeur, qui les dedouble
import numpy as np, numba as nb, time, json, sys, os
CX,CY,R=540.,930.,490.; r=16.; G=900.; FPS=60; SUB=8; NMAX=2500
B=np.log((1+5**.5)/2)/(np.pi/2); R0,R1=46.,481.; TH=np.log(R1/R0)/B; CG=1/np.sqrt(1+B*B); SG=B*CG; RM=0.; RH=54.; TA=1.15; RP=np.array([R1*np.cos(TH),R1*np.sin(TH)])
@nb.njit(cache=True,fastmath=True)
def mur(d,ph):
    # ecart signe a la spirale (+ = cote exterieur) et demi-epaisseur ; ph = angle dans le repere de la spirale
    p=ph%(2*np.pi); e=1e9; h=0.
    for k in range(2):
        t=p+2*np.pi*k
        if t<=TH:
            q=R0*np.exp(B*t); z=(d-q)*CG
            if abs(z)<abs(e): e=z; h=(4.5+.045*q)*min(max((TH-t)/TA,0.),1.)**.8
    return e,h
TT0,TT1=2.6,1.5; VISE=752
@nb.njit(cache=True,fastmath=True)
def pas(x,v,n,al,om,dt,hits,pop,e0):
    ca=np.cos(al); sa=np.sin(al); mx=RP[0]*ca-RP[1]*sa; my=RP[0]*sa+RP[1]*ca; ser=0
    rr=2*r; gw=int(1080/rr)+2; gh=int(1920/rr)+2
    for i in range(n):
        v[i,1]+=G*dt; x[i,0]+=v[i,0]*dt; x[i,1]+=v[i,1]*dt
    for it in range(4 if n>1 else 1):
        if n>1:
            head=-np.ones((gh,gw),np.int32); nxt=-np.ones(n,np.int32)
            for i in range(n):
                a=min(max(int((x[i,0]+CX)/rr),0),gw-1); b=min(max(int((x[i,1]+CY)/rr),0),gh-1); nxt[i]=head[b,a]; head[b,a]=i
            for i in range(n):
                a=min(max(int((x[i,0]+CX)/rr),0),gw-1); b=min(max(int((x[i,1]+CY)/rr),0),gh-1)
                for bb in range(max(b-1,0),min(b+2,gh)):
                    for aa in range(max(a-1,0),min(a+2,gw)):
                        j=head[bb,aa]
                        while j>=0:
                            if j>i:
                                dx=x[j,0]-x[i,0]; dy=x[j,1]-x[i,1]; d2=dx*dx+dy*dy
                                if d2<rr*rr:
                                    if d2<1e-4: dx=.02*(i%7-3); dy=.02; d2=dx*dx+dy*dy
                                    d=np.sqrt(d2); nx=dx/d; ny=dy/d; ov=rr-d; p=min(ov*.42,3.)
                                    x[i,0]-=nx*p; x[i,1]-=ny*p; x[j,0]+=nx*p; x[j,1]+=ny*p
                                    vn=(v[j,0]-v[i,0])*nx+(v[j,1]-v[i,1])*ny; bi=min(max(ov-1.,0.)*25,170.)
                                    if vn<bi:
                                        e=.45 if vn<-120 else 0.
                                        q=max(-(1+e)*vn,bi-vn)*.5
                                        v[i,0]-=nx*q; v[i,1]-=ny*q; v[j,0]+=nx*q; v[j,1]+=ny*q
                                        if vn<-200: hits[0]+=1
                            j=nxt[j]
        for i in range(n):
            # moyeu puis spirale (solides)
            d=np.sqrt(x[i,0]**2+x[i,1]**2)+1e-6; nx=x[i,0]/d; ny=x[i,1]/d; pen=RH+r-d; w=0.
            if pen<=0:
                e,h=mur(d,np.arctan2(x[i,1],x[i,0])-al); pen=h+r-abs(e)
                if pen>0:
                    sg=1. if e>0 else -1.; a_=nx; b_=ny; nx=sg*(a_*CG+b_*SG); ny=sg*(b_*CG-a_*SG); w=-sg*om*d*SG
            if pen>0:
                p=min(pen,7.); x[i,0]+=nx*p; x[i,1]+=ny*p; vn=v[i,0]*nx+v[i,1]*ny-w
                if vn<0:
                    e=e0*.35 if vn<-100 else 0.
                    v[i,0]-=(1+e)*vn*nx; v[i,1]-=(1+e)*vn*ny
                    ta=-v[i,0]*ny+v[i,1]*nx; q=ta*(.05 if vn<-60 else .0015); v[i,0]+=ny*q; v[i,1]-=nx*q
                    if vn<-260 and it==0: hits[1]+=1
            # la pointe
            dx=x[i,0]-mx; dy=x[i,1]-my; d=np.sqrt(dx*dx+dy*dy)+1e-6; pen=r-d
            if pen>0:
                nx=dx/d; ny=dy/d; p=min(pen,5.); x[i,0]+=nx*p; x[i,1]+=ny*p; vn=v[i,0]*nx+v[i,1]*ny-om*(-my*nx+mx*ny)
                if vn<0: v[i,0]-=vn*nx; v[i,1]-=vn*ny
            d=np.sqrt(x[i,0]**2+x[i,1]**2)+1e-6; pen=d-(R-r)
            if pen>0:
                nx=-x[i,0]/d; ny=-x[i,1]/d; x[i,0]+=nx*pen; x[i,1]+=ny*pen; vn=v[i,0]*nx+v[i,1]*ny
                if vn<0:
                    e=e0 if vn<-100 else 0.
                    v[i,0]-=(1+e)*vn*nx; v[i,1]-=(1+e)*vn*ny
                    vt=-v[i,0]*ny+v[i,1]*nx; q=vt*(.06 if vn<-60 else .003); v[i,0]+=ny*q; v[i,1]-=nx*q
                    if vn<-200: hits[1]+=1
    m=0
    for i in range(n):
        s2=v[i,0]**2+v[i,1]**2
        if s2>2000.**2: q=2000/np.sqrt(s2); v[i,0]*=q; v[i,1]*=q
        # arrivee au coeur
        if x[i,0]**2+x[i,1]**2<(RH+r+2.)**2: pop[m]=i; m+=1
    return m
JAM=.06
def frein(t): return float(np.interp(t,[56.5,59.3,61.5],[1,.22,JAM]))   # le cercle est plein : la spirale force, puis se bloque
def periode(t): return float(np.interp(t,[4,16,52],[TT0,2.0,TT1]))
E1=.86
@nb.njit(cache=True)
def essai(vx,vy,px,py,al0,om):
    # une bille seule : la pointe la frole 2 fois, la ramasse au 3e passage, puis elle grimpe jusqu'au coeur
    x=np.array([[px,py]]); v=np.array([[vx,vy]]); pop=np.zeros(4,np.int64); hits=np.zeros(2,np.int64); al=al0; t=0.; dt=1/480; k=0; D=np.zeros(8); T=np.zeros(8); z1=1e9; z2=1e9
    while t<9:
        al+=om*dt; t+=dt; m=pas(x,v,1,al,om,dt,hits,pop,.86)
        if m>0: return k,t,D,T
        z=np.sqrt((x[0,0]-RP[0]*np.cos(al)+RP[1]*np.sin(al))**2+(x[0,1]-RP[0]*np.sin(al)-RP[1]*np.cos(al))**2)-r
        if z1<z2 and z1<z and z1<150:
            if k<8: D[k]=z1; T[k]=t
            k+=1
        z2=z1; z1=z
    return 99,t,D,T
def cherche(S=25):
    rng=np.random.default_rng(4); best=[]; nn=0; ks={}; essai(0.,0.,100.,300.,0.,3.); t0=time.time()
    while time.time()-t0<S:
        nn+=1; a=rng.uniform(0,2*np.pi); d=rng.uniform(120,460); al0=rng.uniform(0,2*np.pi); e,h=mur(d,a-al0)
        if abs(e)<h+r+4 : continue
        px,py=d*np.cos(a),d*np.sin(a)
        if np.hypot(px-RP[0]*np.cos(al0)+RP[1]*np.sin(al0),py-RP[0]*np.sin(al0)-RP[1]*np.cos(al0))<150: continue
        c=(rng.uniform(-400,400),rng.uniform(-400,300),px,py,al0); k,t,D,T=essai(*c,2*np.pi/TT0); ks[k]=ks.get(k,0)+1
        if k==3 and t<8.5 and .5<D[0]<60 and .5<D[1]<60: best.append((D[0]+D[1]+10*max(t-6,0),t,c,list(D[:3]),list(T[:3])))
    best.sort(key=lambda b:b[0]); print(nn,ks,len(best)); [print(b) for b in best[:4]]; return best[0] if best else None
DF=1.05; FIN=3.1
def ang_fin(q,AF,AL0):
    # apres l'explosion : revient en douceur sur l'angle de la 1re image, pour la boucle
    om0=2*np.pi/TT1*JAM; om1=2*np.pi/TT0; D=lambda z:om0*z+(om1-om0)*(min(z,2.)**2/4+max(z-2,0)); man=(AL0-AF-D(FIN))%(2*np.pi); k=q/FIN
    return AF+D(q)+man*k*k*(3-2*k)
def ordre_fin(last,AF,AL0):
    # explosion : la vague part du coeur et atteint le bord en DF secondes ; l'or eclate aussi ce qu'il touche
    x=last-[CX,CY]; d=np.hypot(x[:,0],x[:,1]); q=np.clip(DF*(d/R)**.8+np.random.default_rng(5).normal(0,.03,len(d)),0,2); a=np.arctan2(x[:,1],x[:,0])
    for z in np.arange(0,1.4,1/120):
        al=ang_fin(z,AF,AL0)
        for i in range(len(d)):
            if q[i]>z:
                e,h=mur(d[i],a[i]-al)
                if abs(e)<h+r-7: q[i]=z
    return q
@nb.njit(cache=True,fastmath=True)
def fondre(x,hue,n,k):
    c=np.cos(hue[:n]*2*np.pi); s=np.sin(hue[:n]*2*np.pi); R2=(2.7*r)**2; o=hue[:n].copy()
    for i in range(n):
        a=0.;b=0.;m=0
        for j in range(n):
            if j!=i:
                dx=x[j,0]-x[i,0]; dy=x[j,1]-x[i,1]
                if dx*dx+dy*dy<R2: a+=c[j]; b+=s[j]; m+=1
        if m:
            q=np.sqrt(a*a+b*b)+1e-9; o[i]=(np.arctan2(s[i]+k*b/q,c[i]+k*a/q)/(2*np.pi))%1
    hue[:n]=o
def cible(t): return float(np.interp(t,[12,16,20,30,40,50,56.5,60.6],[14,36,70,190,335,490,590,VISE]))
AB=.13; TV=.52; TEXP=61.5
def vol(tx,ty,u): return tx*u,ty*u-(70+.25*abs(tx))*4*u*(1-u)   # trajet du coeur jusqu'au point de chute, par-dessus la spirale
def simuler(c,tmax=80,seed=2):
    rng=np.random.default_rng(seed); x=np.zeros((NMAX,2)); v=np.zeros((NMAX,2)); hue=np.zeros(NMAX); pop=np.zeros(NMAX,np.int64)
    v[0]=c[:2]; x[0]=c[2:4]; n=1; al=c[4]; F=[]; ev=[]; hits=np.zeros(2,np.int64); dt=1/FPS/SUB; f=0; t1=None; at=[]; tl=-9; cote=1
    while f<TEXP*FPS:
        t=f/FPS; hits[:]=0; F.append((x[:n].astype(np.float32).copy(),hue[:n].astype(np.float32).copy(),al))
        for s in range(SUB):
            ts=t+s*dt; om=2*np.pi/periode(ts)*frein(ts); al+=om*dt; m=pas(x,v,n,al,om,dt,hits,pop,E1 if n==1 and t1 is None else .5)
            if m and ts<TEXP-AB-TV-.1 and n+len(at)<max(cible(ts),3) and ts-tl>.016:
                if t1 is None: t1=ts
                tl=ts; i=int(min(pop[:m],key=lambda j:abs(mur(np.hypot(x[j,0],x[j,1]),np.arctan2(x[j,1],x[j,0])-al)[0]))); pp=x[i].copy(); h0=float(hue[i]); keep=np.ones(n,bool); keep[i]=False
                for A in (x,v,hue): A[:n-1]=A[:n][keep]
                n-=1; hh=float((ts-t1)/13%1); T=[]; al2=al+(AB+TV)*om
                # deux points de chute libres, un a gauche et un a droite
                for b in (1,-1):
                    ok=None
                    for _ in range(40):
                        q=(R-r-4)*np.sqrt(rng.uniform(.12,1)); a_=rng.uniform(0,2*np.pi); px,py=q*np.cos(a_),q*np.sin(a_)
                        if px*b<30 and n<250: continue
                        if n<150 and py>120: continue
                        e,h=mur(q,a_-al2)
                        if abs(e)<h+r+6: continue
                        z=np.min((x[:n,0]-px)**2+(x[:n,1]-py)**2) if n else 1e9
                        for o in at: z=min(z,(o[1]-px)**2+(o[2]-py)**2)
                        z=min(z,70**2)-.0*py
                        if ok is None or z>ok[0]: ok=(z,px,py)
                    if ok is None: ok=(0,b*200.,-300.)
                    at.append((ts+AB+TV,ok[1],ok[2],hh)); T.append([float(ok[1]),float(ok[2])])
                ev.append(('pop',ts+AB,2,n,h0,hh,0.,0.,float(pp[0]),float(pp[1]),T))
            while at and at[0][0]<=ts:
                _,px,py,hh=at.pop(0); a1=vol(px,py,.96); x[n]=px,py; v[n]=np.array([px-a1[0],py-a1[1]])/(.04*TV)*.45; hue[n]=hh; n+=1; ev.append(('ne',ts,float(px),float(py)))
        if n>12: fondre(x,hue,n,.007)
        ev.append(('h',t,int(hits.sum()),n)); f+=1
    return F,ev,TEXP
if __name__=='__main__' and not (os.path.exists('sim.npz') and os.environ.get('CI')):
    t0=time.time(); b=json.load(open('depart.json')) if os.path.exists('depart.json') else cherche(); print('depart',b,round(time.time()-t0),flush=True)
    if b is None: sys.exit()
    json.dump(b,open('depart.json','w'))
    F,ev,exp=simuler(b[2]); P=[e for e in ev if e[0]=='pop']; print('1er dedoublement',P[0][1],'total',len(P),'billes',len(F[-1][0]),'calcul',round(time.time()-t0))
    print([(t,len(F[t*60][0])) for t in range(6,62,4)])
    np.savez_compressed('sim.npz',X=np.concatenate([a[0] for a in F])+np.float32([CX,CY]),H=np.concatenate([a[1] for a in F]),N=np.array([len(a[0]) for a in F]),al=np.array([a[2] for a in F]),exp=exp)
    json.dump(ev,open('ev.json','w')); mx=0; nb_=0; L_=[]; tot=0; ho=0
    for a in F[::20]:
        X,_,al=a; d=np.hypot(X[:,0],X[:,1]); ho=max(ho,int((d>R-r+2).sum()))
        for i in range(len(X)): e,h=mur(d[i],np.arctan2(X[i,1],X[i,0])-al); p=h+r-abs(e); tot+=1; nb_+=p>6; mx=max(mx,p); L_+=[(round(p),round(d[i]),len(X))]*(p>10)
    print('hors cercle',ho,'dans l or',nb_,'/',tot,'pire',mx,sorted(L_)[::-1][:12],len(L_))
