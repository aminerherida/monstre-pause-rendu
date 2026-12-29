# rendu.py video a b sortie | rendu.py img t1,t2,... sortie
import numpy as np, numba as nb, cv2, sys, subprocess, json
from sim import CX,CY,R,RI,CR,CAP,TIP,RC,F1,HA,LA,r,G,AL0,TT0,TT1
cv2.setNumThreads(1); WW,HH,FPS=1080,1920,60
Z=np.load('sim.npz'); X=Z['X'];HU=Z['H'];N=Z['N'];O=np.concatenate([[0],np.cumsum(N)]);AL=Z['al'];NS=len(N); TE=NS/FPS; FIN=4.0; NF=NS+int(FIN*FPS+.5)
PO=[e for e in json.load(open('ev.json')) if e[0]=='pop']; PT=np.array([e[1] for e in PO])
def hsv(h,s=.70,v=.93):
    h=np.asarray(h,float)*6; k=lambda n:(n+h)%6
    f=lambda n:v-v*s*np.clip(np.minimum(k(n),4-k(n)),0,1)
    return np.stack([f(1),f(3),f(5)],-1)
@nb.njit(cache=True,fastmath=True)
def billes(im,x,c,rad,al):
    # billes brillantes cerclees, reflet en haut a gauche
    for i in range(len(x)):
        px,py=x[i]; m=rad+1.5
        x0=max(int(px-m),0);x1=min(int(px+m)+2,1080);y0=max(int(py-m),0);y1=min(int(py+m)+2,1920)
        for yy in range(y0,y1):
            for xx in range(x0,x1):
                dx=xx+.5-px; dy=yy+.5-py; d=np.sqrt(dx*dx+dy*dy); a=min(max(rad+.5-d,0.),1.)*al
                if a>0:
                    q=d/rad; bord=min(max((d-rad+3.4)/1.6,0.),1.); sh=(1.02-.26*q*q+.16*(-dx-dy)/rad)*(1-.55*bord)
                    hx=dx+rad*.34; hy=dy+rad*.38; hh=max(0.,1-np.sqrt(hx*hx+hy*hy)/(rad*.42)); hh=min(hh*1.5,1.)*.85
                    for k in range(3): im[yy,xx,k]=im[yy,xx,k]*(1-a)+min(c[i,k]*sh*(1-hh)+hh,1.)*a
