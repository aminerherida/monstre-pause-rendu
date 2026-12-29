# Moteur "billes" : machoires qui ecrasent, chaque bille ecrasee en donne 2
import numpy as np, numba as nb, sys, time
CX,CY,R=540.,860.,490.; W=120.; TOP=1132.; BOT=1250.; SL=.48; r=6.; G=2300.
BL=1500.; BH=620.; FPS=60; SUB=8; NMAX=9000
@nb.njit(cache=True,fastmath=True)
def pas(x,v,n,g,dt,ferme,cap,hits):
    rr=2*r; cs=rr; gw=int(1080/cs)+2; gh=int(1920/cs)+2
    for i in range(n):
        v[i,1]+=G*dt; x[i,0]+=v[i,0]*dt; x[i,1]+=v[i,1]*dt
    for it in range(4):
        head=-np.ones((gh,gw),np.int32); nxt=-np.ones(n,np.int32)
        for i in range(n):
            a=min(max(int(x[i,0]/cs),0),gw-1); b=min(max(int(x[i,1]/cs),0),gh-1)
            nxt[i]=head[b,a]; head[b,a]=i
        for i in range(n):
            a=min(max(int(x[i,0]/cs),0),gw-1); b=min(max(int(x[i,1]/cs),0),gh-1)
            for bb in range(max(b-1,0),min(b+2,gh)):
                for aa in range(max(a-1,0),min(a+2,gw)):
                    j=head[bb,aa]
                    while j>=0:
                        if j>i:
                            dx=x[j,0]-x[i,0]; dy=x[j,1]-x[i,1]; d2=dx*dx+dy*dy
                            if d2<rr*rr:
                                d=np.sqrt(d2)+1e-6
                                if d2<1e-6: dx=.01*(i%7-3); dy=.01; d=np.sqrt(dx*dx+dy*dy)
                                nx=dx/d; ny=dy/d; ov=rr-d; p=min(ov*.42,1.6)
                                x[i,0]-=nx*p; x[i,1]-=ny*p; x[j,0]+=nx*p; x[j,1]+=ny*p
                                vn=(v[j,0]-v[i,0])*nx+(v[j,1]-v[i,1])*ny
                                bi=min(max(ov-.4,0.)*45,170.)
                                if vn<bi:
                                    e=.5 if vn<-150 else 0.
                                    q=max(-(1+e)*vn,bi-vn)*.5
                                    v[i,0]-=nx*q; v[i,1]-=ny*q; v[j,0]+=nx*q; v[j,1]+=ny*q
                                    if vn<-260: hits[0]+=1
                        j=nxt[j]
        for i in range(n):
            X=x[i,0]-CX; Y=x[i,1]; s=1. if X>=0 else -1.; ax=abs(X)
            nx=0.; ny=0.; pen=0.
            # cercle
            dy=Y-CY; d=np.sqrt(X*X+dy*dy)
            if d>R-r:
                nx=-X/d; ny=-dy/d; pen=d-(R-r); x[i,0]+=nx*pen; x[i,1]+=ny*pen
                vn=v[i,0]*nx+v[i,1]*ny
                if vn<0:
                    e=.6 if vn<-120 else 0.
                    v[i,0]-=(1+e)*vn*nx; v[i,1]-=(1+e)*vn*ny
                    if vn<-260: hits[1]+=1
                X=x[i,0]-CX; Y=x[i,1]; ax=abs(X); s=1. if X>=0 else -1.
            pen=0.
            if cap[i]:
                if Y<TOP+r: x[i,1]=TOP+r; v[i,1]=max(v[i,1],0.)
                if Y>BOT-r: x[i,1]=BOT-r; v[i,1]=min(v[i,1],0.)
                m=max(g-r,1.)
                if ax>m: x[i,0]=CX+s*m; v[i,0]=0.
                continue
            if ax>=W:
                L=np.sqrt(1+SL*SL); dist=((TOP-(ax-W)*SL)-Y)/L
                if dist<r: nx=-s*SL/L; ny=-1/L; pen=r-dist
            elif ax>=g or (ferme and Y>TOP-r):
                if Y>TOP-r and (ferme or Y<TOP+r*1.5): ny=-1.; pen=Y-(TOP-r)
                elif Y>TOP: nx=-s; pen=ax-(g-r)
            else:
                if Y>BOT-r: ny=-1.; pen=Y-(BOT-r)
                if Y>TOP:
                    if ax>g-r:
                        x[i,0]=CX+s*(g-r)
                        if v[i,0]*s>0: v[i,0]*=-.4
                else:
                    ex=ax-g; ey=Y-TOP; dd=np.sqrt(ex*ex+ey*ey)
                    if dd<r and dd>1e-3: nx=s*ex/dd; ny=ey/dd; pen=r-dd
            if pen>0:
                pen=min(pen,40.)
                x[i,0]+=nx*pen; x[i,1]+=ny*pen
                vn=v[i,0]*nx+v[i,1]*ny
                if vn<0:
                    e=.5 if vn<-120 else 0.
                    v[i,0]-=(1+e)*vn*nx; v[i,1]-=(1+e)*vn*ny
                    if vn<-260: hits[2]+=1
