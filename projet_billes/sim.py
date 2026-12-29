# L'ECLIPSE : un croissant de lumiere tourne autour du cercle ; chaque bille touchee eclate, de nouvelles naissent au centre
import numpy as np, numba as nb, time, json, sys, os
CX,CY,R=540.,930.,490.; r=16.; G=900.; FPS=60; SUB=8; NMAX=2500
HP=58.; DA=np.radians(43.)   # epaisseur du croissant au milieu, demi-largeur
@nb.njit(cache=True,fastmath=True)
def ep(u): return HP*np.cos(u/DA*np.pi/2) if abs(u)<DA else 0.
TT0,TT1=2.2,1.35; VISE=815
@nb.njit(cache=True,fastmath=True)
def pas(x,v,n,al,dt,hits,pop,e0):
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
            d=np.sqrt(x[i,0]**2+x[i,1]**2)+1e-6; pen=d-(R-r)
            if pen>0:
                nx=-x[i,0]/d; ny=-x[i,1]/d; x[i,0]+=nx*pen; x[i,1]+=ny*pen; vn=v[i,0]*nx+v[i,1]*ny
                if vn<0:
                    e=e0 if vn<-100 else 0.
                    v[i,0]-=(1+e)*vn*nx; v[i,1]-=(1+e)*vn*ny
                    if vn<-200: hits[1]+=1
    m=0; ga=al%(2*np.pi)
    for i in range(n):
        s2=v[i,0]**2+v[i,1]**2
        if s2>2000.**2: q=2000/np.sqrt(s2); v[i,0]*=q; v[i,1]*=q
        d=np.sqrt(x[i,0]**2+x[i,1]**2)
        if d>R-HP-r+7:
            u=(np.arctan2(x[i,0],-x[i,1])-ga+3*np.pi)%(2*np.pi)-np.pi
            if abs(u)<DA-.10 and d>R-ep(u)-r+4: pop[m]=i; m+=1
    return m
def periode(t): return float(np.interp(t,[7,14,50],[TT0,2.0,TT1]))
E1=.86
@nb.njit(cache=True)
def essai(vx,vy,al0,om):
    # une bille seule : elle doit etre frolee 2 fois en bas puis touchee au 3e passage
    x=np.array([[0.,0.]]); v=np.array([[vx,vy]]); pop=np.zeros(4,np.int64); hits=np.zeros(2,np.int64); al=al0; t=0.; dt=1/480; k=0; mini=1e9; D=np.zeros(4)
    while t<8.4:
        al+=om*dt; t+=dt; m=pas(x,v,1,al,dt,hits,pop,.86)
        if m>0: return k,t,D
        d=np.sqrt(x[0,0]**2+x[0,1]**2); u=(np.arctan2(x[0,0],-x[0,1])-al+3*np.pi)%(2*np.pi)-np.pi
        if abs(u)<DA and x[0,1]>0: mini=min(mini,(R-ep(u))-(d+r))
        elif mini<1e8:
            if k<4: D[k]=mini
            k+=1; mini=1e9
    return 9,t,D
def cherche():
    rng=np.random.default_rng(4); best=None; essai(10.,10.,0.,2.); t0=time.time()
    while time.time()-t0<9:
        c=(rng.uniform(-330,330),rng.uniform(-330,100),rng.uniform(0,2*np.pi)); k,t,D=essai(*c,2*np.pi/TT0)
        if k==2 and 4.8<t<6.9 and 4<D[0]<90 and 4<D[1]<90:
            z=D[0]+D[1]
            if best is None or z<best[0]: best=(z,t,c,list(D[:2]))
    return best
DF=1.05; FIN=3.1
def ang_fin(q,AF,AL0):
    # apres l'explosion : revient en douceur sur l'angle de la 1re image, pour la boucle
    om0=2*np.pi/TT1; om1=2*np.pi/TT0; D=lambda z:om0*z+(om1-om0)*(min(z,2.)**2/4+max(z-2,0)); man=(AL0-AF-D(FIN))%(2*np.pi); k=q/FIN
    return AF+D(q)+man*k*k*(3-2*k)
