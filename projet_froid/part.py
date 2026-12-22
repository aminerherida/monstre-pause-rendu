import sys,subprocess,os
# python part.py i n W SPP pas : rend la part i sur n (images contigues)
i,n,W,SPP,pas=map(int,sys.argv[1:6]);B=os.environ.get("BLENDER","blender")
P={1:(0,4.3),2:(4.3,6.3),3:(6.3,10.3),4:(10.3,14.1),5:(14.1,17.6),6:(17.6,19.4),7:(19.4,23.1),8:(23.1,26.0),9:(26.0,31.2)}
poids={3:.45,8:.5}
L=[(p,f) for p,(a,b) in P.items() for f in range(round(a*24),round(b*24))]
tot=sum(poids.get(p,1) for p,f in L);c=0;m={}
for p,f in L:
    if int(c/tot*n)==i:m.setdefault(p,[]).append(f)
    c+=poids.get(p,1)
r=0
for p,F in m.items():
    F=[f for f in F if f%pas==0]
    if F:r|=subprocess.call([B,"-b","--python-exit-code","1","--python","rendu.py","--",str(p),f"{F[0]}:{F[-1]+1}:{pas}",str(W),str(SPP)],stdout=open("log.txt","w"));print(p,F[0],F[-1],r,flush=True)
sys.exit(r)
