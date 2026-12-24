// SOUFFLE PAS — film complet, calé sur voix/v.mp3
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,cap,lathe,rb,M,lum,peindre,halo} from './base.js';
import {perso,pose,assis,bras,index,vise,marche,vit,TOUS,EM} from './persos.js';
import {collisions} from './collisions.js';
import {pluie} from './decors.js';
import {piece,table,chaise,fauteuil,lampadaire,cadre,commode,etagere,tapis,horloge,manteau,calendrier,objet,range,met,tient,flamme,bougie,gateau,marteau,fleurs,lueurs,fumee,cadreur as C,lieu,SCN,txt,V} from './kit.js';
// ---------- distribution ----------
const papa=perso({style:'homme',hair:0x4a2e22,top:0x4a6a86,robe:false,col:0xe9dcc4,pant:0x3a3a44,barbe:0x4a2e22,moust:'#4a2e22',lb:1.08,h:1.06,ph:.4}),
 papaV=perso({style:'homme',hair:0x6e625c,top:0x4a6a86,robe:false,col:0xe9dcc4,pant:0x3a3a44,barbe:0x6e625c,moust:'#6e625c',sourcil:'#5a504c',lb:1.12,h:1.06,cernes:1,ph:.9}),
 maman=perso({style:'femme',hair:0x6b3a22,top:0xf0b92e,col:0xfff4d6,fem:1,lb:1.12,h:.99,ph:2.3}),
 p8=perso({kid:1,style:'gosse',hair:0x7a4a2c,top:0xb5523a,robe:false,col:0xe9dcc4,pant:0x35496a,shoe:0xe9e2d2,lb:1.15,ph:1.7}),
 p17=perso({style:'gosse',hair:0x7a4a2c,top:0x5a7a4e,robe:false,col:0xe9dcc4,pant:0x35496a,shoe:0xe9e2d2,h:.97,lb:1.12,ph:2.9}),
 marcel=perso({style:'homme',hair:0xd9d9e0,top:0x7a5a3a,robe:false,bretelles:0xc8503c,pant:0x4a4038,moust:'#d9d9e0',sourcil:'#b0b0b8',age:1,cernes:1,lb:1.15,h:.97,ph:3.1}),
 marcelle=perso({style:'mamie',hair:0xe4e4ea,top:0x7a8fb4,col:0xf4eee0,age:1,fem:1,sourcil:'#b9b9c2',h:.92,ph:4.2}),
 voisine=perso({style:'chignon',hair:0x2c2024,top:0x6a3f6a,col:0xd9cfb8,tablier:0xe9e2d2,fem:1,lb:1.1,h:.98,ph:5.3}),
 mari=perso({style:'homme',hair:0x2b1c1a,top:0x4a4a52,veste:0x33333c,cravate:0xa8383a,moust:'#2b1c1a',gros:1.12,h:1.06,ph:6.1}),
 anna=perso({style:'femme',hair:0xb07a3a,top:0x3f7a6a,col:0xf0e4d0,fem:1,lb:1.1,h:.97,ph:7.7}),
 mort=perso({style:'homme',hair:0x8d8d95,top:0x59606f,boutons:0xd9cfb8,chapeau:0x34303c,echarpe:0x7d3b3b,moust:'#8d8d95',sourcil:'#6b6b74',ph:8.4});
Object.entries({papa,papaV,maman,p8,p17,marcel,marcelle,voisine,mari,anna,mort}).forEach(([k,c])=>c.nom=k);
// ---------- décors ----------
const HX=300,MX=350,VX=400,N=450;
piece('hall',HX,{mur:0x8fae9c,bas:0x6a4a3a,porte:{x:.55,c:0x6b2f33}},(f,g)=>{table(f,-.55,-.05,.9,.62,0x8a5a34,.6,0xf0e6d2);cadre(f,-1.0,1.6,.4,.5,txt(8,8,c=>{c.fillStyle='#d8c39a';c.fillRect(0,0,8,8)}));horloge(f,-.35,1.95);commode(f,-1.95,-1.5,0,0x7a4e30,.8);etagere(f,1.9,-1.75,0,1.9,.8);tapis(g,.5,.3,.9,.6,0xa8513f,0xe3c48a)});
piece('marcel',MX,{mur:0xc99a6a,bas:0x5a6a4a,plafonnier:0xb65a3c,fen:{x:1.35,w:1.1,rideau:0x6a7a4a}},(f,g)=>{etagere(f,-1.75,-1.75,0,2,1.2);fauteuil(f,1.05,-.45,-.45,0x8a4a4a);tapis(g,.1,.2,1.5,.9,0x5a6a8a,0xe3c48a);cadre(f,.15,1.75,.42,.5,txt(8,8,c=>{c.fillStyle='#cdb7a0';c.fillRect(0,0,8,8)}));
 // escabeau
 const e=G(-.62,0,-.2,f);for(const [y,z,d] of[[.26,.24,.24],[.52,.02,.24],[.775,-.22,.36]]){bx(.5,.045,d,0xb07a4a,0,y,z,e,.009)}for(const q of[-1,1]){bx(.045,.78,.05,0x8a5a34,q*.24,.38,-.38,e,.007);bx(.045,.88,.05,0x8a5a34,q*.24,.40,.04,e,.007,[-.52,0,0])}});
