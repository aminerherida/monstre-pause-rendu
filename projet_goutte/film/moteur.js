// JUSQU'À LA DERNIÈRE GOUTTE — ouverture (plans 1 à 10), calée sur voix/a.mp3
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,lathe,M,lum,peindre,HALO,HEM,graine} from './base.js';
import {perso,pose,bras,index,vise,marche,vit,TOUS,EM} from './persos.js';
import {collisions} from './collisions.js';
import {suite} from './suite.js';
import {pluie,lieu,PORTE,SALON,CUIS,OX,CX,RUE} from './decors.js';
// ---------- distribution ----------
const papa=perso({style:'homme',hair:0x4a2e22,top:0x3f5a80,boutons:0xe8dcc0,echarpe:0xd99a34,pant:0x33303c,ph:.4}),
 fille=perso({kid:1,style:'couettes',hair:0x8a4526,top:0xdb9a2e,elast:0xc8403a,boutons:0xf6efdc,pant:0x6a4a5a,shoe:0xa8413a,taches:1,fem:1,ph:1.1}),
 maman=perso({style:'femme',hair:0x5c3322,top:0xa64a46,col:0xf0e4d0,fem:1,ph:2.3,h:.97}),
 mons=perso({style:'homme',hair:0x8d8d95,top:0x59606f,boutons:0xd9cfb8,chapeau:0x34303c,echarpe:0x7d3b3b,moust:'#8d8d95',sourcil:'#6b6b74',ph:3.1}),
 dame=perso({style:'chignon',hair:0x2c2024,top:0x6a4a7a,col:0xd9cfb8,fem:1,ph:4.2}),
 marin=perso({style:'homme',hair:0xb07a3a,top:0x2e4a6e,casquette:0x24344e,bretelles:0xc9a45a,ph:5.3,h:1.03}),
 mamie=perso({style:'mamie',hair:0xc9c9d2,top:0x4c6b5c,echarpe:0xc9a87a,age:1,sourcil:'#9a9aa2',h:.9,ph:6.1}),
 petit=perso({kid:1,style:'gosse',hair:0x6b4024,bonnet:0x3f7a6a,top:0xb5653a,boutons:0xf0e6d2,ph:7.7}),
 veuve=perso({style:'femme',hair:0xa86a32,top:0x3f6b52,echarpe:0xe0d2b4,fem:1,ph:8.4,h:.97}),
 rosa=perso({style:'mamie',hair:0xe4e4ea,top:0x8a5f92,tablier:0xf4eee0,col:0xf4eee0,age:1,fem:1,sourcil:'#b9b9c2',mains:0xfaf4ea,h:.92,ph:9.2}),
 mari=perso({style:'homme',hair:0x2b1c1a,top:0x32436a,veste:0x25335a,cravate:0xa8383a,moust:'#2b1c1a',ph:10.5,h:1.05});