def ouverture(ph):
    # ph = secondes depuis le claquement ; positions des machoires (150 ouvert, 0 ferme)
    return None
def simuler(P0=2.95,P1=2.62,NEXP=4150,seed=4,tmax=75,verbose=True):
    rng=np.random.default_rng(seed)
    x=np.zeros((NMAX,2)); v=np.zeros((NMAX,2)); hue=np.zeros(NMAX); cap=np.zeros(NMAX,np.uint8); age=np.zeros(NMAX)
    n=1; x[0]=(CX-6,560.); v[0]=(0,250.)
    F=[]; ev=[]; hits=np.zeros(3,np.int64); clap=.86; k=0; emis=[]; fin=None; H=0.; hist=[]
    closing=.13; t=0.; f=0; exp=None
    while True:
        t=f/FPS; hits[:]=0
        for s in range(SUB):
            ts=t+s/FPS/SUB; dt=1/FPS/SUB
            hold=.12+(.03+emis[-1][3] if emis else 0)
            prev=emis[-1][0] if emis else -9
            if ts<prev+hold: g=0.
            elif ts<prev+hold+.4: u=(ts-prev-hold)/.4; g=W*(u*u*(3-2*u))
            else: g=W
            if ts>clap-closing:
                u=(ts-clap+closing)/closing; g=min(g,W*(1-u**2.2))
                if not cap[:n].any() and u<.3:
                    q=(x[:n,1]>TOP-2)&(abs(x[:n,0]-CX)<W); cap[:n][q]=1
            if ts>=clap:
                q=cap[:n]>0; c=int(q.sum()); keep=~q
                if n-c>=0:
                    m=n-c
                    for A in (x,v,hue,age): A[:m]=A[:n][keep]
                    cap[:]=0; n=m
                nn=c*2; k+=1
                if n>40:
                    A=BL*min(1,n/900)**.5; dx=(x[:n,0]-CX)/300.; dy=np.maximum(TOP-x[:n,1],0)/BH
                    w=A*np.exp(-dx*dx-dy)*rng.uniform(.75,1.1,n); v[:n,1]-=w; v[:n,0]+=(x[:n,0]-CX)*.0016*w+rng.normal(0,60,n)*w/1000
                D=min(.5,nn/900.); 
                emis.append([clap,nn,0,D,k]); ev.append(('clap',clap,c,n+nn))
                hist.append((round(clap,1),c,n+nn))
                P=P0+(P1-P0)*min(clap/70,1); clap+=max(P,D+.12+.4+.35)
                if n+nn>=NEXP and exp is None: exp=emis[-1][0]+D*.75
            for E in emis[-1:]:
                due=E[1] if E[3]==0 else int(min(1,(ts-E[0]+dt)/E[3])*E[1])
                hw=min(12+E[1]*.6,W-10)
                while E[2]<due and n<NMAX-1:
                    u=rng.uniform(-1,1) if E[1]>2 else (E[2]*2-1)*.55
                    sp=rng.uniform(.72,1.0) if E[1]>4 else rng.uniform(.8,.95)
                    x[n]=(CX+u*hw,TOP-r-rng.uniform(0,14)); v[n]=(u*430+rng.normal(0,30),-1690*sp)
                    hue[n]=(E[4]*.095+.09*E[2]/max(E[1],1))%1; age[n]=ts; cap[n]=0; n+=1; E[2]+=1
            pas(x,v,n,g,dt,g<W*.97 and ts>clap-closing or g<1,cap,hits)
            sp=np.hypot(v[:n,0],v[:n,1]); b=sp>2600; 
            if b.any(): v[:n][b]*=(2600/sp[b])[:,None]
        F.append((x[:n].astype(np.float32).copy(),hue[:n].astype(np.float32).copy(),float(g)))
        ev.append(('h',t,int(hits.sum()),n)); f+=1
        if exp is not None and t>=exp: break
        if t>tmax: break
    # taux de compression reel : part de la boule remplie
    y=x[:n]; g2=np.unique((y//14).astype(int),axis=0); 
    if verbose: print('surface occupee',len(g2)*196/560000)
    if verbose: print(hist); print('explosion',exp,'billes',n)
    return F,ev,exp,n,v[:n].copy()
if __name__=='__main__':
    t0=time.time(); F,ev,exp,n,vf=simuler()
    print('calcul',round(time.time()-t0),'s')
    np.savez('sim.npz',X=np.concatenate([a[0] for a in F]),H=np.concatenate([a[1] for a in F]),N=np.array([len(a[0]) for a in F]),g=np.array([a[2] for a in F]),exp=exp or 0,vf=vf)
    import json; json.dump(ev,open('ev.json','w'))
    print('fuites',[(i,int((np.hypot(a[0][:,0]-CX,a[0][:,1]-CY)>R+4).sum())) for i,a in enumerate(F) if (np.hypot(a[0][:,0]-CX,a[0][:,1]-CY)>R+4).any()][:5])
