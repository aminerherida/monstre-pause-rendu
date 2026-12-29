# LE MANEGE : le monstre tourne au bout d'un bras, gueule en avant. 2 rates, puis chaque bille mangee en recrache 2 par l'arriere
import numpy as np, numba as nb, time, json
CX,CY,R=540.,860.,490.; OR,RM=302.,180.; TH=.97; HUB=34.; MOYEU=42.
r=7.; G=2300.; FPS=60; SUB=10; NMAX=9000; TT0,TT1=1.70,.98; DE=.60; LIM=108
@nb.njit(cache=True,fastmath=True)
def pas(x,v,n,al,om,th,dt,ferme,cap,hits,EAT):
    rr=2*r; gw=int(1080/rr)+2; gh=int(1920/rr)+2
    sa=np.sin(al-DE); ca=np.cos(al-DE); MX=CX+OR*np.sin(al); MY=CY-OR*np.cos(al)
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
                                d=np.sqrt(d2); nx=dx/d; ny=dy/d; ov=rr-d; p=min(ov*.42,1.8)
                                x[i,0]-=nx*p; x[i,1]-=ny*p; x[j,0]+=nx*p; x[j,1]+=ny*p
                                vn=(v[j,0]-v[i,0])*nx+(v[j,1]-v[i,1])*ny; bi=min(max(ov-.4,0.)*45,170.)
                                if vn<bi:
                                    e=.45 if vn<-150 else 0.
                                    q=max(-(1+e)*vn,bi-vn)*.5
                                    v[i,0]-=nx*q; v[i,1]-=ny*q; v[j,0]+=nx*q; v[j,1]+=ny*q
                                    if vn<-260: hits[0]+=1
                        j=nxt[j]
        for i in range(n):
            for etape in range(3):
                nx=0.;ny=0.;pen=0.;ux=0.;uy=0.;X=x[i,0]-CX;Y=x[i,1]-CY;d=np.sqrt(X*X+Y*Y)+1e-6
                if etape==2:
                    if d>R-r: nx=-X/d; ny=-Y/d; pen=d-(R-r)
                elif etape==1:
                    if d<MOYEU+r: nx=X/d; ny=Y/d; pen=MOYEU+r-d
                else:
                    DX=x[i,0]-MX; DY=x[i,1]-MY; a=DX*ca+DY*sa; b=-DX*sa+DY*ca; ro=np.sqrt(a*a+b*b)+1e-6; s=1. if b>=0 else -1.; ph=np.arctan2(abs(b),a)
                    ux=-om*Y; uy=om*X; la=0.;lb=0.
                    if cap[i]:
                        m=max(th-r/ro,0.); ro=min(max(ro,HUB+r),EAT*RM); ph=min(ph,m); a=ro*np.cos(ph); b=s*ro*np.sin(ph)
                        x[i,0]=MX+a*ca-b*sa; x[i,1]=MY+a*sa+b*ca; v[i,0]=ux; v[i,1]=uy; continue
                    if ro<RM+r:
                        rad=RM+r-ro
                        if ferme: la=a/ro; lb=b/ro; pen=min(rad,12.)
                        elif ph<th:
                            pl=r-ro*np.sin(min(th-ph,1.57))
                            if ro<HUB+r: la=a/ro; lb=b/ro; pen=HUB+r-ro
                            elif pl>0:
                                if rad<pl: la=a/ro; lb=b/ro; pen=rad
                                else: la=np.sin(th); lb=-s*np.cos(th); pen=pl
                        else:
                            pl=r+ro*np.sin(min(ph-th,1.5))
                            if rad<pl: la=a/ro; lb=b/ro; pen=min(rad,12.)
                            else: la=np.sin(th); lb=-s*np.cos(th); pen=min(pl,12.)
                        nx=la*ca-lb*sa; ny=la*sa+lb*ca
                if pen>0:
                    x[i,0]+=nx*pen; x[i,1]+=ny*pen; vn=(v[i,0]-ux)*nx+(v[i,1]-uy)*ny
                    if vn<0:
                        e=.35 if vn<-120 else 0.
                        v[i,0]-=(1+e)*vn*nx; v[i,1]-=(1+e)*vn*ny
                        if vn<-260: hits[1]+=1
