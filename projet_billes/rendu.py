# rendu.py video a b sortie | rendu.py img t1,t2,...
import numpy as np, numba as nb, cv2, sys, subprocess
from sim import CX,CY,R,W,TOP,BOT,SL,r,G
cv2.setNumThreads(1)
WW,HH,FPS=1080,1920,60; YR=TOP-12; JH=BOT-TOP; JL=165.
Z=np.load('sim.npz'); X=Z['X'];HU=Z['H'];N=Z['N'];O=np.concatenate([[0],np.cumsum(N)]);GG=Z['g'];VF=Z['vf']; NS=len(N)
import json
CL=[e for e in json.load(open('ev.json')) if e[0]=='clap']
TE=NS/FPS; FIN=4.0; NF=NS+int(FIN*FPS)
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
S=2
yy,xx=np.mgrid[0:HH*S,0:WW*S].astype(np.float32); xx=(xx+.5)/S-CX; yy=(yy+.5)/S
d=np.hypot(xx,yy-CY)
def anneau(rr,e): return np.clip((e/2-abs(d-rr))*S+.5,0,1)
RING=np.maximum(anneau(R+3,4),anneau(R+13,3.4)*.8)
surf=TOP-np.maximum(abs(xx)-W,0)*SL
MB=np.clip((R-d)*S+.5,0,1)*np.clip((yy-surf)*S+.5,0,1)*(1-((abs(xx)<W)&(yy<BOT)))
ang=abs(xx)/R; ton=.60-.30*ang+.07*np.cos(xx/34)*(abs(xx)>W)
ton=ton*(1-.35*np.clip((yy-TOP)/210,0,1))
ton+=.30*np.exp(-((yy-surf-2.5)/2.2)**2)
for jx in (W+6,W+150): ton-=.22*np.exp(-((abs(xx)-jx)/1.4)**2)*(yy>surf+3)
FOND=(np.stack([ton*1.08,ton,ton*.95],-1)*MB[...,None]).astype(np.float32)
f2=cv2.FONT_HERSHEY_DUPLEX; s='@viensdansmaville'; sc=.62*S; (tw,th),_=cv2.getTextSize(s,f2,sc,2)
MT=np.zeros(FOND.shape[:2],np.uint8); cv2.putText(MT,s,(int(CX*S-tw/2),int(1296*S)),f2,sc,255,3,cv2.LINE_AA); FOND*=1-.72*(MT[...,None]/255.).astype(np.float32); del MT
for sx in (-1,1):
    for (a,b) in ((200,1262),(290,1160),(385,1075)): vis(FOND,(CX+sx*a)*S,b*S,8)
