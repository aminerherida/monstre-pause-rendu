# rendu.py video a b sortie | rendu.py img t1,t2,... sortie
import numpy as np, numba as nb, cv2, sys, subprocess, json
from sim import CX,CY,R,r,B,R0,R1,TH,CG,SG,RM,RH,RP,DF,FIN,ordre_fin,ang_fin,TA,AB,TV,vol
cv2.setNumThreads(1); WW,HH,FPS=1080,1920,60
Z=np.load('sim.npz'); X=Z['X'];HU=Z['H'];N=Z['N'];O=np.concatenate([[0],np.cumsum(N)]);AL=Z['al'];NS=len(N); TE=NS/FPS; NF=NS+int(FIN*FPS+.5)
PO=[e for e in json.load(open('ev.json')) if e[0]=='pop']; PT=np.array([e[1] for e in PO]); PB=np.array([e[2] for e in PO])
# palette (BGR) : turquoise, bleu, violet, rose, corail, ambre
PAL=np.array([[.26,.86,.80],[.30,.60,1.],[.56,.42,1.],[.98,.42,.76],[1.,.47,.40],[1.,.76,.36]])[:,::-1]
def coul(h):
    h=(np.asarray(h,float)%1)*6; i=h.astype(int)%6; k=h-np.floor(h); k=(k*k*(3-2*k))[...,None]; return PAL[i]*(1-k)+PAL[(i+1)%6]*k
@nb.njit(cache=True,fastmath=True)
def billes(im,x,c,rad,al):
    for i in range(len(x)):
        px,py=x[i]; R_=rad[i]; m=R_+1.5
        if R_<.5: continue
        for yy in range(max(int(py-m),0),min(int(py+m)+2,1920)):
            for xx in range(max(int(px-m),0),min(int(px+m)+2,1080)):
                dx=xx+.5-px; dy=yy+.5-py; d=np.sqrt(dx*dx+dy*dy); a=min(max(R_+.5-d,0.),1.)*al
                if a>0:
                    q=d/R_; g=(-dx*.5-dy*.85)/R_; sh=.80+.26*g-.16*q*q*q; hh=max(0.,g-.30)*.42*(1-q*q)*1.6
                    for k in range(3): im[yy,xx,k]=im[yy,xx,k]*(1-a)+min(c[i,k]*sh+hh,1.)*a
@nb.njit(cache=True,fastmath=True)
def rond(im,px,py,rad,w,c0,c1,c2,al):
    # w=0 : disque plein ; sinon anneau d'epaisseur w (lumiere ajoutee)
    m=rad+w+2; c=(c0,c1,c2)
    for yy in range(max(int(py-m),0),min(int(py+m)+2,1920)):
        for xx in range(max(int(px-m),0),min(int(px+m)+2,1080)):
            d=np.sqrt((xx+.5-px)**2+(yy+.5-py)**2)
            a=min(max(rad+.5-d,0.),1.) if w==0 else min(max(w*.5+.5-abs(d-rad),0.),1.)
            if a>0:
                for k in range(3): im[yy,xx,k]+=(1-min(im[yy,xx,k],1.))*c[k]*a*al
