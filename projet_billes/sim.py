# LA SPIRALE D'OR : une spirale solide tourne et pousse les billes vers le bord ; la grosse perle du bout les fait eclater ; chaque bille eclatee revient en double
import numpy as np, numba as nb, time, json, sys, os
CX,CY,R=540.,930.,490.; r=16.; G=900.; FPS=60; SUB=8; NMAX=2500
B=np.log((1+5**.5)/2)/(np.pi/2); R0,R1=46.,404.; TH=np.log(R1/R0)/B; CG=1/np.sqrt(1+B*B); SG=B*CG; RM=37.; RH=54.; RP=np.array([R1*np.cos(TH),R1*np.sin(TH)])
@nb.njit(cache=True,fastmath=True)
def mur(d,ph):
    # ecart signe a la spirale (+ = cote exterieur) et demi-epaisseur ; ph = angle dans le repere de la spirale
    p=ph%(2*np.pi); e=1e9; h=0.
    for k in range(2):
        t=p+2*np.pi*k
        if t<=TH:
            q=R0*np.exp(B*t); z=(d-q)*CG
            if abs(z)<abs(e): e=z; h=4.5+.052*q
    return e,h
TT0,TT1=2.2,1.35; VISE=640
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
            if pen<=0 and d<R1+60:
                e,h=mur(d,np.arctan2(x[i,1],x[i,0])-al); pen=h+r-abs(e)
                if pen>0:
                    sg=1. if e>0 else -1.; a_=nx; b_=ny; nx=sg*(a_*CG+b_*SG); ny=sg*(b_*CG-a_*SG); w=sg*om*d*SG
            if pen>0:
                p=min(pen,7.); x[i,0]+=nx*p; x[i,1]+=ny*p; vn=v[i,0]*nx+v[i,1]*ny-w
                if vn<0:
                    e=e0*.8 if vn<-100 else 0.
                    v[i,0]-=(1+e)*vn*nx; v[i,1]-=(1+e)*vn*ny
                    if vn<-260 and it==0: hits[1]+=1
            d=np.sqrt(x[i,0]**2+x[i,1]**2)+1e-6; pen=d-(R-r)
            if pen>0:
                nx=-x[i,0]/d; ny=-x[i,1]/d; x[i,0]+=nx*pen; x[i,1]+=ny*pen; vn=v[i,0]*nx+v[i,1]*ny
                if vn<0:
                    e=e0 if vn<-100 else 0.
                    v[i,0]-=(1+e)*vn*nx; v[i,1]-=(1+e)*vn*ny
                    if vn<-200: hits[1]+=1
    m=0
    for i in range(n):
        s2=v[i,0]**2+v[i,1]**2
        if s2>2000.**2: q=2000/np.sqrt(s2); v[i,0]*=q; v[i,1]*=q
        d=np.sqrt(x[i,0]**2+x[i,1]**2); e,h=mur(d,np.arctan2(x[i,1],x[i,0])-al)
        # touchee par la grosse perle, ou coincee contre l'or
        if (x[i,0]-mx)**2+(x[i,1]-my)**2<(RM+r-1.5)**2 or abs(e)<h+r-8.5: pop[m]=i; m+=1
    return m
def periode(t): return float(np.interp(t,[7,14,50],[TT0,2.0,TT1]))
E1=.86
@nb.njit(cache=True)
def essai(vx,vy,px,py,al0,om):
    # une bille seule : la perle la frole 2 fois puis la touche au 3e passage
    x=np.array([[px,py]]); v=np.array([[vx,vy]]); pop=np.zeros(4,np.int64); hits=np.zeros(2,np.int64); al=al0; t=0.; dt=1/480; k=0; D=np.zeros(8); a1=9.;a2=9.; pr=0.
    z1=1e9; z2=1e9
    while t<9:
        al-=om*dt; t+=dt; m=pas(x,v,1,al,om,dt,hits,pop,.86)
        if m>0: return k,t,D
        z=np.sqrt((x[0,0]-RP[0]*np.cos(al)+RP[1]*np.sin(al))**2+(x[0,1]-RP[0]*np.sin(al)-RP[1]*np.cos(al))**2)-RM-r
        if z1<z2 and z1<z and z1<130:
            if k<8: D[k]=z1
            k+=1
        z2=z1; z1=z
    return 99,t,D
def cherche():
    rng=np.random.default_rng(4); best=None; t0=time.time(); nn=0; ks={}
    while time.time()-t0<25:
        nn+=1; a=rng.uniform(0,2*np.pi); d=rng.uniform(120,440); al0=rng.uniform(0,2*np.pi); e,h=mur(d,a-al0)
        if abs(e)<h+r+4 : continue
        px,py=d*np.cos(a),d*np.sin(a)
        if np.hypot(px-RP[0]*np.cos(al0)+RP[1]*np.sin(al0),py-RP[0]*np.sin(al0)-RP[1]*np.cos(al0))<150: continue
        c=(rng.uniform(-330,330),rng.uniform(-330,200),px,py,al0); k,t,D=essai(*c,2*np.pi/TT0); ks[k]=ks.get(k,0)+1
        if k==2 and 4.6<t<7 and 1.5<D[0]<40 and 1.5<D[1]<40:
            z=D[0]+D[1]
            if best is None or z<best[0]: best=(z,t,c,list(D[:2]))
    print(nn,ks); return best