piece('vois',VX,{mur:0xb08aa6,bas:0x4a3f5a,plafonnier:0x8a5a7a,porte:{x:.75,c:0x2f5148}},(f,g)=>{table(f,-.55,.05,.95,.62,0x6c4630,.6,0xe9e2d2);commode(f,-1.7,-1.5,0,0x5a3a2a,1.0);horloge(f,-.2,1.95);cadre(f,-1.6,1.55,.5,.6,txt(200,240,(c,w,h)=>{c.fillStyle='#cdb7a0';c.fillRect(0,0,w,h);c.fillStyle='#4a4a52';c.fillRect(40,150,120,90);c.fillStyle='#f0cdb4';c.beginPath();c.arc(100,105,58,0,7);c.fill();c.strokeStyle='#8c1f1f';c.lineWidth=14;c.beginPath();c.moveTo(20,20);c.lineTo(180,220);c.moveTo(180,20);c.lineTo(20,220);c.stroke()}));tapis(g,.7,.1,.85,.6,0x5a4a7a,0xc9a9c0)});
const FX=1.18,TX=.28,TZ=.3;
piece('nous',N,{mur:0xe8c890,bas:0x4f7494,sol:[176,120,76],w:5.2,fen:{x:FX,w:1.35,y0:.85,y1:1.98,rideau:0xe9e2d2},porte:{x:-1.55,c:0x4f8a5a}},(f,g)=>{table(f,TX,TZ,1.0,.72,0xb07a4a,.6,0xe9e2d2);
 manteau(f,-.68,0x7a3a46);calendrier(f,-.08,1.58,'MARS 2017','14');commode(f,2.05,-1.55,0,0x8a5a3a,.75);
 cadre(f,2.12,1.55,.44,.40,txt(300,270,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#8fcdf2');q.addColorStop(1,'#cfe6d2');c.fillStyle=q;c.fillRect(0,0,w,h);for(const [x,y,r,hc,tc] of[[80,110,40,'#4a2e22','#4a6a86'],[215,112,40,'#6b3a22','#f0b92e'],[148,165,32,'#7a4a2c','#b5523a']]){c.lineWidth=5;c.strokeStyle='#150d16';c.fillStyle=tc;c.fillRect(x-r*.8,y+r*.8,r*1.6,200);c.strokeRect(x-r*.8,y+r*.8,r*1.6,200);c.fillStyle='#f0cdb4';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();c.fillStyle=hc;c.beginPath();c.arc(x,y-3,r,PI,2*PI);c.fill();c.fillStyle='#150d16';for(const s of[-1,1]){c.beginPath();c.arc(x+s*r*.38,y+4,4,0,7);c.fill()}c.beginPath();c.arc(x,y+r*.35,r*.3,.3,PI-.3);c.stroke()}}));
 fauteuil(f,-1.75,.5,.75,0x5a7a86);tapis(g,.28,.35,1.35,.85,0xa8513f,0xe9d3a4);
 // volets du dehors (gonds de chaque côté)
 g.vol=[-1,1].map(q=>{const v=G(FX+q*.69,1.415,-2.2,g);bx(.69,1.2,.05,0x4f8a5a,-q*.345,0,0,v,.009);for(let i=0;i<8;i++)bx(.56,.03,.014,0x3a6a45,-q*.345,-.5+i*.14,.03,v,0);return v});
 // scotch : bandes sur la fenêtre ; planches clouées
 g.sco=[[0,1.1,1.5,.05],[0,1.72,1.5,-.04],[-.5,1.42,1.22,PI/2],[.5,1.42,1.22,PI/2+.03],[0,1.42,1.8,.62],[0,1.42,1.8,-.62],[.02,.93,1.55,-.03],[-.05,1.9,1.55,.03]].map(([x,y,l,r],i)=>{const m=bx(l,.075,.008,0xd9c08a,FX+x,y,-1.925+i*.004,g,0,[0,0,r]);return m});
 g.pla=[[1.08,.05],[1.36,-.06],[1.64,.07],[1.90,-.03]].map(([y,r],i)=>{const q=G(FX,y,-1.86,g);q.rotation.z=r;bx(1.62,.16,.045,[0xb98a56,0xa97a48][i%2],0,0,0,q,.009);for(const s of[-1,1])for(const d of[0,.06])A(cyl(.014,.014,.015,8),0x3a3e46,s*(.70-d),.035-d,.028,q,.003,[PI/2,0,0]);return q})});
// chaises de la famille (posées selon les plans)
const CH=[0,1,2].map(()=>objet(g=>{chaise(g,0,0,0,0x8a5a34)}));
const GEANT=objet(g=>{A(cyl(.14,.16,1.72,26),0xf6ecd4,0,.86,0,g,.013);g.scale.y=1;A(ell(.142,.05,.142),0xf6ecd4,0,1.72,0,g,.008);for(let i=0;i<13;i++){const a=i*2.4,l=.12+.17*(i%4);A(cap(.026,l,8),0xfaf2de,Math.cos(a)*.142,1.70-l*.6,Math.sin(a)*.142,g,.006)}A(cyl(.26,.30,.08,26),0xc9a04a,0,.04,0,g,.010);g.f=flamme(g,1.76,1.7)});
const B1=bougie(.17,.028),GA=gateau(1),GA18=gateau(18,1),MT=marteau(),FLE=fleurs(),ALU=objet(g=>{A(cyl(.005,.005,.11,6),0xd9b88a,0,0,0,g,.003);g.f=flamme(g,.055,.4)}),SCO=objet(g=>{A(new THREE.TorusGeometry(.05,.02,10,24),0xd9c08a,0,0,0,g,.007)}),
 BOI=objet(g=>{bx(.42,.2,.26,0x9a6a44,0,.1,0,g,.009);for(let i=0;i<7;i++)A(cyl(.012,.012,.2,8),[0xe3a032,0x4f7494,0xc8503c][i%3],-.15+i*.05,.24,(i%2)*.06-.03,g,.004,[.1,0,(i%3-1)*.15])}),
 AUR=objet(g=>{g.h=halo(0,0,0,2.6,0xffd070,.3,g)}),RAI=objet(g=>{const s=new THREE.Shape();s.moveTo(-.65,.55);s.lineTo(.65,.55);s.lineTo(.2,-1.6);s.lineTo(-1.5,-1.6);const m=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:.22,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false}));m.renderOrder=7;g.add(m);g.m=m});