def sm(u): u=min(max(u,0.),1.); return u*u*(3-2*u)
FERM,HOLD,OUV=.10,.09,.13
def tete(al): return np.array([CX+OR*np.sin(al),CY-OR*np.cos(al)]),np.array([np.cos(al-DE),np.sin(al-DE)])
def theta(ts,L):
    th=TH
    for b in L:
        if b-FERM<=ts<b: u=max((ts-b+FERM)/FERM,0.); th=min(th,TH*(1-u**2.2))
        elif b<=ts<b+HOLD: th=0.
        elif b+HOLD<=ts<b+HOLD+OUV: th=min(th,TH*sm((ts-b-HOLD)/OUV))
    return th
TB=.69; AL0=np.pi-2*np.pi*TB/TT0                      # tete en bas a t=TB
al_=lambda t: AL0+2*np.pi*t/TT0
TC=TB+TT0-.235; TM=TB+2*TT0-.13                        # choc sur le museau ferme ; gobage
def points():
    m,d=tete(al_(TC)); tip=m+(d*np.cos(1.26)+np.array([d[1],-d[0]])*np.sin(1.26)*np.sign(np.dot(np.array([d[1],-d[0]]),np.array([CX,CY])-m)))*(RM+r+1); m,d=tete(al_(TM)); gob=m+d*(RM*.52)
    m,_=tete(np.pi); x1=612.; h1=np.array([x1,m[1]-np.sqrt((RM+r)**2-(x1-m[0])**2)]); 
    sol=lambda X: np.array([X,CY+np.sqrt((R-r)**2-(X-CX)**2)])
    return [(0.,TB,np.array([x1,h1[1]-.5*G*TB*TB]),h1),(TB,TB+1.15,h1,sol(705.)),(TB+1.15,TC,sol(705.),tip),(TC,TC+1.46,tip,sol(655.)),(TC+1.46,TM,sol(655.),gob)]
ARC=points()
def script(t):
    for a,b,p,q in ARC:
        if t<b: break
    D=b-a; vy=(q[1]-p[1]-.5*G*D*D)/D; u=min(t,b)-a; return np.array([p[0]+(q[0]-p[0])*u/D,p[1]+vy*u+.5*G*u*u]),np.array([(q[0]-p[0])/D,vy+G*u])