S=3
def P(p): return (int(round((p[0]+CX)*S*8)),int(round((p[1]+CY)*S*8)))
def fond():
    a=np.zeros((HH*S//2,WW*S),np.uint8); dy=300   # bande utile
    def Q(p): return (int(round((p[0]+CX)*S*8)),int(round((p[1]+CY-dy)*S*8)))
    H=1300; a=np.zeros((H*S,WW*S),np.uint8)
    cv2.circle(a,Q((0,0)),int((R+2)*S*8),255,int(4.2*S),cv2.LINE_AA,3)
    pts=[(RI*np.sin(f),-RI*np.cos(f)) for f in np.linspace(F1-.012,-np.pi/2,300)]+[tuple(p) for p in CR]
    e=np.array([Q(p) for p in pts],np.int32); cv2.polylines(a,[e],False,255,int(4.6*S),cv2.LINE_AA,3)
    # bout arrondi du couloir + pointe d'acier
    ac=np.arctan2(CAP[0],-CAP[1]); ex=[(CAP+ (RC-2)*np.array([np.sin(ac+u),-np.cos(ac+u)])) for u in np.linspace(0,np.pi,40)]
    c,s=np.sin(ac),-np.cos(ac); ra=np.array([c,s]); ta=np.array([-s,c]); ta=ta if np.dot(ta,TIP-CAP)<0 else -ta
    ex=[CAP+(RC-1)*(np.cos(u)*ra+np.sin(u)*ta) for u in np.linspace(0,np.pi,40)]; ex=[ex[0]-ta*14]+ex+[ex[-1]-ta*6]
    cv2.polylines(a,[np.array([Q(p) for p in ex],np.int32)],False,255,int(4.4*S),cv2.LINE_AA,3)
    b=np.zeros_like(a); d=TIP-CAP; n=np.array([-d[1],d[0]])/np.hypot(*d); cv2.fillPoly(b,[np.array([Q(CAP+n*13),Q(TIP),Q(CAP-n*13)],np.int32)],255,cv2.LINE_AA,3); cv2.circle(b,Q(CAP),int(14*S*8),255,-1,cv2.LINE_AA,3)
    k=np.zeros_like(a); cv2.circle(k,Q(CAP),int(4*S*8),255,-1,cv2.LINE_AA,3)
    f=lambda z:cv2.resize(z,(WW,H),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    L=np.zeros((HH,WW),np.float32); L[dy:dy+H]=f(a); A=np.zeros((HH,WW),np.float32); A[dy:dy+H]=f(b); V=np.zeros((HH,WW),np.float32); V[dy:dy+H]=f(k)
    return L,A,V
LIG,ACI,VIS=fond(); ACC=ACI[...,None]*(np.array([.60,.56,.54],np.float32)*(1-.7*VIS[...,None]))
# bras : sprite horizontal dessine x3
BL=int(LA+HA*2+8); BH=int(HA*2+8); yy,xx=np.mgrid[0:BH*S,0:BL*S].astype(np.float32); xx=(xx+.5)/S-HA-4; yy=(yy+.5)/S-BH/2
d=np.hypot(xx-np.clip(xx,0,LA),yy); m=np.clip((HA-d)*S+.5,0,1); u=yy/HA; lu=.58-.10*u+.20*np.exp(-((u+.72)/.13)**2)-.20*np.exp(-((d-HA+1)/1.4)**2)
for q in (LA*.60,LA*.75,LA*.90): z=np.hypot(xx-q,yy); lu=lu*(1-.75*np.clip((4.2-z)*S+.5,0,1))
z=np.hypot(xx,yy); j=np.clip((HA+1-z)*S+.5,0,1); lu=lu*(1-j)+j*(.42+.12*(-u)); lu=lu*(1-np.clip((3.6-z)*S+.5,0,1))+.85*np.clip((3.6-z)*S+.5,0,1)
t=np.zeros(lu.shape,np.uint8); fo=cv2.FONT_HERSHEY_DUPLEX; te='viensdansmaville'; sc=.62*S; (tw,th),_=cv2.getTextSize(te,fo,sc,2); cv2.putText(t,te,(int((HA+4+LA*.32)*S-tw/2+12*S),int(BH*S/2+th/2)),fo,sc,255,4,cv2.LINE_AA); lu*=1-.62*t/255.
sp=lambda a:cv2.resize(a.astype(np.float32),(BL,BH),interpolation=cv2.INTER_AREA); BA=sp(m); BC=sp(lu*m)[...,None]*np.array([1.06,1.,.97],np.float32); del xx,yy,d,lu,t
def bras(im,al,op=1.):
    c,s=np.sin(al),-np.cos(al); M=np.float32([[c,-s,0],[s,c,0]]); o=M[:,:2]@np.array([HA+3.5,BH/2-.5]); M[:,2]=np.array([CX-.5,CY-.5])-o
    q=M@np.array([[0,BL,0,BL],[0,0,BH,BH],[1,1,1,1]],np.float32); x0=max(int(q[0].min())-1,0);x1=min(int(q[0].max())+2,WW);y0=max(int(q[1].min())-1,0);y1=min(int(q[1].max())+2,HH); M[:,2]-=(x0,y0)
    a=cv2.warpAffine(BA,M,(x1-x0,y1-y0),flags=cv2.INTER_LINEAR)*op; z=im[y0:y1,x0:x1]; z*=1-a[...,None]; z+=cv2.warpAffine(BC,M,(x1-x0,y1-y0),flags=cv2.INTER_LINEAR)*op
rng=np.random.default_rng(7); GI=rng.uniform(0,1,(4096,4)); PP=np.array([CX,CY])+TIP*1.0; NA=np.array([CX+395*np.sin(np.radians(147)),CY-395*np.cos(np.radians(147))])
def disque(im,c,rad,col,al,plein):
    m=int(rad+4); x0=max(int(c[0])-m,0);x1=min(int(c[0])+m,WW);y0=max(int(c[1])-m,0);y1=min(int(c[1])+m,HH)
    if x1<=x0 or y1<=y0: return
    Y,XX=np.mgrid[y0:y1,x0:x1]; d=np.hypot(XX-c[0],Y-c[1]); a=np.clip(rad+.5-d,0,1)*plein+np.clip(1.8-abs(d-rad),0,1)*(1-plein); a=(a*al)[...,None].astype(np.float32); z=im[y0:y1,x0:x1]; z*=1-a; z+=a*np.float32(col)
def eclats(im,t):
    i1=np.searchsorted(PT,t,'right'); i0=max(np.searchsorted(PT,t-.42),i1-26)
    for i in range(i0,i1):
        q=t-PT[i]; ch=hsv(PO[i][4]); cn=hsv(PO[i][5]); fa=1/(1+.10*(i1-i0))
        if q<.30: disque(im,PP,18+26*(1-np.exp(-q*14)),(.62,.62,.62),.42*(1-q/.30)*fa,1.)
        if q<.34: disque(im,NA,14+70*q/.34,cn,.75*(1-q/.34)*fa,0.)
        for k in range(12):
            g=GI[(i*12+k)%4096]; a=g[0]*2*np.pi; v=70+260*g[1]; l=.22+.2*g[2]
            if q<l:
                w=v*(1-np.exp(-6*q))/6*1.6; c=(PP[0]+w*np.cos(a),PP[1]+w*np.sin(a)+260*q*q); s=1-q/l
                cv2.circle(im,(int(c[0]*8),int(c[1]*8)),int((1.2+4.2*g[3]*s)*8),tuple(float(z) for z in ch*(.35+.65*s)),-1,cv2.LINE_AA,3)
last=X[O[NS-1]:O[NS]].astype(float); lh=HU[O[NS-1]:O[NS]]; uu=last-np.array([CX,CY]); dd=np.hypot(uu[:,0],uu[:,1])+1; bv=uu/dd[:,None]*(350+1.9*dd*rng.uniform(.75,1.25,len(dd)))[:,None]+rng.normal(0,110,(len(dd),2))
NSEG=96; sa=np.linspace(0,2*np.pi,NSEG,endpoint=False); sv=rng.uniform(600,1250,NSEG); sj=rng.normal(0,.25,NSEG); sw=rng.uniform(-9,9,NSEG)
AF=AL[-1]; om0=2*np.pi/TT1*.1; om1=2*np.pi/TT0; du=FIN-.0
def ang_fin(q):
    # repart et arrive pile sur l'angle de la 1re image, a la bonne vitesse
    base=AF+om0*q+(om1-om0)*np.clip(q-.2,0,1)**2/2+(om1-om0)*max(q-1.2,0); fin=AF+om0*du+(om1-om0)*(.5+du-1.2)
    man=(AL0-fin)%(2*np.pi); man=man-2*np.pi if man>np.pi else man; k=np.clip(q/(du-.6),0,1); return base+man*k*k*(3-2*k)
def image(f):
    t=f/FPS; im=np.zeros((HH,WW,3),np.float32); sh=np.zeros(2)
    if f<NS:
        im+=ACC; im=im*(1-LIG[...,None])+LIG[...,None]
        billes(im,X[O[f]:O[f+1]].astype(np.float64),hsv(HU[O[f]:O[f+1]]),r+1.,1.); bras(im,AL[f]); eclats(im,t)
        fi=np.clip((t-TE+1.3)/1.3,0,1); sh=np.array([np.sin(t*83),np.cos(t*97)])*7*fi**1.6
    else:
        q=(f-NS)/FPS; e=(1-np.exp(-1.1*q))/1.1; p=last+bv*e*1.5; p[:,1]+=330*q*q; fd=float(np.clip(1-(q-2.3)/.9,0,1))
        for i in range(NSEG):
            a=sa[i]; b=a+sj[i]; c=np.array([CX,CY])+(R+4)*np.array([np.cos(a),np.sin(a)])+sv[i]*e*np.array([np.cos(b),np.sin(b)]); c[1]+=330*q*q; w=a+np.pi/2+sw[i]*q; w=np.array([np.cos(w),np.sin(w)])*15
            if fd>0: cv2.line(im,tuple(int(z*8) for z in c-w),tuple(int(z*8) for z in c+w),(fd,)*3,4,cv2.LINE_AA,3)
        if q<.6: cv2.circle(im,(int(CX*8),int(CY*8)),int((R+1500*q)*8),(.8*(1-q/.6),)*3,5,cv2.LINE_AA,3)
        if fd>0: billes(im,p,hsv(lh),r+1.,fd)
        bras(im,ang_fin(q)); rv=float(np.clip((q-FIN+.9)/.6,0,1))
        if rv>0:
            z=q-FIN; x0=X[0].astype(float); v0=(X[1]-X[0]).astype(float)*FPS; pb=np.array([[x0[0]+v0[0]*z*.4,x0[1]+v0[1]*z*.4]]); im=np.maximum(im,ACC*rv); a=LIG[...,None]*rv; im=im*(1-a)+a; bras(im,ang_fin(q)); billes(im,pb,hsv(np.array([0.])),r+1.,rv)
        if q<.5: sh=np.array([np.sin(q*90),np.cos(q*77)])*20*np.exp(-q*7)
    pt=cv2.resize(im,(WW//4,HH//4),interpolation=cv2.INTER_AREA); im+=cv2.resize(cv2.GaussianBlur(pt,(0,0),4),(WW,HH))*.07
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