const aura=(c,op=.3,s=2.6)=>{AUR.visible=true;const p=c.g.position;AUR.position.set(p.x,p.y+.95,p.z-.45);AUR.h.scale.setScalar(s);AUR.h.material.opacity=op};
const tete=(c,y=0,x=0,z=0)=>c.cou.rotation.set(x,y,z),em=(c,e,o={})=>{c.em={...EM[e],...o}},q01=(t,a,b)=>sm(a,b,t);
// regarde un point du monde (tourne la tête)
const vers=(c,x,z,k=.8,inc=0)=>{const p=c.g.position;let a=Math.atan2(x-p.x,z-p.z)-c.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));c.cou.rotation.set(inc,cl(a*k,-1,1),0)};
// ---------- lumières ----------
const NUI={hem:1.55,hc:0x8d9cc8,hs:0x4a3a48,cle:.75,cc:0xaab8e8,dir:[-1.4,3.4,3],fog:[0x26304a,12,44],sat:1.0,vig:.6,bl:.4,exp:1.12};
const SOIR=(X,o={})=>lum({hem:1.95,hc:0xffe2c0,hs:0x6a4a50,cle:1.0,cc:0xffe0b8,dir:[-1.4,3.2,3],cible:[X,0,0],fog:[0x26304a,12,44],sat:1.05,vig:.55,bl:.32,exp:1.02,...o});
const JOUR=(o={})=>{lum({hem:2.75,hc:0xf6faff,hs:0xa88a70,cle:2.0,cc:0xfff6e0,dir:[-1.2,3.4,3],cible:[N,0,0],fog:[0xa8dcf4,14,60],sat:1.1,vig:.32,bl:.22,exp:1.04,pts:[[N+FX,1.5,-1.4,2.2,0xfff4d0,5]],...o});SCN.nous.hal.visible=false};
const CH0=()=>{const g=SCN.nous;for(const m of g.sco)m.visible=false;for(const p of g.pla){p.visible=false}g.vol[0].rotation.y=g.vol[1].rotation.y=0;g.ouvert.visible=false;g.ferme.visible=true;g.P.rotation.y=0;g.hal.visible=true;g.rid.forEach((r,i)=>r.rotation.set(0,0,0))};
// état de la maison : 0 normal ouvert, 1 scotch, 2 scotch + planches + volets fermés, 3 grand ouvert
const maisonE=(e,t)=>{lieu('nous');CH0();const g=SCN.nous;if(e===0||e===3){g.vol[0].rotation.y=-2.6;g.vol[1].rotation.y=2.6}if(e>=1&&e<3)g.sco.forEach((m,i)=>m.visible=i<(e===1?4:8));if(e===2)g.pla.forEach(p=>p.visible=true);if(e===3){g.ouvert.visible=true;g.ferme.visible=false;g.rid.forEach((r,i)=>{r.rotation.x=.16+.12*Math.sin(t*2.1+i);r.rotation.z=(i?-1:1)*.05*Math.sin(t*1.7+i)})}return g};
const cg=(x,z)=>[N+x,z],TOPT=.645;
const gat=(t,on=1,vent=0)=>{met(GA,N+TX,TOPT,TZ);GA.fs[0].anim(t,on,vent);return [N+TX,1.12,TZ+.12]};
const chai=(i,x,z,ry)=>met(CH[i],N+x,0,z,ry);
const assisCh=(c,i,x,z,ry,e)=>{chai(i,x,z,ry);assis(c,N+x+Math.sin(ry)*.04,z+Math.cos(ry)*.04,ry,e,.26)};
const T0=[0,3.38,5.96,8.44,12.24,14.30,17.84,21.0,22.76,24.98,27.54,31.76,33.66,38.12,41.6,43.16,46.62,48.5,52.38,53.8,55.7,59.06,62.64,66.28,67.94,70.38,72.92,75.0,77.82,82.06,84.5,87.34,89.54,90.52,94.14,98.72,102.1,104.74,106.7,108.9,113.02,113.96,117.66,121.16,124.05],FINF=127.8;
const PL=[
// 1. la rue vide : un mort se forme dans une lumière dorée et marche vers une porte
(t,u)=>{lieu('rue');lum({...NUI,cible:[0,0,-1],pts:[[-2.2,2.8,-1.2,8],[2.25,2.8,-5.8,8],[0,1.2,-.8,5*(1-.5*u),0xffc860,5]]});C([-.5,1.15,4.7,0,1.35,-3],[.25,1.35,4.5,0,1.3,-3],u,46);
 const z=-1.7+t*.55;pose(mort,.05,z,-.04,'doux');marche(mort,t,1.0,.45);mort.D.u.value=cl(.95-t*.75);em(mort,'emu');aura(mort,.42*(1-.4*u),3.2);lueurs(t,.05,z,1-.5*u,1.8)},
// 2. on allume la bougie ; on frappe
(t,u,k)=>{lieu('hall');SCN.hall.P.rotation.y=0;SOIR(HX,{hem:1.5,cle:.7,pts:[[HX-.55,1.1,.1,1+3*q01(t,3.9,4.15),0xffa850,5],[HX,2.1,.3,1.4,0xffd9a0,5]]});C([HX+.0,1.4,5.0,HX-.04,1.02,-.5],[HX-.12,1.4,4.8,HX-.04,1.02,-.5],u,46);
 const on=q01(t,3.95,4.15);met(B1,HX-.45,.645,-.14);B1.f.anim(t,on);pose(anna,HX-.86,-.70,.85,'doux');const r=q01(t,4.35,4.6);tete(anna,lerp(-.35,.45,r),lerp(.12,-.05,r));em(anna,r>.5?'surpris':'doux',{open:.4});const w=1-q01(t,4.2,4.5);vise(anna,1,HX-lerp(.70,.60,w),lerp(.8,.98,w),lerp(-.38,-.24,w));bras(anna,-1,-.3,.15,-.5);if(w>.3){tient(ALU,anna,1,.0,-.11,.03,0,0,-1.3);ALU.f.anim(t,1)}},
// 3. il est rentré ; la bougie s'éteint, il s'efface
(t,u,k)=>{lieu('hall');SCN.hall.P.rotation.y=0;const on=1-q01(t,6.85,7.05),d=q01(t,7.15,8.4);SOIR(HX,{hem:lerp(1.0,1.6,on),cle:lerp(.5,.8,on),pts:[[HX-.42,1.1,.2,4*on,0xffa850,5],[HX,2.1,.3,.6+on,0xffd9a0,5]]});C([HX+.25,1.35,4.7,HX+.22,1.0,-.4],[HX+.25,1.4,5.2,HX+.22,1.0,-.4],u,46);
 met(B1,HX-.45,.645,-.14);B1.f.anim(t,on,on<1?1:.0);fumee(t,7.0,HX-.45,.90,-.14);pose(mort,HX+.96,-.38,-.75,'joie');mort.D.u.value=d*1.02;if(t>7)em(mort,'triste',{lx:-.5});tete(mort,-.2);pose(anna,HX+.16,-.38,.75,'joie');if(t>7){em(anna,'peur',{lx:.6});tete(anna,.35)}else tete(anna,.3);vise(anna,1,HX+.52,1.0,-.12);vise(mort,-1,HX+.55,.94,-.06);bras(anna,-1,-.1,.15,-.3);aura(mort,.3*(1-d));lueurs(t,HX+.92,-.3,on<.9?1-q01(t,8,8.44):0)},
// 4. Marcel et sa bougie géante : la caméra monte le long de la bougie
(t,u,k)=>{marcelD(t);C([MX+.05,.75,4.9,MX+.12,.75,-.2],[MX+.05,1.5,5.3,MX+.16,1.18,-.2],cl(u*1.25),46)},
// 5. sa femme, dans le fauteuil ; lui sur l'escabeau
(t,u,k)=>{marcelD(t);C([MX-.25,1.35,5.2,MX+.12,1.14,-.2],[MX+.45,1.35,5.2,MX+.22,1.14,-.2],u,46);em(marcelle,'doux',{lx:-.8,ly:-.4});tete(marcelle,-.55,-.18)},
// 6. quatre jours sans dormir
(t,u,k)=>{marcelD(t);C([MX-.0,2.0,2.9,MX-.28,1.80,-.2],[MX+.05,2.0,2.9,MX-.26,1.80,-.2],u,40);const s=t<16.0?q01(t,14.6,15.7):t<16.25?1-q01(t,16,16.15):q01(t,16.7,17.7)*.8;em(marcel,s<.1&&t>16?'peur':'vide',{lid:.25+.6*s,mouth:s<.1&&t>16?'o':'plat',lx:.55,eye:1});marcel.clin=0;tete(marcel,.42,.05+.32*s,.10*s)},
// 7. la voisine allume la bougie de son mari
(t,u,k)=>{voisD(t,1-0);C([VX+.0,1.35,5.1,VX+.02,1.0,-.4],[VX+.08,1.35,4.9,VX+.04,1.0,-.4],u,46);const w=1-q01(t,20.4,20.8);vise(voisine,1,VX-lerp(.68,.62,w),lerp(.76,.98,w),lerp(-.20,-.12,w));tient(ALU,voisine,1,0,-.11,.03,0,0,-1.3);ALU.f.anim(t,1-q01(t,20.6,20.8));em(voisine,'blase',{lx:.5,ly:.3,lid:.25})},
// 8. il arrive, tout content, avec des fleurs
(t,u,k)=>{voisD(t,1);const g=SCN.vois;g.P.rotation.y=-1.75*q01(t,21.45,21.85);mariL(t,q01(t,21.4,21.7));FLE.visible=t>21.72;C([VX+.25,1.35,5.0,VX+.06,1.02,-.6],[VX+.25,1.35,4.9,VX+.06,1.02,-.6],u,46);em(voisine,'blase',{lx:.9,lid:.3});tete(voisine,.75)},
// 9. elle souffle
(t,u,k)=>{const o=1-q01(t,23.25,23.4);voisD(t,o,t>22.9&&t<23.5?1:0);SCN.vois.P.rotation.y=-1.75;C([VX-.45,1.3,4.8,VX+.06,1.0,-.5],[VX-.40,1.3,4.8,VX+.06,1.0,-.5],u,46);const d=q01(t,23.4,24.5);mariL(t,1,d);if(t>23.2)em(mari,'surpris',{open:1});const b=q01(t,22.76,23.1)*(1-q01(t,23.6,24));voisine.corps.rotation.x=.20*b;em(voisine,'neutre',{mouth:b>.6?'o':'plat',open:.2,lx:.4,ly:.3,lid:.2});tete(voisine,-.1*b,.05);fumee(t,23.4,VX-.46,.9,-.06);
 if(d>.3){const q=t-23.75;met(FLE,VX+.52,Math.max(.09,.95-4.9*q*q*(q>0)),-1.35,0,0,q>.4?1.4:.2+q*2)}},
// 10. personne n'a osé demander
(t,u,k)=>{voisD(t,0);SCN.vois.P.rotation.y=-1.75;met(FLE,VX+.52,.09,-1.35,0,0,1.4);C([VX-.15,1.42,3.5,VX-.45,1.12,-.1],[VX-.05,1.42,3.7,VX-.40,1.12,-.1],u,42);fumee(t,23.4+1.0,VX-.46,.9,-.06);const s=q01(t,26.4,27.0);em(voisine,'doux',{lid:.3,lx:.0,mouth:s>.4?'sourire':'plat',dis:.7*s});tete(voisine,-.75,.02);bras(voisine,1,-.35,.05,-1.3);bras(voisine,-1,-.35,.05,-1.3)},
// 11. chez nous : maman, dans l'encadrement de la porte
(t,u,k)=>{const g=maisonE(0,t);g.P.rotation.y=-1.7*q01(t,27.7,28.3);SOIR(N,{pts:[[N-1.5,1.3,-2.3,5*q01(t,27.8,28.5),0xffd070,4],[N+.2,2.1,.4,2.2,0xffd9a0,5],[N+TX,1.1,.45,1.6,0xffa850,4]]});C([N-1.0,1.4,4.7,N-1.0,1.05,-1],[N-1.15,1.4,4.3,N-1.05,1.06,-1],u,46);gat(t);
 pose(maman,N-1.55,-2.36,.12,'emu');maman.D.u.value=1-q01(t,28.0,29.1);aura(maman,.45);lueurs(t,N-1.55,-2.3,q01(t,27.9,28.2)*(1-q01(t,29.5,30.5)));pose(papa,N-.42,-1.25,-2.3,'emu');papa.g.rotation.y=-1.45;tete(papa,-.2);em(papa,'emu',{lx:-.5});for(const q of[-1,1])bras(papa,q,-.35,.1,-.5);pose(p8,N-.62,-.45,-2.0,'joie');},
// 12. la première fois : le petit court dans ses bras
(t,u,k)=>{maisonE(0,t);SOIR(N,{pts:[[N-1.9,1.9,.9,1.5,0xffd070,5],[N+.2,2.1,.4,2.2,0xffd9a0,5]]});C([N-.35,1.2,4.5,N-.45,.94,-.4],[N-.4,1.2,4.3,N-.5,.94,-.4],u,44);gat(t);const s=q01(t,31.8,32.35),px=lerp(.25,-.40,s);pose(maman,N-1.16,-.55,1.15,'joie');maman.corps.rotation.x=.04;aura(maman,.32);pose(p8,N+px,-.40,-1.42,'joie',Math.sin(PI*s)*.08);if(s<1)marche(p8,t,2.4,.7);for(const q of[-1,1]){vise(p8,q,N+px-.36,.72,-.45+q*-.26);vise(maman,q,N-1.16+lerp(.35,.50,s),lerp(.70,.62,s),-.5+q*-.27)}pose(papa,N+.02,-1.15,-.5,'emu');em(papa,'emu',{lx:-.6});bras(papa,1,-.2,.1,-.4)},
// 13. « Souffle pas. »
(t,u,k)=>{const g=maisonE(0,t);g.P.rotation.y=-1.7;SOIR(N,{pts:[[N-.95,1.2,-1.0,2.8,0xffa850,4],[N+.2,2.1,.4,2.0,0xffd9a0,5],[N-1.6,1.5,-2.2,2,0xffd070,3]]});C([N-.45,1.38,3.4,N-1.0,1.08,-1.3],[N-.55,1.38,2.75,N-1.02,1.12,-1.3],cl((u-.35)/.6),44);
 pose(maman,N-1.52,-1.52,.95,'emu');aura(maman,.35);em(maman,'doux',{lx:.6,ly:.15});tete(maman,.1,.08);pose(papa,N-.56,-1.32,-.95,'emu');em(papa,'inquiet',{lx:-.6,mouth:'plat',wet:.6});tete(papa,-.15,.05);const gx=N-.98,gz=-1.02;met(GA,gx,.84,gz,0,0,0,.9);GA.fs[0].anim(t,1);vise(papa,-1,gx+.02,.83,gz+.10);vise(papa,1,gx+.21,.86,gz+.12);const s=q01(t,36.6,37.0);if(s>0)vise(papa,1,lerp(gx+.21,gx+.16,s),lerp(.86,1.06,s),gz+.14);papa.parle=t>37.1&&t<37.95;if(papa.parle)papa.em.mouth='ouvert';bras(maman,1,-.2,.1,-.4);bras(maman,-1,-.2,.1,-.4)},
// 14. on ne court pas, on ne rit pas trop fort
(t,u,k)=>{maisonE(0,t);const J=t>41.2;SOIR(N,{hem:2.2,pts:[[N+TX,1.15,.5,2.2,0xffa850,4],[N+.2,2.1,.6,2.4,0xffd9a0,5]]});C([N+.35,1.35,5.7,N+.14,.98,0],[N+.05,1.35,5.5,N+.22,.98,0],u,46);gat(t);const x=lerp(-1.0,-.45,q01(t,38.2,40.4));pose(p8,N+x,.95,PI/2-.35,'inquiet');marche(p8,t,.9,.35);em(p8,'inquiet',{mouth:'plat',lx:.4});assisCh(maman,0,.88+.24,.18,-1.1,'joie');aura(maman,.3);const r=q01(t,40.4,40.7);if(r>.5){em(maman,'joie');vise(maman,-1,N+.84,.99,.52,-1)}else em(maman,'doux',{lx:-.5});pose(papa,N+.22,-.52,0,'inquiet');const c=q01(t,40.8,41.1);em(papa,'inquiet',{mouth:'plat',lx:lerp(-.6,.7,c)});tete(papa,lerp(-.35,.4,c));vise(papa,1,N+.30,lerp(.95,1.16,c),-.12);index(papa,1,c>.5);bras(papa,-1,-.15,.1,-.4)},
// 15. le scotch
(t,u,k)=>{const g=maisonE(1,t);g.vol[0].rotation.y=-2.6;g.vol[1].rotation.y=2.6;g.sco.forEach((m,i)=>m.visible=i<2+Math.floor((t-41.6)*2.4));JOUR({pts:[[N+1,1.9,.3,2,0xffe2b8,5]]});C([N+.65,1.42,4.4,N+1.16,1.14,-1.6],[N+.80,1.42,4.4,N+1.18,1.14,-1.6],u,44);dosFen(papa,t,.42);const w=Math.sin((t-41.6)*5);vise(papa,-1,N+.86+.26*(.5+.5*w),1.50+.04*w,-1.80);vise(papa,1,N+.36,1.3,-1.80);tient(SCO,papa,-1,0,-.05,-.07);pose(p8,N+1.92,-1.0,-2.3,'inquiet');p8.g.rotation.y=-1.6;em(p8,'inquiet',{lx:-.5});bras(p8,1,.05,.12,-.3)},
// 16. il cloue les volets
(t,u,k)=>{const g=maisonE(1,t);g.sco.forEach(m=>m.visible=true);JOUR({hem:lerp(2.5,1.7,u),cle:lerp(1.7,.8,u),pts:[[N+1,1.9,.3,2.4,0xffd9a0,5]]});const n=Math.floor((t-43.16)/.8);g.pla.forEach((p,i)=>p.visible=i<=n);C([N+1.05,1.35,4.8,N+1.06,1.10,-1.2],[N+.90,1.35,5.0,N+1.02,1.10,-1.2],u,46);const i=Math.min(3,n),y=[1.08,1.36,1.64,1.86][i],h=((t-43.16)/.4)%1,c=h<.55?1-h/.55:q01(h,.6,1);dosFen(papa,t,.55);vise(papa,-1,N+.98+.08*c,Math.min(1.45,y)+.16*c,-1.70+.20*c);tient(MT,papa,-1,0,-.06,.02,-1.3,0,0);vise(papa,1,N+.44,Math.min(1.35,y),-1.76);pose(p8,N+1.92,-.7,-2.2,'inquiet');em(p8,'peur',{lx:-.5})},
// 17. il ne les a jamais rouverts
(t,u,k)=>{maisonE(2,t);lum({...NUI,hem:1.5,cible:[N,0,0],pts:[[N+.9,1.6,.4,2.2,0xffc890,5]]});C([N+.95,1.3,4.2,N+.95,1.15,-1.2],[N+.95,1.38,5.0,N+.80,1.1,-1.2],u,46);pose(p8,N+.72,-.65,PI-.35,'triste');tete(p8,.0,-.12);for(const q of[-1,1])bras(p8,q,.02,.12,-.1)},
// 18. chaque année, le soir, la bougie s'éteint
(t,u,k)=>{const on=1-q01(t,51.3,51.5);maisonE(2,t);SOIR(N,{hem:lerp(.95,1.85,on),cle:lerp(.4,.9,on),pts:[[N+TX,1.15,.55,.3+3.4*on,0xffa850,4.5],[N+.2,2.1,.5,.4+1.3*on,0xffd9a0,5]]});SCN.nous.hal.visible=on>.5;C([N+TX,1.38,5.3,N+TX,.96,0],[N+TX,1.38,5.0,N+TX,.96,0],u,46);gat(t,on,on<1?1:.12*Math.sin(t*3));fumee(t,51.45,N+TX,1.05,TZ);trio(t,p8);maman.D.u.value=q01(t,51.6,52.4)*.75;aura(maman,.28*on);if(t>51.5)for(const c of[papa,p8])em(c,'peur',{lx:c===papa?.8:-.2});lueurs(t,N+.28,-.35,t>51.5?.9:0)},
// 19. maman n'est plus là
(t,u,k)=>{maisonE(2,t);lum({...NUI,hem:1.45,cible:[N,0,0],pts:[[N+.28,1.7,.7,1.0,0xaab8e8,5]]});SCN.nous.hal.visible=false;C([N+TX,1.38,5.0,N+TX,.96,0],[N+TX,1.38,5.25,N+TX,.96,0],u,46);gat(t,0);fumee(t,52.3,N+TX,1.05,TZ);trio(t,p8);maman.g.visible=false;AUR.visible=false;lueurs(t,N+.28,-.35,.9*(1-q01(t,52.6,53.6)),2);em(papa,'triste',{wet:.7});em(p8,'triste',{wet:1,tear:q01(t,52.8,53.7)*.6})},
// 20. alors papa remet du scotch
(t,u,k)=>{maisonE(2,t);lum({...NUI,hem:1.6,cible:[N,0,0],pts:[[N+.9,1.8,.2,2.6,0xffc890,5]]});C([N+.55,1.4,4.0,N+1.0,1.15,-1.6],[N+.75,1.4,4.0,N+1.0,1.15,-1.6],u,44);dosFen(papa,t,.42);const w=Math.sin((t-53.8)*5.5);vise(papa,-1,N+.90+.20*w,1.46,-1.76);vise(papa,1,N+.36,1.25,-1.76);tient(SCO,papa,-1,0,-.05,-.07)},
// 21. cette année j'ai dix-sept ans ; maman me regarde
(t,u,k)=>{maisonE(2,t);SOIR(N,{pts:[[N+TX,1.15,.55,2.6,0xffa850,4.5],[N+.2,2.1,.5,1.7,0xffd9a0,5]]});C([N+TX-.35,1.38,5.0,N+TX,.99,0],[N+TX+.1,1.38,4.9,N+TX,.99,0],u,46);gat(t);duo(t);em(maman,'emu',{lx:-.7,wet:.5});pose(papaV,N+.32,-.72,0,'inquiet');em(papaV,'vide',{ly:.5});tete(papaV,0,.12);vise(papaV,1,N+.52,.86,-.20);vise(papaV,-1,N+.10,.86,-.20)},
// 22. « Et toi, ton gâteau, il était à quoi ? »
(t,u,k)=>{maisonE(2,t);SOIR(N,{pts:[[N+TX,1.15,.55,2.4,0xffa850,4.5],[N+.4,2.1,.8,1.9,0xffd9a0,5]]});C([N+.1,1.32,3.4,N+.82,1.02,.1],[N+.15,1.32,3.15,N+.84,1.03,.1],u,42);gat(t);duo(t);em(maman,'doux',{lx:-.65,bang:.5});maman.parle=t>60.18&&t<62.4;if(maman.parle)maman.em.mouth='ouvert';tete(maman,-.05,.02,.08*sm(60,61,t));vise(maman,-1,N+.80,.70,.52)},
// 23. je n'ai pas su quoi répondre
(t,u,k)=>{maisonE(2,t);SOIR(N,{pts:[[N+TX,1.15,.55,2.4,0xffa850,4.5],[N+.2,2.1,.8,1.9,0xffd9a0,5]]});C([N+.55,1.32,3.5,N-.2,1.02,.1],[N+.6,1.32,3.5,N-.18,1.02,.1],u,42);gat(t);duo(t);const b=q01(t,63.2,64);em(p17,'triste',{lx:lerp(.6,.1,b),ly:.7*b,lid:.1+.2*b,wet:.5*b,mouth:t<63.2?'biais':'plat'});tete(p17,-.05-.25*b,.20*b);for(const q of[-1,1])vise(p17,q,N-.13,.69,.38+q*.09)},
// 24. papa garde les bougies pour elle
(t,u,k)=>{maisonE(2,t);SOIR(N,{pts:[[N+1.7,1.6,-.4,2.6,0xffd9a0,4],[N+.2,2.1,.5,1.7,0xffd9a0,5]]});C([N+1.0,1.4,3.0,N+1.75,1.08,-1.1],[N+1.15,1.4,3.0,N+1.75,1.08,-1.1],u,42);pose(papaV,N+1.52,-.98,.85,'vide');em(papaV,'triste',{lx:.3,ly:.6,mouth:'plat'});tete(papaV,.05,.18);met(BOI,N+1.88,.72,-.74,.5,0,0,.9);vise(papaV,1,N+1.72,.84,-.60);vise(papaV,-1,N+1.98,.86,-.58)},
// 25. elle regarde les volets
(t,u,k)=>{maisonE(2,t);SOIR(N,{hem:1.6,pts:[[N+TX,1.15,.4,2.2,0xffa850,4.5],[N+.6,2.1,.3,1.5,0xffd9a0,5]]});C([N+.1,1.4,4.4,N+.75,1.1,-1],[N+.25,1.4,4.2,N+.75,1.1,-1],u,46);gat(t);pose(maman,N+.86,-1.22,2.0,'triste');tete(maman,.45,-.05);em(maman,'triste',{lx:.6,wet:.4});aura(maman,.28);vise(maman,-1,N+1.20,1.16,-1.62);bras(maman,1,.0,.1,-.2)},
// 26. le calendrier arrêté
(t,u,k)=>{maisonE(2,t);SOIR(N,{hem:1.6,pts:[[N-.1,1.5,-.6,2.0,0xffc890,3.5]]});C([N+.05,1.50,1.95,N-.32,1.38,-2],[N-.05,1.50,1.85,N-.32,1.38,-2],u,40);pose(maman,N-.68,-1.28,1.4,'triste');em(maman,'triste',{lx:.6,ly:-.1,wet:.7});tete(maman,.35,-.02);aura(maman,.18,2);const s=q01(t,70.5,71.1);vise(maman,1,lerp(N-.45,N-.20,s),lerp(.9,1.40,s),lerp(-1.3,-1.82,s))},
// 27. son manteau, encore dans l'entrée
(t,u,k)=>{maisonE(2,t);SOIR(N,{hem:1.6,pts:[[N-.6,1.6,-.3,2.4,0xffc890,4]]});C([N-.75,1.38,3.1,N-.95,1.08,-1.6],[N-.95,1.38,3.1,N-.95,1.08,-1.6],u,44);pose(maman,N-1.32,-1.42,1.25,'triste');em(maman,'emu',{lx:.6,wet:1,mouth:'plat'});tete(maman,.2,.04);aura(maman,.22,2.2);vise(maman,1,N-.92,1.02,-1.62);vise(maman,-1,N-.86,.86,-1.50)},
// 28. papa endormi à côté de la flamme
(t,u,k)=>{maisonE(2,t);SOIR(N,{hem:1.35,cle:.6,pts:[[N+TX,1.15,.5,3.0,0xffa850,4.5]]});C([N+.55,1.32,4.1,N+.25,.92,0],[N+.35,1.32,4.1,N+.22,.92,0],u,44);gat(t,1,.08*Math.sin(t*2));dort(papaV,t);pose(maman,N+.98,-.42,-.85,'emu');em(maman,'emu',{lx:-.6,ly:.35,wet:.8});tete(maman,-.15,.14);aura(maman,.28);vise(maman,-1,N+.70,.92,-.12)},
// 29. je fais semblant de dormir
(t,u,k)=>{maisonE(2,t);lum({...NUI,hem:1.5,cible:[N,0,0],pts:[[N+TX,1.15,.5,2.6,0xffa850,4.5]]});SCN.nous.hal.visible=false;C([N-.70,1.25,5.3,N-.88,.88,.2],[N-.85,1.25,5.1,N-.95,.88,.2],u,44);gat(t,1,.1*Math.sin(t*2));assis(p17,N-1.72,.54,.75,'vide',.32);const o=q01(t,79.9,80.15);em(p17,'vide',{eye:o>.5?.85:.05,lid:o>.5?.35:0,lx:.7,mouth:'plat'});p17.clin=0;tete(p17,.15,.12*(1-o),-.18+.08*o);for(const q of[-1,1])vise(p17,q,N-1.50+q*.08,.72,.86-q*.06);dort(papaV,t)},
// 30. maman se penche sur la bougie
(t,u,k)=>{maisonE(2,t);lum({...NUI,hem:1.45,cible:[N,0,0],pts:[[N+TX,1.15,.5,3.2,0xffa850,4.5]]});SCN.nous.hal.visible=false;C([N-.15,1.3,4.8,N+.15,.95,0],[N-.0,1.3,4.5,N+.25,.97,0],u,46);gat(t,1,.1*Math.sin(t*2));dort(papaV,t);penche(t,q01(t,83.0,84.3));em(maman,'triste',{lx:-.4,ly:.5,wet:.8,mouth:'plat'})},
// 31. elle ferme les yeux. Elle souffle.
(t,u,k)=>{const on=1-q01(t,86.75,86.9);maisonE(2,t);lum({...NUI,hem:lerp(.7,1.35,on),cible:[N,0,0],pts:[[N+TX,1.15,.55,3.2*on,0xffa850,4.5]]});SCN.nous.hal.visible=false;C([N+.18,1.2,2.55,N+.62,1.04,.1],[N+.22,1.2,2.2,N+.62,1.05,.1],u,40);gat(t,on,-1*q01(t,86.3,86.6));fumee(t,86.85,N+TX,1.05,TZ);penche(t,1);const f=q01(t,84.7,85.4);maman.clin=0;em(maman,'triste',{eye:f>.5?.05:1,lx:-.4,ly:.5,wet:.8,mouth:t>86.1&&t<87?'o':'plat',open:.15,tear:.5*q01(t,85.2,86.2)})},
// 32. neuf ans qu'on cherchait
(t,u,k)=>{maisonE(2,t);lum({...NUI,hem:1.45,cible:[N,0,0],pts:[[N-1.0,1.5,1.2,1.1,0xaab8e8,4]]});SCN.nous.hal.visible=false;C([N-.95,1.12,2.9,N-1.62,.98,.5],[N-1.0,1.12,2.55,N-1.64,1.0,.5],u,40);assis(p17,N-1.72,.54,.75,'surpris',.32);em(p17,'surpris',{open:.5,lx:.5,wet:q01(t,88,89)});p17.clin=0;tete(p17,.05,-.05);for(const q of[-1,1])vise(p17,q,N-1.50+q*.16,.70,.86-q*.10)},
// 33. c'était elle
(t,u,k)=>{maisonE(2,t);nuitM(0);C([N+TX+.1,1.35,4.4,N+TX+.1,1.0,0],[N+TX+.1,1.35,4.4,N+TX+.1,1.0,0],u,44);gat(t,0);fumee(t,88.6,N+TX,1.05,TZ);dort(papaV,t);penche(t,1-q01(t,89.6,90.3));em(maman,'triste',{wet:1,ly:.3,mouth:'plat'})},
// 34. elle m'a vu
(t,u,k)=>{maisonE(2,t);nuitM(.4);C([N-.45,1.36,5.0,N-.32,1.0,.2],[N-.35,1.36,4.7,N-.32,1.0,.2],u,46);gat(t,0);dort(papaV,t);deuxN(t);const r=q01(t,91.6,92.1);tete(maman,lerp(.5,-.05,r));em(maman,r>.5?'emu':'triste',{lx:-.5*r,wet:1})},
// 35. « Que vous viviez aussi les autres jours. »
(t,u,k)=>{maisonE(2,t);nuitM(.7);C([N-.20,1.36,3.3,N+.28,1.10,.4],[N-.12,1.36,2.75,N+.30,1.14,.4],u,42);gat(t,0);dort(papaV,t);papaV.g.visible=false;CH[2].visible=true;deuxN(t);p17.g.visible=false;tete(maman,-.02,.03,.05);em(maman,'emu',{lx:-.45,wet:1,tear:.75*q01(t,95,97)});maman.parle=t<98.2;if(maman.parle&&t<98)maman.em.mouth='ouvert';maman.D.u.value=.14+.40*q01(t,97.3,98.72)},
// 36. j'ai tout raconté à papa
(t,u,k)=>{maisonE(2,t);SOIR(N,{hem:1.8,hc:0xe8e4f0,pts:[[N+.3,2.0,.7,2.2,0xffd9a0,5]]});C([N+TX+.4,1.38,5.0,N+TX,.99,0],[N+TX+.0,1.38,4.9,N+TX,.99,0],u,46);met(GA,N+TX,TOPT,TZ);GA.fs[0].anim(t,0);assisCh(p17,0,-.52,.22,1.05,'triste');p17.parle=t<100.9;em(p17,'triste',{mouth:p17.parle?'ouvert':'moue',lx:.5,wet:.7});vers(p17,N+1.1,.2,.5);vise(p17,1,N-.10,.70+.05*Math.sin(t*5),.42);bras(p17,-1,-.6,.1,-.7);assisCh(papaV,1,1.12,.22,-1.05,'triste');em(papaV,'triste',{lx:-.4,ly:.4*q01(t,100.5,101.5),wet:q01(t,99.5,101),mouth:'plat',tear:.5*q01(t,101,102)});vers(papaV,N-.5,.3,.45,.12*q01(t,100.5,101.5));for(const q of[-1,1])vise(papaV,q,N+.68,.70,.36+q*.08)},
// 37. il rouvre les volets
(t,u,k)=>{const g=maisonE(2,t),L=q01(t,103.75,104.35);JOUR({hem:lerp(1.5,2.7,L),cle:lerp(.6,1.9,L),fog:[0xa8dcf4,14,60],bl:lerp(.25,.4,L),pts:[[N+1.0,1.6,-1.5,5*L,0xfff0c0,5],[N+.6,1.9,.6,1.7*(1-L),0xffd9a0,5]]});C([N+.65,1.36,4.9,N+1.0,1.10,-1.2],[N+.60,1.36,5.3,N+.94,1.08,-1.2],u,46);const n=[102.45,102.85,103.2,103.5];g.pla.forEach((p,i)=>{const q=t-n[3-i];p.visible=true;if(q>0){p.position.y=[1.08,1.36,1.64,1.90][i]-4.9*q*q;p.position.z=-1.86+.35*q;p.rotation.x=q*2;if(p.position.y<.06){p.position.y=.06+(i*.05);p.rotation.x=1.5;p.position.z=-1.66}}});g.sco.forEach(m=>m.visible=t<103.55);g.vol[0].rotation.y=-2.6*L;g.vol[1].rotation.y=2.6*L;if(L>.02){met(RAI,N+FX,1.42,-1.7);RAI.m.material.opacity=.24*L}
 dosFen(papaV,t,.5);const h=1-Math.abs(((t-102.1)/.38)%1*2-1);if(t<103.6){vise(papaV,-1,N+.96,1.40+.08*h,-1.66+.10*h);tient(MT,papaV,-1,0,-.06,.02,-1.3,0,0);vise(papaV,1,N+.40,1.26,-1.72)}else for(const q of[-1,1])vise(papaV,q,N+.62-q*lerp(.15,.40,L),1.22,-1.72);pose(p17,N+1.85,-.55,-2.5,'emu');p17.g.rotation.y=-1.95;em(p17,'emu',{lx:-.3});bras(p17,1,.0,.12,-.2)},
// 38. en juin, un gâteau
(t,u,k)=>{maisonE(3,t);JOUR();C([N+.55,1.38,5.2,N+.2,1.0,0],[N+.35,1.38,5.0,N+.2,1.0,0],u,46);pose(papaV,N-.42+.05*u,-.12,.35,'joie');em(papaV,'emu',{wet:.4,lx:.4});const gx=N-.24,gz=.40;met(GA18,gx,.70,gz);GA18.fs.forEach((f,i)=>f.anim(t+i*.37,1,.15));vise(papaV,-1,gx-.20,.71,gz+.0);vise(papaV,1,gx+.20,.71,gz-.02);assisCh(p17,0,1.12,.2,-1.0,'surpris');em(p17,'surpris',{mouth:'rire',open:.6,lx:-.4});vers(p17,N-.2,.4,.5);vise(p17,-1,N+.70,.72,.48);bras(p17,1,-.6,.1,-.8)},
// 39. raté, avec dix-huit bougies
(t,u,k)=>{maisonE(3,t);JOUR();C([N+.45,1.55,3.2,N+.28,1.0,.1],[N+.15,1.55,3.2,N+.28,1.0,.1],u,44);met(GA18,N+TX,TOPT,TZ,.3*u,0,0,1.15);GA18.fs.forEach((f,i)=>f.anim(t+i*.37,1,.2*Math.sin(t*3+i)));pose(papaV,N-.12,-.48,.25,'emu');em(papaV,'inquiet',{mouth:'biais',lx:.5,ly:.3,dis:.5});vers(papaV,N+.8,-.2,.4,.1);pose(p17,N+.72,-.46,-.25,'joie');bras(p17,-1,-.7,.05,-1.0);bras(p17,1,-.7,.05,-1.0);bras(papaV,1,-.5,.05,-1.2);bras(papaV,-1,-.15,.12,-.3);tete(p17,-.2,.12)},
// 40. le 14 mars, fenêtres grandes ouvertes
(t,u,k)=>{const g=maisonE(3,t);g.P.rotation.y=-1.75;JOUR({pts:[[N-1.4,1.4,-1.4,2.4,0xffd070,4]]});C([N+.45,1.42,5.4,N-.1,1.02,-.6],[N-.15,1.42,5.4,N-.05,1.02,-.6],u,47);gat(t,1,.3*Math.sin(t*4));const s=q01(t,109,110.6);pose(maman,N-1.5+.55*s,lerp(-2.2,-.85,s),.55,'joie');if(s<1)marche(maman,t,1.4,.4);em(maman,t>110.3?'surpris':'doux',{mouth:'rire',open:.5,lx:.5});if(t>111)em(maman,'emu',{lx:.6,wet:1});aura(maman,.35);for(const q of[-1,1])bras(maman,q,-.45*s,lerp(.08,.35,q01(t,110.2,110.7)),-.6);pose(papaV,N-.05,-.72,-.95,'emu');em(papaV,'emu',{lx:-.6});vers(papaV,N-1,-.8,.5);bras(papaV,-1,-.5,.2,-.5);bras(papaV,1,-.1,.12,-.2);pose(p17,N+1.0,-.62,-.8,'joie');vers(p17,N-1,-.8,.5);bras(p17,-1,-1.9,.35,-.6);if(t>111.2){vise(p17,1,N+1.36,1.25,-.95)}},
// 41. la flamme tremble
(t,u,k)=>{maisonE(3,t);JOUR();C([N+.05,1.12,1.75,N+TX,.92,TZ],[N+.10,1.12,1.75,N+TX,.92,TZ],u,38);gat(t,1,.75*Math.sin(t*7))},
// 42. on a ri trop fort
(t,u,k)=>{maisonE(3,t);JOUR();C([N+TX+.3,1.38,5.1,N+TX,.97,0],[N+TX-.1,1.38,4.8,N+TX,.97,0],u,46);gat(t,1,.5*Math.sin(t*6));trio(t,p17,papaV);for(const [c,q] of[[maman,0],[papaV,1],[p17,2]]){em(c,'joie',{open:.6+.4*Math.abs(Math.sin(t*9+q))});c.corps.rotation.x=.06*Math.sin(t*8+q);c.cou.rotation.x=-.18+.07*Math.sin(t*9+q)}aura(maman,.28)},
// 43. le soir, papa la prend dans ses bras
(t,u,k)=>{maisonE(3,t);SOIR(N,{hem:1.75,fog:[0x4a4a78,12,44],pts:[[N+TX,1.15,.6,2.4,0xffa850,4.5],[N-.6,1.9,.9,1.8,0xffd9a0,5]]});C([N-.02,1.38,6.3,N-.01,1.0,0],[N-.05,1.38,6.2,N-.03,1.0,0],u,46);gat(t,1,.25*Math.sin(t*3));calin(t,q01(t,118.0,118.9));assisCh(p17,0,1.12,.2,-1.0,'emu');em(p17,'emu',{lx:-.6});vers(p17,N-.6,0,.5);for(const q of[-1,1])vise(p17,q,N+.68,.70,.36+q*.08)},
// 44. « Vas-y, mon amour. Souffle. »
(t,u,k)=>{maisonE(3,t);SOIR(N,{hem:1.75,fog:[0x4a4a78,12,44],pts:[[N+TX,1.15,.6,2.4,0xffa850,4.5],[N-.6,1.9,1.1,1.9,0xffd9a0,5]]});C([N-.90,1.36,3.1,N-.90,1.10,-.3],[N-.90,1.36,2.7,N-.90,1.12,-.3],u,42);gat(t,1,.2*Math.sin(t*3));calin(t,1);papaV.parle=t>122.0;if(papaV.parle)papaV.em.mouth='ouvert';papaV.em.tear=.7*q01(t,121.4,123);maman.em.tear=.7*q01(t,122.4,123.8)},
// 45. elle souffle ; la lumière s'en va par la fenêtre
(t,u,k)=>{const on=1-q01(t,125.15,125.3),d=q01(t,125.4,126.7);maisonE(3,t);SOIR(N,{hem:lerp(1.35,1.7,on),fog:[0x4a4a78,12,44],pts:[[N+TX,1.15,.6,2.6*on,0xffa850,4.5],[N+.6,1.6,-.4,3*d*(1-q01(t,126.8,127.6)),0xffd070,5],[N-.2,1.9,1.0,1.2,0xffd9a0,5]],noir:q01(t,127.1,127.8)});C([N+.25,1.38,4.5,N+.25,1.02,-.1],[N+.3,1.42,5.0,N+.35,1.06,-.2],u,46);gat(t,on,-1.0*q01(t,124.9,125.1));fumee(t,125.25,N+TX,1.05,TZ);penche(t,q01(t,124.05,124.5)*(1-.6*q01(t,125.3,125.8)));maman.clin=0;em(maman,'emu',{eye:t>124.3&&t<125.5?.05:1,mouth:t>124.8&&t<125.3?'o':'sourire',open:.15,lx:-.4,tear:.5});maman.D.u.value=d*1.02;aura(maman,.3*(1-d));lueurs(t,N+.98+.2*d,-.1-1.4*d,q01(t,125.3,125.6),1.7,0xffd890,.4);
 pose(papaV,N-.62,-.42,.75,'emu');em(papaV,'emu',{lx:.5,wet:1,tear:.7});vers(papaV,N+1,-.2,.35);pose(p17,N+.02,-.68,.45,'emu');em(p17,'emu',{lx:.4,wet:1});vers(p17,N+1,-.3,.4);for(const q of[-1,1])bras(papaV,q,-.05,.1,-.2);bras(p17,1,-.05,.12,-.2);bras(p17,-1,-.05,.12,-.2)}];
