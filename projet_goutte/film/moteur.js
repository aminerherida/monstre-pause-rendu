// LA DERNIÈRE BOUCHÉE — film complet, calé sur voix/v.mp3
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,rb,lum,peindre} from './base.js';
import {perso,pose,assis,bras,index,vise,marche,vit,TOUS,EM} from './persos.js';
import {collisions} from './collisions.js';
import {pluie,LIEU} from './decors.js';
import {objet,range,met,tient,lueurs,neige,cadreur as C,lieu,SCN,V} from './kit.js';
import {halo} from './base.js';
import {K,SA,RO,BO,ES,VO,moi11,moi14,moi,noe,maman,boul,femB,rose,anna,marin,dame,mort,assiette,plat,fourchette,verreO,bougieO,casserole,matin} from './lieux.js';
// ---------- accessoires ----------
const AS=assiette(),AS2=assiette(0xf2ede0),PL=plat(),PL2=plat(),FO=fourchette(),FO2=fourchette(),VE=verreO(),VE2=verreO(),BG=bougieO(),BG2=bougieO(),CAS=casserole();
const AUR=[0,1,2].map(()=>objet(g=>{g.h=halo(0,0,0,2.6,0xffd070,.3,g)}));
const VAP=[0,1,2,3,4].map(()=>objet(g=>{g.h=halo(0,0,0,.2,0xffffff,.2,g)}));
// ---------- outils ----------
const aura=(c,op=.3,s=2.6,i=0)=>{const a=AUR[i],p=c.g.position;a.visible=true;a.position.set(p.x,p.y+.95,p.z-.45);a.h.scale.setScalar(s);a.h.material.opacity=op};
const tete=(c,y=0,x=0,z=0)=>c.cou.rotation.set(x,y,z),em=(c,e,o={})=>{c.em={...EM[e],...o}},e01=(t,a,b)=>sm(a,b,t);
const vers=(c,x,z,k=.8,inc=0)=>{const p=c.g.position;let a=Math.atan2(x-p.x,z-p.z)-c.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));c.cou.rotation.set(inc,cl(a*k,-1,1),0)};
const dit=(c,t,...L)=>{c.parle=L.some(([a,b])=>t>a&&t<b);if(c.parle)c.em.mouth='ouvert'};
const cern=(c,v)=>{if(c.o.cernes!==v){c.o.cernes=v;c.F.k=''}};
const YT=.645,NX=.50,MX=-.38,PZ=-.44; // hauteur de table, place de Noé, place du frère, assiette
const mains=(c,X,z=-.58,w=.17,y=.725)=>{for(const q of[-1,1])vise(c,q,X+q*w,y,z)};
const ass=(n,x=NX,z=PZ,bord=0,s=1.25)=>{met(AS,K+x,YT,z,0,0,0,s);AS.sert(n,bord)};
const BORD=[-.02,.075];
const oriente=(o,a,b)=>{o.visible=true;o.position.copy(a).lerp(b,.42);o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize())};
// manger : la main droite va de l'assiette à la bouche ; k = 0 (assiette) .. 1 (bouche)
function mange(c,k,px,pz,f=FO){c.g.updateMatrixWorld(true);const R=c.Rr,b=c.tete.localToWorld(V(.02,-R*.62,R*1.06)),h1=c.tete.localToWorld(V(.13,-R*.86,R*1.34)),h0=V(px+.17,YT+.17,pz-.06),h=h0.lerp(h1,k),pt=V(px+.03,YT+.05,pz).lerp(b,k);vise(c,1,h.x,h.y,h.z,1.4);oriente(f,h,pt);vise(c,-1,px-.24,YT+.06,pz-.08)}
const vapeur=(t,x,y,z,k=1)=>VAP.forEach((v,i)=>{const u=(t*.35+i*.2)%1;v.visible=k>0;v.position.set(x+Math.sin(u*6+i)*.03,y+u*.42,z);v.h.scale.setScalar(.14+u*.22);v.h.material.opacity=.20*k*Math.sin(PI*u)});
// ---------- lumières ----------
const NUI={hem:1.6,hc:0x9db0e0,hs:0x4a4458,cle:.9,cc:0xb8c8f0,dir:[-1.4,3.4,3],fog:[0x2c3a5a,12,44],sat:1.0,vig:.58,bl:.38,exp:1.1};
const SOIR=(X,o={})=>lum({hem:2.15,hc:0xffecd8,hs:0x9a7a78,cle:1.25,cc:0xffead2,dir:[-.6,2.4,4],cible:[X,0,0],fog:[0x2c3a5a,12,44],sat:1.06,vig:.5,bl:.32,exp:1.0,pts:[[X,2.1,.5,1.8,0xffd9a0,5],[X+1.5,1.2,-.2,1.1,0xffb070,3]],...o});
const NOIR=(X,o={})=>lum({...NUI,hem:1.85,cle:1.15,dir:[-.5,2.2,4],cible:[X,0,0],pts:[[X+1.3,1.25,-.1,2.3,0xffb878,4.2],[X-.2,1.7,.7,.9,0xffc890,4]],...o});
const piece_=X=>Object.values(SCN).find(g=>g.X===X);
const AUBE=(X,o={})=>{matin(piece_(X),o.gris);lum({hem:2.55,hc:0xfff0e8,hs:0xa88e96,cle:1.6,cc:0xffe8d0,dir:[-.5,2.2,4],cible:[X,0,0],fog:[0xf7c9a4,10,46],sat:1.06,vig:.42,bl:.34,exp:1.0,pts:[[X+.1,1.6,-1.2,1.4,0xffc890,4.5]],...o})};
const GRIS=(X,o={})=>AUBE(X,{gris:1,hem:2.1,hc:0xcdd8ea,hs:0x5e6070,cle:1.1,cc:0xdce6f6,fog:[0xa4b2c8,10,46],sat:.86,pts:[],...o});
const NF=(t,X)=>neige(t,{x:X,z:-5,w:9,h:5,d:5});
const chez=(t,on=1,p=0)=>{lieu('mais');const g=SCN.mais;g.sap.on(on,t);g.gui(on);g.P.rotation.y=p;g.hal.visible=false};
const salle=(t,on=1)=>{lieu('salle');SCN.salle.sap.on(on,t);SCN.salle.gui(on);SCN.salle.hal.visible=on>0};
const mortL=(c,d=.05)=>{c.D.u.value=d};
// ---------- plans ----------
export const T0=[0,1.70,3.20,4.62,7.52,9.88,13.08,14.92,18.96,21.68,25.30,28.00,31.90,35.42,37.02,39.66,41.98,43.32,45.42,47.66,50.40,52.66,55.70,58.80,61.92,66.40,68.70,70.20,72.66,74.70,76.46,78.54,81.36,84.06,86.84,89.42,92.78,95.06,97.20,98.62,102.66,106.20,110.45],FINF=116.3;
const PL_=[
// 1. les morts rentrent, dans la rue, sous la neige
(t,u)=>{lieu('rue');LIEU.rue.sap.on(1,t);lum({...NUI,cible:[0,0,-1],pts:[[-2.2,2.8,-1.2,9],[2.25,2.8,-5.8,9],[.1,2.2,3.2,1.3,0xffe6b8,6],[-1.2,2,-5.6,5,0xffb070,5]]});C([.1,1.35,5.0,0,1.08,-.6],[-.1,1.35,4.8,0,1.08,-.6],u,48);const z=t*.55;pose(mort,.02,.05+z,.02,'doux',.03);pose(femB,-.80,-.95+z,.06,'emu',.03);pose(rose,.84,-1.15+z,-.06,'emu',.03);[mort,femB,rose].forEach((c,i)=>{marche(c,t+i*.21,1.15,.42);mortL(c);aura(c,.42,3,i);em(c,i?'emu':'doux',{wet:.6})});neige(t,{x:0,z:0,w:7,h:5,d:8})},
// 2. manger, le soir de Noël
(t,u)=>{salle(t);SOIR(SA);NF(t,SA);C([SA+.25,1.36,4.7,SA+.18,1.02,-.6],[SA+.12,1.36,4.5,SA+.12,1.02,-.6],u,47);assis(mort,SA+.38,-1.04,-.12,'doux');mortL(mort);aura(mort,.4);met(PL,SA+.38,.65,-.46,0,0,0,1.2);mange(mort,.5+.5*Math.sin(t*5.2-1),SA+.38,-.46);em(mort,'joie',{open:.3});assis(anna,SA-.55,-1.04,.2,'emu');em(anna,'emu',{lx:.6,wet:1,tear:.5});vers(anna,SA+.38,-.9,.5);mains(anna,SA-.50,-.60,.10);met(BG,SA-.08,.65,-.25);BG.f.anim(t);met(VE,SA+.02,.65,-.50)},
// 3. on leur laisse une assiette
(t,u)=>{salle(t);SOIR(SA);NF(t,SA);C([SA-.10,1.42,4.0,SA+.02,.98,-.6],[SA+.02,1.40,3.8,SA+.05,.96,-.6],u,45);const s=e01(t,3.45,3.98);pose(anna,SA-.09,-1.0,.25,'doux');em(anna,'doux',{ly:.4,lx:.4});tete(anna,.1,.22);const x=lerp(SA+.10,SA+.38,s),y=lerp(.98,.65,s),z=lerp(-.56,-.44,s);met(PL,x,y,z,0,0,0,1.2);vise(anna,1,x+.20,y+.05,z-.10);vise(anna,-1,x-.24,y+.05,z-.06);met(BG,SA-.55,.65,-.25);BG.f.anim(t);met(VE,SA+.02,.65,-.24)},
// 4. si au lever du jour elle est vide, c'est qu'ils sont venus
(t,u)=>{salle(t,0);AUBE(SA);NF(t,SA);C([SA+.15,1.44,4.5,SA+.12,.98,-.6],[SA+.10,1.42,4.0,SA+.10,1.0,-.6],u,45);const s=e01(t,6.2,6.7);met(AS2,SA+.38,.65,-.44,0,0,0,1.25);AS2.sert(0);met(FO,SA+.62,.665,-.40,0,PI/2,0);met(VE,SA+.02,.65,-.24);pose(anna,SA-.09,-1.0,.25,'surpris');em(anna,s>.5?'joie':'surpris',{open:.6,ly:.4,lx:.3,wet:1});if(s>.5)em(anna,'joie',{open:.7,tear:.6});tete(anna,.1,.22*(1-s));for(const q of[-1,1])vise(anna,q,lerp(SA-.05+q*.2,SA-.05+q*.09,s),lerp(.72,.86,s),lerp(-.62,-.60,s))},
// 5. pleine : ils t'ont oublié
(t,u)=>{salle(t,0);GRIS(SA);NF(t,SA);C([SA+.3,1.36,4.3,SA+.30,1.0,-.6],[SA+.3,1.33,3.7,SA+.34,.98,-.6],u,45);met(PL,SA+.38,.65,-.44,0,0,0,1.25);assis(marin,SA+.38,-1.06,0,'triste');em(marin,'triste',{ly:.6,wet:1,tear:.8*e01(t,8.4,9.4)});tete(marin,0,.20);for(const q of[-1,1])vise(marin,q,SA+.38+q*.34,.70,-.56)},
// 6. le boulanger laisse sa porte grande ouverte
(t,u)=>{boulP(t);C([BO-.15,1.42,5.2,BO+.12,1.05,-.6],[BO+.10,1.42,4.9,BO+.15,1.05,-.6],u,47);boulA(t);em(boul,'inquiet',{lx:.7,mouth:'plat'})},
// 7. sa femme n'a pas à frapper
(t,u)=>{boulP(t);C([BO+.30,1.40,4.7,BO+.20,1.05,-.8],[BO+.18,1.40,4.5,BO+.18,1.05,-.8],u,47);boulA(t);const s=e01(t,13.0,14.7);pose(femB,BO+.95,lerp(-2.95,-1.45,s),-.35,'emu');marche(femB,t,1.2,.38*(1-s*.9));mortL(femB);aura(femB,.5);em(femB,'emu',{lx:-.5,wet:1});lueurs(t,BO+.95,-1.5,.5);em(boul,'emu',{lx:.6,wet:1,tear:.7*e01(t,13.8,14.6)});vers(boul,BO+.95,-1.5,.55)},
// 8. Madame Rose, l'assiette pleine
(t,u)=>{roseL(t);GRIS(RO);C([RO-.35,1.44,4.6,RO-.50,.98,-.6],[RO-.5,1.36,3.7,RO-.56,.95,-.6],u,46);met(PL,RO-.60,.65,-.44,0,0,0,1.25);met(BG,RO-.20,.65,-.30);BG.f.anim(t,0);assis(rose,RO-.60,-1.04,0,'triste');const s=e01(t,17.0,17.8);em(rose,'triste',{ly:.6,wet:1,eye:1,tear:.9*e01(t,17.4,18.8)});tete(rose,0,.12+.12*s);mains(rose,RO-.60,-.60,.32)},
// 9. elle n'allume plus jamais son sapin
(t,u)=>{roseL(t);lum({...NUI,hem:1.55,cible:[RO,0,0],pts:[[RO+.05,1.5,-1.2,1.5,0x9fc0ff,4]]});C([RO+.55,1.40,4.9,RO+.75,1.08,-.6],[RO+.75,1.40,5.2,RO+.80,1.08,-.6],u,47);pose(rose,RO+.55,-.55,.95,'triste');em(rose,'triste',{lx:.5,ly:-.1,wet:.7});vers(rose,RO+1.7,-1.2,.45,-.06);vise(rose,1,RO+.72,.74,-.28);vise(rose,-1,RO+.60,.70,-.24)},
// 10. moi, mon petit frère, Noé
(t,u)=>{chez(t);SOIR(K);NF(t,K);cern(moi11,0);C([K+.60,1.24,5.0,K+.66,.92,.2],[K+.70,1.24,4.7,K+.68,.92,.2],u,46);const j=t>23.5&&t<24.9?Math.abs(Math.sin((t-23.5)*6.7))*.10:0;pose(moi11,K+.24,.62,.12,'doux');em(moi11,'doux',{lx:t>22.5?.6:0});if(t>22.5)vers(moi11,K+1.0,.7,.35);bras(moi11,1,-.1,.35,-.1);pose(noe,K+1.10,.66,-.10,'joie',j);em(noe,t>23.5?'joie':'doux',{open:.8});if(t>23.5)bras(noe,1,-.3,2.5+.2*Math.sin(t*14),-.2)},
// 11. à table, il laissait toujours la dernière bouchée
(t,u)=>{chez(t);SOIR(K);NF(t,K);cern(moi11,0);C([K+.10,1.36,4.1,K+.06,.92,-.6],[K+.18,1.32,3.7,K+.10,.90,-.6],u,45);duo(t);const n=Math.round(lerp(60,8,cl((t-25.3)/1.9)));if(t<27.1)ass(n);else ass(8,NX,PZ,[-.06,.05]);if(t<27.0)mange(noe,.5+.5*Math.sin(t*8),K+NX,PZ);else{mains(noe,K+NX,PZ-.02,.27);met(FO,K+NX+.30,.665,PZ,0,PI/2,0)}em(noe,'joie',{open:.5});em(moi11,'doux',{lx:.6});met(AS2,K+MX,YT,PZ,0,0,0,1.25);AS2.sert(0);met(FO2,K+MX-.30,.665,PZ,0,PI/2,0)},
// 12. il la poussait vers moi : « Ça, c'est pour mon frère. »
(t,u)=>{chez(t);SOIR(K);NF(t,K);cern(moi11,0);C([K+.06,1.24,2.9,K+.06,.92,-.7],[K+.06,1.22,2.6,K+.06,.94,-.7],u,44);duo(t);const s=e01(t,28.15,29.0),x=lerp(NX,.16,s);ass(8,x,PZ+.03,[-.06,.05]);vise(noe,-1,K+x+.02,YT+.10,PZ-.25);vise(noe,1,K+x+.27,YT+.07,PZ+.0);em(noe,'doux',{lx:-.6});dit(noe,t,[30.12,31.5]);if(t>31.5)em(noe,'joie',{open:.5});vers(noe,K+MX,-.9,.45);em(moi11,'emu',{lx:.6,ly:.15});vers(moi11,K+NX,-.9,.4);mains(moi11,K+MX,-.62,.10)},
// 13. le premier Noël sans lui, la petite assiette bleue
(t,u)=>{chez(t);SOIR(K,{hem:1.6,sat:.92});NF(t,K);C([K+.25,1.38,4.6,K+.12,1.0,-.6],[K+.20,1.38,4.2,K+.18,1.0,-.6],u,46);const s=e01(t,33.7,34.9);pose(maman,K+.06,-1.0,.22,'triste');em(maman,'triste',{ly:.5,lx:.4,mouth:'plat',wet:.8});tete(maman,.12,.18);const x=lerp(.14,NX,s),y=lerp(.98,YT,s),z=lerp(-.60,PZ,s);met(AS,K+x,y,z,0,0,0,1.25);AS.sert(0);vise(maman,1,K+x+.20,y+.05,z-.10);vise(maman,-1,K+x-.25,y+.05,z-.05)},
// 14. ses coquillettes
(t,u)=>{chez(t);SOIR(K);C([K+.42,1.42,1.0,K+NX-.02,.66,PZ],[K+.46,1.32,.80,K+NX,.67,PZ],u,40);const n=Math.round(75*e01(t,35.5,36.6));ass(n);vapeur(t,K+NX,.72,PZ);pose(maman,K+.06,-1.05,.3,'doux');em(maman,'doux',{ly:.6,lx:.5});tete(maman,.2,.3);met(CAS,K+.36,.98-.02*Math.sin(t*9),-.66,.4,0,-.55,1);vise(maman,1,K+.52,.98,-.72);vise(maman,-1,K+.12,.92,-.70)},
// 15. moi, je ne mangeais plus rien
(t,u)=>{chez(t);SOIR(K,{hem:1.55,sat:.88});NF(t,K);cern(moi11,1);C([K+.0,1.34,4.2,K+.02,.94,-.6],[K-.10,1.30,3.7,K-.10,.92,-.6],u,45);ass(75);assis(moi11,K+MX,-1.02,.05,'triste');em(moi11,'triste',{lx:.3,ly:.5,wet:.8,mouth:'plat'});tete(moi11,.08,.14);const s=e01(t,37.8,38.6);met(PL,K+MX,.65,lerp(-.47,-.22,s),0,0,0,1.15);for(const q of[-1,1])vise(moi11,q,K+MX+q*.20,.70,lerp(-.60,-.46,s))},
// 16. à cinq heures du matin, je suis descendu
(t,u)=>{lieu('esc');SCN.esc.gui(1);lum({...NUI,hem:1.95,cle:1.2,dir:[-.4,2.2,4],cible:[ES,.6,0],pts:[[ES+1.4,1.4,1.0,2.6,0xffb878,5],[ES-.6,2.2,1.4,2.2,0xffd0a0,5]]});const k=cl((t-39.5)/2.6),x=lerp(-1.40,.55,k),i=(x+2.15)/.30,h=Math.max(0,(9-Math.floor(i))*.19),h2=Math.max(0,(9-Math.floor(i)-1)*.19),f=i-Math.floor(i),y=lerp(h,h2,sm(.55,1,f))+.03;C([ES-.10,1.85,5.3,ES-.5,1.55,-.8],[ES+.55,1.35,5.0,ES+.45,1.05,-.8],u,48);pose(moi11,ES+x,-1.12,1.15,'triste',y);marche(moi11,t,1.45,.30);em(moi11,'inquiet',{lx:.3,ly:.3,mouth:'plat'});vise(moi11,1,ES+x+.14,y+.60,-.55)},
// 17. il faisait encore nuit
(t,u)=>{chez(t);NOIR(K);NF(t,K);C([K-.30,1.40,5.3,K-.36,1.0,-.4],[K-.30,1.38,5.0,K-.36,.98,-.4],u,47);ass(75);const s=e01(t,41.9,42.9);pose(moi11,K+lerp(-1.42,-1.14,s),-.25,1.15,'inquiet');if(s<.95)marche(moi11,t,1.4,.3);em(moi11,'inquiet',{lx:.4,mouth:'plat'});vers(moi11,K+NX,PZ,.4)},
// 18. l'assiette était pleine. Froide.
(t,u)=>{chez(t);NOIR(K,{hem:1.7});C([K+.36,1.40,1.05,K+NX-.02,.66,PZ],[K+.44,1.12,.55,K+NX,.67,PZ],u,40);ass(75);met(FO,K+NX+.33,.665,PZ,0,PI/2,0)},
// 19. et là, j'ai entendu maman se lever
(t,u)=>{chez(t);NOIR(K,{pts:[[K+1.3,1.25,-.1,2.0,0xffb878,4.2],[K-1.4,1.8,.9,3.2*e01(t,46.3,46.9),0xffd9a0,4]]});NF(t,K);C([K-.9,1.24,2.9,K-.98,.98,-.3],[K-.9,1.24,2.55,K-.98,1.0,-.3],u,43);ass(75);const s=e01(t,46.15,46.45);pose(moi11,K-1.14,-.25,lerp(1.0,.35,s),'triste');em(moi11,s>.5?'peur':'triste',{lx:-.6*s+.4*(1-s),ly:-.35*s,wet:.8});tete(moi11,-.35*s+.2*(1-s),-.08*s)},
// 20. alors j'ai tout mangé, en pleurant
(t,u)=>{chez(t);NOIR(K);NF(t,K);C([K+.40,1.30,3.9,K+.42,.92,-.6],[K+.46,1.24,2.7,K+.48,.95,-.7],u,44);const n=Math.round(lerp(75,0,cl((t-47.7)/2.5)));ass(n);assis(moi11,K+NX,-1.02,0,'triste');mange(moi11,.5+.5*Math.sin(t*11),K+NX,PZ);em(moi11,'triste',{wet:1,tear:.35+.65*e01(t,48.8,50),mouth:'ouvert',open:.3+.5*Math.abs(Math.sin(t*11)),brow:.7,bang:1});tete(moi11,0,.12)},
// 21. elle est entrée, elle a vu l'assiette vide
(t,u)=>{chez(t);AUBE(K,{hem:1.95});NF(t,K);C([K+.02,1.42,5.7,K+.02,1.0,-.2],[K+.02,1.42,5.5,K+.02,1.0,-.2],u,53);ass(0);met(FO,K+NX+.30,.665,PZ,0,PI/2,0);const s=e01(t,50.4,51.4);pose(maman,K+lerp(-1.5,-1.12,s),-.15,1.1,'surpris');if(s<.95)marche(maman,t,1.3,.3);em(maman,t>51.7?'surpris':'neutre',{lx:.5,ly:.2,wet:t>51.7?1:0});vers(maman,K+NX,PZ,.35);pose(moi11,K+1.16,.30,-.75,'inquiet');em(moi11,'inquiet',{lx:-.6,wet:1});for(const q of[-1,1])bras(moi11,q,.45,.05,-.3)},
// 22. maman a souri : « Il est venu. »
(t,u)=>{chez(t);AUBE(K);NF(t,K);C([K+.12,1.38,3.7,K+.06,1.08,-.7],[K+.10,1.36,2.9,K+.06,1.12,-.8],u,43);pose(maman,K+.06,-1.0,.05,'emu');met(AS,K+.06,.84,-.58,0,.5,0,1.1);AS.sert(0);for(const q of[-1,1])vise(maman,q,K+.06+q*.22,.84,-.66);const s=e01(t,53.0,53.5);em(maman,'emu',{wet:1,ly:.4*(1-s),mouth:s>.5?'sourire':'plat',tear:.8*e01(t,53.4,54.8),blush:1.2});dit(maman,t,[54.8,55.4]);tete(maman,0,.12*(1-s))},
// 23. je l'ai refait, tous les Noëls, pendant cinq ans
(t,u)=>{const n=t<56.92?0:t<57.80?1:2,c=n?moi14:moi11;chez(t);NOIR(K);NF(t,K);C([K+.44,1.32,3.7,K+.44,.96,-.6],[K+.44,1.32,3.7,K+.44,.96,-.6],u,45);if(n===2)C([K+.40,1.32,3.7,K+.44,.98,-.6],[K+.44,1.30,3.2,K+.46,.98,-.6],cl((t-57.8)/1),45);const N=[75,100,130][n];ass(N);assis(c,K+NX,-1.04,0,'triste');mange(c,.5+.5*Math.sin(t*10),K+NX,PZ);em(c,'triste',{wet:1,tear:n<2?.5:0,mouth:'ouvert',open:.3+.5*Math.abs(Math.sin(t*10))});tete(c,0,.10)},
// 24. chaque année, maman remplissait l'assiette un peu plus
(t,u)=>{chez(t);SOIR(K);NF(t,K);C([K+.30,1.44,3.5,K+.24,.98,-.6],[K+.34,1.42,3.1,K+.30,.96,-.6],u,44);ass(Math.round(lerp(60,NPX,cl((t-59.0)/2.6))));vapeur(t,K+NX,.80,PZ);pose(maman,K+.06,-1.0,.25,'doux');em(maman,'doux',{ly:.5,lx:.4});tete(maman,.12,.20);met(CAS,K+.42,1.02+.03*Math.sin(t*8),-.62,.4,0,-.5,1);vise(maman,1,K+.60,1.02,-.72);vise(maman,-1,K+.14,.90,-.66)},
// 25. elle croyait qu'il revenait ; moi, je savais
(t,u)=>{chez(t);AUBE(K);NF(t,K);C([K-.10,1.40,5.3,K-.08,1.0,.2],[K+.42,1.36,4.4,K+.56,1.02,.2],e01(t,63.7,65.8),46);pose(maman,K-.74,.46,.35,'doux');met(AS,K-.65,.86,.90,.1,.45,0,1.1);AS.sert(0);for(const q of[-1,1])vise(maman,q,K-.65+q*.22,.86,.81);em(maman,'joie',{blush:1.2});if(t<63.7)tete(maman,.1,.05);pose(moi14,K+.62,.62,-.10,'triste');const s=e01(t,63.9,64.4);em(moi14,'triste',{lx:-.5*(1-s),ly:.2*s,wet:s,tear:.8*e01(t,65.2,66.2)});tete(moi14,-.35*(1-s),.10*s)},
// 26. la neige a bloqué mon train
(t,u)=>{lieu('voie');lum({...NUI,hem:1.8,cible:[VO,0,0],pts:[[VO-3.2,1.3,1.4,3,0xffe0a0,6],[VO-1.4,1.6,4.0,2.6,0xffe0b0,5]]});neige(t,{x:VO-.6,z:1,w:12,h:6,d:11,v:1.1});C([VO-2.0,1.6,7.8,VO-2.2,1.25,-.3],[VO-1.8,1.6,7.4,VO-2.0,1.25,-.3],u,47);const s=e01(t,67.0,67.8);pose(moi,VO-1.15,1.7,-.45,'inquiet');em(moi,s>.5?'peur':'inquiet',{lx:-.6});vers(moi,VO-4,.2,.3);for(const q of[-1,1])bras(moi,q,-.1,.12,-.4)},
// 27. j'ai couru depuis la gare
(t,u)=>{lieu('rue');LIEU.rue.sap.on(1,t);lum({hem:2.4,hc:0xd8dcf4,hs:0x5a5a74,cle:1.1,cc:0xffd8c0,dir:[-1.4,3.4,3],cible:[0,0,-1],fog:[0xb89aa8,8,34],sat:1.0,vig:.5,bl:.32,exp:1.05,pts:[[-2.2,2.8,-1.2,5],[2.25,2.8,-5.8,5]]});const z=lerp(-4.4,-.6,cl((t-68.6)/1.65));neige(t,{x:0,z:z-1.2,w:7,h:5,d:6});C([.35,1.35,z+4.6,.05,1.0,z],[-.25,1.30,z+4.0,.0,1.02,z],u,46);pose(moi,0,z,.0,'inquiet',.03);marche(moi,t,2.7,.95);moi.corps.rotation.x=.16;for(const q of[-1,1])moi.coude[q].rotation.x=-1.4;em(moi,'inquiet',{mouth:'ouvert',open:.6,wet:.5});tete(moi,0,-.12)},
// 28. j'ai poussé la porte, il faisait déjà jour
(t,u)=>{const p=e01(t,70.55,71.0);chez(t,1,-1.75*p);AUBE(K,{pts:[[K-1.9,1.7,.4,1.0*p,0xffe0c0,4],[K+.1,1.6,-1.2,1.5,0xffc890,4]]});neige(t,{x:K-1.9,z:-4,w:5,h:4,d:3.6});C([K-1.05,1.42,4.4,K-1.25,1.05,-.8],[K-.95,1.42,4.2,K-1.15,1.05,-.8],u,46);ass(0);const s=e01(t,70.95,71.9);pose(moi,K-1.95,lerp(-2.75,-1.30,s),.15,'inquiet');if(s>.02&&s<.97)marche(moi,t,1.6,.4);em(moi,'inquiet',{mouth:'ouvert',open:.5,lx:.4*s});if(s>.9)vers(moi,K,-.4,.3)},
// 29. maman était debout, devant la table
(t,u)=>{chez(t,1,-1.75);AUBE(K);neige(t,{x:K-1.9,z:-4,w:5,h:4,d:3.6});C([K-.25,1.42,5.6,K-.22,1.02,0],[K-.22,1.42,5.4,K-.22,1.02,0],u,51);fin1();pose(maman,K+.72,.46,-1.15,'surpris');em(maman,'surpris',{lx:-.4,mouth:'plat',ly:.3});vers(maman,K+.4,-.5,.3,.10);pose(moi,K-1.16,-.20,1.0,'surpris');em(moi,'inquiet',{lx:.5});vers(moi,K+1,.1,.3)},
// 30. et l'assiette était vide
(t,u)=>{chez(t,1,-1.75);AUBE(K);C([K+.10,.74,2.8,K+.40,.86,-.6],[K+.20,.72,2.2,K+.44,.82,-.6],u,43);fin1()},
// 31. j'ai craqué, je lui ai tout dit
(t,u)=>{chez(t);AUBE(K);NF(t,K);C([K-.05,1.40,4.9,K+.02,1.05,.3],[K+.0,1.40,4.6,K+.02,1.05,.3],u,46);fin1();face2(t);em(moi,'triste',{lx:.4,ly:.4,wet:1,tear:.7*e01(t,76.8,78)});tete(moi,-.1,.18);em(maman,'inquiet',{lx:-.4})},
// 32. « Maman… toutes ces années, c'était moi. »
(t,u)=>{chez(t);AUBE(K);NF(t,K);C([K+1.0,1.40,4.4,K+.02,1.08,.5],[K+1.0,1.38,4.0,K+.0,1.10,.5],u,42);fin1();face2(t);em(moi,'triste',{lx:.45,wet:1,tear:.9});dit(moi,t,[78.55,79.0],[79.35,80.0],[80.45,81.0]);em(maman,'emu',{lx:-.4})},
// 33. elle m'a pris dans ses bras : « Je sais, mon cœur. »
(t,u)=>{chez(t);AUBE(K);NF(t,K);C([K+.05,1.40,4.3,K+.02,1.08,.3],[K+.02,1.38,3.7,K+.02,1.12,.3],u,43);fin1();calin(e01(t,81.4,82.1));em(moi,'triste',{eye:.05,tear:.9,brow:.6});moi.clin=0;em(maman,'emu',{lx:-.3,wet:1,tear:.6*e01(t,82.4,83.6)});dit(maman,t,[83.0,83.82])},
// 34. « je t'ai vu, le premier matin »
(t,u)=>{chez(t);NOIR(K,{hem:1.6,pts:[[K+1.3,1.25,-.1,2.0,0xffb878,4.2],[K-1.3,1.8,-.4,1.8,0xffc890,3.4]]});NF(t,K);cern(moi11,1);C([K-.24,1.38,5.1,K-.30,1.0,-.6],[K-.26,1.38,4.8,K-.32,1.0,-.6],u,46);ass(Math.round(lerp(50,20,u)));assis(moi11,K+NX,-1.02,.1,'triste');mange(moi11,.5+.5*Math.sin(t*9),K+NX,PZ);em(moi11,'triste',{wet:1,tear:.9,mouth:'ouvert',open:.4});tete(moi11,.05,.14);pose(maman,K-1.18,-1.15,.85,'emu');em(maman,'emu',{lx:.6,wet:1,mouth:'moue',tear:.9*e01(t,84.6,86)});vers(maman,K+NX,-1,.4);vise(maman,1,K-1.06,1.0,-.76);vise(maman,-1,K-1.20,.90,-.80)},
// 35. « l'assiette, je la remplissais pour toi »
(t,u)=>{chez(t);SOIR(K);NF(t,K);C([K+.25,1.42,4.1,K+.12,1.0,-.6],[K+.20,1.40,3.5,K+.14,1.02,-.6],u,44);ass(Math.round(lerp(70,NPX,cl((t-87)/2))));vapeur(t,K+NX,.80,PZ);pose(maman,K+.06,-1.0,.10,'doux');const s=e01(t,88.3,88.8);em(maman,'emu',{ly:.5*(1-s),lx:.4*(1-s)-.6*s,wet:1,mouth:'sourire'});tete(maman,.12*(1-s)-.25*s,.18*(1-s));met(CAS,K+.42,1.02,-.62,.4,0,-.5*(1-s),1);vise(maman,1,K+.60,1.02,-.72);vise(maman,-1,K+.14,.90,-.66)},
// 36. « Et cette année, c'est toi qui l'as mangée ? »
(t,u)=>{chez(t);AUBE(K);NF(t,K);C([K-.1,1.40,4.7,K+.02,1.05,.3],[K+.0,1.40,4.3,K+.02,1.06,.3],u,45);fin1();face2(t);em(moi,'emu',{lx:.4,wet:1,mouth:'plat'});dit(moi,t,[90.65,91.25],[91.5,92.5]);em(maman,'doux',{lx:-.4,wet:.6});if(t>92.2)em(maman,'perplexe',{lx:-.4})},
// 37. elle m'a regardé : « Moi ? Non. »
(t,u)=>{chez(t);AUBE(K);NF(t,K);C([K-1.0,1.40,4.4,K+.02,1.08,.5],[K-1.0,1.38,4.0,K+.04,1.10,.5],u,42);fin1();face2(t);em(moi,'inquiet',{lx:.4,wet:.6});const s=e01(t,93.7,94.0);em(maman,s>.5?'surpris':'perplexe',{lx:-.4*(1-s*.4),mouth:'plat',eye:1+.10*s,pup:1-.3*s});dit(maman,t,[93.98,94.3],[94.5,94.85])},
// 38. « Je croyais que c'était toi. »
(t,u)=>{chez(t);AUBE(K);NF(t,K);C([K+.0,1.40,4.4,K+.02,1.08,.3],[K+.0,1.40,4.1,K+.02,1.08,.3],u,44);fin1();face2(t);em(maman,'surpris',{lx:-.3,mouth:'o',open:.3,wet:.6});dit(maman,t,[95.15,96.25]);const s=e01(t,96.35,96.7);em(moi,'peur',{lx:.4*(1-s)+.1,wet:1,mouth:'o',open:.4});if(s>0){vers(moi,K+.5,-.45,.45*s);vers(maman,K+.5,-.45,.45*s)}},
// 39. alors on s'est approchés
(t,u)=>{chez(t);AUBE(K,{pts:[[K+.1,1.6,-1.2,1.8,0xffc890,4.5],[K+NX,1.1,-.2,1.3,0xffe0a0,2.4]]});NF(t,K);C([K+.0,.78,3.4,K-.18,1.0,-.7],[K+.0,.76,3.0,K-.16,1.0,-.7],u,44);fin1();const s=e01(t,97.0,98.2);pose(moi,K+.06,lerp(-1.22,-1.02,s),.12,'emu');em(moi,'surpris',{ly:.6,lx:.4,wet:1,mouth:'plat'});tete(moi,.12,lerp(.02,.18,s));pose(maman,K-.76,lerp(-1.25,-1.08,s),.40,'emu');em(maman,'surpris',{ly:.5,lx:.6,wet:1,mouth:'plat'});tete(maman,.15,.12*s);for(const q of[-1,1])bras(moi,q,-.25*s,.05,-.3)},
// 40. il ne nous avait jamais oubliés ; c'est moi qui passais avant lui
(t,u)=>{chez(t);AUBE(K,{hem:1.85,hc:0xe8dcec,sat:.94,pts:[[K+NX,1.7,-.1,2.0,0xffd890,3.5]]});NF(t,K);ass(0);met(FO,K+NX+.32,.665,PZ,0,PI/2,0);C([K+.30,1.30,4.6,K+.34,.92,-.6],[K+.40,1.22,3.1,K+.46,.94,-.7],u,45);const s=e01(t,98.9,99.5);assis(noe,K+NX,-1.0,0,'triste');mortL(noe);aura(noe,.5,2.4);lueurs(t,K+NX,-1.0,.6,1.6);em(noe,'triste',{ly:.6,wet:1,mouth:'plat',tear:.6*e01(t,100.6,101.8)});tete(noe,0,.18);if(t>101.3)em(noe,'emu',{ly:.3,wet:1,tear:.6});mains(noe,K+NX,-.60,.28);if(t<99.4)noe.D.u.value=lerp(.9,.05,e01(t,98.62,99.3))},
// 41. dans l'assiette, il restait une bouchée. Une seule.
(t,u)=>{chez(t);AUBE(K,{pts:[[K+.1,1.6,-1.2,1.6,0xffc890,4.5],[K+NX-.1,1.2,-.1,1.6,0xffe6b0,2.2]]});C([K+.42,1.46,.95,K+NX-.02,.66,PZ+.02],[K+.46,1.42,.66,K+NX-.01,.66,PZ+.03],u,40);ass(8,NX,PZ,BORD);met(FO,K+NX+.33,.665,PZ,0,PI/2,0);lueurs(t,K+NX-.1,PZ,.55*e01(t,103.6,105),.5,0xffd890,.12)},
// 42. « Ça, c'est pour mon frère. »
(t,u)=>{chez(t);const d=e01(t,108.4,109.7);AUBE(K,{pts:[[K+.1,1.6,-1.2,1.6,0xffc890,4.5],[K+NX,1.7,0,2.2*(1-d),0xffd890,3.5]]});NF(t,K);C([K+.12,1.26,3.0,K+.10,1.0,-.7],[K-.26,1.40,4.9,K-.22,1.0,-.7],cl((t-107.7)/2.2),46);const s=e01(t,106.3,107.0),x=lerp(NX,.12,s);ass(8,x,PZ+.03,[-.10,.02]);assis(moi,K+MX,-1.06,.15,'emu');em(moi,'emu',{lx:.6,wet:1,tear:.9,mouth:'sourire'});vers(moi,K+NX,-.9,.4);mains(moi,K+MX,-.62,.10);pose(maman,K-1.16,-.80,.6,'emu');em(maman,'emu',{lx:.6,wet:1,tear:.8});vers(maman,K+NX,-.9,.35);for(const q of[-1,1])vise(maman,q,K-1.02+q*.05,.92,-.47);assis(noe,K+NX,-1.0,-.12,'doux');mortL(noe,.05+.95*d);aura(noe,.55*(1-d),2.4);lueurs(t,K+NX,-1.0,Math.max(.5*(1-d),Math.sin(PI*d)),1.8);em(noe,'doux',{lx:-.6});vers(noe,K+MX,-.9,.45);dit(noe,t,[106.48,107.95]);if(t>107.95)em(noe,'joie',{open:.6});if(d<.6){vise(noe,-1,K+x+.03,YT+.10,PZ-.25);vise(noe,1,K+x+.27,YT+.07,PZ)}},
// 43. « Joyeux Noël à vous qui me regardez. Prenez soin de vos proches. »
(t,u)=>{chez(t);AUBE(K,{noir:S.userData.n||0,pts:[[K-.5,1.6,.9,1.0,0xffe2c0,4]]});NF(t,K);C([K-.62,1.36,4.3,K-.68,1.0,-.7],[K-.62,1.34,3.7,K-.68,1.02,-.7],u,44);ass(8,.12,PZ+.03,[-.10,.02]);assis(moi,K+MX,-1.06,.15,'emu');const s=e01(t,110.5,111.0);em(moi,'emu',{lx:.6*(1-s),wet:1,tear:.7,mouth:'sourire'});moi.cou.rotation.set(.0,lerp(.35,-.17,s),0);mains(moi,K+MX,-.62,.10);dit(moi,t,...window.VX);pose(maman,K-1.16,-.80,.6,'emu');const q0=e01(t,114.6,115.2);em(maman,'emu',{lx:.5,wet:1,tear:.7,mouth:'sourire'});vers(maman,K+MX,-1.0,.6);vise(maman,1,K+MX-.20,.93,-.93);vise(maman,-1,K-1.12,.90,-.50)}];
const NPX=150;
function duo(t){assis(moi11,K+MX,-1.02,.08,'doux');mains(moi11,K+MX,-.60,.10);assis(noe,K+NX,-1.0,-.08,'doux')}
function boulP(t){lieu('boulP');SCN.boulP.gui(1);SCN.boulP.P.rotation.y=-1.75;SOIR(BO,{pts:[[BO-.4,2.1,.5,2.2,0xffd9a0,5],[BO+.95,1.6,-2.4,2.0,0x9fc0ff,3.5]]});neige(t,{x:BO+.95,z:-3.0,w:3.4,h:3.4,d:4.2,vz:.5,sauf:(x,z,y)=>z>-2.05&&(Math.abs(x-BO-.95)>.42||y>1.95)})}
function boulA(t){assis(boul,BO-.70,-1.0,.35,'doux');vers(boul,BO+.95,-2,.45);met(PL,BO-.42,.65,-.36,0,0,0,1.15);met(PL2,BO-.98,.65,-.36,0,0,0,1.15);met(BG,BO-.70,.65,-.16);BG.f.anim(t,1,.35);for(const q of[-1,1])vise(boul,q,BO-.70+q*.09,.70,-.58)}
function roseL(t){lieu('roseP');SCN.roseP.sap.on(0);SCN.roseP.hal.visible=false;NF(t,RO)}
function fin1(){ass(8,NX,PZ,BORD);met(FO,K+NX+.33,.665,PZ,0,PI/2,0)}
function face2(t){pose(moi,K-.42,.62,.85,'emu');pose(maman,K+.48,.58,-.75,'emu');vers(moi,K+.5,.6,.35);vers(maman,K-.42,.6,.35);for(const q of[-1,1]){bras(moi,q,-.08,.08,-.25);bras(maman,q,-.12,.08,-.35)}}
function calin(s){const d=.70;pose(moi,K-d/2-.08*(1-s),.55,1.30,'triste');pose(maman,K+d/2+.08*(1-s),.55,-1.30,'emu');tete(moi,.04,.16);tete(maman,-.02,.02);for(const q of[-1,1]){vise(moi,q,lerp(K-.1,K+d/2-.04,s),.78,.55-q*lerp(.18,.31,s));vise(maman,q,lerp(K+.1,K-d/2+.06,s),.96,.55+q*lerp(.18,.30,s))}}
// MINIATURE : l'assiette bleue, Noé en lumière, son frère
function MINI(t){chez(3);NOIR(K,{hem:1.95,exp:1.16,pts:[[K+1.3,1.35,-.1,3.0,0xffb878,4.5],[K+NX,1.7,.3,2.8,0xffd890,3.6],[K+MX,1.6,.8,1.5,0xffe0c0,3]]});C([K+.06,1.32,3.15,K+.06,1.13,-.7],[K+.06,1.32,3.15,K+.06,1.13,-.7],0,46);ass(8,.12,PZ+.06,[-.08,.03],1.5);assis(moi,K+MX,-1.06,.12,'emu');moi.clin=0;em(moi,'emu',{lx:.5,ly:.1,wet:1,tear:1});vers(moi,K+NX,-.7,.3);mains(moi,K+MX,-.62,.10);assis(noe,K+NX,-1.0,-.08,'doux');noe.clin=0;mortL(noe,.06);aura(noe,.8,2.8);lueurs(3,K+NX,-1.0,1,1.8,0xffd890,.4);em(noe,'doux',{lx:-.4});vise(noe,-1,K+.16,YT+.10,PZ-.24);vise(noe,1,K+.40,YT+.07,PZ+.02)}
// ---------- boucle ----------
window.VX=[[110.75,112.63],[113.3,114.5]];
window.SHT=[...T0,FINF];
function poser(t){let i=T0.length-1;while(i&&t<T0[i]-1e-4)i--;const a=T0[i],b=T0[i+1]??FINF;range();for(const k in SCN)if(SCN[k].matin)SCN[k].matin.visible=false;S.userData.n=t<900?sm(FINF-.9,FINF-.05,t):0;for(const c of TOUS)c.g.visible=false;lueurs(t,0,0,0);pluie(0,null);if(t>900){MINI(t);for(const c of TOUS)if(c.g.visible)vit(c,3);return 0}PL_[i](t,cl((t-a)/(b-a)),t-a);for(const c of TOUS)if(c.g.visible)vit(c,t);return i+1}
window.rendreImage=t=>{const i=poser(t);peindre(t);return i};
window.verif=(a,b,p=.1)=>{window.VERIF=1;const D={};for(let t=a;t<b;t+=p){const n=poser(t);for(const [x,k,y,l,e] of collisions()){const q=[n,x,k,y,l].join(' '),o=D[q]=D[q]||{n:0,max:0,t:0};o.n++;if(e>o.max){o.max=e;o.t=+t.toFixed(2)}}}return Object.entries(D).sort((a,b)=>b[1].max-a[1].max).map(([k,v])=>k+' | '+v.max+' @'+v.t+' x'+v.n)};
window.pret=true;