Object.entries({papa,fille,maman,mons,dame,marin,mamie,petit,veuve,rosa,mari}).forEach(([k,c])=>c.nom=k);
// ---------- petits effets ----------
const r1=graine(31),POUF=[...Array(26)].map((_,i)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:HALO,color:0xfffaf0,transparent:true,depthWrite:false}));m.renderOrder=8;m.userData=[r1()-.5,r1(),r1()-.5,r1()];m.visible=false;S.add(m);return m});
function pouf(t,t0,x,y,z,g=1){const u=t-t0;for(const m of POUF){m.visible=u>0&&u<1.5;if(!m.visible)continue;const [a,b,c,d]=m.userData,k=1-Math.exp(-u*4.5);m.position.set(x+a*.75*k*g,y+(b*.42-.05)*k*g-u*u*.07,z+c*.5*k*g+.04);const s=(.07+.24*k*(.5+d))*g;m.scale.set(s,s,1);m.material.opacity=.62*sm(0,.05,u)*(1-sm(.45,1.5,u))}}
const EAU=[...Array(130)].map(()=>{const m=new THREE.Mesh(ell(.011,.034,.011,8),new THREE.MeshBasicMaterial({color:0xb9d2f0}));m.userData=[r1(),r1(),r1(),r1()];m.visible=false;S.add(m);return m});
function eau(t,t0,x,z){for(const m of EAU){const [a,b,c,d]=m.userData,h=.1+b*1.45,u=t-t0-(1-b)*.0-(1-h/1.6)*.55-d*.18;m.visible=u>0;if(u<=0)continue;const y=h-4.6*u*u;if(y<.02){m.visible=false;continue}const an=a*PI*2,r=.27*Math.sqrt(c);m.position.set(x+Math.cos(an)*r,y,z+Math.sin(an)*r);m.scale.set(1+d*.7,1+Math.min(1.6,u*4),1+d*.7)}}
const FLQ=new THREE.Mesh(new THREE.CircleGeometry(1,36),new THREE.MeshBasicMaterial({color:0x8fb0dc,transparent:true,opacity:.7,depthWrite:false}));FLQ.rotation.x=-PI/2;FLQ.renderOrder=2;S.add(FLQ);
const Rr=.32,CHAP=G();A(cyl(Rr*1.62,Rr*1.62,Rr*.1,36),0x34303c,0,0,0,CHAP,.014);A(lathe([[.001,Rr*.95],[Rr*.5,Rr*.95],[Rr*.86,Rr*.86],[Rr*1.0,.02],[.001,0]],32),0x34303c,0,0,0,CHAP,.014);A(cyl(Rr*1.02,Rr*1.03,Rr*.16,32),0x7d3b3b,0,Rr*.13,0,CHAP,0);
// goutte suspendue à la gouttière
const GO=G();{const g=lathe([[.001,-.04],[.02,-.035],[.032,-.012],[.027,.012],[.012,.038],[.001,.062]],20);const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:0xa9d0f8,emissive:0x35506e}));GO.add(m);A(g,new THREE.MeshBasicMaterial({color:0xa9d0f8,transparent:true,opacity:0}),0,0,0,GO,.003);const w=new THREE.Mesh(ell(.008,.013,.006,10),new THREE.MeshBasicMaterial({color:0xffffff}));w.position.set(.010,.002,.028);GO.add(w)}
const TASSE=G();A(cyl(.05,.042,.085,16),0xe9e2cf,0,0,0,TASSE,.008);A(new THREE.TorusGeometry(.026,.009,8,14),0xe9e2cf,.06,0,0,TASSE,.006);
// ---------- caméra ----------
function C(a,b,u,fov=36,fov2=fov){const e=u*u*(3-2*u);const L=(i)=>lerp(a[i],b[i],e);cam.position.set(L(0),L(1),L(2));cam.fov=lerp(fov,fov2,e);cam.updateProjectionMatrix();cam.lookAt(L(3),L(4),L(5))}
const NUIT={hem:2.5,hc:0x9db0d6,hs:0x3a3a50,cle:1.5,cc:0xbfd0f2,dir:[1.6,5,4],fog:[0x35425a,7,34],sat:.95,vig:.6,bl:.45,exp:1.08};
const DEDANS={hem:2.2,hc:0xffeed8,hs:0x7a5648,cle:1.4,cc:0xffecd2,dir:[-1.5,3.2,2.6],fog:[0x27344e,14,60],sat:1.0,vig:.5,bl:.3,exp:1.0};
const CUI={hem:2.5,hc:0xfff6ea,hs:0x8a6a5c,cle:1.5,cc:0xfff2e0,dir:[-1.5,3.2,2.6],fog:[0x27344e,14,60],sat:1.02,vig:.5,bl:.22,exp:.98};
const tete=(c,y=0,x=0,z=0)=>c.cou.rotation.set(x,y,z);
const pw=(lx,lz)=>[3.22-lz,-1.75+lx]; // repère de la maison à porte ouverte
const T0=[0,1.84,3.62,5.86,7.50,9.62,12.06,14.06,16.24,18.50],FINI=21.3;
const PL=[
// 1. la rue : les morts se forment dans la pluie et marchent vers nous
(t,u)=>{lieu('rue');lum({...NUIT,cible:[0,0,-1],pts:[[-2.2,2.8,-1.2,8],[2.25,2.8,-5.8,8],[3.2,1.6,.8,3]]});C([.1,1.05,5.3,0,1.5,-4],[.05,1.2,4.75,0,1.42,-4],cl(t/2.1),46);
 const L=[[mons,.24,.3,0,'neutre'],[dame,-.72,-.4,.22,'doux'],[marin,1.12,-1.3,.12,'neutre'],[mamie,-1.35,-2.3,.3,'doux'],[petit,-.40,-3.0,.34,'neutre'],[papa,.45,-3.2,.42,'neutre']];
 for(const [c,x,z,d,e] of L){pose(c,x,z+t*.42,-x*.12,e);marche(c,t+c.ph,.95,.5);c.D.u.value=cl(.93-(t+.32-d)*1.05,0,1);c.mouille=1}
 pluie(t,{x:0,z:1.2,w:7.2,d:9,n:1,rue:1,impacts:L.map(([c,x,z])=>[x,c.jl+c.tl+c.Rr*2+.05,z+t*.42,.36])})},
// 2. la porte s'ouvre, la petite saute dans les bras de son père
(t,u,k)=>{lieu('rue');const [px,pz]=pw(PORTE.px,0);lum({...NUIT,cible:[2.7,0,pz],dir:[-3,5,3],pts:[[px+1.0,1.9,pz,6,0xffb868,5],[px-.75,1.75,pz-.5,1.1,0xffb868,3],[2.25,2.8,-5.8,6]],exp:1.02});
 PORTE.P.rotation.y=lerp(.15,1.75,sm(-.1,.42,k));const s=sm(.42,.95,k),hug=sm(.8,1.05,k);
 const P0=PORTE.px,a=pw(P0-1.55,3.75),b=pw(P0-1.40,3.45),c=pw(P0+.12,.85);C([a[0],1.35,a[1],c[0],1.06,c[1]],[b[0],1.3,b[1],c[0],1.04,c[1]],u,40);
 const [dx,dz]=pw(P0+.40,1.36);pose(papa,dx,dz,2.47,'emu',.1);papa.corps.rotation.x=.05;papa.mouille=1;
 const [gx,gz]=[dx+.627*.61,dz-.779*.61],[f0,f1]=pw(P0,-.02),fx=lerp(f0,gx,s),fz=lerp(f1,gz,s),fy=lerp(.3,.1,s)+Math.sin(PI*s)*.24;pose(fille,fx,fz,lerp(-PI/2,-.67,s),'joie',fy);if(s>0&&s<1)marche(fille,t,2.4,.7);fille.cou.rotation.x=-.16;papa.cou.rotation.set(.08,-.10,0);
 const nx=.627,nz=-.779,sx=.779,sz=.627;for(const q of[-1,1]){vise(fille,q,lerp(fx-.35,gx-nx*.42-q*sx*.31,hug),lerp(fy+.95,.93,hug),lerp(fz+q*.32,gz-nz*.42-q*sz*.31,hug));const o=sm(.25,.75,k);vise(papa,q,lerp(dx+.28*o+q*sx*.25,dx+nx*.56+q*sx*.30,hug),lerp(lerp(.7,1.02,o),.80,hug),lerp(dz-.28*o+q*sz*.25,dz+nz*.56+q*sz*.30,hug))}
 pose(maman,pw(PORTE.px+.24,-.62)[0],pw(PORTE.px+.24,-.62)[1],-PI/2,'emu',.3);for(const q of[-1,1])vise(maman,q,maman.g.position.x-.27,1.12,maman.g.position.z+q*.05);
 pluie(t,{x:1.6,z:-1.6,w:3.4,d:5,n:1,rue:1,sauf:(x,z,y)=>x>2.62&&Math.abs(z-pz)<.75&&y<2.4||x>3.1,impacts:[[dx,1.72,dz,.36]]})},
// 3. la dernière goutte pend à la gouttière ; derrière la vitre, le père regarde la pluie s'arrêter
(t,u,k)=>{lieu('salon');lum({...NUIT,cible:[OX,0,0],dir:[1,4,5],hem:2.0,pts:[[OX+.0,2.1,-.28,3.2,0xffc890,4],[OX+.2,2.4,-1.9,9,0xffb866,6],[OX-1,1.2,-2.6,5,0xff9a40,5]],exp:1.05});C([OX+.04,1.55,2.75,OX+.0,1.55,0],[OX+.08,1.60,2.3,OX+.04,1.62,0],cl(u*1.05),42);
 pose(papa,OX-.33,-.72,.16,'doux',.10);pose(fille,OX+.36,-.62,-.3,'joie',.22);const fin=sm(.75,1.35,k);papa.em={...EM.doux,mouth:fin>.5?'moue':'sourire',bang:.25+.6*fin,ly:-.75*fin,lx:.45*fin,wet:fin};tete(papa,.35*fin,-.12*fin);papa.mouille=1;vise(papa,1,OX+.28,.98,-.42);tete(fille,-.5,-.12);vise(fille,-1,OX-.06,1.02,-.40);
 const n=lerp(.75,0,sm(.1,1.0,k));const tb=1.56,q=k-tb,gx=OX+.05;GO.visible=true;const gr=sm(.1,1.45,k);GO.position.set(gx,2.262-.02*gr-(q>0?4.9*q*q:0),.64);const sc=.35+1.0*gr;GO.scale.set(sc*(1+.05*Math.sin(t*9)*(1-gr)),sc*(1+(q>0?.35:0)),sc);
 pluie(t,{x:OX,z:2.0,w:4.5,d:3.2,n,sauf:(x,z)=>z<.72})},
// 4. la mère : chut
(t,u,k)=>{lieu('salon');lum({...DEDANS,cible:[OX,0,-1.4],dir:[1.5,3,-3],pts:[[OX+1.9,1.8,-2.6,3.4,0xffc080,6],[OX-1.4,.8,-3.2,4,0xff9a50,5]]});C([OX+.10,1.36,-3.75,OX+.12,1.20,0],[OX+.08,1.38,-3.4,OX+.10,1.24,0],u,40);
 const v=sm(.05,.42,k);pose(maman,OX+.0,-1.28,PI,'inquiet');maman.g.rotation.y=PI+lerp(1.0,.0,v);tete(maman,lerp(.55,0,v),.02);maman.em={...EM.inquiet,mouth:'plat',lx:lerp(-.8,0,v),brow:.5};const ch=sm(.45,.8,k),m=maman.g.position;if(ch>0){vise(maman,1,lerp(m.x-.3,m.x-.055,ch),lerp(.7,1.045,ch),lerp(m.z-.1,m.z-.405,ch),.8);index(maman,1,1)}bras(maman,-1,.05,.16,-.2);
 pose(papa,OX+.90,-.62,PI-.9,'doux');papa.mouille=1;pose(fille,OX+.29,-.52,PI+1.0,'joie');tete(papa,.35,.12);tete(fille,-.3,-.2);bras(papa,-1,-.2,.14,-.3);
 pluie(t,{x:OX,z:3.6,w:7,d:5.5,n:1,sauf:(x,z)=>z<.8})},
// 5. la petite va le dire ; la main de sa mère se pose sur sa bouche
(t,u,k)=>{lieu('salon');lum({...DEDANS,cible:[OX,0,-1.4],dir:[1.5,3,-3],pts:[[OX+1.9,1.8,-2.6,3.4,0xffc080,6],[OX-1.4,.8,-3.2,4,0xff9a50,5]]});C([OX-.06,1.24,-3.95,OX-.06,1.04,-.5],[OX-.06,1.20,-3.6,OX-.07,1.02,-.5],u,40);
 const h=sm(1.22,1.42,k),fx=OX+.13,fz=-1.35;pose(fille,fx,fz,PI-.05,'joie');fille.em=h>.4?{...EM.peur,mouth:h>.7?'rien':'plat',lx:.8*sm(1.5,1.8,k)}:{...EM.surpris,mouth:'ouvert',brow:.7,pup:1,eye:1.05,lx:-.6,ly:-.3};fille.parle=h<.4&&k>.15;fille.clin=0;tete(fille,lerp(-.3,0,h),-.1);if(h<.5)vise(fille,-1,fx+.40,1.02-.2*h,-1.40);else bras(fille,-1,-.3,.3,-.6);
 pose(maman,OX-.53,-1.42,PI-.75,'peur');maman.em={...EM.peur,mouth:h>.5?'plat':'vague',pup:.7,lx:h>.5?-.2:-.7,ly:h>.5?0:.35};maman.clin=0;tete(maman,lerp(.35,-.35,sm(1.5,1.8,k)),.06);maman.corps.rotation.x=.08;const s=sm(.95,1.36,k);vise(maman,-1,lerp(OX-.32,fx-.075,s),lerp(.95,.872,s),lerp(-1.75,fz-.385,s),.3);maman.main[-1].rotation.set(0,PI/2*s,0);maman.main[-1].scale.setScalar(1+.25*s);bras(maman,1,-.4,.3,-.7);
 pose(papa,OX+.60,-.55,PI+.35,'doux');papa.mouille=1;tete(papa,-.1,.05);papa.em={...EM.doux,lx:.3};vise(papa,-1,papa.g.position.x-.14,1.0,-.90);TASSE.visible=true;TASSE.position.set(papa.g.position.x-.13,1.05,-.94);
 pluie(t,{x:OX,z:3.6,w:7,d:5.5,n:1,sauf:(x,z)=>z<.8})},
// 6. elle le lui a dit : il redevient de l'eau
(t,u,k)=>{lieu('rue');lum({...NUIT,cible:[0,0,-1],pts:[[-2.2,2.8,-1.2,8],[2.25,2.8,-5.8,8],[1.2,1.7,1.2,2.4]]});C([.36,1.5,3.0,-.20,1.0,-1.6],[.28,1.5,2.65,-.18,.80,-1.6],u,43);const z=-1.15,x=.12;
 const d=sm(.95,1.9,k);if(d<.99){pose(mons,x,z,.12,'doux');mons.mouille=1;mons.em=k<.55?{...EM.doux}:{...EM.surpris,open:.3,wet:1,bang:.8,mouth:'vague'};mons.D.u.value=d>0?.02+d*1.05:0;if(k>.65)vise(mons,-1,x-.32,1.0,z+.42);tete(mons,-.12,.03);mons.corps.rotation.x=.03}
 mons.o._ch=k;const f=sm(.0,.52,k-1.35),yb=.03;CHAP.visible=k>=1.35;for(const m of mons.chapM||[])m.visible=k<1.35;CHAP.position.set(x+.1*f,lerp(1.6,yb,f*f),z+.04+.14*f);CHAP.rotation.set(-.1+Math.sin(f*PI)*.5,0,Math.sin(f*PI)*.35);
 eau(t,T0[5]+.95,x,z);const fl=sm(1.3,2.4,k);FLQ.visible=fl>0;FLQ.position.set(x,.02,z);FLQ.scale.set(.62*fl+.01,.36*fl+.01,1);
 pose(veuve,-.50,.25,PI-.35,'peur');veuve.mouille=.7;const r=sm(1.0,1.5,k);for(const q of[1])vise(veuve,q,lerp(-.35,-.10,r),lerp(.75,1.08,r),lerp(.1,-.28,r));bras(veuve,-1,.05,.16,-.2);tete(veuve,-.1,.05*r);
 pluie(t,{x:0,z:.4,w:5.5,d:7,n:1,rue:1,impacts:[d<.5?[x,1.85,z,.5]:[x,.05,z,.4,0],[-.50,1.6,.25,.33]]})},
// 7. Madame Rosa pétrit
(t,u,k)=>{lieu('cuisine');lum({...CUI,cible:[CX,0,0],pts:[[CX,2.2,1.0,2.6,0xffe2b8,5],[CX+.4,1.7,-1.5,2,0x8fb0ff,3]]});C([CX+.45,1.55,3.75,CX+.12,1.16,0],[CX+.35,1.5,3.35,CX+.10,1.18,0],u,38);rosaPetrit(t,k,.0);const v=sm(.35,.8,k);rosa.em={...EM.doux,ly:.6*(1-v)};tete(rosa,.08*v,.22*(1-v));dehors(t)},
// 8. son mari a toujours trente ans
(t,u,k)=>{lieu('cuisine');lum({...CUI,cible:[CX,0,0],pts:[[CX,2.2,1.0,2.6,0xffe2b8,5],[CX+.4,1.7,-1.5,2,0x8fb0ff,3]]});C([CX-.30,1.42,3.6,CX+.44,1.16,-.2],[CX-.36,1.45,3.3,CX+.50,1.2,-.2],u,40);rosaPetrit(t,k,0);tete(rosa,.75,-.12);rosa.em={...EM.emu,lx:.6,ly:-.2};
 const e=sm(-.2,.55,k);pose(mari,CX+lerp(1.35,.74,e),-.22,-.35,'joie');if(e<1)marche(mari,t,1.5,.35);mari.mouille=1;mari.em=k>.9?{...EM.joie,open:.4}:{...EM.doux};tete(mari,-.32,.10);if(e>.6)vise(mari,-1,CX+.52,.77,.10,-1);bras(mari,1,.05,.2,-.5);dehors(t)},
// 9. il touche ses cheveux blancs
(t,u,k)=>{lieu('cuisine');lum({...CUI,cible:[CX,0,0],pts:[[CX,2.2,1.0,2.6,0xffe2b8,5],[CX+.4,1.7,-1.5,2,0x8fb0ff,3]]});C([CX+.32,1.45,2.9,CX+.34,1.2,-.2],[CX+.32,1.47,2.55,CX+.33,1.24,-.2],u,38);pose(rosa,CX,-.29,.28);rosa.em={...EM.inquiet,mouth:'plat',lx:.75,ly:-.15,wet:.5*sm(1.2,2,k)};tete(rosa,.12,.02);for(const q of[-1,1])vise(rosa,q,CX+.05+q*.13,.75,.13,-1);
 pose(mari,CX+.72,-.26,-.5);mari.mouille=1;const m=sm(.25,.75,k),ta=Math.sin(k*7)*.02*m;mari.em={...EM.perplexe,lx:-.75,ly:.1,dis:.9*m};mari.parle=k>.6&&k<2.1;mari.em.mouth=mari.parle?'ouvert':'biais';tete(mari,-.38,.05,.10*m);vise(mari,-1,lerp(CX+.45,CX+.24,m),lerp(1.0,1.40,m)+ta,lerp(.1,-.02,m),.4);bras(mari,1,.05,.2,-.4);dehors(t)},
// 10. « C'est la farine. »
(t,u,k)=>{lieu('cuisine');lum({...CUI,cible:[CX,0,0],pts:[[CX,2.2,1.0,2.6,0xffe2b8,5],[CX+.4,1.7,-1.5,2,0x8fb0ff,3]],exp:.98});C([CX-.04,1.42,2.75,CX+.02,1.19,-.1],[CX-.04,1.40,2.35,CX-.0,1.21,-.1],cl(u*1.0),42);pose(rosa,CX,-.27,.03);const p=sm(.55,.85,k),tap=k-1.0;rosa.em=k<.75?{...EM.inquiet,mouth:'plat',lx:.5}:{...EM.emu,wet:1,tear:sm(2.0,2.75,k)*.8,mouth:'sourire'};rosa.parle=k>.98&&k<1.75;if(rosa.parle)rosa.em.mouth='ouvert';tete(rosa,.06,.02,.05*p);const b=Math.max(0,Math.sin(cl(tap/.9)*PI*3))*.05*(k<1.9?1:0),bas=sm(2.0,2.6,k);{const w=p*(1-bas);vise(rosa,-1,CX-lerp(.24,.40,Math.sin(w*PI/2))-.06*Math.sin(w*PI),lerp(.77,1.36,w)+b,lerp(.15,-.05,w),w>.02?2.2:-1)};vise(rosa,1,CX+.14,.76,.15,-1);
 pose(mari,CX+.70,-.62,-.5,'joie');mari.mouille=1;mari.em=k>1.5?{...EM.joie,open:.6}:{...EM.perplexe,lx:-.7};tete(mari,-.25,.02);pouf(t,T0[9]+1.12,CX-.24,1.46,.0,.9);dehors(t)}];