DF=1.05; FIN=3.1
def ang_fin(q,AF,AL0):
    # apres l'explosion : revient en douceur sur l'angle de la 1re image, pour la boucle
    om0=2*np.pi/TT1; om1=2*np.pi/TT0; D=lambda z:om0*z+(om1-om0)*(min(z,2.)**2/4+max(z-2,0)); man=(AF-AL0-D(FIN))%(2*np.pi); k=q/FIN
    return AF-D(q)-man*k*k*(3-2*k)
def ordre_fin(last,AF,AL0):
    # explosion : la vague part du centre et atteint le bord en DF secondes ; le croissant eclate aussi ce qu'il touche
    x=last-[CX,CY]; d=np.hypot(x[:,0],x[:,1]); q=np.clip(DF*(d/R)**.8+np.random.default_rng(5).normal(0,.03,len(d)),0,2); a=np.arctan2(x[:,1],x[:,0])
    for z in np.arange(0,1.4,1/120):
        al=ang_fin(z,AF,AL0); c_,s_=np.cos(al),np.sin(al); m=np.hypot(x[:,0]-RP[0]*c_+RP[1]*s_,x[:,1]-RP[0]*s_-RP[1]*c_)<RM+r-2
        for i in range(len(d)):
            if q[i]>z:
                e,h=mur(d[i],a[i]-al)
                if m[i] or abs(e)<h+r-7: q[i]=z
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
    v[0]=c[:2]; x[0]=c[2:4]; n=1; al=c[4]; perdu=0; F=[]; ev=[]; hits=np.zeros(2,np.int64); dt=1/FPS/SUB; exp=None; f=0; t1=None; at=[]
    while True:
        t=f/FPS; hits[:]=0; F.append((x[:n].astype(np.float32).copy(),hue[:n].astype(np.float32).copy(),al))
        for s in range(SUB):
            ts=t+s*dt; om=2*np.pi/periode(ts); al-=om*dt; m=pas(x,v,n,al,om,dt,hits,pop,E1 if n==1 else .5)
            if m:
                if t1 is None: t1=ts
                idx=pop[:m].copy(); pp=x[idx].copy(); h0=hue[idx].copy(); keep=np.ones(n,bool); keep[idx]=False; p=n-m
                for A in (x,v,hue): A[:p]=A[:n][keep]
                n=p
                for a in range(m):
                    k=2 if n+len(at)+2<=max(cible(ts),2) else 1
                    hh=(ts-t1)/13.%1; at+=[(hh,0.,ts) for b in range(k)]
                    ev.append(('pop',ts,k,n,float(h0[a]),float(hh),float(pp[a,0]),float(pp[a,1])))
            # naissances : au coeur au debut, puis aussi le long des perles, du cote que la spirale vient de quitter
            for _ in range(1 if n<150 else 2):
                if at and (ts-at[0][2]>.22 or n>30) and (s%2==0 or n>150):
                    ok=None
                    for essai_ in range(14):
                        tt=rng.uniform(2.65,min(TH*.93,3.2+n/60)); q=R0*np.exp(B*tt); q=q-(4.5+.052*q+r+1)/CG
                        if q<RH+r+1: q=RH+r+1
                        a_=tt+al; px,py=q*np.cos(a_),q*np.sin(a_); e,h=mur(q,tt)
                        if abs(e)<h+r-1: continue
                        z=np.min((x[:n,0]-px)**2+(x[:n,1]-py)**2) if n else 1e9
                        if ok is None or z>ok[0]: ok=(z,px,py,a_)
                    if ok is None or (ok[0]<20**2): break
                    hh,w,_t=at.pop(0); sp=rng.uniform(120,330); x[n]=ok[1:3]; w=ok[3]+np.pi+rng.uniform(-.9,.9) if ok[1]**2+ok[2]**2>110**2 else ok[3]+rng.uniform(-.5,.5)
                    v[n]=(sp*np.cos(w),sp*np.sin(w)); hue[n]=hh; n+=1; ev.append(('ne',ts,float(x[n-1,0]),float(x[n-1,1])))
        if n>12: fondre(x,hue,n,.022)
        ev.append(('h',t,int(hits.sum()),n)); f+=1
        if exp is None and n>=cible(99)*.95 and t>TEXP-1.4: exp=t+1.4
        if (exp is not None and t>=exp) or t>tmax: break
    return F,ev,exp
if __name__=='__main__' and not (os.path.exists('sim.npz') and os.environ.get('CI')):
    t0=time.time(); b=json.load(open('depart.json')) if os.path.exists('depart.json') else cherche(); print('depart',b,round(time.time()-t0),flush=True)
    if b is None: sys.exit()
    json.dump(b,open('depart.json','w'))
    F,ev,exp=simuler(b[2]); P=[e for e in ev if e[0]=='pop']; print('1er pop',P[0][1],'pops',len(P),'explosion',exp,'billes',len(F[-1][0]),'calcul',round(time.time()-t0))
    print('en attente a la fin',0); print([(t,len(F[t*60][0])) for t in range(6,82,4) if t*60<len(F)])
    np.savez_compressed('sim.npz',X=np.concatenate([a[0] for a in F])+np.float32([CX,CY]),H=np.concatenate([a[1] for a in F]),N=np.array([len(a[0]) for a in F]),al=np.array([a[2] for a in F]),exp=exp or 0)
    json.dump(ev,open('ev.json','w'))
    print('hors cercle',max(int((np.hypot(a[0][:,0],a[0][:,1])>R-r+2).sum()) for a in F))