# decor fixe
yy,xx=np.mgrid[0:HH,0:WW].astype(np.float32); d=np.hypot(xx+.5-CX,yy+.5-CY)
BASE=np.array([.040,.024,.021],np.float32)*(1.25-.45*np.clip(d/1100,0,1))[...,None]+np.clip(R-d+.5,0,1)[...,None]*np.array([.034,.019,.017],np.float32)*(1.2-.6*d/R)[...,None]
LIG=np.clip(3.2-abs(d-(R+3)),0,1); BASE=BASE*(1-LIG[...,None])+LIG[...,None]*np.array([.86,.80,.78],np.float32)
t=np.zeros((HH,WW),np.uint8); te='@viensdansmaville'; fo=cv2.FONT_HERSHEY_DUPLEX; (tw,th),_=cv2.getTextSize(te,fo,.8,1); cv2.putText(t,te,(int(CX-tw/2),1492),fo,.8,255,1,cv2.LINE_AA); LIG=np.clip(1.3-abs(d-(R+12)),0,1)*.5; BASE+=LIG[...,None]*np.array([.6,.55,.52],np.float32); BASE+=(t/255.*.42).astype(np.float32)[...,None]; del xx,yy,d,t
# spirale d'or : formes et pentes calculees une fois, lumiere recalculee a chaque image (elle reste fixe quand la piece tourne)
S=2; W=1000; NOR=np.array([1,-B])*CG
def piece():
    yy,xx=np.mgrid[0:W*S,0:W*S].astype(np.float32); x=(xx+.5)/S-W/2; y=(yy+.5)/S-W/2; d=np.hypot(x,y); ph=np.arctan2(y,x); aa=lambda z:np.clip(z*S+.5,0,1)
    be=np.full(d.shape,1e9,np.float32); sg=be.copy(); ha=np.ones_like(be)
    for k in range(3):
        t=ph%(2*np.pi)+2*np.pi*k; q=R0*np.exp(B*t); e=(d-q)*CG; m=(t<=TH)&(abs(e)<be); be[m]=abs(e)[m]; sg[m]=e[m]; ha[m]=np.maximum((4.5+.045*q[m])*np.clip((TH-t[m])/TA,0,1)**.8,.9)
    w=np.zeros((3,)+d.shape,np.float32); sx=np.zeros_like(d); sy=np.zeros_like(d); ex=np.zeros_like(d); ey=np.zeros_like(d)
    def over(m,a): w[:]*=1-a; w[m]+=a
    u=np.clip(sg/ha,-1,1); A=aa(ha-be); nx=np.cos(ph)*CG+np.sin(ph)*SG; ny=np.sin(ph)*CG-np.cos(ph)*SG; z=np.sign(u)*abs(u)**1.4
    over(0,A); sx[:]=nx*z; sy[:]=ny*z; over(1,A*aa((.6-abs(u))*ha)); over(2,A*aa((.53-abs(u))*ha)); ex[:]=-u*nx; ey[:]=-u*ny
    for cx,cy,M,m1,m2 in ((0,0,RH,43,41),):
        D=np.hypot(x-cx,y-cy); a=aa(M-D); over(0,a); g=a>0; n1=(x-cx)/np.maximum(D,1); n2=(y-cy)/np.maximum(D,1); q=np.clip(D/M,0,1)**1.4
        sx[g]=(n1*q)[g]; sy[g]=(n2*q)[g]; over(1,aa(m1-D)); over(2,aa(m2-D)); g=D<m1; ex[g]=(-n1*D/m1*.6)[g]; ey[g]=(-n2*D/m1*.6)[g]
    al=w.sum(0); i,j=np.nonzero(al>0); return ((i//S)*W+j//S).astype(np.int32),np.stack([w[0],w[1],w[2],sx,sy,ex,ey,np.arctan2(sy,sx)],-1)[i,j].astype(np.float32),cv2.resize(al,(W,W),interpolation=cv2.INTER_AREA)
GI_,GB,GA=piece(); OMB=cv2.GaussianBlur(GA,(0,0),15); HAL=cv2.GaussianBlur(GA,(0,0),12)
@nb.njit(cache=True,fastmath=True)
def eclaire(I,g,al,out,lum):
    lx=-.55*np.cos(al)-.83*np.sin(al); ly=.55*np.sin(al)-.83*np.cos(al)
    for i in range(len(I)):
        w0,w1,w2,sx,sy,ex,ey,an=g[i]; l=sx*lx+sy*ly; v=min(max(.50+.52*l+.16*np.cos(9*l+2*(an+al)),0.),1.); sp=np.exp(-((l-.62)/.13)**2); f=.75+.9*min(max(ex*lx+ey*ly,-.3),1.)+lum; p=I[i]
        out[p,0]+=.25*(w0*min(.10+.35*v+.6*sp,1.)+w1*.10+w2*.42*f); out[p,1]+=.25*(w0*min(.30+.50*v+.45*sp,1.)+w1*.22+w2*.20*f); out[p,2]+=.25*(w0*min(.52+.48*v+.3*sp,1.)+w1*.34+w2*.055*f)
@nb.njit(cache=True,fastmath=True)
def perle(im,px,py,rr,ring,lu,c0,c1,c2):
    c=(c0,c1,c2); o=(.35,.70,.95); m=rr+ring+1.5; li=(.6,.9,1.)
    for yy in range(max(int(py-m),0),min(int(py+m)+2,1920)):
        for xx in range(max(int(px-m),0),min(int(px+m)+2,1080)):
            dx=xx+.5-px; dy=yy+.5-py; d=np.sqrt(dx*dx+dy*dy); a=min(max(rr+ring+.5-d,0.),1.); b=min(max(rr+.5-d,0.),1.); h=(-.55*dx-.83*dy)/rr
            if a>0:
                q=min(d/rr,1.); nz=np.sqrt(1-q*q); df=min(max(h*.62+nz*.72,0.),1.); sp=min(max(h*.55+nz*.83,0.),1.)**38; e=min(max(.75+.35*h,.3),1.2)
                for k in range(3):
                    z=im[yy,xx,k]*(1-a)+min(o[k]*e,1.)*a; C=min(c[k]*(.22+.88*df+q**5*.22)+sp*.85+lu*li[k]*.55,1.); im[yy,xx,k]=z*(1-b)+C*b
PT_=[]; t_=TH-.42
while t_>.45: PT_.append(t_); t_-=np.pi/18
PT_=np.array(PT_); PQ=R0*np.exp(B*PT_); VT=.30; PH=(4.5+.045*PQ)*np.clip((TH-PT_)/TA,0,1)**.8
def spirale(im,al,t,xb=()):
    c,s=np.cos(al),np.sin(al); M=np.float32([[c,-s,0],[s,c,0]]); o=np.array([W/2-.5]*2); M[:,2]=o-M[:,:2]@o; y0=int(CY-W/2); x0=int(CX-W/2)
    a=cv2.warpAffine(GA,cv2.invertAffineTransform(M),(W,W),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP); i1=np.searchsorted(PT,t,'right'); i0=np.searchsorted(PT,t-VT-.25); q=t-PT[i0:i1]
    lum=float(min(np.exp(-q*8).sum(),1.4)) if len(q) else 0.
    out=np.zeros((W*W,3),np.float32); eclaire(GI_,GB,al,out,.12*lum); out=cv2.warpAffine(out.reshape(W,W,3),M,(W,W),flags=cv2.INTER_LINEAR)
    h=cv2.warpAffine(HAL,M,(W,W)); ca=slice(y0,y0+W),slice(x0,x0+W); z=im[ca]; z*=1-a[...,None]; z+=out; z+=((h*(1-a))*(.10+.05*lum))[...,None]*np.float32([.35,.72,1.])
    # la lumiere court de perle en perle, du bout vers le coeur
    k=np.zeros(len(PT_)); bx=np.cos(PT_+al)*PQ; by=np.sin(PT_+al)*PQ
    if len(xb) and len(xb)<130:   # les perles s'allument sous les billes qui grimpent
        dd=np.hypot(xb[:,0][:,None]-CX-bx,xb[:,1][:,None]-CY-by)-PH-r; k=(np.exp(-(np.maximum(dd,0)/16)**2)).max(0)*1.2*min((130-len(xb))/60,1)
    for i in range(len(PT_)): an=PT_[i]+al; e=PH[i]; perle(im,CX+PQ[i]*np.cos(an),CY+PQ[i]*np.sin(an),e*.40,e*.09,min(k[i],1.3),.90,.93,1.)
    # le coeur : cadran bleu, 8 perles, et un foyer lumineux qui avale et dedouble les billes
    co=min(lum,1.2)
    for i in range(8): an=i*np.pi/4+al; perle(im,CX+33*np.cos(an),CY+33*np.sin(an),5.5,1.1,co,.90,.93,1.)
    rond(im,CX,CY,21,2.5,.35,.72,1.,.9); rond(im,CX,CY,19,0,.25,.55,.95,.22+.6*min(co,1)); rond(im,CX,CY,9+7*min(co,1),0,.75,.92,1.,.30+.6*min(co,1))
def ombre(im,al):
    c,s=np.cos(al),np.sin(al); M=np.float32([[c,-s,0],[s,c,0]]); o=np.array([W/2-.5]*2); M[:,2]=o-M[:,:2]@o+[7,13]; y0=int(CY-W/2); x0=int(CX-W/2); im[y0:y0+W,x0:x0+W]*=1-.6*cv2.warpAffine(OMB,M,(W,W))[...,None]
rng=np.random.default_rng(7); GI=rng.uniform(0,1,(8192,4))
def eclat(im,p,q,c,g,i,nb_=7,ec=1.):
    if q<0: return
    if q<.26: z=q/.26; rond(im,p[0],p[1],r+30*ec*(1-(1-z)**2),5*(1-z)+.6,*(.5+.5*c),.85*(1-z)*g)
    if q<.07: rond(im,p[0],p[1],r+2,0,1.,1.,1.,.7*(1-q/.07)*g)
    for k in range(nb_):
        h=GI[(i*nb_+k)%8192]; l=.26+.22*h[2]
        if q<l:
            a=h[0]*2*np.pi; w=(60+230*h[1])*ec*(1-np.exp(-6*q))/6*1.7; s=1-q/l; rond(im,p[0]+w*np.cos(a),p[1]+w*np.sin(a)+240*q*q,1.2+3.6*h[3]*s,0,*c,(.4+.6*s)*min(g*1.3,1))
def eclats(im,t):
    i1=np.searchsorted(PT,t,'right'); i0=np.searchsorted(PT,t-.48); nn=i1-i0; g=1/(1+.012*nn); m=7 if nn<30 else (4 if nn<70 else 2)
    for i in range(i0,i1): e=PO[i]; eclat(im,(CX,CY),t-PT[i],coul(e[4]),g,i,m,1.5)
def aval(im,t):
    # la bille est avalee par le coeur, puis deux billes en jaillissent par-dessus la spirale
    i0=np.searchsorted(PT,t-TV-.01); i1=np.searchsorted(PT,t+AB,'right')
    for i in range(i0,i1):
        e=PO[i]; q=t-PT[i]
        if -AB<=q<0: u=1+q/AB; billes(im,np.array([[CX+e[8]*(1-u*u),CY+e[9]*(1-u*u)]]),coul(np.array([e[4]])),np.array([(r+.4)*(1-.45*u)]),1.)
        elif 0<=q<TV:
            u=q/TV; c=coul(np.array([e[5]])); ra=(r+.4)*(min(.55+3*u,1)+.38*np.sin(np.pi*u))
            for tx,ty in e[10]:
                x,y=vol(tx,ty,u); s_=np.sin(np.pi*u); billes(im,np.array([[CX+x+10*s_,CY+y+26*s_]]),np.zeros((1,3)),np.array([ra]),.35*s_)
                for j in (3,2,1):
                    w=u-j*.045
                    if w>0: x2,y2=vol(tx,ty,w); rond(im,CX+x2,CY+y2,ra*(1-.2*j),0,*c[0],.16*(4-j)/3)
                billes(im,np.array([[CX+x,CY+y]]),c,np.array([ra]),1.)
last=X[O[NS-1]:O[NS]].astype(float); lh=HU[O[NS-1]:O[NS]]; lc=coul(lh); QF=ordre_fin(last,AL[-1],AL[0])
def image(f):
    t=f/FPS; im=BASE.copy(); sh=np.zeros(2)
    if f<NS:
        n=N[f]; ombre(im,AL[f]); billes(im,X[O[f]:O[f+1]].astype(np.float64),coul(HU[O[f]:O[f+1]]),np.full(n,r+.4),1.); spirale(im,AL[f],t,X[O[f]:O[f+1]]); eclats(im,t); aval(im,t)
        fi=np.clip((t-TE+1.2)/1.2,0,1); sh=np.array([np.sin(t*83),np.cos(t*97)])*7*fi**1.6
    else:
        q=(f-NS)/FPS; aq=ang_fin(q,AL[-1],AL[0]); ombre(im,aq); vif=QF>q; gonf=1+.22*np.clip(1-(QF-q)/.10,0,1); u=(last-[CX,CY])/(np.hypot(last[:,0]-CX,last[:,1]-CY)+1)[:,None]
        billes(im,(last+u*7*(gonf-1)[:,None]*4)[vif],lc[vif],((r+.4)*gonf)[vif],1.); spirale(im,aq,t)
        for i in np.flatnonzero((QF<=q)&(QF>q-.5)): eclat(im,last[i],q-QF[i],lc[i],.85,i,8,1.9)
        eclats(im,t)
        z=q/DF
        if z<1.7: rond(im,CX,CY,max(R*z**1.25,1),16*(1-z/1.7)+1,1.,.95,.95,.85*(1-z/1.7)**.7)
        if q<.16: rond(im,CX,CY,60+500*q,0,1.,1.,1.,.8*(1-q/.16))
        rv=float(np.clip((q-FIN+.30)/.28,0,1))
        if rv>0: p=1-(1-rv)**3; billes(im,X[0:1].astype(np.float64),coul(np.array([0.])),np.array([(r+.4)*p]),1.)
        if q<1.6: sh=np.array([np.sin(q*90),np.cos(q*77)])*(18*np.exp(-q*5)+9*np.exp(-((q-DF)/.2)**2))
    pt=cv2.resize(im,(WW//4,HH//4),interpolation=cv2.INTER_AREA); im+=cv2.resize(cv2.GaussianBlur(np.clip(pt-.12,0,1),(0,0),6),(WW,HH))*.13
    if abs(sh).max()>.05: im=cv2.warpAffine(im,np.float32([[1,0,sh[0]],[0,1,sh[1]]]),(WW,HH),borderMode=cv2.BORDER_REPLICATE)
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
