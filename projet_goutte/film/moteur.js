// L'INCONNUE DU 31 — film complet, calé sur voix/v.mp3
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,rb,lum,peindre} from './base.js';
import {perso,pose,assis,bras,index,vise,marche,vit,TOUS,EM} from './persos.js';
import {collisions} from './collisions.js';
import {pluie,LIEU} from './decors.js';
import {range,met,lueurs,neige,cadreur as C,lieu,SCN,V} from './kit.js';
import {K,SA,RO,BO,ES,DO,ET,moi,soeur,moip,soeurp,maman,boul,femB,rose,anna,marin,dame,phone,photoO,photoQ,velo,verreO,bougieO,feux,tirer,visageOn} from './lieux.js';
const P1=phone(),P2=phone(0x8a3f56),P3=phone(0x3f7a5a),P4=phone(0x4f7494),PV=photoO(),PQ=photoQ(),VL=velo(),VE=verreO(),VE2=verreO(),BG=bougieO();
const CS=SA+30;
// ---------- outils ----------
const tete=(c,y=0,x=0,z=0)=>c.cou.rotation.set(x,y,z),em=(c,e,o={})=>{c.em={...EM[e],...o}},e01=(t,a,b)=>sm(a,b,t);
const vers=(c,x,z,k=.8,inc=0)=>{const p=c.g.position;let a=Math.atan2(x-p.x,z-p.z)-c.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));c.cou.rotation.set(inc,cl(a*k,-1,1),0)};
const dit=(c,t,...L)=>{c.parle=L.some(([a,b])=>t>a&&t<b);if(c.parle)c.em.mouth='ouvert'};
const Q=new THREE.Quaternion(),E3=(x,y,z)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z));
// téléphone à l'oreille (a = côté), écran contre la joue
const oreille=(c,p,a=1,e='noir')=>{c.g.updateMatrixWorld(true);const R=c.Rr,h=c.tete.localToWorld(V(a*R*1.30,-R*.38,R*.16));vise(c,a,h.x,h.y,h.z,1.6);c.g.updateMatrixWorld(true);p.visible=true;p.scale.setScalar(1.25);p.position.copy(c.tete.localToWorld(V(a*R*1.19,-R*.26,R*.20)));c.tete.getWorldQuaternion(p.quaternion).multiply(E3(.35,0,0)).multiply(E3(0,-a*PI/2,0));p.ecran(e)};
// téléphone tenu devant soi, écran vers le visage ; k : 0 = bas, 1 = devant les yeux
const devant=(c,p,a=1,e='noir',k=.5,x=.06,l=.25)=>{c.g.updateMatrixWorld(true);const h=c.corps.localToWorld(V(a*x,c.tl*(.50+.32*k),.36));p.visible=true;p.scale.setScalar(1.25);p.position.copy(h);c.corps.getWorldQuaternion(p.quaternion).multiply(E3(-.55+.35*k,PI,0));p.ecran(e,0,0,l*.4);const m=c.corps.localToWorld(V(a*(x+.07),c.tl*(.50+.32*k)-.05,.33));vise(c,a,m.x,m.y,m.z,1.2)};
const mains=(c,X,z=-.58,w=.17,y=.725)=>{for(const q of[-1,1])vise(c,q,X+q*w,y,z)};
// ---------- lumières ----------
const SOIR=(X,o={})=>lum({hem:2.05,hc:0xffecd8,hs:0x8a7078,cle:1.25,cc:0xffead2,dir:[-.6,1.25,4],cible:[X,0,0],fog:[0x2c3a5a,14,50],sat:1.06,vig:.5,bl:.32,exp:1.0,pts:[[X,2.1,.5,1.8,0xffd9a0,5],[X+1.5,1.2,-.2,1.1,0xffb070,3]],...o});
const TARD=(X,o={})=>lum({hem:1.75,hc:0xb8c0e0,hs:0x5a5068,cle:1.15,cc:0xe8e0ec,dir:[-.5,1.25,4],cible:[X,0,0],fog:[0x2c3a5a,14,50],sat:1.02,vig:.55,bl:.36,exp:1.06,pts:[[X+1.5,1.5,.2,2.2,0xffb878,4.6],[X-.4,1.9,.7,1.0,0xffc890,4]],...o});
const DEH=(o={})=>lum({hem:2.0,hc:0xa8b8e4,hs:0x5a5a74,cle:1.25,cc:0xffe2c0,dir:[1.2,2.6,3.6],cible:[DO,0,.6],fog:[0x26345c,14,60],sat:1.04,vig:.5,bl:.38,exp:1.08,pts:[[DO+1.6,2.5,1.5,4.5,0xffc070,6],[DO-.55,1.7,-.6,3.0,0xffb060,3.6]],...o});
const RUEL=(o={})=>lum({hem:1.95,hc:0x9db0e0,hs:0x4a4458,cle:1.1,cc:0xd4d8f4,dir:[-1.0,3.0,3.4],cible:[0,0,-1],fog:[0x2c3a5a,12,44],sat:1.02,vig:.55,bl:.36,exp:1.1,pts:[[-2.2,2.8,-1.2,9],[2.25,2.8,-5.8,9],[.1,2.2,3.2,1.5,0xffe6b8,6],[-1.2,2,-5.6,5,0xffb070,5]],...o});
let LARGE=0;
const FEU=(t,L)=>feux(t,L);
const NEI=(t,o={})=>neige(t,{x:DO,z:1.6,w:9,h:5.5,d:7,sauf:(x,z,y)=>(z<.55&&y<4.4)||(!LARGE&&z>1.1&&Math.abs(x-DO)<1.3),...o});
const chez=(t,p=0)=>{lieu('mais');const g=SCN.mais;g.gui(1);g.P.rotation.y=p;g.hal.visible=true;g.hal.material.opacity=.2};
const seuil=(t,p=0,L=0)=>{LARGE=L;lieu('seuil');SCN.seuil.gui(1);SCN.seuil.H.P.rotation.y=p;NEI(t)};
const ete=()=>{lieu('ete');lum({hem:2.35,hc:0xeaf4ff,hs:0x8aa070,cle:2.0,cc:0xfff0cc,dir:[-1.4,3,3.4],cible:[ET,0,0],fog:[0xbfe2ff,20,70],sat:1.12,vig:.35,bl:.3,exp:.98})};
// vélo : moi devant, elle derrière ; TH = cap
const TH=1.20,vl=(x,y,z,X=0)=>V(ET+X+Math.cos(TH)*x+Math.sin(TH)*z,y,.15-Math.sin(TH)*x+Math.cos(TH)*z);
function surVelo(t,X=0,bal=0){met(VL,ET+X,0,.15,TH,0,0);const a=vl(0,0,-.08,X),b=vl(-.10,0,-.64,X);assis(moip,a.x,a.z,TH-.10,'joie',.52);assis(soeurp,b.x,b.z,TH-.45,'joie',.53);for(const q of[-1,1]){moip.jambe[q].rotation.set(-.85+q*.35*Math.sin(t*6)*bal,0,q*.16);soeurp.jambe[q].rotation.set(-.70,0,q*.30);const m=vl(q*.23,.84,.40,X);vise(moip,q,m.x,m.y,m.z,1.3);const n=vl(q*.17,.68,-.22,X);vise(soeurp,q,n.x,n.y,n.z,1.4)}tete(moip,-TH+.40,.04,-.05);tete(soeurp,-TH+.65,-.02,.13);em(moip,'joie',{open:.8});em(soeurp,'joie',{open:.7})}
// moi + ma sœur devant la porte
const MX=DO-.55,MZ=.36,MY=.245,SX=DO+.42,SZ=1.02;
function face(t,p=1.45){seuil(t,p);DEH();pose(moi,MX,MZ,.50,'surpris',MY);pose(soeur,SX,SZ,-.42,'emu');vers(moi,SX,SZ,.45,.08);vers(soeur,MX,MZ,.32,-.06);for(const q of[-1,1])bras(moi,q,-.05,.10,-.2);tienPhoto(0)}
function tienPhoto(k){const x=lerp(SX-.08,SX-.13,k),y=lerp(.70,.84,k),z=lerp(SZ+.36,SZ+.42,k);met(PV,x,y,z,-.18,-.22,0,.95);vise(soeur,1,x+.20,y-.06,z-.06);vise(soeur,-1,x-.19,y-.06,z+.0,1.2)}
const TABP=(e,o={})=>{met(P1,K+(o.x??.05),.648,o.z??-.22,o.ry??0,-PI/2,0,1.25);P1.ecran(e,o.b,o.k||0,(o.l??.5)*.4)};
const FW=(t,a)=>FEU(t,[[a,K+.55,2.55,-5.6,0xffc24a,1.25],[a+.75,K-.35,2.35,-5.7,0xff6a7a,1.0],[a+1.3,K+1.25,2.65,-5.7,0x6ad0ff,1.1],[a+2.1,K+.3,2.6,-5.6,0x8af09a,1.15],[a+2.9,K+.9,2.4,-5.7,0xffa0e0,1.1],[a+3.7,K-.1,2.6,-5.7,0xffd860,1.2]]);
const FD=(t,a)=>FEU(t,[[a,DO+2.5,10.4,-9,0xffc24a,2.6],[a+.8,DO-2.6,10.0,-9,0xff6a7a,2.4],[a+1.5,DO+.6,11.2,-9.5,0x6ad0ff,2.3],[a+2.3,DO-2.0,10.6,-9,0x8af09a,2.5],[a+3.1,DO+2.8,9.8,-9,0xffa0e0,2.4],[a+3.9,DO-.8,11.0,-9,0xffd860,2.5],[a+4.6,DO-2.9,9.9,-9,0xb0a0ff,2.3]]);
// ---------- plans ----------
const T0=[0,2.95,5.75,7.95,9.65,13.10,14.85,16.70,19.05,20.80,22.60,28.15,29.85,31.62,34.10,36.85,39.90,42.85,45.78,46.92,50.72,52.80,54.82,55.95,57.62,58.72,60.52,64.22,67.05,68.52,69.95,72.75,74.62,77.55,80.80,83.62,86.90,89.42],FINF=93.6;
const PL_=[
// 1. un appel qu'on ignore
(t,u)=>{lieu('rue');LIEU.rue.sap.on(1,t);RUEL({pts:[[-2.2,2.8,-1.2,9],[2.25,2.8,-5.8,9],[.2,1.7,2.4,1.3,0xe6ecff,4],[-1.2,2,-5.6,5,0xffb070,5]]});neige(t,{x:0,z:-1.5,w:7,h:5,d:7});C([.06,1.38,3.35,.08,1.12,.6],[.06,1.38,3.05,.08,1.12,.6],u,44);pose(marin,.0,.6,.10,'blase');const s=e01(t,1.95,2.6),on=t<1.9;marin.g.updateMatrixWorld(true);const x=lerp(.34,.35,s)+(on?.005*Math.sin(t*70):0),y=lerp(.96,.62,s);met(P1,x,y,lerp(1.02,.86,s),-.24,-.25,-.06,1.85);P1.ecran(on?'anna':'noir','',0,0);vise(marin,1,x+.10,y-.10,.93,1.2);em(marin,'blase',{lx:s>.5?-.3:.5,ly:s>.5?0:.5,mouth:'plat'});tete(marin,.16*(1-s)-.15*s,.10*(1-s));pose(dame,-.95,-3.4+t*.35,.0,'doux');marche(dame,t,1.1,.38);pose(femB,1.05,-4.6+t*.35,.05,'doux');marche(femB,t+.3,1.1,.38)},
// 2. minuit : tu l'oublies
(t,u)=>{lieu('salle');SCN.salle.sap.on(1,t);SCN.salle.gui(1);TARD(SA,{hem:1.95});FEU(t,[[4.2,SA-.45,1.75,-5.2,0xffc24a,.75],[4.75,SA-.95,1.55,-5.2,0xff6a7a,.6],[5.2,SA-.1,1.65,-5.2,0x6ad0ff,.65]]);C([SA+.0,1.42,4.7,SA+.02,1.08,-.8],[SA+.05,1.40,4.3,SA+.05,1.10,-.8],u,47);met(PQ,SA+.76,1.30,-1.965);PQ.k(0);pose(marin,SA-.02,-1.12,.0,'neutre');const s=e01(t,4.3,4.6);em(marin,s>.5?'surpris':'neutre',{mouth:s>.5&&t<5.1?'o':'plat',open:.2,eye:t>5.1&&t<5.35?.05:1});tete(marin,-.45*s*(1-e01(t,5.0,5.4)),0);met(VE,SA-.35,.65,-.3);met(BG,SA-.55,.65,-.25);BG.f.anim(t)},
// 3. son visage s'efface de tes photos
(t,u)=>{lieu('salle');SCN.salle.sap.on(1,t);SCN.salle.gui(1);TARD(SA,{hem:2.0});C([SA+.76,1.36,.85,SA+.76,1.31,-1.95],[SA+.78,1.34,.45,SA+.78,1.31,-1.95],u,42);met(PQ,SA+.76,1.30,-1.965);PQ.k(e01(t,6.35,7.25))},
// 4. son prénom ne te dit plus rien
(t,u)=>{lieu('salle');SCN.salle.gui(1);SCN.salle.sap.on(1,t);SOIR(SA,{hem:1.8});C([SA+.10,1.10,.42,SA+.10,.67,-.20],[SA+.10,1.04,.30,SA+.10,.67,-.20],u,40);met(P1,SA+.10,.668,-.22,.0,-PI/2,0,1.7);P1.ecran('nom','vide',e01(t,8.35,9.15),0);met(VE,SA-.42,.65,-.42);met(BG,SA+.52,.65,-.46);BG.f.anim(t)},
// 5. tout le monde court après son téléphone
(t,u)=>{lieu('rue');LIEU.rue.sap.on(1,t);RUEL();neige(t,{x:0,z:0,w:7,h:5,d:8});C([.12,1.42,5.6,0,1.05,-.6],[-.08,1.42,5.3,0,1.05,-.6],u,49);const z=(t-9.65)*.75;[[dame,-.72,-3.2,P1,1,1.15],[anna,.04,-4.3,P2,1,1.25],[femB,.80,-3.0,P3,-1,1.15],[rose,-1.35,-5.6,P4,-1,.8],[boul,1.35,-6.2,null,1,.9]].forEach(([c,x,z0,p,a,v],i)=>{pose(c,x,z0+z*v,0,'inquiet',i===0||i===2||i===1?.03:.03);marche(c,t+i*.23,1.9,.72);c.corps.rotation.x=.08;em(c,'inquiet',{mouth:'ouvert',open:.4});if(p){oreille(c,p,a);dit(c,t,[9.6+i*.3,13.2])}else for(const q of[-1,1])c.coude[q].rotation.x=-1.2})},
// 6. le boulanger appelle son frère
(t,u)=>{lieu('boulP');SCN.boulP.gui(1);SCN.boulP.P.rotation.y=0;SOIR(BO);C([BO+.14,1.42,4.8,BO+.10,1.05,-.6],[BO+.14,1.40,4.4,BO+.10,1.06,-.6],u,45);pose(boul,BO+.34,.12,.0,'emu');oreille(boul,P1,1,'frere');em(boul,'emu',{wet:1,tear:.6*e01(t,14,14.8)});dit(boul,t,[13.2,14.1]);vise(boul,-1,BO+.12,.86,.37);tete(boul,.05,.02,-.06)},
// 7. la voisine rappelle une vieille amie
(t,u)=>{lieu('roseP');SCN.roseP.sap.on(1,t);SOIR(RO);neige(t,{x:RO,z:-5,w:9,h:5,d:5});C([RO+.45,1.42,4.7,RO+.35,1.02,-.6],[RO+.38,1.40,4.3,RO+.32,1.02,-.6],u,45);pose(rose,RO+.40,.0,-.10,'joie');oreille(rose,P1,-1);em(rose,'joie',{open:.6,tear:.4});dit(rose,t,[15.1,16.6]);if(t<16.6)rose.em.mouth='ouvert';tete(rose,-.05,-.03,.07);bras(rose,1,-.5,.25,-1.1)},
// 8. on dit pardon, vite, avant minuit
(t,u)=>{lieu('rue');LIEU.rue.sap.on(1,t);RUEL();neige(t,{x:0,z:0,w:7,h:5,d:8});C([0,1.40,5.0,0,1.05,-.4],[0,1.40,4.6,0,1.06,-.4],u,48);const s=e01(t,17.6,18.4),d=lerp(.66,.48,s);pose(femB,-d,-.1,lerp(.25,1.05,s),'emu');pose(marin,d,-.1,lerp(-.25,-1.05,s),'emu');if(s>.02&&s<.98){marche(femB,t,1.6,.3);marche(marin,t+.2,1.6,.3)}oreille(femB,P1,-1);oreille(marin,P2,1);em(femB,'emu',{wet:1,tear:.8});em(marin,'emu',{wet:1,tear:.5});dit(femB,t,[16.8,17.5]);dit(marin,t,[17.7,18.0]);if(t>18.1){em(femB,'joie',{tear:.8,open:.5});em(marin,'joie',{open:.5})}},
// 9. moi, j'étais tranquille
(t,u)=>{chez(t);SOIR(K);C([K+.0,1.40,5.3,K-.02,1.05,-.6],[K-.04,1.40,5.0,K-.06,1.06,-.6],u,47);assis(moi,K-.15,-1.04,.05,'doux');mains(moi,K-.10,-.58,.16);em(moi,'doux',{blush:1.2});TABP('noir',{x:.25,l:0});met(VE,K+.55,.645,-.25);met(BG,K+.85,.645,-.42);BG.f.anim(t)},
// 10. j'avais répondu à tout le monde — sauf…
(t,u)=>{chez(t);SOIR(K);met(VE,K+.55,.645,-.25);met(BG,K+.85,.645,-.42);BG.f.anim(t);if(t<21.75){C([K-.30,1.40,3.5,K-.42,1.14,-.8],[K-.42,1.40,2.9,K-.52,1.18,-.9],cl((t-20.8)/.95),45);assis(moi,K-.15,-1.04,.05,'doux');mains(moi,K-.10,-.58,.16);em(moi,'doux',{ly:.2});tete(moi,.05,.04);TABP('noir',{x:.25,l:0})}else C([K-.93,1.50,.55,K-.93,1.50,-2],[K-.93,1.50,.25,K-.93,1.50,-2],cl((t-21.75)/.85),40)},
// 11. ma mère, sur le pas de la porte
(t,u)=>{const p=e01(t,22.7,23.5);chez(t,-1.55*p);SOIR(K,{pts:[[K-1.0,2.1,.7,1.6,0xffd9a0,5],[K-1.98,1.9,-2.5,2.0,0xffc890,2.5]]});C([K-1.12,1.42,4.4,K-1.12,1.06,-.6],[K-1.14,1.40,3.8,K-1.14,1.08,-.6],u,47);pose(maman,K-1.64,-.70,.75,'doux');pose(moi,K-.79,-.50,-.75,'doux');vers(maman,K-.62,-.45,.45);vers(moi,K-1.52,-.6,.45);dit(maman,t,[23.2,23.9],[25.1,25.6],[25.85,27.15],[27.5,27.95]);em(maman,'inquiet',{lx:.35,mouth:maman.parle?'ouvert':'plat',wet:.6});const s=e01(t,24.6,25.3)*(1-e01(t,27.9,28.15)*.2);if(s>.02)vise(maman,-1,lerp(K-1.42,K-.95,s),lerp(.6,.80,s),lerp(-.42,-.33,s));em(moi,'doux',{lx:-.35});if(t>26.9)em(moi,'blase',{lx:-.3,mouth:'sourire'})},
// 12. je ne l'écoutais jamais
(t,u)=>{chez(t);TARD(K);C([K+.05,1.42,3.4,K+.02,.95,-.5],[K+.05,1.38,2.9,K+.02,.96,-.5],u,44);assis(moi,K-.15,-1.04,.10,'blase');const s=e01(t,28.75,29.2),x=.12,b=s<.5?.006*Math.sin(t*80):0;met(P1,K+x+b,.66+.10*Math.sin(PI*s),-.36,0,-PI/2+PI*s,0,1.25);P1.ecran('appel','',0,s<.5?.2:0);vise(moi,1,K+x+.10,.73+.10*Math.sin(PI*s),-.42);vise(moi,-1,K-.38,.72,-.55);em(moi,'blase',{lx:.3,ly:.4,mouth:'plat'});tete(moi,.12,.10)},
// 13. 23 h 56
(t,u)=>{chez(t);TARD(K);C([K+.10,1.42,5.2,K+.02,1.02,-.6],[K+.08,1.38,4.3,K+.03,1.0,-.6],u,46);assis(moi,K-.15,-1.04,.35,'neutre');vers(moi,K+.6,-2.5,.35);vise(moi,-1,K-.38,.72,-.55);vise(moi,1,K+.02,.72,-.55);em(moi,'neutre',{lx:.4});TABP('h56',{x:.28,l:.6});met(BG,K+.80,.645,-.42);BG.f.anim(t);FEU(t,null)},
// 14. numéro inconnu
(t,u)=>{chez(t);TARD(K,{hem:1.6});const v=(t%1)<.62?1:0;C([K+.26,1.42,.30,K+.26,.65,-.17],[K+.26,1.28,.18,K+.26,.65,-.18],u,34);TABP('appel',{x:.26+v*.004*Math.sin(t*85),l:0,ry:.02*Math.sin(t*60)*v});met(BG,K+.78,.645,-.44);BG.f.anim(t);met(VE,K-.18,.645,-.42)},
// 15. cette fois, je décroche : « Allô ? »
(t,u)=>{chez(t);TARD(K);C([K+.0,1.38,3.7,K-.06,1.05,-.7],[K-.03,1.36,3.2,K-.08,1.10,-.7],u,44);assis(moi,K-.15,-1.04,.05,'inquiet');vise(moi,-1,K-.38,.72,-.55);const s=e01(t,34.95,35.75);if(s<.5){const k=e01(t,34.3,34.95);TABP('appel',{x:.14,z:-.36,l:.5});vise(moi,1,K+lerp(.02,.24,k),lerp(.80,.72,k),-.42);em(moi,'inquiet',{lx:.3,ly:.5});tete(moi,.12,.14)}else{oreille(moi,P1,1,'cours');em(moi,'neutre',{lx:.2});tete(moi,0,0,-.04)}dit(moi,t,[36.05,36.45])},
// 16. une voix de femme
(t,u)=>{chez(t);TARD(K);C([K+.35,1.40,3.2,K+.0,1.12,-.8],[K+.25,1.38,2.8,K-.04,1.14,-.8],u,42);assis(moi,K-.15,-1.04,.05,'inquiet');vise(moi,-1,K-.38,.72,-.55);oreille(moi,P1,1,'cours');em(moi,t>38.8?'surpris':'inquiet',{lx:.35,mouth:'plat',brow:.5});tete(moi,.08,0,-.05)},
// 17. « C'est qui ? » … un silence
(t,u)=>{chez(t);TARD(K);C([K-.12,1.38,3.3,K-.12,1.14,-.8],[K-.13,1.34,1.9,K-.14,1.18,-.9],u,42);assis(moi,K-.15,-1.04,.0,'inquiet');vise(moi,-1,K-.38,.72,-.55);oreille(moi,P1,1,'cours');dit(moi,t,[40.05,40.5]);em(moi,'inquiet',{lx:t>41.6?-.2:.1,mouth:moi.parle?'ouvert':'plat',brow:.55});tete(moi,.0,.02,-.05)},
// 18. « Personne. Je voulais juste te souhaiter une bonne année. » — la photo derrière lui
(t,u)=>{chez(t);TARD(K,{pts:[[K-.8,2.0,-.4,1.8,0xffd0a0,4],[K+1.5,1.5,.2,1.6,0xffb878,4.6]]});C([K-.42,1.42,4.3,K-.44,1.16,-.4],[K-.40,1.42,4.0,K-.42,1.18,-.4],u,44);pose(moi,K-.16,.42,-.12,'inquiet');oreille(moi,P1,1,'cours');em(moi,t>43.8?'emu':'inquiet',{lx:-.1,mouth:'plat',wet:.3});tete(moi,.08,.04,-.05);bras(moi,-1,-.05,.10,-.25)},
// 19. j'allais raccrocher
(t,u)=>{chez(t);TARD(K);C([K+.0,1.40,3.9,K+.0,1.06,.4],[K+.0,1.38,3.5,K+.0,1.06,.4],u,43);pose(moi,K-.05,.50,.05,'triste');const s=e01(t,45.9,46.4);devant(moi,P1,1,'cours',lerp(.9,.35,s),.10,.4);em(moi,'neutre',{ly:.6,lx:.1,mouth:'moue'});tete(moi,.0,.16);const h=moi.corps.localToWorld(V(-.02,moi.tl*.56,.34));vise(moi,-1,h.x,h.y,h.z,1.1)},
// 20. le premier feu d'artifice
(t,u)=>{const f=FW(t,48.0);chez(t);TARD(K,{pts:[[K+1.5,1.5,.2,1.8,0xffb878,4.6],[K+.42,1.6,-1.3,.4+4.0*f,0xffd070,4]]});C([K+.08,1.40,4.5,K+.08,1.20,-1],[K+.12,1.42,3.9,K+.14,1.28,-1.2],u,46);const s=e01(t,48.05,48.45);pose(moi,K-.22,.50,lerp(.05,2.45,s),'surpris');devant(moi,P1,1,'cours',.3,.12,.2);em(moi,s>.3?'surpris':'neutre',{lx:.5});vers(moi,K+.45,-2.4,.35*s,-.08*s)},
// 21. et je l'ai entendu dans le téléphone
(t,u)=>{const f=FW(t,49.6);chez(t);TARD(K,{pts:[[K+1.5,1.5,.2,1.8,0xffb878,4.6],[K+.42,1.6,-.6,.4+3*f,0xffa0a0,4]]});C([K-.02,1.38,3.7,K-.02,1.14,.5],[K+.02,1.36,3.05,K+.02,1.18,.5],u,42);pose(moi,K-.05,.50,.0,'surpris');const s=e01(t,50.8,51.3);if(s<.5)devant(moi,P1,1,'cours',lerp(.4,.95,s*2),.14,.3);else oreille(moi,P1,1,'cours');em(moi,t>51.7?'peur':'surpris',{lx:t>51.7?.0:.4,mouth:t>51.7?'o':'plat',open:.4,wet:.4});tete(moi,0,0,-.05)},
// 22. elle était en bas de chez moi
(t,u)=>{seuil(t,0,1);const f=FD(t,51.9);DEH({hem:2.0+.7*f});C([DO+.35,1.30,8.2,DO+.05,2.55,0],[DO+.30,1.50,9.2,DO+.05,2.85,0],u,50);pose(soeur,DO+.30,2.3,PI-.35,'emu');oreille(soeur,P1,1,'noir');tete(soeur,.15,-.16)},
// 23. je suis descendu
(t,u)=>{lieu('esc');SCN.esc.gui(1);TARD(ES,{pts:[[ES+1.4,1.4,1.0,2.6,0xffb878,5],[ES-.6,2.2,1.4,2.2,0xffd0a0,5]],cible:[ES,.6,0]});const k=cl((t-54.7)/1.35),x=lerp(-1.40,.70,k),i=(x+2.15)/.30,h=Math.max(0,(9-Math.floor(i))*.19),h2=Math.max(0,(9-Math.floor(i)-1)*.19),f=i-Math.floor(i),y=lerp(h,h2,sm(.4,1,f))+.03;C([ES-.10,1.85,5.3,ES-.5,1.55,-.8],[ES+.60,1.40,5.0,ES+.45,1.1,-.8],u,48);pose(moi,ES+x,-1.12,1.15,'inquiet',y);marche(moi,t,2.8,.50);em(moi,'inquiet',{lx:.3,mouth:'ouvert',open:.4});bras(moi,1,.3*Math.sin(t*17),.14,-1.3);bras(moi,-1,-.3*Math.sin(t*17),.14,-1.3)},
// 24. elle était là, sous la neige
(t,u)=>{const p=e01(t,55.95,56.35);face(t,1.45*p);FD(t,56.2);DEH();C([DO+.06,1.40,5.4,DO+.04,1.12,.4],[DO+.06,1.40,5.0,DO+.04,1.12,.4],u,46);const s=e01(t,56.15,56.75);pose(moi,MX,lerp(-.55,MZ,s),.55,'surpris',lerp(.33,MY,s));if(s<.95)marche(moi,t,1.8,.35);vers(moi,SX,SZ,.5,.1);em(soeur,'emu',{lx:-.3,wet:1});em(moi,'surpris',{lx:.3,mouth:'plat'})},
// 25. avec une photo dans la main
(t,u)=>{face(t);C([DO+.42,1.36,3.9,DO+.42,1.06,1.0],[DO+.42,1.34,3.6,DO+.42,1.08,1.0],u,42);moi.g.visible=false;soeur.g.rotation.y=-.30;tienPhoto(e01(t,57.8,58.4));em(soeur,'emu',{lx:-.3,wet:1,tear:.4});em(moi,'surpris',{lx:.3,ly:.4,mouth:'plat'})},
// 26. deux enfants sur un vélo
(t,u)=>{seuil(t,1.45);DEH();C([DO+.2,1.02,2.66,DO+.2,1.0,1.4],[DO+.2,1.01,2.44,DO+.2,1.0,1.4],u,38);met(PV,DO+.2,1.0,1.4,0,0,.02,1.0);neige(t,{x:DO,z:.6,w:5,h:3.4,d:1.4})},
// 27. elle, derrière. Et devant, c'était moi
(t,u)=>{ete();const X=lerp(-.55,.50,cl((t-60.5)/3.7)),s=e01(t,61.9,62.7);surVelo(t,X,1);const a=vl(0,0,-.60,X),b=vl(0,0,-.08,X);C([a.x+.42,1.12,4.7,a.x+.30,.96,.1],[b.x+.25,1.10,3.5,b.x+.04,1.0,.1],s,38);soeurp.cou.rotation.z+=.04*Math.sin(t*5);if(t>62.9)em(moip,'joie',{open:1})},
// 28. « Je suis ta sœur. On s'est disputés il y a trois ans. »
(t,u)=>{face(t);C([DO+.42,1.36,3.75,DO+.42,1.06,1.0],[DO+.42,1.34,3.4,DO+.42,1.08,1.0],u,42);moi.g.visible=false;soeur.g.rotation.y=-.30;tienPhoto(.3);em(soeur,'emu',{lx:-.3,wet:1,tear:.5,mouth:'plat'});dit(soeur,t,[64.4,65.2],[65.5,66.9]);em(moi,'surpris',{lx:.35,mouth:'plat',pup:.7})},
// 29. « J'ai appelé toute l'année. »
(t,u)=>{lieu('chS');SOIR(CS,{hem:1.7});C([CS+.0,1.40,4.5,CS-.08,1.0,-.6],[CS+.0,1.38,4.1,CS-.08,1.02,-.6],u,45);pose(soeur,CS+.12,.0,-.05,'triste');oreille(soeur,P2,1);em(soeur,'triste',{wet:1,lx:.2});tete(soeur,.05,.06,-.05);bras(soeur,-1,-.1,.1,-.4)},
// 30. « Tu n'as jamais répondu. »
(t,u)=>{chez(t);SOIR(K,{hem:1.8});C([K+.12,1.42,2.4,K+.08,.84,-.5],[K+.12,1.36,2.0,K+.08,.84,-.5],u,44);assis(moi,K-.15,-1.04,.10,'blase');const s=e01(t,68.95,69.35);met(P1,K+.12+(s<.5?.006*Math.sin(t*80):0),.66+.10*Math.sin(PI*s),-.36,0,-PI/2+PI*s,0,1.25);P1.ecran('appel','',0,s<.5?.2:0);vise(moi,1,K+.22,.73+.10*Math.sin(PI*s),-.42);vise(moi,-1,K-.38,.72,-.55);em(moi,'blase',{lx:.3,ly:.4,mouth:'plat'});tete(moi,.12,.10)},
// 31. je l'ai regardée. Je ne me souvenais de rien
(t,u)=>{face(t);C([DO-.66,1.44,3.2,DO-.60,1.24,.3],[DO-.66,1.44,2.6,DO-.60,1.32,.3],u,40);em(moi,'inquiet',{lx:lerp(.35,.1,e01(t,71,71.6)),ly:.35*e01(t,71,71.6),wet:1,mouth:'moue',brow:.6});tete(moi,-.15,.10);tienPhoto(.3);em(soeur,'emu',{lx:-.3,wet:1})},
// 32. « Et tu es revenue chaque année ? »
(t,u)=>{face(t);C([DO+.06,1.42,5.0,DO+.04,1.14,.6],[DO+.06,1.40,4.75,DO+.04,1.14,.6],u,45);tienPhoto(.1);em(moi,'emu',{lx:.35,wet:1,mouth:'plat'});dit(moi,t,[72.9,74.35]);em(soeur,'emu',{lx:-.3,wet:1,mouth:'plat'})},
// 33. « Toi, tu m'as oubliée. Pas moi. »
(t,u)=>{face(t);C([DO+.70,1.34,3.45,DO+.48,1.10,1.0],[DO+.58,1.32,2.95,DO+.44,1.15,1.0],u,40);tienPhoto(0);em(soeur,'emu',{lx:-.3,wet:1,tear:.4+.6*e01(t,75.4,76.6),mouth:'plat'});dit(soeur,t,[74.75,75.1],[75.35,76.1],[76.35,76.8]);if(t>76.8)em(soeur,'emu',{lx:-.3,wet:1,tear:1,mouth:'sourire'});tete(soeur,.12,-.04);em(moi,'emu',{lx:.3,wet:1,mouth:'plat'})},
// 34. les souvenirs effacés ne reviennent jamais
(t,u)=>{face(t);LARGE=1;NEI(t);const f=FD(t,77.9);DEH({hem:1.9+.6*f});C([DO+.0,1.9,7.0,DO+.0,1.9,0],[DO+.0,2.5,9.0,DO+.0,2.75,0],u,50);em(moi,'emu',{wet:1,mouth:'moue'});em(soeur,'emu',{wet:1})},
// 35. alors je lui ai ouvert la porte
(t,u)=>{face(t);C([DO+.05,1.42,5.2,DO+.03,1.13,.4],[DO+.03,1.42,4.85,DO+.01,1.14,.4],u,46);const s=e01(t,81.3,82.1);pose(moi,MX-.18*s,MZ-.02*s,lerp(.50,.35,s),'emu',MY);vers(moi,SX,SZ,.5,.08);em(moi,'emu',{lx:.35,wet:1,tear:.6*s});vise(moi,1,lerp(MX+.25,MX+.34,s),lerp(.7,1.0,s),lerp(MZ+.1,MZ+.30,s));bras(moi,-1,-.05,.10,-.2);em(soeur,s>.6?'joie':'surpris',{lx:-.3,tear:.9,open:.5,wet:1})},
// 36. « Raconte-moi tout. Depuis le début. »
(t,u)=>{const f=FW(t,83.2);table2(t,f);C([K+.30,1.42,4.7,K+.24,1.05,-.6],[K+.30,1.40,4.1,K+.26,1.06,-.6],u,45);em(moi,'emu',{lx:.4,wet:.8,mouth:'sourire'});dit(moi,t,[83.8,84.6],[84.8,85.55]);em(soeur,'emu',{lx:-.4,wet:1,tear:.6,mouth:'sourire'});if(t>85.8){em(soeur,'joie',{tear:.6,open:.6});dit(soeur,t,[86.0,86.9]);em(moi,'joie',{open:.4})}},
// 37. quelqu'un t'a appelé cette année
(t,u)=>{const f=FW(t,85.6);table2(t,f);C([K+.28,1.40,4.0,K+.27,1.07,-.7],[K+.27,1.38,3.6,K+.27,1.08,-.7],u,43);const s=e01(t,86.95,87.4);em(moi,'emu',{lx:.4*(1-s),wet:.8,mouth:'plat'});moi.cou.rotation.set(0,lerp(.45,-.10,s),0);dit(moi,t,[87.05,88.35],[88.6,89.35]);em(soeur,'emu',{lx:-.4,mouth:'sourire'})},
// 38. il n'est pas encore minuit
(t,u)=>{chez(t);TARD(K,{hem:1.55,noir:S.userData.n||0});const v=t>91.6&&t<92.5?1:0;C([K+.26,1.42,.30,K+.26,.65,-.17],[K+.26,1.28,.18,K+.26,.65,-.18],u,34);TABP('rate',{x:.26+v*.004*Math.sin(t*85),l:0});met(BG,K+.72,.645,-.44);BG.f.anim(t);const f=FW(t,89.6);met(VE,K-.18,.645,-.42)}];
function table2(t,f){chez(t);SOIR(K,{pts:[[K+.2,2.1,.5,1.8,0xffd9a0,5],[K+.42,1.6,-1.3,.3+2.6*f,0xffc890,4]]});assis(moi,K-.15,-1.04,.12,'emu');assis(soeur,K+.72,-1.04,-.12,'emu');vers(moi,K+.72,-.9,.45);vers(soeur,K-.15,-.9,.45);mains(moi,K-.10,-.58,.16);met(PV,K+.30,.80,-.34,0,-.22,0,1);vise(soeur,-1,K+.53,.76,-.42);vise(soeur,1,K+.86,.72,-.56);met(VE,K-.36,.645,-.20);met(VE2,K+.80,.645,-.18)}
// MINIATURE : elle sous la neige, le téléphone, la photo ; lui sur le pas de la porte
function MINI(t){seuil(3,1.45);DEH({hem:2.2,exp:1.16});FEU(3.35,[[3,DO+.95,3.6,-6,0xffc24a,1.5],[2.8,DO-1.2,3.8,-6,0xff6a7a,1.3]]);C([DO+.06,1.30,4.5,DO+.06,1.44,.6],[DO+.06,1.30,4.5,DO+.06,1.44,.6],0,46);pose(moi,MX+.02,MZ,.45,'surpris',MY);moi.clin=0;em(moi,'surpris',{lx:.4,mouth:'o',open:.4});vers(moi,SX,SZ,.25,.05);pose(soeur,SX+.02,SZ,-.30,'emu');soeur.clin=0;em(soeur,'emu',{lx:-.2,wet:1,tear:1});tete(soeur,.05,0);oreille(soeur,P1,1);met(PV,SX-.16,.86,SZ+.30,.0,-.15,0,1.05);vise(soeur,-1,SX-.33,.80,SZ+.24)}
// ---------- boucle ----------
window.SHT=[...T0,FINF];let tire=0;
function photos(){tire=1;const go=(k,f)=>{range();feux(0,null);pluie(0,null);for(const c of TOUS)c.g.visible=false;tirer(k,()=>{ete();f();for(const c of TOUS)if(c.g.visible){c.clin=0;vit(c,3)}})};
 const vq=()=>{surVelo(0,.24,0);cam.fov=34;cam.position.set(ET+.12,1.10,3.0);cam.updateProjectionMatrix();cam.lookAt(ET+.12,.86,0)};
 const dq=()=>{pose(marin,ET-.36,.3,.12,'joie');pose(anna,ET+.38,.3,-.12,'joie');tete(marin,.05,0,-.06);tete(anna,-.05,0,.06);bras(marin,1,-.1,.35,-.2);cam.fov=34;cam.position.set(ET+.02,1.22,2.75);cam.updateProjectionMatrix();cam.lookAt(ET+.02,1.12,0)};
 go('velo',vq);visageOn(soeurp,false);go('veloX',vq);visageOn(soeurp,true);go('duo',dq);visageOn(anna,false);go('duoX',dq);visageOn(anna,true)}
function poser(t){if(!tire)photos();let i=T0.length-1;while(i&&t<T0[i]-1e-4)i--;const a=T0[i],b=T0[i+1]??FINF;range();S.userData.n=t<900?sm(FINF-.8,FINF-.05,t):0;for(const c of TOUS)c.g.visible=false;lueurs(t,0,0,0);pluie(0,null);feux(t,null);if(t>900){MINI(t);for(const c of TOUS)if(c.g.visible)vit(c,3);return 0}PL_[i](t,cl((t-a)/(b-a)),t-a);for(const c of TOUS)if(c.g.visible)vit(c,t);return i+1}
window.rendreImage=t=>{const i=poser(t);peindre(t);return i};
window.verif=(a,b,p=.1)=>{window.VERIF=1;const D={};for(let t=a;t<b;t+=p){const n=poser(t);for(const [x,k,y,l,e] of collisions()){const q=[n,x,k,y,l].join(' '),o=D[q]=D[q]||{n:0,max:0,t:0};o.n++;if(e>o.max){o.max=e;o.t=+t.toFixed(2)}}}return Object.entries(D).sort((a,b)=>b[1].max-a[1].max).map(([k,v])=>k+' | '+v.max+' @'+v.t+' x'+v.n)};
window.pret=true;
