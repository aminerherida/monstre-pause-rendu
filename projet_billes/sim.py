# LA GUEULE : monstre mecanique ; 2 rates, puis chaque bille mangee en recrache 2
import numpy as np, numba as nb, sys, time, json
CX,CY,R=540.,860.,490.; MX,MY,RM=540.,1095.,250.; TH=.97; HUB=48.; LX,LY,SL=203.,953.,.30
r=6.; G=2300.; FPS=60; SUB=8; NMAX=9000; EAT=.68
@nb.njit(cache=True,fastmath=True)
def pas(x,v,n,th,dt,ferme,cap,hits,EAT):
    rr=2*r; gw=int(1080/rr)+2; gh=int(1920/rr)+2
    for i in range(n):
        v[i,1]+=G*dt; x[i,0]+=v[i,0]*dt; x[i,1]+=v[i,1]*dt
    for it in range(4):
        head=-np.ones((gh,gw),np.int32); nxt=-np.ones(n,np.int32)
        for i in range(n):
            a=min(max(int(x[i,0]/rr),0),gw-1); b=min(max(int(x[i,1]/rr),0),gh-1); nxt[i]=head[b,a]; head[b,a]=i
        for i in range(n):
            a=min(max(int(x[i,0]/rr),0),gw-1); b=min(max(int(x[i,1]/rr),0),gh-1)
            for bb in range(max(b-1,0),min(b+2,gh)):
                for aa in range(max(a-1,0),min(a+2,gw)):
                    j=head[bb,aa]
                    while j>=0:
                        if j>i:
                            dx=x[j,0]-x[i,0]; dy=x[j,1]-x[i,1]; d2=dx*dx+dy*dy
                            if d2<rr*rr:
                                if d2<1e-6: dx=.01*(i%7-3); dy=.01; d2=dx*dx+dy*dy
                                d=np.sqrt(d2); nx=dx/d; ny=dy/d; ov=rr-d; p=min(ov*.42,1.6)
                                x[i,0]-=nx*p; x[i,1]-=ny*p; x[j,0]+=nx*p; x[j,1]+=ny*p
                                vn=(v[j,0]-v[i,0])*nx+(v[j,1]-v[i,1])*ny; bi=min(max(ov-.4,0.)*45,170.)
                                if vn<bi:
                                    e=.5 if vn<-150 else 0.
                                    q=max(-(1+e)*vn,bi-vn)*.5
                                    v[i,0]-=nx*q; v[i,1]-=ny*q; v[j,0]+=nx*q; v[j,1]+=ny*q
                                    if vn<-260: hits[0]+=1
                        j=nxt[j]
        for i in range(n):
            for etape in range(3):
                nx=0.;ny=0.;pen=0.
                X=x[i,0]-CX; Y=x[i,1]; s=1. if X>=0 else -1.; ax=abs(X)
                if etape==0:
                    d=np.sqrt(X*X+(Y-CY)**2)
                    if d>R-r: nx=-X/d; ny=-(Y-CY)/d; pen=d-(R-r)
                elif etape==1:
                    if ax>LX-4 and not cap[i]:
                        L=np.sqrt(1+SL*SL); dist=((LY-(ax-LX)*SL)-Y)/L
                        if dist<r: nx=-s*SL/L; ny=-1/L; pen=min(r-dist,7.)
                else:
                    dy=Y-MY; ro=np.sqrt(X*X+dy*dy)+1e-6; ph=np.arctan2(ax,-dy)
                    if cap[i]:
                        m=max(th-r/ro,0.)
                        if ro>EAT*RM: k=EAT*RM/ro; x[i,0]=CX+X*k; x[i,1]=MY+dy*k; ro=EAT*RM
                        if ro<HUB+r: ro=HUB+r
                        if ph>m: ph=m; v[i,0]*=.5
                        x[i,0]=CX+s*ro*np.sin(ph); x[i,1]=MY-ro*np.cos(ph)
                        continue
                    if ro<RM+r:
                        rad=RM+r-ro
                        if ferme: nx=X/ro; ny=dy/ro; pen=min(rad,5.)
                        elif ph<th:
                            pl=r-ro*np.sin(th-ph)
                            if ro<HUB+r: nx=X/ro; ny=dy/ro; pen=HUB+r-ro
                            elif pl>0:
                                if rad<pl: nx=X/ro; ny=dy/ro; pen=rad
                                else: nx=-s*np.cos(th); ny=-np.sin(th); pen=pl
                        else:
                            pl=r+ro*np.sin(min(ph-th,1.5))
                            if rad<pl: nx=X/ro; ny=dy/ro; pen=min(rad,7.)
                            else: nx=-s*np.cos(th); ny=-np.sin(th); pen=min(pl,9.)
                if pen>0:
                    x[i,0]+=nx*pen; x[i,1]+=ny*pen; vn=v[i,0]*nx+v[i,1]*ny
                    if vn<0:
                        e=.55 if vn<-120 else 0.
                        v[i,0]-=(1+e)*vn*nx; v[i,1]-=(1+e)*vn*ny
                        if vn<-260: hits[1]+=1