// ---------- scènes partagées ----------
function marcelD(t){lieu('marcel');SOIR(MX,{hem:1.8,pts:[[MX-.1,2.0,.35,3.4,0xffa850,5],[MX+.8,1.9,.7,1.6,0xffd9a0,5]]});met(GEANT,MX-.08,0,-.28);GEANT.f.anim(t,1,.06*Math.sin(t*2));pose(marcel,MX-.64,-.42,1.15,'vide',.80);em(marcel,'vide',{lid:.35,lx:.5,ly:0});tete(marcel,.28,.05);for(const q of[-1,1])vise(marcel,q,MX-.08-(q>0?.02:.20),1.78,-.28+(q>0?.19:-.15),-1);for(const q of[-1,1])marcel.main[q].rotation.set(0,0,0);assis(marcelle,MX+1.02,-.40,-.45,'doux',.29);em(marcelle,'emu',{lx:-.6,ly:-.3,wet:.5});tete(marcelle,-.35,-.12);aura(marcelle,.32,2.2);for(const q of[-1,1])vise(marcelle,q,MX+.90+q*.09,.66,-.10)}
function voisD(t,on,vent=0){lieu('vois');SCN.vois.P.rotation.y=0;SOIR(VX,{hem:lerp(1.35,1.6,on),cle:.8,pts:[[VX-.42,1.1,.25,.2+3*on,0xffa850,4.5],[VX+.2,2.1,.4,1.8,0xffd0b0,5]]});met(B1,VX-.46,.645,-.06);B1.f.anim(t,on*q01(t,19.7,19.95),vent);pose(voisine,VX-.82,-.62,.62,'blase');tete(voisine,.15,.08);for(const q of[-1,1])bras(voisine,q,-.15,.1,-.5)}
function mariL(t,s,d=0){pose(mari,VX+.75,-2.30,-.25,'joie');mari.g.visible=s>.05;em(mari,'joie',{open:.6});mari.D.u.value=Math.max(d*1.02,(1-s)*.5);tete(mari,-.2);vise(mari,-1,VX+.44,.74,-2.0);bras(mari,1,-.1,.2,-.3);aura(mari,.4*(1-d));if(d<.3)tient(FLE,mari,-1,0,-.04,.03,PI/2+.6,0,0);lueurs(t,VX+.75,-2.2,d>0?1-q01(t,24.4,24.98):0)}
function dosFen(c,t,x){pose(c,N+x,-1.38,PI-.55,'neutre');tete(c,-.15,-.05);em(c,'neutre')}
function trio(t,moi,pp=papa){assisCh(maman,0,.28,-.42,0,'doux');em(maman,'doux');assisCh(pp,1,1.12,.2,-1.0,'doux');vers(pp,N+.3,-.3,.4);em(pp,'inquiet',{lx:-.5,ly:.3,mouth:'plat'});assisCh(moi,2,-.52,.2,1.0,'doux');vers(moi,N+.3,-.3,.4);em(moi,'doux',{lx:.4});for(const c of[maman,pp,moi]){const p=c.g.position,r=c.g.rotation.y;for(const q of[-1,1])if(!(c.o.kid&&0))vise(c,q,p.x+Math.sin(r)*.40+Math.cos(r)*q*.13,.70,p.z+Math.cos(r)*.40-Math.sin(r)*q*.13)}}
function duo(t){assisCh(p17,0,-.52,.20,1.0,'neutre');vers(p17,N+1.1,.2,.45);em(p17,'perplexe',{lx:.6,mouth:'plat'});assisCh(maman,1,1.12,.20,-1.0,'doux');vers(maman,N-.5,.2,.45);aura(maman,.28);for(const q of[-1,1]){vise(p17,q,N-.12,.70,.36+q*.09);vise(maman,q,N+.68,.70,.36-q*.09)}}
function dort(c,t){chai(2,-.52,.22,1.05);assis(c,N-.50,.24,1.05,'vide',.26);em(c,'vide',{eye:.05,mouth:'plat',ly:0});c.clin=0;c.corps.rotation.x=.14;tete(c,.25,.32+.02*Math.sin(t*1.6),-.12);for(const q of[-1,1])vise(c,q,N-.10,.70,.40+q*.12)}
function penche(t,s){pose(maman,N+1.06,.10,-1.15,'triste');maman.corps.rotation.x=.24*s;tete(maman,-.02,.14*s);aura(maman,.28);vise(maman,1,N+.82,.70,.42);vise(maman,-1,N+.80,.70,-.0)}
function nuitM(k){lum({...NUI,hem:1.4,cible:[N,0,0],pts:[[N+.5,1.5,.9,1.2+k*2,0xffd890,4.5],[N-.9,1.7,1.0,1.0,0xaab8e8,4]]});SCN.nous.hal.visible=false}
function deuxN(t){dort(papaV,t);papaV.g.visible=false;CH[2].visible=false;pose(maman,N+.30,-.36,-.75,'emu');maman.D.u.value=.14*q01(t,91,94);aura(maman,.42);lueurs(t,N+.30,-.3,q01(t,90.6,91.4));pose(p17,N-.95,.42,1.35,'emu');tete(p17,.05);em(p17,'surpris',{wet:1,mouth:'plat',lx:.5,brow:.7,tear:.4*q01(t,92.5,94)});for(const q of[-1,1])bras(p17,q,-.1,.12,-.3);for(const q of[-1,1])bras(maman,q,-.2,.14,-.5)}
function calin(t,s){const d=.70;pose(papaV,N-.90-d/2-.06*(1-s),-.32,1.32,'emu');pose(maman,N-.90+d/2+.06*(1-s),-.32,-1.32,'emu');em(papaV,'emu',{lx:.4,wet:1});em(maman,'emu',{lx:-.4,wet:1});tete(papaV,.02,.10,0);tete(maman,-.02,-.04,0);aura(maman,.32);const x=N-.90;for(const q of[-1,1]){vise(papaV,q,lerp(x-.1,x+d/2-.04,s),.76,-.32-q*lerp(.18,.31,s));vise(maman,q,lerp(x+.1,x-d/2+.08,s),1.0,-.32+q*lerp(.18,.30,s))}}
// MINIATURE
function MINI(t){maisonE(3,t);SOIR(N,{hem:1.55,vig:.45,exp:1.12,pts:[[N+TX,1.2,.75,3.0,0xffa850,5],[N+TX+.9,1.9,.9,1.6,0xffd070,4],[N+TX-.9,1.7,1.4,1.3,0xaabcf0,4]]});SCN.nous.hal.visible=false;
 C([N+TX,1.0,3.25,N+TX,1.30,0],[N+TX,1.0,3.25,N+TX,1.30,0],0,46);gat(t,1,.05);
 pose(p8,N+TX-.38,-.36,.42,'emu');p8.clin=0;em(p8,'emu',{lx:.6,ly:-.35,wet:1,tear:.8,blush:1.2});tete(p8,.35,-.14,.04);
 pose(maman,N+TX+.40,-.44,-.42,'emu');maman.clin=0;em(maman,'emu',{lx:-.5,ly:.4,wet:1,mouth:'sourire'});tete(maman,-.32,.10,.05);maman.D.u.value=.06;aura(maman,.6,3.2);lueurs(t,N+TX+.42,-.5,1,1.9,0xffd890,.45);
 for(const q of[-1,1]){vise(p8,q,N+TX-.24+q*.05,.80,.0);vise(maman,q,N+TX+.25+q*.05,.82,.0)}}
// ---------- boucle ----------
window.SHT=[...T0,FINF];
function poser(t){let i=T0.length-1;while(i&&t<T0[i]-1e-4)i--;const a=T0[i],b=T0[i+1]??FINF;range();for(const c of TOUS)c.g.visible=false;lueurs(t,0,0,0);pluieOff();if(t>900){MINI(t);for(const c of TOUS)if(c.g.visible)vit(c,3);return 0}PL[i](t,cl((t-a)/(b-a)),t-a);for(const c of TOUS)if(c.g.visible)vit(c,t);return i+1}
function pluieOff(){pluie(0,null)}
window.rendreImage=t=>{const i=poser(t);peindre(t);return i};
window.verif=(a,b,p=.1)=>{window.VERIF=1;const D={};for(let t=a;t<b;t+=p){const n=poser(t);for(const [x,k,y,l,e] of collisions()){const q=[n,x,k,y,l].join(' '),o=D[q]=D[q]||{n:0,max:0,t:0};o.n++;if(e>o.max){o.max=e;o.t=+t.toFixed(2)}}}return Object.entries(D).sort((a,b)=>b[1].max-a[1].max).map(([k,v])=>k+' | '+v.max+' @'+v.t+' x'+v.n)};
window.pret=true;