function rosaPetrit(t,k,x){pose(rosa,CX+x,-.27,.04);const w=Math.sin(t*6.5);rosa.corps.rotation.x=.06+.03*w;for(const q of[-1,1])vise(rosa,q,CX+x+q*.10,.80+.012*w*q,.25+.03*w,-1)}
function dehors(t){pluie(t,{x:CX+.4,z:-4.2,w:5,d:3.6,n:1,sauf:(x,z)=>z>-2.3})}
// le chapeau du personnage doit disparaître quand le vrai chapeau tombe
mons.chapM=mons.tete.children.filter(m=>m.isMesh&&m.material.color&&(m.material.color.getHex()===0x34303c||m.material.color.getHex()===0x241c22));
const SU=suite({C,tete,NUIT,eau,pouf,EAU,veuve,maman,fille});PL.push(...SU.PL);T0.push(...SU.T);
const FINF=SU.FIN;window.SHT=[...T0,FINF];
function poser(t){let i=T0.length-1;while(i&&t<T0[i]-1e-4)i--;const a=T0[i],b=T0[i+1]??FINF;SU.range();for(const c of TOUS)c.g.visible=false;for(const m of mons.chapM)m.visible=true;GO.visible=CHAP.visible=TASSE.visible=FLQ.visible=false;for(const m of POUF)m.visible=false;for(const m of EAU)m.visible=false;PORTE.P.rotation.y=0;
 PL[i](t,cl((t-a)/(b-a)),t-a);for(const c of TOUS)if(c.g.visible)vit(c,t);return i+1}
window.rendreImage=t=>{const i=poser(t);peindre(t);return i};
window.verif=(a,b,p=.1)=>{window.VERIF=1;const D={};for(let t=a;t<b;t+=p){const n=poser(t);for(const [x,k,y,l,e] of collisions()){const q=[n,x,k,y,l].join(' '),o=D[q]=D[q]||{n:0,max:0,t:0};o.n++;if(e>o.max){o.max=e;o.t=+t.toFixed(2)}}}return Object.entries(D).sort((a,b)=>b[1].max-a[1].max).map(([k,v])=>k+' | '+v.max+' @'+v.t+' x'+v.n)};
window.pret=true;