FOND=cv2.resize(FOND,(WW,HH),interpolation=cv2.INTER_AREA); MB=cv2.resize(MB.astype(np.float32),(WW,HH),interpolation=cv2.INTER_AREA)
RING=cv2.resize(RING.astype(np.float32),(WW,HH),interpolation=cv2.INTER_AREA)
del xx,yy,d,surf,ton,ang
jw,jh=int(JL),int(JH)
MACH=acier(jw,jh,True,.46,.76); MACH[:4]=(.95,.92,.9); MACH[-3:]*=.6; MACH[:, -5:]=(.34,.32,.31); MACH[:,:2]*=.5
for a,b in ((18,16),(18,jh-16),(jw-26,16),(jw-26,jh-16),(jw//2,16),(jw//2,jh-16)): vis(MACH,a,b)
RL=700; rh=34; TIGE=acier(RL,rh,False,.40,.82); TIGE[0]*=.4;TIGE[-1]*=.4
for a in range(20,RL,42): cv2.circle(TIGE,(a,rh//2),4,(.16,.15,.14),-1,cv2.LINE_AA)
def coller(im,sp,x,y,al=1.):
    # position x au sous-pixel
    ix=int(np.floor(x)); fr=x-ix; h,w=sp.shape[:2]
    a=np.zeros((h,w+1,1),np.float32); a[:,:w]+=1-fr; a[:,1:]+=fr
    b=np.zeros((h,w+1,3),np.float32); b[:,:w]+=sp*(1-fr); b[:,1:]+=sp*fr
    x0=max(ix,0);x1=min(ix+w+1,WW)
    if x1<=x0: return
    t=slice(x0-ix,x1-ix); z=im[y:y+h,x0:x1]; z*=1-a[:,t]*al; z+=b[:,t]*al
rng=np.random.default_rng(7)
# etincelles deterministes par claquement
ETI=[]
for k,(_,t,c,n) in enumerate(CL):
    m=int(min(14+c*.5,90)); 
    ETI.append((t,np.stack([rng.uniform(-1,1,m)*rng.uniform(100,620,m),-rng.uniform(150,950,m),rng.uniform(.25,.6,m)],1),(k*.095+.095)%1))
NSEG=150; sa=np.arange(NSEG)/NSEG*2*np.pi; sv=rng.uniform(500,1500,NSEG); sw=rng.uniform(-9,9,NSEG); sj=rng.uniform(-.25,.25,NSEG); sl=rng.uniform(5,11,NSEG)
last=X[O[NS-1]:O[NS]].astype(np.float64); lh=HU[O[NS-1]:O[NS]]
u=last-np.array([CX,1000.]); du=np.hypot(u[:,0],u[:,1])+1; u/=du[:,None]
bv=u*(rng.uniform(500,1750,len(last))*(.65+.5*du/600))[:,None]+rng.normal(0,130,last.shape); bv[:,1]-=260
def machine(im,g,al,tremb=0):
    im*=1-MB[...,None]*al; im+=FOND*al
    for sx in (-1,1):
        rod=TIGE if sx<0 else TIGE[:,::-1]; ja=MACH if sx<0 else MACH[:,::-1]
        ej=g+W*0+tremb*sx
        if sx<0: coller(im,rod,CX-g-JL-RL+8+tremb,int(TOP+(JH-rh)/2),al); coller(im,ja,CX-g-JL+tremb,int(TOP),al)
        else: coller(im,rod,CX+g+JL-8+tremb,int(TOP+(JH-rh)/2),al); coller(im,ja,CX+g+tremb,int(TOP),al)
def image(f):
    t=f/FPS; im=np.zeros((HH,WW,3),np.float32); sh=np.zeros(2)
    if f<NS:
        g=GG[f]; x=X[O[f]:O[f+1]]; h=HU[O[f]:O[f+1]]; n=len(x)
        plein=np.clip((n-2600)/1900,0,1)
        dep=0; tc=9; kc=0
        for k,c in enumerate(CL):
            if 0<=t-c[1]<1: tc=t-c[1]; kc=k; dep=min(2+c[2]*.022,8)
        if tc<.28: a=dep*np.exp(-tc*14); sh=np.array([a*.35*np.sin(tc*95),a*np.cos(tc*80)])
        sh+=plein*1.6*np.array([np.sin(t*61),np.cos(t*73)])
        im+=RING[...,None]*np.array([.86-.55*plein,.80-.5*plein,.76+.24*plein],np.float32)
        machine(im,g,1.)
        halo=float(np.clip(.5*(30/max(n,1))**.6,0.045,.5)); 
        billes(im,x.astype(np.float64),hsv(h),r+ (4 if n<6 else 4*np.clip((60-n)/54,0,1)),halo if n<700 else 0.,1.)
        # onde de choc + etincelles
        if tc<.42:
            col=hsv(ETI[kc][2],.45); q=tc/.42; rad=int(20+q*(170+dep*22)); ov=np.zeros((HH//2,WW//2,3),np.float32)
            cv2.ellipse(ov,(int(CX/2),int(TOP/2)),(rad//2,rad//3),0,180,360,tuple(float(z) for z in col*(1-q)**1.5),2,cv2.LINE_AA)
            im+=cv2.resize(ov,(WW,HH))*.8
            fl=np.exp(-tc*22)*min(.35+dep*.09,1); y0,y1,x0,x1=960,1280,280,800
            Y,XX=np.mgrid[y0:y1,x0:x1]; im[y0:y1,x0:x1]+=(np.exp(-(((XX-CX)/110)**2+((Y-TOP)/75)**2))[...,None]*(col*.5+.5)*fl).astype(np.float32)
        for te,E,hh in ETI:
            q=t-te
            if 0<=q<.6:
                col=hsv(hh,.35)
                for a,b,l in E:
                    if q<l:
                        z=(1-q/l); p=(CX+a*q,TOP-6+b*q+900*q*q); p2=(p[0]-a*.016,p[1]-(b+1800*q)*.016)
                        cv2.line(im,(int(p[0]*8),int(p[1]*8)),(int(p2[0]*8),int(p2[1]*8)),tuple(float(w*z) for w in col),2,cv2.LINE_AA,3)
    else:
        q=(f-NS)/FPS; fd=float(np.clip(1-(q-1.5)/1.3,0,1)); 
        rv=float(np.clip((q-(FIN-.75))/.7,0,1)); al=max(fd,rv)
        machine(im,W if rv>0 else 0.,al)
        if rv>0: im+=RING[...,None]*np.array([.86,.80,.76],np.float32)*rv
        fr=(1-np.exp(-1.3*q))/1.3
        if fd>0:
            p=last+bv*fr; p[:,1]+=520*q*q
            billes(im,p,hsv(lh),r+.5,0.,fd)
            for i in range(NSEG):
                a=sa[i]; e=np.array([np.cos(a),np.sin(a)]); vv=np.array([np.cos(a+sj[i]),np.sin(a+sj[i])])*sv[i]
                p=np.array([CX,CY])+e*(R+6)+vv*fr*1.25; p[1]+=420*q*q; b=a+np.pi/2+sw[i]*q; w=np.array([np.cos(b),np.sin(b)])*sl[i]
                p1,p2=(p-w)*8,(p+w)*8; cv2.line(im,(int(p1[0]),int(p1[1])),(int(p2[0]),int(p2[1])),(.95*fd,.9*fd,.88*fd),4,cv2.LINE_AA,3)
        
        if q<.7:
            Y,XX=np.mgrid[0:HH:8,0:WW:8]; hl=np.exp(-(((XX-CX)**2+(Y-CY)**2)/(420+900*q)**2)).astype(np.float32)
            im+=cv2.resize(hl,(WW,HH))[...,None]*np.array([.55,.8,1.],np.float32)*float(np.exp(-q*8))*.6
        if q<.6: sh=np.array([np.sin(q*90),np.cos(q*77)])*16*np.exp(-q*6)
        # la derniere bille : retombe et raccorde avec la 1re image
        t0=FIN-1.25; 
        if q>t0:
            z=q-FIN; billes(im,np.array([[CX-6,560+250*z+.5*G*z*z]]) if 560+250*z+.5*G*z*z<560 and z>-.108 else np.array([[CX-6,560-13.6-(max(0,-z-.108))**2*420]]),hsv(np.array([0.])),r+4,.5,float(np.clip((q-t0)/.4,0,1)))
    # lueur
    pt=cv2.resize(im,(WW//4,HH//4),interpolation=cv2.INTER_AREA); im+=cv2.resize(cv2.GaussianBlur(np.maximum(pt-.35,0),(0,0),5),(WW,HH))*.42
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