def periode(t): return float(np.interp(t,[TM,9,54],[TT0,1.60,TT1]))
def simuler(NEXP=4080,seed=5,tmax=70):
    rng=np.random.default_rng(seed)
    x=np.zeros((NMAX,2)); v=np.zeros((NMAX,2)); hue=np.zeros(NMAX); cap=np.zeros(NMAX,np.uint8)
    n=1; RT=[TB-.05,TC-.03]; clos=list(RT); al=AL0; k=0; F=[]; ev=[('rate',a,0,1) for a in RT]; hist=[]; hits=np.zeros(3,np.int64); E=None; exp=None; f=0; prev=None; der=TM; om=0
    dt=1/FPS/SUB; mx=0
    while True:
        t=f/FPS; hits[:]=0
        F.append(None); ai,thi,xi,hi=al,theta(t,clos[-3:]),None,None
        if t<TM: x[0],v[0]=script(t)
        F[-1]=(x[:n].astype(np.float32).copy(),hue[:n].astype(np.float32).copy(),float(thi),float(al%(2*np.pi)))
        for s in range(SUB):
            ts=t+s*dt; T=TT0 if ts<TM else periode(ts); om=2*np.pi/T
            if exp is not None: q=np.clip((ts-(exp-1.45))/.55,0,1); om*=(1-q)**1.5
            al+=om*dt; th=theta(ts,clos[-3:]); M,d=tete(al)
            if ts<TM: x[0],v[0]=script(ts)
            # decision de mordre
            if prev is None:
                if ts>=TM-.02 and k==0: go=True
                elif k>0 and ts>der+max(.42,.86*T) and exp is None:
                    D=x[:n]-M; a=D@d; b=D@np.array([-d[1],d[0]]); ro=np.hypot(a,b); ph=np.arctan2(abs(b),a); c=int(((ro<(1.14 if n<350 else .9)*RM)&(ph<TH)).sum())
                    mx=max(mx,c); bas=np.cos(al)<-.55 and np.sin(al)<-.0
                    go=c>=max(1,min(.5*n,62)) or (c>=1 and c<.93*mx and mx>=max(1,.13*min(n,330))) or (ts>der+1.25*T and c>=max(2,.05*min(n,300)))
                else: go=False
                if go:
                    prev=ts+FERM; clos.append(prev); mx=0
                    D=x[:n]-M; a=D@d; b=D@np.array([-d[1],d[0]]); ro=np.hypot(a,b); ph=np.arctan2(abs(b),a); q=(ro<(1.14 if n<350 else .9)*RM)&(ph<TH+.06)
                    if q.sum()>LIM: o=np.sort(ro[q])[LIM]; q&=ro<o
                    cap[:n]=q
            if prev is not None and ts>=prev:
                q=cap[:n]>0; c=int(q.sum()); m=n-c
                for A in (x,v,hue): A[:m]=A[:n][~q]
                cap[:]=0; n=m; k+=1; nn=c*(3 if k==1 else 2); E=[ts+.02,nn,0,min(.26,.05+nn/700.),k]; ev.append(('clap',prev,c,n+nn)); hist.append((round(prev,1),c,n+nn)); der=prev; prev=None
                if n>10:
                    D=x[:n]-M; q=np.hypot(D[:,0],D[:,1])+1; w=(700*np.exp(-(q-RM)/170)*rng.uniform(.6,1.2,n))[:,None]; v[:n]+=D/q[:,None]*w
                if n+nn>=NEXP and exp is None: exp=ts+1.75
            if E is not None and ts>=E[0]:
                due=int(np.ceil(min(1,(ts-E[0]+dt)/E[3])*E[1]))
                while E[2]<due and n<NMAX-1:
                    u=rng.uniform(-1,1) if E[1]>6 else E[2]/max(E[1]-1,1)*2-1; pe=np.array([-d[1],d[0]]); ro=RM+r+rng.uniform(2,16); aa=u*.75
                    X=M-d*ro*np.cos(aa)+pe*ro*np.sin(aa); q=X-[CX,CY]; dd=np.hypot(*q)
                    if dd>R-r-1: X=np.array([CX,CY])+q*(R-r-1)/dd
                    x[n]=X; v[n]=-d*rng.uniform(450,1000)+pe*u*420+np.array([0,-260.])*(E[1]<60); hue[n]=(k*.071+.07*E[2]/max(E[1],1))%1; cap[n]=0; n+=1; E[2]+=1
            if ts>=TM:
                pas(x,v,n,al,om,th,dt,bool(prev is not None or th<.02),cap,hits,.88)
                sp=np.hypot(v[:n,0],v[:n,1]); b=sp>2600
                if b.any(): v[:n][b]*=(2600/sp[b])[:,None]
        ev.append(('h',t,int(hits.sum()),n)); f+=1
        if (exp is not None and t>=exp) or t>tmax: break
    print(hist); print('explosion',exp,'billes',n); return F,ev,exp
if __name__=='__main__':
    for tt in np.arange(0,TM,.01):
        m,_=tete(al_(tt)); p=script(tt)[0]; q=np.hypot(*(p-m)); 
        if q<RM+r-3 and tt<TM-.14: print('ALERTE bille dans la tete',round(tt,2),round(q))
        if np.hypot(*(p-[CX,CY]))>R or np.hypot(*(p-[CX,CY]))<MOYEU+r: print('ALERTE hors zone',round(tt,2),p)
    t0=time.time(); F,ev,exp=simuler(); print('calcul',round(time.time()-t0),'s')
    np.savez_compressed('sim.npz',X=np.concatenate([a[0] for a in F]),H=np.concatenate([a[1] for a in F]),N=np.array([len(a[0]) for a in F]),g=np.array([a[2] for a in F]),al=np.array([a[3] for a in F]),exp=exp or 0)
    json.dump(ev,open('ev.json','w'))
    bad=0
    for a in F[260:]:
        M,d=tete(a[3]); D=a[0]-M; aa=D@d; b=D@np.array([-d[1],d[0]]); ro=np.hypot(aa,b); ph=np.arctan2(abs(b),aa); bad=max(bad,int(((ro<RM-12)&(ph>a[2]+.2)).sum()))
    print('max dans le metal',bad,'hors boule',max(int((np.hypot(a[0][:,0]-CX,a[0][:,1]-CY)>R+4).sum()) for a in F))