def ordre_fin(last,AF,AL0):
    # explosion : la vague part du centre et atteint le bord en DF secondes ; le croissant eclate aussi ce qu'il touche
    x=last-[CX,CY]; d=np.hypot(x[:,0],x[:,1]); q=np.clip(DF*(d/R)**.8+np.random.default_rng(5).normal(0,.03,len(d)),0,2); a=np.arctan2(x[:,0],-x[:,1])
    for z in np.arange(0,1.4,1/120):
        u=(a-ang_fin(z,AF,AL0)+3*np.pi)%(2*np.pi)-np.pi; h=np.where(abs(u)<DA-.10,HP*np.cos(u/DA*np.pi/2),-99); q=np.where((d>R-h-r+4)&(q>z),z,q)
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
def cible(t): return float(np.interp(t,[6,9,13,20,30,40,50,60,64,99],[7,18,45,115,235,370,540,740,VISE,VISE+8]))
def simuler(c,tmax=80,seed=2,TEXP=61.5):
    rng=np.random.default_rng(seed); x=np.zeros((NMAX,2)); v=np.zeros((NMAX,2)); hue=np.zeros(NMAX); pop=np.zeros(NMAX,np.int64)
    v[0]=c[:2]; n=1; al=c[2]; F=[]; ev=[]; hits=np.zeros(2,np.int64); dt=1/FPS/SUB; exp=None; f=0; t1=None; at=[]
    while True:
        t=f/FPS; hits[:]=0; F.append((x[:n].astype(np.float32).copy(),hue[:n].astype(np.float32).copy(),al))
        for s in range(SUB):
            ts=t+s*dt; al+=2*np.pi/periode(ts)*dt; m=pas(x,v,n,al,dt,hits,pop,E1 if n==1 else .5)
            if m:
                if t1 is None: t1=ts
                idx=pop[:m].copy(); pp=x[idx].copy(); h0=hue[idx].copy(); keep=np.ones(n,bool); keep[idx]=False; p=n-m
                for A in (x,v,hue): A[:p]=A[:n][keep]
                n=p
                for a in range(m):
                    man=cible(ts)-n-len(at); k=7 if ts==t1 else (int(np.clip(1.5+man/9,2,5)) if man>0 else 1)
                    if n+len(at)>cible(99): k=0
                    hh=(ts-t1)/13.%1; at+=[(hh,2*np.pi*b/k+rng.uniform(0,1)) for b in range(k)]
                    ev.append(('pop',ts,k,n,float(h0[a]),float(hh),float(pp[a,0]),float(pp[a,1])))
            # naissances au centre, etalees : au plus 1 par sous-pas
            if at and (t1 is not None) and (ts-t1<.02 or s%2==0):
                hh,w=at.pop(0); q=rng.uniform(4,16+min(n/12,30)); sp=rng.uniform(150,420); x[n]=(q*np.cos(w),q*np.sin(w)); v[n]=(sp*np.cos(w),sp*np.sin(w)-120); hue[n]=hh; n+=1
        if n>12: fondre(x,hue,n,.022)
        ev.append(('h',t,int(hits.sum()),n)); f+=1
        if exp is None and n>=762 and t>TEXP-1.4: exp=t+1.4
        if (exp is not None and t>=exp) or t>tmax: break
    return F,ev,exp
if __name__=='__main__':
    t0=time.time(); b=json.load(open('depart.json')) if os.path.exists('depart.json') else cherche(); print('depart',b,round(time.time()-t0),flush=True)
    if b is None: sys.exit()
    json.dump(b,open('depart.json','w'))
    F,ev,exp=simuler(b[2]); P=[e for e in ev if e[0]=='pop']; print('1er pop',P[0][1],'pops',len(P),'explosion',exp,'billes',len(F[-1][0]),'calcul',round(time.time()-t0))
    print([(t,len(F[t*60][0])) for t in range(6,82,4) if t*60<len(F)])
    np.savez_compressed('sim.npz',X=np.concatenate([a[0] for a in F])+np.float32([CX,CY]),H=np.concatenate([a[1] for a in F]),N=np.array([len(a[0]) for a in F]),al=np.array([a[2] for a in F]),exp=exp or 0)
    json.dump(ev,open('ev.json','w'))
    print('hors cercle',max(int((np.hypot(a[0][:,0],a[0][:,1])>R-r+2).sum()) for a in F))