def sm(u): u=min(max(u,0.),1.); return u*u*(3-2*u)
T1,T2,T3=.60,1.85,3.30; FERM=.13; OUV=.20
def ouverture(ts,bites,miss):
    # bites/miss = instants de fermeture complete
    th=TH
    for b,h in miss+bites:
        if ts>=b-FERM and ts<b: u=(ts-b+FERM)/FERM; th=min(th,TH*(1-u**2.4))
        elif b<=ts<b+h: th=0.
        elif b+h<=ts<b+h+OUV: th=min(th,TH*sm((ts-b-h)/OUV))
    return th
def simuler(P0=2.95,P1=.92,NEXP=4050,seed=5,tmax=75):
    rng=np.random.default_rng(seed)
    x=np.zeros((NMAX,2)); v=np.zeros((NMAX,2)); hue=np.zeros(NMAX); cap=np.zeros(NMAX,np.uint8)
    p0=np.array([500.,427.6]); h1=np.array([MX+36,MY-253.4]); h2=np.array([MX-87,MY-240.7]); h3=np.array([MX-4,MY-96])
    arc=[(0.,T1,p0,h1),(T1,T2,h1,h2),(T2,T3-.10,h2,h3)]
    def script(t):
        for a,b,p,q in arc:
            if t<b: D=b-a; vy=(q[1]-p[1]-.5*G*D*D)/D; u=t-a; return np.array([p[0]+(q[0]-p[0])*u/D,p[1]+vy*u+.5*G*u*u]),np.array([(q[0]-p[0])/D,vy+G*u])
        return h3.copy(),np.zeros(2)
    n=1; miss=[(T1-.06,.24),(T2-.06,.24)]; bites=[(T3,.13)]; k=0; F=[]; ev=[('rate',T1-.06,0,1),('rate',T2-.06,0,1)]; hist=[]; hits=np.zeros(3,np.int64); E=None; exp=None; f=0; pris=-1; eat=.82; P=2.
    while True:
        t=f/FPS; hits[:]=0
        for s in range(SUB):
            ts=t+s/FPS/SUB; dt=1/FPS/SUB
            bt=bites[-1][0]; th=ouverture(ts,bites[-2:],miss)
            if ts<T3: x[0],v[0]=script(ts)
            else:
                pass
            if ts>=bt-FERM and pris<len(bites) :
                pris=len(bites); eat=.82 if n<130 else .56; X=x[:n,0]-MX; dy=x[:n,1]-MY; ro=np.hypot(X,dy); ph=np.arctan2(abs(X),-dy)
                q=(ro<eat*RM)&(ph<TH+.05); cap[:n]=q
                b=(~q)&(ro<RM+40)&(ph<TH+.1); v[:n][b]=np.stack([X[b]/ro[b],dy[b]/ro[b]],1)*650
            if ts>=bt:
                q=cap[:n]>0; c=int(q.sum()); m=n-c
                for A in (x,v,hue): A[:m]=A[:n][~q]
                cap[:]=0; n=m; k+=1; nn=c*(3 if c==1 else 2); D=min(.34,.06+nn/900.)
                E=[bt+.10,nn,0,D,k]; ev.append(('clap',bt,c,n+nn)); hist.append((round(bt,1),c,n+nn))
                if n>25:
                    A=1550*min(1,n/800)**.5*float(np.clip(P/2.0,.5,1)); dx=(x[:n,0]-CX)/330.; dy=np.maximum(850-x[:n,1],0)/620.
                    w=A*np.exp(-dx*dx-dy)*rng.uniform(.75,1.1,n); v[:n,1]-=w; v[:n,0]+=(x[:n,0]-CX)*.0015*w
                P=float(np.interp(n+nn,[45,200],[1.60,2.15])) if n+nn<200 else max(P1,float(np.interp(bt,[17,56],[2.15,P1])))
                bites.append((bt+P,.13))
                if n+nn>=NEXP and exp is None: exp=bt+1.35; bites[-1]=(bt+9,.13)
            if E is not None and ts>=E[0]:
                due=int(np.ceil(min(1,(ts-E[0]+dt)/E[3])*E[1]))
                while E[2]<due and n<NMAX-1:
                    u=rng.uniform(-1,1) if E[1]>6 else (E[2]/max(E[1]-1,1)*2-1)*.9; a=u*max(th-.12,.02)*.85; ro=rng.uniform(70,130) if E[1]>6 else 90
                    sp=rng.uniform(.74,1.0)*1720 if E[1]>60 else rng.uniform(.965,1.0)*1600
                    x[n]=(MX+ro*np.sin(a),MY-ro*np.cos(a)); v[n]=(u*(330 if E[1]>60 else 95)+rng.normal(0,8),-sp); hue[n]=(E[4]*.095+.09*E[2]/max(E[1],1))%1; cap[n]=0; n+=1; E[2]+=1
            if ts>=T3:
                pas(x,v,n,th,dt,bool(bites[-1][0]-FERM<=ts or th<.02),cap,hits,eat)
                sp=np.hypot(v[:n,0],v[:n,1]); b=sp>2600
                if b.any(): v[:n][b]*=(2600/sp[b])[:,None]
        F.append((x[:n].astype(np.float32).copy(),hue[:n].astype(np.float32).copy(),float(ouverture(t,bites[-2:],miss)))); ev.append(('h',t,int(hits.sum()),n)); f+=1
        if (exp is not None and t>=exp) or t>tmax: break
    print(hist); print('explosion',exp,'billes',n); return F,ev,exp
if __name__=='__main__':
    t0=time.time(); F,ev,exp=simuler(); print('calcul',round(time.time()-t0),'s')
    np.savez_compressed('sim.npz',X=np.concatenate([a[0] for a in F]).astype(np.float32),H=np.concatenate([a[1] for a in F]).astype(np.float32),N=np.array([len(a[0]) for a in F]),g=np.array([a[2] for a in F]),exp=exp or 0)
    json.dump(ev,open('ev.json','w'))
    bad=0
    for a in F[215:]:
        X=a[0]; ro=np.hypot(X[:,0]-MX,X[:,1]-MY); ph=np.arctan2(abs(X[:,0]-MX),-(X[:,1]-MY)); bad=max(bad,int(((ro<RM-6)&(ph>a[2]+.12)&(ro>70)).sum()))
    print('max billes dans le metal',bad,' hors boule',max(int((np.hypot(a[0][:,0]-CX,a[0][:,1]-CY)>R+4).sum()) for a in F))
    y=F[-1][0]; print('rempli',len(np.unique((y//14).astype(int),axis=0))*196/430000)
