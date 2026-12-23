// plans 11 à 52 : le boucher, puis Sacha
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,lathe,M,lum,HALO,graine} from './base.js';
import {perso,pose,assis,bras,index,vise,marche,EM} from './persos.js';
import {pluie,lieu} from './decors.js';
import {BX,BOU,HX,CHEZ,SOL_TOIT,RX,RIV} from './decors2.js';
export function suite(X){const {C,tete,NUIT,eau,pouf,EAU,veuve,maman,fille}=X,O2=21.3,O3=59.5,O4=90.7;
// ---------- distribution ----------
const boucher=perso({style:'homme',hair:0x3a2a26,top:0xe9e2d6,tablier:0xf4eee6,barbe:0x3a2a26,moust:'#3a2a26',gros:1.22,h:1.06,ph:1.9}),
 bfem=perso({style:'femme',hair:0xb58a4a,top:0x8c9ab4,col:0xe9e2d2,fem:1,h:.97,ph:3.7}),
 voisin=perso({style:'homme',hair:0x9a9aa2,top:0x6a5a3a,boutons:0xe8dcc0,casquette:0x4a4a3a,sourcil:'#77777f',age:1,ph:5.9}),
 sacha=perso({style:'gosse',hair:0x7a4a2c,top:0xc8503c,robe:false,col:0xe9dcc4,pant:0x35496a,shoe:0xe9e2d2,h:.95,lb:1.18,ph:2.9}),
 nino=perso({style:'gosse',hair:0x86542f,top:0x4f8a5a,robe:false,col:0xe9dcc4,pant:0x4a4038,shoe:0x3a3036,h:.95,jl:.56,lb:1.12,ph:6.6}),
 nino11=perso({kid:1,style:'gosse',hair:0x86542f,top:0x4f8a5a,robe:false,col:0xe9dcc4,pant:0x4a4038,ph:7.3}),
 mere=perso({style:'femme',hair:0x5c3322,top:0x4f7494,tablier:0xf6e9d0,col:0xf6e9d0,fem:1,lb:1.22,h:1.0,ph:4.7}),
 pere=perso({style:'homme',hair:0x4a3428,top:0x6a5440,boutons:0xe8dcc0,barbe:0x4a3428,moust:'#4a3428',pant:0x3a3a44,shoe:0x3f5a4a,lb:1.1,h:1.08,ph:8.8});
Object.entries({boucher,bfem,voisin,sacha,nino,nino11,mere,pere}).forEach(([k,c])=>c.nom=k);
{const m=G(0,-.05,.0,boucher.main[-1]);A(cyl(.016,.016,.34,10),0x9a6a40,0,0,.12,m,.006,[PI/2,0,0]);bx(.06,.15,.06,0x5a6068,0,0,.29,m,.008)}
// ---------- accessoires ----------
const POE=G();A(lathe([[.001,0],[.16,0],[.19,.035],[.175,.035],[.155,.012],[.001,.012]],26),0x2a2a30,0,0,0,POE,.009);A(cyl(.016,.02,.26,10),0x1c1a20,0,.03,-.30,POE,.006,[PI/2-.12,0,0]);const CRE=A(ell(.15,.010,.15,22),0xeebf6a,0,.02,0,POE,.005);
const ASS=G();A(lathe([[.001,0],[.07,0],[.14,.022],[.135,.03],[.065,.010],[.001,.010]],26),0xf4eee0,0,0,0,ASS,.008);A(lathe([[.095,.0185],[.12,.026],[.119,.030],[.094,.0225]],26),0x4f7494,0,0,0,ASS,0);
const PARA=[0x3a4a6a,0x7a3a40,0x3f5f50].map(c=>{const g=G();const u=new THREE.SphereGeometry(.56,16,8,0,PI*2,0,1.12);u.scale(1,.62,1);u.translate(0,-.27,0);A(u,c,0,0,0,g,.012,null,{side:THREE.DoubleSide});A(cyl(.011,.011,.95,8),0x2a1d1c,0,-.42,0,g,.005);A(ell(.02),0x2a1d1c,0,.085,0,g,.004);return g});
const r1=graine(57),BUL=[...Array(46)].map(()=>{const m=new THREE.Mesh(ell(1,1,1,10),new THREE.MeshBasicMaterial({color:0xd6f2fb,transparent:true,opacity:.75}));m.userData=[r1(),r1(),r1(),r1()];m.visible=false;S.add(m);return m});
const bulles=(t,x,y,z,r=.3,h=1.6,n=46)=>BUL.forEach((m,i)=>{const [a,b,c,d]=m.userData,k=(b+t*(.35+d*.3))%1;m.visible=i<n;m.position.set(x+(a-.5)*2*r+Math.sin(t*3+i)*.03,y+k*h,z+(c-.5)*2*r);m.scale.setScalar((.008+.022*d)*sm(0,.1,k)*(1-sm(.85,1,k)))});
// jet du tuyau : de la lance jusque devant la fenêtre
const jet=(t,n=130)=>EAU.forEach((m,i)=>{const [a,b,c,d]=m.userData,T=.80,k=(b+t*1.25)%1,u=k*T;m.visible=i<n;const vx=(a-.5)*1.9,x=HX+.13+vx*u*1.25,y=3.42-.35*u-4.6*u*u*(.85+.2*c),z=-2.52-.62*u-(d-.5)*.18*u;if(y<.9){m.visible=false;return}m.position.set(x,y,z);m.scale.set(.75,.8+u*2.2,.75)});
const ecl=(t,t0,x,z,p=1)=>EAU.forEach(m=>{const [a,b,c,d]=m.userData,u=t-t0;const an=a*PI*2,v=(.5+c*1.5)*p,y=(1.6+b*2.4)*p*u-4.9*u*u;m.visible=u>0&&y>0;m.position.set(x+Math.cos(an)*(.15+v*u),y,z+Math.sin(an)*(.15+v*u));m.scale.setScalar(1+d)});
const range=()=>{for(const o of[POE,ASS,...PARA,...BUL])o.visible=false;if(CHEZ){CHEZ.arc.visible=CHEZ.jour.visible=CHEZ.tuyau.visible=CHEZ.fond.visible=false;CHEZ.hal.visible=true}};
// ---------- lumières ----------
const LB=o=>lum({hem:1.7,hc:0xcfe0ea,hs:0x4a4a52,cle:1.5,cc:0xffe6c4,dir:[1.6,3,3],cible:[BX,0,0],fog:[0x27344e,14,60],sat:.95,vig:.65,bl:.28,exp:.96,pts:[[BX,2.0,.4,3.4,0xffdca0,5]],...o});
const LC=o=>{lieu('chez');lum({hem:2.35,hc:0xfff0dc,hs:0x8a6450,cle:1.45,cc:0xffecd0,dir:[-1.4,3.2,2.8],cible:[HX,0,0],fog:[0x35425a,12,40],sat:1.03,vig:.5,bl:.24,exp:.98,pts:[[HX-.1,1.9,.6,2.6,0xffd9a0,5],[HX,1.5,-1.6,1.6,0x9db8ff,3]],...o})};
const LJ=o=>{lieu('chez');CHEZ.fond.visible=true;CHEZ.jour.visible=true;lum({hem:2.5,hc:0xdff0ff,hs:0x9a8a70,cle:2.6,cc:0xfff0cc,dir:[-1.6,4,-3],cible:[HX,0,-4.5],fog:[0x8fcdf2,16,80],sat:1.08,vig:.35,bl:.22,exp:.98,...o})};
const LN=o=>{lieu('chez');CHEZ.fond.visible=true;lum({...NUIT,hem:2.6,cible:[HX,0,-4.5],dir:[-1.6,4,-3],fog:[0x44536e,8,38],pts:[[HX,1.6,-3.2,3,0xffb866,4],[HX-1.5,2.4,-4.6,3,0xbfd0f2,5]],exp:1.08,...o})};
const LR=o=>{lieu('riv');lum({hem:2.2,hc:0xc4d4e4,hs:0x5a6a5a,cle:1.7,cc:0xf0f0ea,dir:[2,4,3],cible:[RX,0,-.5],fog:[0x8fa4b8,7,26],sat:.95,vig:.5,bl:.25,exp:.98,...o})};
const LE=o=>{lieu('riv');lum({hem:1.9,hc:0x8fd6ea,hs:0x1c4a5e,cle:1.5,cc:0xb4ecf6,dir:[.6,5,1.5],cible:[RX+.6,-2,-.5],fog:[0x1e5f7c,1.6,8.5],sat:1.0,vig:.75,bl:.35,exp:.95,teinte:[.80,.98,1.08],...o});RIV.ray.forEach((m,i)=>m.material.opacity=.14+.08*Math.sin(i*2+o.t*1.4))};
const PD=(t,n=1)=>pluie(t,{x:HX,z:-4.7,w:6.5,d:4.4,n,sauf:(x,z)=>z>-2.55});
const PF=(t,n=1)=>pluie(t,{x:HX,z:-2.62,w:1.75,d:.42,h:2.5,n});  // la pluie du père, devant la seule fenêtre
// ---------- la famille ----------
const mur=(e='doux')=>{sacha.em={...EM[e]};sacha.mouille=.55};
const SA=(x,z,ry,e='doux')=>{pose(sacha,HX+x,z,ry,e);sacha.mouille=.55;return sacha};
const NI=(e='triste')=>{assis(nino,HX+.62,-.12,0,e);for(const q of[-1,1])vise(nino,q,HX+.62+q*.14,.69,.29,-1);return nino};
const ME=(e='doux')=>{pose(mere,HX-1.35,-.28,.05,e);return mere};
const poele=(t,saut,h=.70)=>{POE.visible=true;POE.position.set(HX-1.37,h,.50);CRE.position.y=.02+saut*.62;CRE.rotation.x=saut>0?saut*PI*1.0:0;vise(mere,1,HX-1.33,h+.055,.19);};
const PT=(x,z,ry,e)=>{pose(pere,HX+x,z,ry,e);pere.mouille=.0;return pere};
const TOIT=(e,t,k)=>{const z=-1.98;pose(pere,HX+.12,z,PI,e,SOL_TOIT(z)-.005);pere.mouille=1;CHEZ.tuyau.visible=true;const tr=Math.sin(t*31)*.006;vise(pere,-1,HX+.17+tr,3.37,-2.36,.8);vise(pere,1,HX+.02-tr,3.30,-2.26,.8);return pere};
const voisins=(e,f)=>{const L=f?[[fille,-.36,-5.45,.08],[voisin,.42,-5.65,-.1],[veuve,-.86,-6.35,.16],[maman,.02,-6.45,0]]:[[fille,-.60,-5.7,.1],[voisin,.74,-5.75,-.1],[veuve,-1.35,-5.3,.2],[maman,1.45,-5.3,-.2]];for(const [c,x,z,r] of L){pose(c,HX+x,z,r,e);tete(c,-.22,0)}return L};
return {T:[21.3,24.65,26.55,29.1,31.6,34.7,37.15,39.45,42.55,45.95,47.97,50.6,52.9,55.55,56.7,59.4,61.45,63.4,65.3,67.0,70.2,74.6,77.95,80.3,82.55,84.35,85.7,86.8,88.35,90.6,92.9,95.6,97.15,100.0,102.4,105.15,106.55,108.0,111.65,114.95,117.2,119.85,123.0,126.35],FIN:129.7,range,PL:[
// le boucher cloue sa porte
(t,u,k)=>{lieu('bouch');LB({});C([BX+.35,1.35,3.5,BX+.14,1.12,-.6],[BX+.30,1.35,2.9,BX+.16,1.16,-.6],u,42);const f=(k*1.75)%1,fr=f<.55?sm(0,.55,f):1-sm(.55,.68,f);BOU.pl.forEach((p,i)=>p.visible=k>.05+i*.55||i<2);pose(boucher,BX+.72,-.50,-1.18,'peur');boucher.em={...EM.peur,mouth:'vague',lx:-.4+.9*sm(1.3,1.7,k)};boucher.clin=0;tete(boucher,.45*sm(1.3,1.7,k),.02);boucher.corps.rotation.x=.06;vise(boucher,-1,BX+lerp(.16,.34,fr),lerp(1.02,1.24,fr),lerp(-.80,-.62,fr),1.6);vise(boucher,1,BX+.20,.84,-.42,1.0);pluie(t,null)},
// sa femme frappe
(t,u,k)=>{lieu('rue');lum({...NUIT,cible:[-2.4,0,-1.6],dir:[3,5,-1],pts:[[-2.2,1.9,-3.0,3.4,0xffc890,4],[-1.2,2.4,-2.6,4]],exp:1.1});C([-1.75,1.45,-4.0,-2.66,1.18,-1.58],[-1.95,1.43,-3.6,-2.70,1.2,-1.58],u,40);pose(bfem,-2.58,-1.52,-PI/2-.30,'triste',.15);bfem.mouille=1;bfem.em={...EM.triste,wet:1,tear:.45};tete(bfem,-.62,.04);const f=(k*2.6)%1,fr=f<.5?sm(0,.5,f):1-sm(.5,.62,f);vise(bfem,1,-3.05+.15*fr,1.06+.05*fr,-1.40,1.6);vise(bfem,-1,-3.03,.92,-1.82,1.2);pluie(t,{x:-1.0,z:-2.2,w:4.4,d:4.4,n:1,rue:1,sauf:(x,z,y)=>x<-3.0,impacts:[[-2.58,1.72,-1.52,.34]]})},
// toute la rue a compris
(t,u,k)=>{lieu('rue');lum({...NUIT,cible:[0,0,-1.6],dir:[-3,5,2.4],pts:[[-1.6,2.0,-1.4,3.4,0xffc890,5],[2.25,2.8,-5.8,6]],exp:1.1});C([-2.45,1.42,-1.45,.6,1.20,-1.50],[-2.0,1.40,-1.45,.6,1.22,-1.50],u,48);const L=[[voisin,.20,-1.42,1],[veuve,1.0,-2.20,2],[maman,1.05,-.70,0]];for(const [c,x,z,i] of L){pose(c,x,z,-PI/2+(i-1)*.18,'inquiet');c.em={...EM.inquiet,mouth:'plat',lx:lerp(0,(1-i)*.45,sm(1.1,1.5,k))};c.clin=0;const p=PARA[i];p.visible=true;p.position.set(x-.05,2.0,z+.44);p.rotation.set(-.10,0,.0);vise(c,1,x-.06,1.05,z+.52,1.4);tete(c,(1-i)*.2*sm(1.1,1.5,k),.02)}pluie(t,{x:-.2,z:-1.5,w:5,d:5,n:1,rue:1,sauf:(x,z,y)=>y<2.0&&L.some(q=>Math.hypot(x-q[1],z-q[2]-.42)<.56),impacts:L.map(q=>[q[1]-.05,2.07,q[2]+.44,.5,.5])})},
// moi, c'est Sacha
(t,u,k)=>{LC({});C([HX-.35,1.30,2.75,HX-.28,1.14,-.4],[HX-.38,1.32,2.25,HX-.30,1.2,-.4],u,38);SA(-.38,-.45,.08,'joie');const h=sm(.15,.5,k);sacha.em=k<1.5?{...EM.joie,open:.6}:{...EM.doux};sacha.parle=k>.1&&k<1.1||k>1.5&&k<2.1;if(sacha.parle)sacha.em={...EM.doux,mouth:'ouvert'};vise(sacha,1,HX+.02+.05*Math.sin(t*11)*h,lerp(.7,1.18,h),-.16,1.2);vise(sacha,-1,HX-.60,.66,-.22,1.4);tete(sacha,-.06,-.03,.05);PD(t)},
// on n'a perdu personne
(t,u,k)=>{LC({});C([HX-.04,1.42,5.1,HX-.04,1.08,-.2],[HX-.02,1.42,4.5,HX-.02,1.12,-.2],u,42);pose(mere,HX-.92,-.62,.22,'joie');mere.em={...EM.doux};tete(mere,.12);bras(mere,1,-.1,.2,-.5);bras(mere,-1,.05,.2,-.4);SA(-.32,-.30,.05,'joie');sacha.em={...EM.joie,open:.5};bras(sacha,1,-.2,.4,-.5);bras(sacha,-1,-.2,.4,-.5);NI();nino.em={...EM.triste,ly:.7,lx:-.2};tete(nino,-.1,.14);PT(.16,-1.25,.0,'doux');pere.em={...EM.emu,wet:.6,lx:-.4};tete(pere,-.1,.0);PD(t)},
// c'est la fête
(t,u,k)=>{LC({});C([HX+.02,1.15,4.3,HX+.02,1.12,-.3],[HX+.0,1.18,3.75,HX+.0,1.17,-.3],u,44);const s=Math.abs(Math.sin(k*5.2));SA(-.40,-.45,Math.sin(k*5.2)*.25,'joie');sacha.g.position.y=.17*s;sacha.em={...EM.joie,open:.95};for(const q of[-1,1]){sacha.bras[q].rotation.set(-.15,0,q*(2.55+.18*Math.sin(t*14)));sacha.coude[q].rotation.set(-.35,0,0);sacha.jambe[q].rotation.z=q*.28*s}ME('joie');mere.em={...EM.joie,open:.3};poele(t,0);tete(mere,.3);NI();nino.em={...EM.triste,ly:.6,lx:-.4};tete(nino,-.15,.12);for(let i=0;i<46;i++){const m=BUL[i],[a,b,c,d]=m.userData;m.visible=true;m.position.set(HX-1.6+a*2.8,2.4-((b*2.4+k*(.55+d*.4))%2.3),-.9+c*1.5);m.scale.set(.018,.018,.006)}PD(t)},
// pas école, des crêpes
(t,u,k)=>{LC({});C([HX-.95,1.35,2.75,HX-1.22,1.0,0],[HX-1.0,1.32,2.4,HX-1.25,1.04,0],u,42);const q=k-1.0,s=q>0&&q<.78?Math.sin(q/.78*PI):0;ME('joie');mere.em=s>0?{...EM.surpris,mouth:'rire',open:.6,ly:-.6}:{...EM.doux,ly:.4};poele(t,0,.70+.05*sm(.85,1.0,k)*(1-sm(1.0,1.2,k)));CRE.position.y=.02+s*.42;CRE.rotation.x=q>0&&q<.78?q/.78*PI:0;tete(mere,0,-.14*s+.06);vise(mere,-1,HX-1.60,.80,-.0,1.2);SA(-.42,-.50,-.7,'joie');sacha.em={...EM.surpris,mouth:'rire',open:.6,lx:-.6};tete(sacha,-.3,-.03);PD(t)},
// elle me serre trop fort
(t,u,k)=>{LC({});C([HX-.42,1.32,3.1,HX-.42,1.12,-.6],[HX-.42,1.33,2.45,HX-.42,1.17,-.6],u,40);const h=sm(.0,.35,k),d=lerp(.95,.685,h),x0=HX-.42;SA(-.42+d/2,-.62,-PI/2+.10,'surpris');sacha.em=k<1.2?{...EM.surpris,mouth:'vague'}:{...EM.doux,lx:.5};tete(sacha,.42,.02,-.03);pose(mere,x0-d/2,-.68,PI/2-.10,'emu');mere.em={happy:0,eye:.05,brow:.4,bang:.9,mouth:'sourire',tear:sm(1.5,2.8,k)*.6};mere.clin=0;tete(mere,-.42,.02,.03);const sx=sacha.g.position.x,sz=sacha.g.position.z;for(const q of[-1,1]){vise(mere,q,lerp(x0,sx+.05,h),lerp(.95,.80,h),sz-q*lerp(.34,.265,h),2.0);vise(sacha,q,mere.g.position.x+.18,.72,-.65+q*.26,1.4)}PD(t)},
// Nino reste assis, toujours
(t,u,k)=>{LC({pts:[[HX-.1,1.9,.6,2.0,0xffd9a0,5],[HX,1.5,-1.6,1.8,0x9db8ff,3]]});C([HX+.62,1.25,3.6,HX+.60,.95,-.1],[HX+.62,1.18,2.35,HX+.62,1.04,-.1],u,38);NI();nino.em={...EM.triste,ly:.55*(1-sm(2.2,2.8,k)),wet:.4};tete(nino,0,.10*(1-sm(2.2,2.8,k)));PT(1.45,-1.0,-.6,'inquiet');tete(pere,-.2);PD(t)},
// il me regarde
(t,u,k)=>{LC({});C([HX-.72,1.34,1.55,HX+.40,1.02,-.1],[HX-.60,1.32,1.40,HX+.46,1.06,-.1],u,40);NI();nino.g.rotation.y=-.35;nino.em={...EM.triste,lx:-.35,wet:.7,bang:1};tete(nino,-.30,0);for(const q of[-1,1])vise(nino,q,HX+.55+q*.14,.69,.29,-1);PD(t)},
// dès que la pluie se calme
(t,u,k)=>{const n=lerp(1,.12,sm(.2,1.9,k));LC({fog:[0x44536e,12,40]});C([HX-.25,1.42,1.75,HX+.26,1.34,-1.6],[HX-.20,1.45,1.25,HX+.24,1.36,-1.6],u,42);pose(pere,HX+.55,-1.36,lerp(-1.98,-1.0,sm(1.5,2.1,k)),'inquiet');pere.em={...EM.peur,ly:-.4};pere.clin=0;tete(pere,.15,-.06);if(k<1.6)vise(pere,1,HX+.24,1.02,-1.72,1.2);else bras(pere,1,-.3,.2,-.6);bras(pere,-1,.05,.16,-.3);pluie(t,{x:HX,z:-4.7,w:6.5,d:4.4,n,sauf:(x,z)=>z>-2.55})},
// il monte sur le toit avec le tuyau
(t,u,k)=>{LN({});C([HX+1.35,1.9,-6.2,HX+.05,3.15,-2.0],[HX+1.05,2.1,-5.6,HX+.08,3.25,-2.0],u,40);TOIT('inquiet',t,k);pere.em={...EM.inquiet,mouth:'plat',ly:.6};tete(pere,.0,.10);jet(t);PF(t)},
// il arrose nos fenêtres devant tous les voisins
(t,u,k)=>{LN({});C([HX-.1,1.75,-8.45,HX+.05,2.25,-2.2],[HX+.0,1.78,-8.0,HX+.05,2.35,-2.2],u,56);TOIT('inquiet',t,k);tete(pere,0,.12);jet(t);const L=voisins('surpris');for(const [c,x,z] of L){c.g.rotation.y=-x*.15;tete(c,0,-.26)}PF(t)},
// la honte
(t,u,k)=>{LC({});C([HX-.15,1.32,1.9,HX-.10,1.16,-.5],[HX-.15,1.30,1.65,HX-.10,1.16,-.5],u,38);SA(-.10,-.55,.1,'blase');const h=sm(.05,.3,k);sacha.em={brow:.2,bang:.6,mouth:'biais',eye:.05,blush:1.4};sacha.clin=0;tete(sacha,-.12*h+.1*Math.sin(k*9)*h,.16*h);vise(sacha,1,HX+.055,lerp(.7,1.27,h),-.05,1.5);bras(sacha,-1,.05,.16,-.2);pluie(t,{x:HX,z:-2.75,w:2.2,d:.6,h:2.6,n:1})},
// les voisins ne rigolent pas
(t,u,k)=>{LN({cible:[HX,0,-5.6],dir:[1.2,4,3.2],pts:[[HX,1.7,-3.6,3.4,0xffc890,5]]});C([HX+.05,1.40,-2.95,HX+.0,1.08,-5.8],[HX+.03,1.38,-3.08,HX+.0,1.10,-5.8],u,52);const L=voisins('triste',1);for(const [c,x] of L){c.em={...EM.triste,ly:-.6,wet:.5*sm(1,2,k),mouth:c===fille?'moue':'plat'};c.clin=0}{const v=voisin.g.position;vise(voisin,1,v.x+.07,.78,v.z+.28,1.4);vise(voisin,-1,v.x-.07,.80,v.z+.28,1.4)}pluie(t,null)},
// une assiette tombe
(t,u,k)=>{LC({});C([HX+.10,1.38,3.75,HX+.12,1.08,-.2],[HX+.12,1.36,3.5,HX+.14,1.08,-.2],u,42);SA(-.42,-.40,.55,'surpris');const f=k-1.02;for(const q of[-1,1])vise(sacha,q,HX-.17+q*.10,1.02,.05-q*.08,1.2);sacha.em=f>0?{...EM.surpris,ly:.3,lx:.5}:{...EM.doux,ly:.3};NI();nino.em=f>.1?{...EM.surpris,lx:-.6}:{...EM.triste,ly:.5};tete(nino,-.35*sm(.9,1.2,k),.08);ASS.visible=true;const a=cl(f,0,.95);ASS.position.set(HX-.15+(f>0?a*.46:0),1.055+(f>0?1.25*a-1.55*a*a:0),.06+(f>0?a*.08:0));ASS.rotation.set(f>0?a*2.2:0,0,f>0?-a*3.2:0);PD(t)},
// Nino se lève d'un coup
(t,u,k)=>{LC({});C([HX+.12,1.10,3.5,HX+.14,1.12,-.2],[HX+.12,1.06,3.15,HX+.16,1.22,-.2],u,43);const h=sm(.05,.30,k),b=sm(.42,.55,k);assis(nino,HX+.62,-.12,-.35*h,'peur',lerp(.26,nino.jl-.045,h));if(h>=1){pose(nino,HX+.62,-.44,-.35,'peur')}else{nino.g.position.z=lerp(-.12,-.44,h);for(const q of[-1,1])nino.jambe[q].rotation.x=-1.45*(1-h)}nino.em=k<.8?{...EM.surpris,mouth:'ouvert',lx:-.4,ly:.2}:{...EM.peur,mouth:'vague',lx:-.6};const px=HX+.34,py=lerp(1.02,.98,b),pz=.16;vise(nino,-1,lerp(HX+.49,px+.03,h),lerp(.7,py-.055,h),lerp(.3,pz-.02,h),.8);bras(nino,1,-.3,.35,-.6);tete(nino,-.25,.15*(1-sm(.8,1.2,k)));ASS.visible=true;ASS.position.set(px,k<.42?lerp(1.22,1.0,k/.42):py,pz);ASS.rotation.set(k<.42?lerp(2.4,PI*2,k/.42):0,0,0);SA(-.46,-.40,.55,'surpris');sacha.em={...EM.surpris,lx:.6};bras(sacha,1,-.5,.3,-.7);bras(sacha,-1,-.5,.3,-.7);PD(t)},
// et là, je lève la tête
(t,u,k)=>{LC({});C([HX+.42,1.72,.95,HX-.42,1.18,-.4],[HX+.36,1.86,.90,HX-.42,1.20,-.4],u,40);SA(-.46,-.42,.50,'surpris');const h=sm(.45,1.15,k);sacha.em={...EM.surpris,mouth:'plat',ly:lerp(.4,-.8,h),lx:.3,pup:lerp(1,.6,h),eye:lerp(1,1.15,h)};sacha.clin=0;tete(sacha,.10,lerp(.12,-.34,h));bras(sacha,1,-.1,.16,-.3);bras(sacha,-1,-.1,.16,-.3);PD(t)},
// mon petit frère est plus grand que moi
(t,u,k)=>{LC({});C([HX+.02,1.02,4.1,HX+.02,1.04,-.4],[HX+.02,.98,3.5,HX+.02,1.12,-.4],u,40);SA(-.40,-.42,PI/2-.45,'peur');sacha.em={...EM.surpris,mouth:'plat',ly:-.7,lx:.2};sacha.clin=0;tete(sacha,-.05,-.28);pose(nino,HX+.42,-.42,-PI/2+.45,'triste');nino.em={...EM.triste,ly:.5,wet:.8,bang:1};tete(nino,.05,.20);ASS.visible=true;ASS.position.set(HX+.62,.65,.42);bras(nino,-1,-.1,.12,-.2);bras(nino,1,-.1,.12,-.2);PD(t)},
// je regarde le mur
(t,u,k)=>{LC({});C([HX+.45,1.45,2.2,HX+.85,1.2,-1.6],[HX+.72,1.42,1.35,HX+1.42,1.15,-1.9],u,42);SA(.62,-.95,PI-.55,'peur');tete(sacha,-.25,.02);bras(sacha,1,.05,.14,-.15);bras(sacha,-1,.05,.14,-.15);PD(t)},
// Nino : onze, douze, treize… dix-sept
(t,u,k)=>{LC({pts:[[HX+1.2,1.6,-.9,1.8,0xffd9a0,4]]});const y=k<.9?.88:k<1.75?lerp(.88,.98,sm(.9,1.2,k)):k<2.55?lerp(.98,1.12,sm(1.75,2.05,k)):lerp(1.12,1.66,sm(2.7,3.5,k)),z=lerp(-1.05,-.95,u);cam.position.set(HX+1.50,y+.03,z);cam.fov=44;cam.updateProjectionMatrix();cam.lookAt(HX+1.46,y,-1.9);pluie(t,null)},
// Sacha : quinze ans. Et après, plus rien
(t,u,k)=>{LC({pts:[[HX+1.4,1.6,-.9,1.8,0xffd9a0,4]]});const y=lerp(1.40,1.66,sm(1.4,2.5,k)),z=lerp(-1.02,-.92,u);cam.position.set(HX+lerp(1.55,1.72,sm(0,.5,k)),y+.02,z);cam.fov=46;cam.updateProjectionMatrix();cam.lookAt(HX+lerp(1.55,1.74,sm(0,.5,k)),y,-1.9);pluie(t,null)},
// me souvenir d'un jour de soleil
(t,u,k)=>{LC({pts:[[HX-.4,1.7,.8,2.0,0xffd9a0,5],[HX,1.5,-1.4,2.4,0x9db8ff,3]]});C([HX-.35,1.30,1.95,HX-.36,1.18,-.7],[HX-.38,1.28,1.45,HX-.38,1.20,-.7],u,38);SA(-.38,-.70,.18,'inquiet');sacha.em={...EM.inquiet,lx:-.6*Math.cos(k*1.6),ly:-.4,wet:.6*sm(1,2,k)};tete(sacha,-.12,-.04);bras(sacha,1,.05,.14,-.15);bras(sacha,-1,.05,.14,-.15);PD(t)},
// les photos : au soleil, il manque toujours quelqu'un
(t,u,k)=>{LC({pts:[[HX-1.5,1.7,-.9,1.7,0xffe0b0,4]]});const e=sm(.35,2.0,k),x=lerp(-2.08,-1.32,e);cam.position.set(HX+x+.02,1.27,-.72);cam.fov=42;cam.updateProjectionMatrix();cam.lookAt(HX+x,1.255,-1.9);pluie(t,null)},
// la rivière
(t,u,k)=>{LR({});C([RX+3.4,1.75,4.2,RX-.05,.55,-.6],[RX+2.9,1.6,3.6,RX+.0,.5,-.6],u,44);RIV.on.offset.set(t*.05,0);pose(nino11,RX+.95,-.35,.6,'peur',-.62+.05*Math.sin(t*5));nino11.em={...EM.peur,mouth:'ouvert',open:.8};nino11.clin=0;for(const q of[-1,1]){nino11.bras[q].rotation.set(-.2,0,q*(1.95+.35*Math.sin(t*13+q)))}pose(sacha,RX-1.35+k*.35,-.4,PI/2,'peur',.50);sacha.mouille=0;marche(sacha,t,2,.7);sacha.em={...EM.surpris,mouth:'ouvert'};ecl(t%.5,0,RX+.95,-.35,.45);pluie(t,null)},
// Nino qui coulait
(t,u,k)=>{LE({t});C([RX+.75,-1.75,2.9,RX+.85,-1.35,-.4],[RX+.75,-1.95,2.6,RX+.85,-1.72,-.4],u,42);const y=-1.70-.32*k;pose(nino11,RX+.85,-.4,.15+.2*Math.sin(t),'peur',y);nino11.em={...EM.peur,mouth:'o',open:.2};nino11.corps.rotation.z=.10*Math.sin(t*2);for(const q of[-1,1]){nino11.bras[q].rotation.set(-.3,0,q*(2.1+.2*Math.sin(t*4+q)));nino11.coude[q].rotation.set(-.3,0,0);nino11.jambe[q].rotation.x=.5*Math.sin(t*6+q)}bulles(t,RX+.85,y+.75,-.3,.22,1.4);pluie(t,null)},
// moi qui saute
(t,u,k)=>{LR({});C([RX+2.5,.75,2.7,RX+.25,1.05,-.5],[RX+2.4,.7,2.6,RX+.40,.65,-.5],u,50);RIV.on.offset.set(t*.05,0);const s=cl((k-.05)/.72),x=lerp(-.25,.85,s),y=.50+1.35*s*(1-s)*1.6-.95*s*s;if(s<1){pose(sacha,RX+x,-.4,PI/2-.5,'peur',y);sacha.mouille=0;sacha.em={...EM.surpris,mouth:'ouvert',open:.9};sacha.corps.rotation.x=.35;for(const q of[-1,1]){sacha.bras[q].rotation.set(-.5,0,q*(1.75+.2*Math.sin(t*12)));sacha.coude[q].rotation.set(-.2,0,0);sacha.jambe[q].rotation.x=.7+q*.35}}ecl(t,85.7+.72,RX+.85,-.4,1.0);pluie(t,null)},
// je l'ai poussé jusqu'au bord
(t,u,k)=>{LR({});C([RX+.75,1.05,3.9,RX-.72,.42,.9],[RX+.55,1.0,3.5,RX-.76,.46,.9],u,40);RIV.on.offset.set(t*.05,0);const p=sm(0,.9,k),x=lerp(-.72,-.86,p),z=.95;pose(nino11,RX+x,z,-PI/2+.55,'peur',lerp(-.42,-.22,p));nino11.mouille=1;nino11.em={...EM.triste,mouth:'ouvert',open:.4,wet:.8};nino11.clin=0;for(const q of[-1,1])vise(nino11,q,RX-1.36,.50,z+q*.2+.10,1.4);tete(nino11,.25,-.05);pose(sacha,RX+x+.76,z+.10,-PI/2+.35,'peur',-.66+.02*Math.sin(t*6));sacha.mouille=1;sacha.em={...EM.triste,mouth:'plat',eye:1.05,wet:.4};sacha.clin=0;for(const q of[-1,1])vise(sacha,q,RX+x+.20,.10,z+.05+q*.13,1.2);tete(sacha,.30,-.05);pluie(t,null)},
// et l'eau était si froide
(t,u,k)=>{const n=sm(.9,2.25,k);LE({t,exp:lerp(.95,.42,n)});C([RX+1.0,-1.15,2.3,RX+1.0,-1.35,-.4],[RX+1.0,-1.05,2.7,RX+1.0,-1.55,-.4],u,42);const y=-2.05-.26*k;pose(sacha,RX+1.0,-.4,.12,'doux',y);sacha.em={...EM.doux,ly:-.8,eye:k>1.35?.05:.95};sacha.clin=0;tete(sacha,.05,-.30);sacha.D.u.value=.55*n;sacha.bras[1].rotation.set(-.4,0,2.5+.08*Math.sin(t*2));sacha.bras[-1].rotation.set(-.2,0,-.9-.08*Math.sin(t*2));sacha.jambe[1].rotation.x=.25;sacha.jambe[-1].rotation.x=-.15;bulles(t,RX+1.0,y+1.1,-.2,.2,1.5,26);pluie(t,null)},
// Nino pleurait
(t,u,k)=>{LC({});C([HX+.10,1.55,1.55,HX+.40,1.36,-.4],[HX+.12,1.52,1.25,HX+.40,1.38,-.4],u,38);pose(nino,HX+.42,-.42,-.35,'triste');nino.em={...EM.triste,wet:1,tear:.35+.5*sm(.2,1.6,k),bang:1.1,mouth:'vague',lx:-.3,ly:.3};nino.clin=0;tete(nino,.03,.08,.02*Math.sin(t*9));bras(nino,1,.05,.12,-.2);bras(nino,-1,.05,.12,-.2);PD(t,.8)},
// « Sacha, c'est à cause de moi que t'es… »
(t,u,k)=>{LC({});C([HX-.62,1.50,2.15,HX+.12,1.30,-.5],[HX-.55,1.50,1.80,HX+.14,1.33,-.5],u,40);duo(t);nino.em={...EM.triste,wet:1,tear:.9,bang:1.1,mouth:'ouvert',ly:.35};nino.parle=k>0&&k<2.65;nino.clin=0;sacha.em={...EM.peur,mouth:'plat',ly:-.5};PD(t,.8)},
// ma main sur sa bouche
(t,u,k)=>{LC({});C([HX+.0,1.42,2.55,HX+.02,1.22,-.4],[HX+.0,1.42,2.05,HX+.02,1.26,-.4],u,40);duo(t);const h=sm(.02,.42,k);nino.em={...EM.peur,wet:1,tear:.9,mouth:h>.6?'rien':'ouvert',open:.5,ly:.3};nino.clin=0;sacha.em={...EM.peur,mouth:'plat',ly:-.4,wet:.5};sacha.clin=0;bouche(h);PD(t,.8)},
// s'il finissait sa phrase, je ne revenais plus jamais
(t,u,k)=>{LC({pts:[[HX-.2,1.8,1.0,2.0,0xffd9a0,5],[HX-.5,1.5,-1.4,2.2,0x9db8ff,3]]});C([HX+.12,1.38,1.60,HX-.22,1.20,-.45],[HX+.08,1.36,1.25,HX-.25,1.22,-.45],u,40);duo(t);bouche(1);nino.em={...EM.triste,wet:1,tear:.9,mouth:'rien'};sacha.em={...EM.triste,wet:1,mouth:'vague',ly:-.35,bang:1.1};sacha.clin=0;const w=Math.sin(PI*cl((k-.7)/1.9));sacha.D.u.value=.20*Math.max(0,w);PD(t,.8)},
// « je sauterais encore »
(t,u,k)=>{LC({});C([HX+.0,1.40,2.3,HX+.02,1.24,-.4],[HX+.0,1.40,1.9,HX+.02,1.27,-.4],u,40);duo(t);const b=sm(.55,.95,k);bouche(1-b,1);sacha.em=k<.95?{...EM.emu,ly:-.4}:{...EM.emu,ly:-.4,mouth:'ouvert',tear:.4*sm(1.2,2.2,k)};sacha.parle=k>1.2&&k<2.05;if(k>=2.05)sacha.em={...EM.emu,ly:-.4,tear:.5};nino.em={...EM.triste,wet:1,tear:1,mouth:'vague',ly:.3};PD(t,.7)},
// maman avait tout entendu
(t,u,k)=>{LC({});C([HX-1.05,1.38,2.45,HX-1.28,1.16,-.2],[HX-1.12,1.36,2.0,HX-1.32,1.20,-.2],u,40);ME('triste');mere.em={...EM.triste,wet:1,tear:.75*sm(.4,2.0,k),mouth:'vague',lx:.5*(1-sm(1.4,1.9,k)),ly:.6*sm(1.4,1.9,k),bang:1.1};mere.clin=0;tete(mere,.35*(1-sm(1.4,1.9,k)),.10*sm(1.4,1.9,k));poele(t,0);vise(mere,-1,HX-1.56,.76,.0,1.2);PD(t,.6)},
// elle a refait une crêpe
(t,u,k)=>{LC({});C([HX-1.15,1.42,1.62,HX-1.36,.88,.2],[HX-1.18,1.38,1.42,HX-1.36,.90,.2],u,42);ME('emu');mere.em={...EM.emu,wet:1,tear:1,ly:.7};mere.clin=0;tete(mere,0,.16);const w=Math.sin(k*5)*.03;poele(t,0);POE.position.x+=w;vise(mere,1,HX-1.33+w,.755,.19);CRE.scale.setScalar(lerp(.35,1,sm(0,1.1,k)));vise(mere,-1,HX-1.56,.82,.02,1.2);PD(t,.5)},
// alors j'ai regardé dehors
(t,u,k)=>{LC({fog:[0x8fcdf2,16,80],hem:2.5,pts:[[HX,1.6,-1.5,4.2,0xfff0c8,4],[HX-.1,1.9,.6,1.6,0xffd9a0,5]]});CHEZ.jour.visible=true;C([HX+.45,1.42,1.25,HX+.02,1.32,-2],[HX+.36,1.42,.65,HX+.0,1.36,-2],u,42);SA(-.22,-1.30,lerp(PI/2+.4,PI-.1,sm(.1,.7,k)),'surpris');tete(sacha,-.15,-.05);bras(sacha,1,.05,.14,-.15);bras(sacha,-1,.05,.14,-.15);PF(t)},
// dans toute la rue, il faisait soleil
(t,u,k)=>{LJ({cible:[HX,0,-6]});CHEZ.hal.visible=false;C([HX-.7,1.55,-2.95,HX+.55,1.35,-7],[HX-.6,2.3,-2.95,HX+.75,3.0,-7],sm(.25,1,u),54);pose(fille,HX+.12,-5.3,.1+Math.sin(k*2)*.4,'joie');fille.g.position.y=.12*Math.abs(Math.sin(k*4.4));bras(fille,1,-.3,1.5,-.3);bras(fille,-1,-.3,1.5,-.3);pose(maman,HX+.95,-5.9,-.45,'doux');pose(voisin,HX-.35,-6.9,.15,'doux');pluie(t,null)},
// il ne pleuvait plus que sur une seule fenêtre : la nôtre
(t,u,k)=>{LJ({});CHEZ.hal.visible=false;CHEZ.arc.visible=true;C([HX-.7,2.0,-8.3,HX+.05,2.35,-2.2],[HX-.35,1.55,-5.2,HX-.10,1.55,-2.2],sm(.1,.95,u),50);TOIT('emu',t,k);tete(pere,0,.14);jet(t);SA(-.42,-1.50,PI,'surpris');sacha.em={...EM.surpris,mouth:'plat',wet:.6};PF(t,lerp(1,.5,u))},
// mon père était sur le toit depuis trois heures
(t,u,k)=>{LJ({});CHEZ.hal.visible=false;C([HX+1.0,2.2,-5.6,HX+.10,3.35,-2.0],[HX+.7,2.5,-4.9,HX+.12,3.45,-2.0],u,42);TOIT('inquiet',t,k);pere.em={...EM.inquiet,mouth:'plat',lid:.25,ly:.5};tete(pere,0,.08);pere.corps.rotation.x=.05;TOITm(t);jet(t);PF(t)},
// trempé, les mains qui tremblaient
(t,u,k)=>{LJ({});CHEZ.hal.visible=false;const e=sm(1.2,2.1,k);C([HX+.45,3.35,-3.75,HX+.10,3.36,-2.3],[HX+.40,3.85,-3.95,HX+.12,4.00,-2.0],e,36);TOIT('triste',t,k);pere.em={...EM.triste,wet:1,mouth:'vague',lid:.2,ly:.3};tete(pere,.0,.05,.012*Math.sin(t*26));TOITm(t,2.2);jet(t);PF(t)},
// « Papa, descends ! »
(t,u,k)=>{LJ({cible:[HX,0,-2.5]});CHEZ.hal.visible=false;C([HX-.65,1.45,-4.6,HX-.40,1.42,-2],[HX-.58,1.38,-4.0,HX-.41,1.40,-2],u,36);SA(-.42,-1.48,PI,'inquiet');sacha.em={...EM.inquiet,wet:.8,ly:-.7,mouth:'ouvert'};sacha.parle=k>.2&&k<2.5;tete(sacha,0,-.24);for(const q of[-1,1])vise(sacha,q,HX-.42-q*.27,1.04,-1.80,1.4);PF(t,.34)},
// et il m'a répondu : encore cinq minutes
(t,u,k)=>{LJ({});CHEZ.hal.visible=false;C([HX-.30,3.60,-4.6,HX+.12,3.85,-2.0],[HX-.18,3.70,-3.9,HX+.12,3.96,-2.0],u,38);TOIT('emu',t,k);const s=sm(1.0,1.8,k);pere.em={...EM.emu,ly:lerp(.8,.25,s),tear:.75*sm(1.1,2.6,k),mouth:'sourire',lid:.1};pere.clin=0;pere.parle=k>2.15&&k<3.1;if(pere.parle)pere.em.mouth='ouvert';tete(pere,0,lerp(.24,.04,s),.010*Math.sin(t*24));TOITm(t,1.4);jet(t);PF(t)},
// la rue au soleil, une seule fenêtre sous la pluie
(t,u,k)=>{LJ({});CHEZ.hal.visible=false;CHEZ.arc.visible=true;C([HX-.2,2.4,-6.6,HX+.05,2.75,-2.2],[HX-.4,2.6,-8.4,HX+.05,2.65,-2.2],sm(0,1.1,u),54);TOIT('emu',t,k);pere.em={...EM.emu,ly:.6};tete(pere,0,.16);jet(t);SA(-.42,-1.50,PI,'emu');sacha.em={...EM.emu,ly:-.6};tete(sacha,0,-.2);vise(sacha,1,HX-.70,1.10,-1.80,1.3);PF(t,.7)}]};
// Nino debout à droite, Sacha à gauche, face à face
function duo(t){SA(-.33,-.40,PI/2-.30,'peur');tete(sacha,-.12,-.22);pose(nino,HX+.35,-.42,-PI/2+.40,'triste');tete(nino,.12,.16);for(const q of[-1,1]){bras(nino,q,.05,.12,-.2);bras(sacha,q,.05,.12,-.2)}}
function bouche(h,e=0){nino.g.updateMatrixWorld(true);const v=nino.tete.localToWorld(new THREE.Vector3(-.03,-nino.Rr*.44,nino.Rr*.90+.075));const s=sacha.g.position;vise(sacha,-1,lerp(s.x+.24,v.x,h),lerp(e?.95:.75,v.y,h),lerp(s.z+.24,v.z,h),1.0)}
function TOITm(t,g=1){const tr=Math.sin(t*37)*.007*g,tq=Math.cos(t*31)*.006*g;vise(pere,-1,HX+.17+tr,3.37+tq,-2.36,.8);vise(pere,1,HX+.02-tr,3.30-tq,-2.26,.8)}}
