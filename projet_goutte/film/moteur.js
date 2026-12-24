// L'ÉCHARPE — film complet, calé sur voix/v.mp3
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,cap,lathe,rb,M,lum,peindre,halo,fige,graine} from './base.js';
import {perso,pose,assis,bras,index,vise,marche,vit,TOUS,EM} from './persos.js';
import {collisions} from './collisions.js';
import {pluie,LIEU,PARESSE} from './decors.js';
import {piece,table,chaise,fauteuil,lampadaire,cadre,commode,etagere,tapis,horloge,manteau,objet,range,met,tient,fil,echarpe,papier,lueurs,neige,fumee,cadreur as C,lieu,SCN,txt,V,plan} from './kit.js';
// ---------- distribution ----------
const coif=0x4a3026;
const P={style:'gosse',hair:coif,robe:false,col:0xf0e6d2,lb:1.15};
const moi9=perso({...P,kid:1,top:0xe3a032,pant:0x3a5a7a,ph:2.1}),noir9=perso({...P,kid:1,top:0x33363f,pant:0x26282f,ph:2.1}),moi10=perso({...P,kid:1,top:0x4a8a5a,pant:0x4a4a55,ph:3.2}),
 moi15=perso({...P,top:0x5a5f9a,pant:0x33363f,h:.90,ph:4.3}),moi20=perso({...P,style:'homme',top:0x7a5a3a,pant:0x33363f,h:1.0,ph:5.4}),moi30=perso({...P,style:'homme',top:0x3f7a78,pant:0x3a3a44,barbe:coif,h:1.02,ph:6.5}),
 maman=perso({style:'femme',hair:0xc89a4a,top:0x5a6fb0,col:0xf4eee0,boutons:0xf4eee0,fem:1,lb:1.12,h:.98,ph:.7}),
 peintre=perso({style:'homme',hair:0x8b8b94,top:0xe9e4d6,robe:false,bretelles:0x4f7494,pant:0x4f7494,moust:'#8b8b94',sourcil:'#8b8b94',age:1,lb:1.12,ph:1.6}),
 henri=perso({style:'homme',hair:0xe4e4ea,top:0x7a8a5a,cravate:0x7d3b3b,moust:'#cfcfd8',sourcil:'#b9b9c2',age:1,lb:1.12,h:.98,ph:7.7}),
 mme=perso({style:'mamie',hair:0xdedee6,top:0xb0607a,tablier:0xf4eee0,col:0xf4eee0,age:1,fem:1,sourcil:'#b9b9c2',lb:1.1,h:.92,ph:8.8}),
 notaire=perso({style:'homme',hair:0x9a9aa4,top:0x3a3f4a,cravate:0x9a2f2c,veste:0x2c303a,moust:'#9a9aa4',sourcil:'#7a7a84',age:1,gros:1.1,lb:1.12,h:1.0,ph:9.9}),
 fils=perso({style:'homme',hair:0x2c2024,top:0x8a5f9a,robe:false,col:0xe9e2d2,pant:0x33363f,lb:1.12,h:1.04,ph:10.4});
Object.entries({moi9,noir9,moi10,moi15,moi20,moi30,maman,peintre,henri,mme,notaire,fils}).forEach(([k,c])=>c.nom=k);
// ---------- décors ----------
const HX=300,NX=360,X=420,CX=.55,CZ=-.60,CR=-.30;                 // salon : fauteuil de maman
piece('henri',HX,{mur:0xd8c890,bas:0x5a7a8a,plafonnier:0x5a8a6a,fen:{x:1.05,w:1.15,rideau:0xd98a5a}},(f,g)=>{table(f,-.05,.05,1.45,.8,0xa8703f,.6,0xf0e6d2);etagere(f,-1.95,-1.75,0,2.0,.9);cadre(f,-.75,1.6,.4,.32,txt(120,96,(c,w,h)=>{c.fillStyle='#9fd0ee';c.fillRect(0,0,w,h);c.fillStyle='#5f9a50';c.fillRect(0,60,w,40);c.fillStyle='#b8402f';c.fillRect(44,36,34,34)}));horloge(f,-.05,1.85);commode(f,1.9,-1.5,0,0x7a4e30,.8,.7);tapis(g,0,.25,1.35,.8,0x5a7a8a,0xe3d0a0)});
piece('notaire',NX,{mur:0x8a6a6a,motif:0x7f6060,bas:0x4a3038,plafonnier:0x4f7a5a,fen:{x:1.3,w:1.05,rideau:0x7a2f3a}},(f,g)=>{fauteuil(f,-.72,-.70,.35,0x5a3a2c);etagere(f,-1.95,-1.72,0,2.1,.9);commode(f,1.12,-1.45,0,0x5a3424,.8,.62);cadre(f,.15,1.72,.36,.42,txt(100,120,(c,w,h)=>{c.fillStyle='#d8c890';c.fillRect(0,0,w,h);c.fillStyle='#2c303a';c.fillRect(18,78,64,42);c.fillStyle='#f0cdb4';c.beginPath();c.arc(50,55,27,0,7);c.fill()}),0xc9a04a);tapis(g,0,.1,1.35,.8,0x7a2f3a,0xd8b070)});
piece('sejour',X,{mur:0xa9c0b0,motif:0x9eb5a5,bas:0x8a4f3c,neige:1,w:5.2,plafonnier:0,fen:{x:.42,w:1.25,rideau:0xe3b060},porte:{x:-1.32,c:0x6a4a6a}},(f,g)=>{fauteuil(f,CX,CZ,CR,0x5a6f9a);lampadaire(f,g,1.42,-1.15);commode(f,-.42,-1.62,0,0x7a4e30,.62,.62);cadre(f,-.42,1.42,.34,.40,txt(170,200,(c,w,h)=>{c.fillStyle='#f0d8b0';c.fillRect(0,0,w,h);for(const [x,y,r,k,s] of[[62,86,40,'#c89a4a','#5a6fb0'],[116,122,28,'#4a3026','#e3a032']]){c.fillStyle=s;c.fillRect(x-r*.7,y+r*.6,r*1.4,120);c.fillStyle=k;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#f0cdb4';c.beginPath();c.arc(x,y+r*.2,r*.78,0,7);c.fill()}}),0xc9a04a);etagere(f,1.98,-1.76,0,1.5,.7);tapis(g,-.05,.35,1.55,.95,0xb0523c,0xf0d9a8);
 // panier à laine
 A(cyl(.17,.13,.18,18),0xb5834a,1.12,.10,-.12,f,.009);for(const [a,b,c,k] of[[1.07,.21,-.10,0xe3a032],[1.18,.22,-.16,0x5a8a7a],[1.13,.24,-.05,0xe9e2d2]])A(ell(.075),k,a,b,c,f,.007)});
// ---------- accessoires ----------
const ROUGE=0xc8323a,ECH=echarpe(36,.20),AIG=objet(g=>{g.n=[-1,1].map(q=>{const a=G(0,0,q*.012,g);A(cyl(.0075,.0075,.40,8),0xe8c078,0,.07,0,a,.005);A(ell(.018),0x5a3a2c,0,.27,0,a,.004);return a});A(rb(.20,.03,.035,.012),0xb0262f,0,-.02,0,g,.007)}),
 PEL=objet(g=>{A(ell(.095),ROUGE,0,0,0,g,.010);for(let i=0;i<6;i++)A(new THREE.TorusGeometry(.094,.007,6,26),0xa32028,0,0,0,g,0,[i*.6,i*1.1,0])}),LAI=fil(ROUGE,.007),FB=fil(ROUGE,.011),
 TAS=objet(g=>{const r=graine(77);for(let j=0;j<5;j++){const p=[...Array(22)].map((_,i)=>V(Math.cos(i*1.9+j)*(.08+.17*r()),.02+.13*r()*(1-j*.05),Math.sin(i*1.9+j)*(.08+.15*r())));A(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p,true),130,.009,6),j%2?ROUGE:0xb0262f,0,0,0,g,.006)}}),
 GRI=papier(.42,.42,(c,w,h)=>{c.fillStyle='#fbf6ea';c.fillRect(0,0,w,h);const n=8,s=w/n;c.lineWidth=5;c.strokeStyle='#2a1d1c';c.font='bold 44px Segoe Print, Comic Sans MS';c.textAlign='center';const L=['SOLEIL#A','A#PAIN#M','P#TERRE#','INVITE#O','N#ETE#VU','#       ','JARDIN#A','EAU#NUIT'];for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=L[j][i];if(k==='#'){c.fillStyle='#2a1d1c';c.fillRect(i*s,j*s,s,s)}else{if(j===5){c.fillStyle='#ffe49a';c.fillRect(i*s,j*s,s,s)}c.fillStyle='#3a4f8a';c.fillText(k,i*s+s/2,j*s+s*.75)}c.strokeRect(i*s,j*s,s,s)}}),
 VID=papier(.42,.42,(c,w,h)=>{c.fillStyle='#fbf6ea';c.fillRect(0,0,w,h);const n=8,s=w/n;c.lineWidth=5;c.strokeStyle='#2a1d1c';for(let j=0;j<n;j++)for(let i=0;i<n;i++){if((i*3+j*5)%7===0){c.fillStyle='#2a1d1c';c.fillRect(i*s,j*s,s,s)}c.strokeRect(i*s,j*s,s,s)}}),
 CRA=objet(g=>{A(cyl(.012,.012,.2,8),0xe3a032,0,0,0,g,.005);A(new THREE.ConeGeometry(.012,.04,8),0x2a1d1c,0,-.12,0,g,.003,[PI,0,0])}),GOM=objet(g=>{A(rb(.11,.055,.06,.015),0xf2a0b0,0,0,0,g,.007)}),
 ROU=objet(g=>{A(cyl(.012,.012,.34,8),0x8a5a34,0,-.10,0,g,.005);A(cyl(.05,.05,.24,18),ROUGE,0,.10,0,g,.008,[0,0,PI/2])}),SEAU=objet(g=>{A(cyl(.13,.11,.22,18),0x9aa4ac,0,.11,0,g,.009);A(cyl(.115,.115,.02,18),ROUGE,0,.21,0,g,.004)}),
 PAL=objet(g=>{g.r=[];for(let i=0;i<9;i++){const x=-1.12+i*.28;bx(.26,1.55,.05,0xe9dcc0,x,.80,0,g,.010);A(new THREE.ConeGeometry(.165,.16,4),0xe9dcc0,x,1.655,0,g,.010,[0,PI/4,0]).scale.z=.22;const p=G(x,1.56,.030,g);bx(.25,1.5,.012,ROUGE,0,-.75,0,p,0);g.r.push(p)}for(const y of[.45,1.2])bx(2.55,.09,.04,0xcdbb98,0,y,-.045,g,.008)}),
 GRA=objet(g=>{bx(.42,.18,.36,0x8a5a34,0,.09,0,g,.010);A(cyl(.15,.15,.02,26),0x1c1c22,0,.19,.02,g,.005);A(cyl(.05,.05,.022,18),0xb8402f,0,.192,.02,g,0);g.p=G(-.10,.24,-.1,g);A(lathe([[.02,0],[.03,.12],[.07,.24],[.15,.34],[.24,.40],[.25,.41],[.15,.36],[.06,.25],[.02,.12]],26),0xd6a640,0,0,0,g.p,.010,[.55,0,.25])}),
 NOT=[0,1,2,3,4].map(i=>objet(g=>{const c=[0xe3a032,0xc8503c,0xf4eee0][i%3];A(ell(.055,.042,.04),c,0,0,0,g,.007,[0,0,.3]);bx(.016,.2,.016,c,.045,.10,0,g,.005);bx(.08,.03,.016,c,.08,.19,0,g,.005,[0,0,-.4])})),
 AUR=objet(g=>{g.h=halo(0,0,0,2.6,0xffd070,.3,g)}),
 BER=objet(g=>{const w=0xb5834a,k=0x96683a;A(rb(1.02,.24,.60,.05),w,0,.36,0,g,.013);bx(.06,.36,.56,k,-.50,.60,0,g,.010);bx(.06,.18,.56,k,.50,.52,0,g,.010);for(const q of[-1,1]){bx(1.0,.10,.04,w,0,.50,q*.28,g,.009);bx(.06,.26,.06,k,q*.40,.16,0,g,.008)}A(rb(.92,.10,.50,.04),0xf4eee0,.0,.50,0,g,.008);A(rb(.26,.09,.40,.04),0xffffff,-.32,.565,0,g,.007);
  // le bébé
  g.b=G(-.02,.60,0,g);A(ell(.27,.115,.17),0xf6e2ea,.10,.02,0,g.b,.011);const t=g.t=G(-.24,.10,.03,g.b);t.rotation.set(-.32,.10,.10);A(ell(.155,.145,.15),0xf0cdb4,0,0,0,t,.012);for(const q of[-1,1]){A(ell(.03),0xf0cdb4,q*.15,-.01,0,t,.007);A(new THREE.TorusGeometry(.026,.0055,6,14,PI),0x150d16,q*.062,.0,.143,t,0,[0,q*.35,PI]);A(ell(.026,.017,.008),0xf0988c,q*.092,-.040,.122,t,0,[0,q*.6,0])}A(ell(.016,.012,.008),0x9a3a3c,0,-.052,.142,t,0);for(const [a,b] of[[0,.0],[-.4,.02],[.4,.02]])A(cap(.013,.05,6),coif,a*.08,.150,.03,t,.004,[.3,0,-a])});
// ---------- outils ----------
const aura=(c,op=.3,s=2.6)=>{AUR.visible=true;const p=c.g.position;AUR.position.set(p.x,p.y+.95,p.z-.45);AUR.h.scale.setScalar(s);AUR.h.material.opacity=op};
const tete=(c,y=0,x=0,z=0)=>c.cou.rotation.set(x,y,z),em=(c,e,o={})=>{c.em={...EM[e],...o}},e01=(t,a,b)=>sm(a,b,t);
const vers=(c,x,z,k=.8,inc=0)=>{const p=c.g.position;let a=Math.atan2(x-p.x,z-p.z)-c.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));c.cou.rotation.set(inc,cl(a*k,-1,1),0)};
const loc=(c,d,s,y)=>{const p=c.g.position,r=c.g.rotation.y;return [p.x+Math.sin(r)*d+Math.cos(r)*s,y,p.z+Math.cos(r)*d-Math.sin(r)*s]},va=(c,a,q)=>vise(c,a,q[0],q[1],q[2]);
const fr=(c,y=.3)=>V(Math.sin(c.g.rotation.y),y,Math.cos(c.g.rotation.y));
const mains=(c,d=.40,y=.70,w=.12)=>{for(const q of[-1,1])va(c,q,loc(c,d,q*w,y))};
const MX=X+CX-.03,MZ=CZ+.07;
// maman tricote dans son fauteuil ; L : longueur déjà faite
function tric(t,L=.9,v=1){assis(maman,MX,MZ,CR,'doux',.29);const o=t*7*v,a=loc(maman,.44,0,.74);AIG.visible=true;met(AIG,a[0],a[1],a[2],CR);AIG.n[0].rotation.z=.95+.13*Math.sin(o);AIG.n[1].rotation.z=-.95-.13*Math.sin(o+1.3);for(const q of[-1,1])va(maman,q,loc(maman,.40+.012*Math.sin(o+q),q*.155,.80+.016*Math.sin(o+q*1.4)));ECH.trace([a,loc(maman,.56,0,.52),loc(maman,.60,0,.28),loc(maman,.66,0,.07),loc(maman,.90,-.05,.035),loc(maman,1.55,-.35,.035)],L,fr(maman,.35));const b=loc(maman,.48,.62,.10);met(PEL,b[0],b[1],b[2],0,t*1.5*v,0);LAI.trace([loc(maman,.42,.13,.76),loc(maman,.50,.30,.48),loc(maman,.50,.48,.16),[b[0],b[1]+.09,b[2]]]);tete(maman,0,.17);maman.em.ly=.4}
// quelqu'un défait l'écharpe, assis par terre ; k : part défaite
function defait(c,x,z,r,t,k,y=.36,e='triste'){assis(c,x,z,r,e,0);const o=t*5,p=.5+.5*Math.sin(o);const g=loc(c,.40,-.13,y),d=loc(c,.40+.05*p,.13+.16*p,y+.05+.10*p);va(c,-1,g);va(c,1,d);ECH.trace([loc(c,.44,-.12,y-.02),loc(c,.56,-.15,y*.55),loc(c,.66,-.22,.045),loc(c,.95,-.36,.035),loc(c,1.75,-.60,.035)],lerp(1,.13,k),fr(c,.5));const T=loc(c,.60,.46,0);met(TAS,T[0],0,T[2],k*.6,0,0,lerp(.35,1.05,k));LAI.trace([g,loc(c,.44,.02,y+.02),d,loc(c,.50,.40,y*.6),[T[0],.08,T[2]]]);tete(c,0,.24);em(c,e,{ly:.5})}
// l'écharpe tenue à deux mains ; h : hauteur des mains
function tenue(c,h=.92,L=1,w=.17,d=.40){va(c,-1,loc(c,d,-w,h));va(c,1,loc(c,d,w,h));ECH.trace([loc(c,d+.05,-w-.05,h-.52),loc(c,d+.05,-w,h-.04),loc(c,d+.06,0,h-.09),loc(c,d+.05,w,h-.04),loc(c,d+.05,w+.05,h-.60)],L,fr(c,.1))}
function berceau(t,froid=0,ech=0){met(BER,X-.62,0,.30,.12,0,.02*Math.sin(t*1.6)*(1-froid));BER.t.position.x=-.24+froid*.006*Math.sin(t*60);BER.b.position.x=-.02+froid*.004*Math.sin(t*55);if(ech){const B=(x,y,z)=>BER.localToWorld(V(x,y,z));BER.updateMatrixWorld(true);ECH.trace([B(.16,.26,.36),B(.12,.56,.345),B(.02,.70,.20),B(-.06,.745,.02),B(-.05,.70,-.17),B(.02,.60,-.25)],ech,V(.1,.8,1))}}
// ---------- lumières ----------
const NUI={hem:1.6,hc:0x9db0e0,hs:0x4a4458,cle:.9,cc:0xb8c8f0,dir:[-1.4,3.4,3],fog:[0x2c3a5a,12,44],sat:1.0,vig:.58,bl:.38,exp:1.1};
const IN=(x,o={})=>lum({hem:2.4,hc:0xfff0dc,hs:0x8a6a62,cle:1.6,cc:0xfff0d0,dir:[-1.4,3.2,3],cible:[x,0,0],fog:[0xa8d4ee,14,60],sat:1.06,vig:.42,bl:.24,exp:1.0,...o});
const LP=[1.30,1.75,-.75];
const SO=(o={})=>{lum({hem:1.8,hc:0xf0e0e0,hs:0x6a5460,cle:.85,cc:0xffe0b8,dir:[-1.4,3.2,3],cible:[X,0,0],fog:[0x2c3a5a,12,44],sat:1.05,vig:.5,bl:.32,exp:1.03,pts:[[X+LP[0],LP[1],LP[2],3.2,0xffc070,5],[X-.6,2.0,1.2,1.3,0xffd9b0,5]],...o});SCN.sejour.hlamp.visible=true};
const NT=(o={})=>{lum({...NUI,hem:1.55,cible:[X,0,0],pts:[[X+LP[0],LP[1],LP[2],1.9,0xffb868,4.5],[X-.5,1.7,1.4,1.0,0xaabcf0,4]],...o});SCN.sejour.hlamp.visible=true};
const JS=(o={})=>{IN(X,{fog:[0xc4d8ec,14,60],hc:0xf4f6ff,...o});SCN.sejour.hlamp.visible=false};
const NF=(t,x=X)=>neige(t,{x,z:-5,w:9,h:5,d:5});
const sal=()=>{lieu('sejour');SCN.sejour.P.rotation.y=0};
const T0=[0,3.0,5.44,7.92,11.36,12.32,15.34,18.48,20.82,24.68,27.3,28.32,29.4,32.14,33.84,35.34,38.2,41.56,43.26,45.8,48.9,49.92,51.16,52.16,54.02,55.9,57.1,57.88,59.98,63.76,65.96,68.64,71.22,73.76,76.3,77.8,79.66,81.4,83.36,86.28,90.38,92.76,94.36,97.22,99.06,101.78,102.92,104.95],FINF=108.0;
const PL=[
// 1. un mort finit de peindre sa palissade
(t,u)=>{peint(t);C([-.35,1.35,5.2,.42,1.0,-.4],[.35,1.35,5.0,.45,1.0,-.4],u,46)},
// 2. tous les soirs
(t,u)=>{peint(t);C([1.15,1.42,4.1,.70,1.10,-.5],[.95,1.42,4.1,.72,1.10,-.5],u,44)},
// 3. c'est fini : il ne revient plus
(t,u)=>{peint(t);C([.55,1.35,4.6,.55,1.0,-.4],[.40,1.40,5.6,.42,1.05,-.4],u,46)},
// 4. monsieur Henri et ses mots croisés
(t,u)=>{lieu('henri');IN(HX,{hem:1.8,cle:.8,fog:[0x2c3a5a,12,44],pts:[[HX,2.0,.5,2.6,0xffd9a0,5]]});C([HX-.4,1.42,4.7,HX-.05,1.02,-.2],[HX+.1,1.42,4.5,HX-.05,1.02,-.2],u,46);pose(henri,HX-.05,-.72,0,'perplexe');henri.D.u.value=.04;aura(henri,.4);lueurs(t,HX-.05,-.7,.4,1.7);tete(henri,.05*Math.sin(t*1.3),.22);em(henri,'perplexe',{ly:.6,mouth:'plat'});met(GRI,HX-.02,.65,-.02);const w=t>9.4?0:1;vise(henri,-1,HX+.14+.03*Math.sin(t*9)*w,.72,-.02+.02*Math.sin(t*13)*w);tient(CRA,henri,-1,0,-.08,.03,.4,0,.3);vise(henri,1,HX-.26,.70,-.12)},
// 5. un seul
(t,u)=>{lieu('henri');IN(HX,{hem:2.0,cle:.9,fog:[0x2c3a5a,12,44],pts:[[HX,1.6,.6,1.2,0xffd9a0,5]]});C([HX-.02,1.42,.34,HX-.02,.65,-.0],[HX-.02,1.34,.32,HX-.02,.65,-.0],u,40);met(GRI,HX-.02,.65,-.02)},
// 6. tous les matins, sa femme efface la grille
(t,u)=>{lieu('henri');IN(HX);C([HX+.35,1.42,4.6,HX-.02,1.0,-.2],[HX-.05,1.42,4.5,HX-.02,1.0,-.2],u,46);pose(mme,HX-.05,-.72,0,'doux');const x=.10*Math.sin(t*11);tete(mme,.0,.20);em(mme,'joie',{lx:0,ly:.6});if(t<14)em(mme,'doux',{ly:.6});met(t<13.9?GRI:VID,HX-.02,.65,-.02);vise(mme,-1,HX+.04+x,.72,-.04+.04*Math.sin(t*5));tient(GOM,mme,-1,0,-.06,.02);vise(mme,1,HX-.27,.70,-.10)},
// 7. le vieux notaire, mort au milieu d'une phrase
(t,u)=>{nota(t);C([NX-.25,1.40,5.4,NX+.10,1.02,-.6],[NX+.15,1.40,5.2,NX+.10,1.02,-.6],u,46);em(notaire,'neutre',{mouth:'ouvert',open:.35,lx:.6});em(fils,'inquiet',{lx:-.7,mouth:'plat'});bras(fils,1,-.1,.1,-.3);bras(fils,-1,-.1,.1,-.3)},
// 8. « Celui qui m'a tué, c'est… »
(t,u)=>{nota(t);C([NX+.05,1.40,4.4,NX-.15,1.08,-.7],[NX+.0,1.40,4.1,NX-.15,1.10,-.7],u,45);notaire.parle=t<20.55;em(notaire,'neutre',{brow:-.4,mouth:notaire.parle?'ouvert':'o',open:.5,lx:.6});const h=e01(t,18.5,19.2);va(notaire,-1,loc(notaire,.36,lerp(-.2,-.44,h),lerp(.8,1.10,h)));index(notaire,-1,h>.4);const s=e01(t,19.0,19.5);em(fils,'peur',{lx:-.8*(1-s)+.6*s,mouth:s>.5?'vague':'plat',sue:1});tete(fils,-.3+.7*s);bras(fils,1,-.1,.1,-.3);bras(fils,-1,-.1,.1,-.3)},
// 9. son fils met la musique très fort
(t,u)=>{nota(t,1);C([NX+.05,1.40,5.4,NX+.18,1.04,-.6],[NX+.25,1.40,5.6,NX+.18,1.04,-.6],u,46);notaire.parle=true;em(notaire,'neutre',{brow:-.6,mouth:'ouvert',open:.8,lx:.6});va(notaire,-1,loc(notaire,.36,-.44,1.08+.07*Math.sin(t*8)));index(notaire,-1,true);em(fils,'joie',{dis:.6,mouth:'rire',open:.4,lx:.6});const b=Math.sin(t*2*PI*2.1);fils.corps.rotation.z=.07*b;tete(fils,.35,.1*b,.10*b);for(const q of[-1,1])bras(fils,q,-.7-.25*b*q,.25,-1.6)},
// 10. maman me tricotait une écharpe rouge
(t,u)=>{sal();JS();C([X-.35,1.36,5.0,X+.14,.95,-.3],[X+.10,1.36,4.8,X+.14,.95,-.3],u,46);NF(t);tric(t,.9);em(maman,'joie',{ly:.3,mouth:'sourire'});tapisE(moi9);em(moi9,'joie',{lx:.6,ly:-.4,open:.3})},
// 11. j'avais neuf ans
(t,u)=>{sal();JS();C([X+.45,1.12,3.8,X+.02,.80,-.2],[X+.35,1.12,3.7,X+.02,.80,-.2],u,44);NF(t);tric(t,.9);tapisE(moi9);em(moi9,'joie',{lx:.6,ly:-.3,open:.5});tete(maman,-.35,.10);em(maman,'joie',{lx:-.4})},
// 12. il lui manquait trois rangs
(t,u)=>{sal();lum({...NUI,hem:1.9,cible:[X,0,0],pts:[[X+LP[0],LP[1],LP[2],1.6,0xffc890,4]]});NF(t);C([X+.25,1.30,2.5,X+CX,.55,-.4],[X+.28,1.26,2.35,X+CX,.55,-.4],u,42);laisse(.92)},
// 13. le soir de l'enterrement, elle est revenue
(t,u)=>{sal();const a=e01(t,30.9,32.0);NT({pts:[[X+LP[0],LP[1],LP[2],1.7,0xffb868,4.5],[X+.2,1.5,.3,2.2*a,0xffd890,4],[X-.8,1.7,1.4,1.0,0xaabcf0,4]]});NF(t);C([X-.35,1.36,5.6,X-.05,1.0,-.3],[X-.15,1.36,5.5,X-.02,1.0,-.3],u,46);laisse(.92);pose(noir9,X-.90,.10,1.05,'triste');em(noir9,a>.35?'surpris':'triste',{wet:1,tear:.7*(1-a),lx:.5,ly:a>.35?-.4:.5});tete(noir9,.15,a>.35?-.12:.22);pose(maman,X-.10,-.12,-.85,'emu');em(maman,'doux',{lx:-.5,ly:.3});tete(maman,-.1,.12);maman.D.u.value=1-a;aura(maman,.45*a);lueurs(t,X-.10,-.1,e01(t,30.6,31)*(1-e01(t,32.4,33)),1.8);for(const q of[-1,1])bras(noir9,q,-.08,.08,-.2)},
// 14. elle s'est assise dans son fauteuil
(t,u)=>{sal();SO({hem:1.65});NF(t);C([X+.05,1.36,4.8,X+.05,.96,-.3],[X+.15,1.36,4.7,X+.07,.96,-.3],u,46);laisse(.92,1);assis(maman,MX,MZ,CR,'doux',.29+.10*(1-e01(t,32.14,32.6)));aura(maman,.35);em(maman,'doux',{ly:.5});tete(maman,0,.18);mains(maman,.42,.66,.15);pose(noir9,X-.78,.10,.95,'surpris');em(noir9,'surpris',{lx:.6,wet:.8,open:.3});for(const q of[-1,1])bras(noir9,q,-.08,.08,-.2)},
// 15. elle a repris ses aiguilles
(t,u)=>{sal();SO({hem:1.65});NF(t);C([X+.10,1.32,2.9,X+CX-.06,.78,-.35],[X+.16,1.30,2.7,X+CX-.06,.80,-.35],u,42);tric(t,.92,e01(t,34.2,34.8));em(maman,'doux',{ly:.75});aura(maman,.3)},
// 16. « J'ai bientôt fini, mon cœur. »
(t,u)=>{sal();SO({hem:1.65});NF(t);C([X-.05,1.32,4.1,X+.05,1.0,-.3],[X+.10,1.32,3.7,X+.10,1.02,-.3],u,45);tric(t,.93,1-e01(t,36,36.3)*.7);aura(maman,.32);pose(noir9,X-.62,.05,1.0,'emu');em(noir9,'emu',{lx:.5,wet:1});for(const q of[-1,1])bras(noir9,q,-.08,.08,-.2);tete(maman,-.55,.04);maman.parle=t>36.35&&t<37.9;em(maman,'joie',{lx:-.5,ly:.15,mouth:maman.parle?'ouvert':'sourire',happy:0})},
// 17. j'ai compris : trois rangs, c'était un soir
(t,u)=>{sal();SO({hem:1.65});NF(t);C([X-.10,1.12,2.9,X-.50,.98,0],[X-.18,1.12,2.45,X-.52,1.0,0],u,42);tric(t,.95);aura(maman,.25);pose(noir9,X-.62,.05,.55,'surpris');const s=e01(t,39.6,40.1);em(noir9,s>.5?'peur':'surpris',{lx:.5*(1-s),wet:1,mouth:s>.5?'vague':'o',open:.2,tear:.8*e01(t,40.4,41.4),brow:.6});tete(noir9,.25*(1-s),.02);for(const q of[-1,1])bras(noir9,q,-.08,.08,-.2)},
// 18. j'ai attendu qu'elle s'en aille
(t,u)=>{sal();NT({hem:1.4});NF(t);const d=e01(t,41.9,43.0);C([X-.15,1.36,5.2,X-.10,.98,-.3],[X-.20,1.36,5.2,X-.12,.98,-.3],u,46);laisse(.95);if(d<.99){assis(maman,MX,MZ,CR,'doux',.29);maman.D.u.value=d*1.02;aura(maman,.35*(1-d));mains(maman,.42,.66,.15);tete(maman,0,.1)}lueurs(t,MX,MZ,1-e01(t,42.8,43.3),1.8);SCN.sejour.P.rotation.y=-1.45;pose(noir9,X-1.30,-1.62,.45,'inquiet');em(noir9,'inquiet',{lx:.6,mouth:'plat',wet:.6});tete(noir9,.35,.02);for(const q of[-1,1])bras(noir9,q,-.05,.06,-.2)},
// 19. et j'ai tout défait
(t,u)=>{sal();NT();NF(t);C([X+.30,1.25,4.0,X-.25,.62,0],[X+.05,1.25,3.8,X-.25,.62,0],u,44);AIGs();defait(noir9,X-.45,-.35,.25,t,e01(t,44.0,46.2));em(noir9,'triste',{ly:.5,wet:1,tear:.8})},
// 20. le lendemain : elle regarde la laine
(t,u)=>{sal();SO();NF(t);C([X-.45,1.36,5.5,X-.12,1.0,-.1],[X-.25,1.36,5.3,X-.10,1.0,-.1],u,46);pose(maman,X+.02,.16,-.35,'surpris');aura(maman,.35);const w=e01(t,46.8,47.4);tasM(w);tete(maman,.0,.24*w);em(maman,w>.6?'surpris':'doux',{ly:.6*w,mouth:w>.6?'o':'plat',open:.12});pose(moi9,X-.86,.02,.75,'inquiet');em(moi9,'inquiet',{lx:-.6,ly:.2,mouth:'vague'});tete(moi9,-.45,.08);for(const q of[-1,1])bras(moi9,q,.35,.02,-.6)},
// 21. elle n'a rien dit
(t,u)=>{sal();SO();NF(t);C([X-.05,1.36,3.3,X-.03,1.06,.1],[X-.03,1.36,3.1,X-.02,1.08,.1],u,42);pose(maman,X+.02,.16,-.35,'emu');aura(maman,.35);tasM(1);const s=e01(t,49.1,49.5);tete(maman,-.35*s,.24-.20*s);em(maman,'doux',{lx:-.6*s,ly:.6*(1-s),mouth:s>.5?'sourire':'plat',wet:.6})},
// 22. elle a recommencé
(t,u)=>{sal();SO();NF(t);C([X+.25,1.36,4.8,X+.10,.96,-.3],[X+.0,1.36,4.8,X+.08,.96,-.3],u,46);tric(t,.12+.10*u);aura(maman,.3);tapisE(moi9);em(moi9,'surpris',{lx:.6,ly:-.3,open:.15})},
// 23. et moi aussi
(t,u)=>{sal();NT();NF(t);C([X+.05,1.2,3.6,X-.25,.60,0],[X+.0,1.2,3.5,X-.25,.60,0],u,44);AIGs();defait(moi9,X-.45,-.35,.25,t,.25+.5*u,.36,'neutre');em(moi9,'neutre',{ly:.5,mouth:'plat',brow:-.3})},
// 24. tous les soirs, elle tricotait
(t,u)=>{sal();SO();NF(t);C([X+.75,1.36,4.2,X+.42,.90,-.3],[X+.45,1.36,4.2,X+.40,.90,-.3],u,45);tric(t,lerp(.1,.95,u),1.7);em(maman,'doux',{ly:.75});aura(maman,.3)},
// 25. toutes les nuits, je défaisais
(t,u)=>{sal();NT();NF(t);C([X-.55,1.36,4.4,X-.18,.68,-.1],[X-.25,1.36,4.4,X-.18,.68,-.1],u,45);AIGs();defait(moi9,X-.45,-.35,.25,t*1.5,u,.36,'neutre');em(moi9,'neutre',{ly:.5,mouth:'plat',lid:.25})},
// 26. dix ans
(t,u)=>{sal();SO();NF(t);C([X-.05,1.36,5.0,X+.05,.96,-.3],[X+.05,1.36,4.9,X+.05,.96,-.3],u,46);tric(t,.5);aura(maman,.3);tapisE(moi10);em(moi10,'joie',{lx:.6,ly:-.3,open:.4});tete(maman,-.3,.10);em(maman,'joie',{lx:-.4})},
// 27. quinze ans
(t,u)=>{sal();NT();NF(t);C([X-.05,1.36,4.6,X-.18,.78,-.1],[X+.02,1.36,4.6,X-.18,.78,-.1],u,45);AIGs();defait(moi15,X-.45,-.40,.25,t,.3+.4*u,.48,'neutre');em(moi15,'neutre',{ly:.5,mouth:'plat'})},
// 28. elle m'a vu pleurer pour une fille
(t,u)=>{sal();SO();NF(t);C([X+.20,1.32,4.3,X+.10,.90,-.2],[X+.10,1.32,4.0,X+.10,.90,-.2],u,45);tric(t,.6,.15);aura(maman,.32);assis(moi15,X-.42,-.18,.35,'triste',0);em(moi15,'triste',{wet:1,tear:1,ly:.5,mouth:'moue'});tete(moi15,.05,.26);mains(moi15,.34,.42,.09);tete(maman,-.55,.16);em(maman,'triste',{lx:-.5,ly:.3,wet:.5,mouth:'plat'});va(maman,-1,[X-.12,1.10,-.22])},
// 29. partir travailler, et rentrer pour elle
(t,u)=>{sal();SO();NF(t);C([X-.45,1.38,5.9,X-.30,1.0,-.5],[X-.30,1.38,5.8,X-.28,1.0,-.5],u,46);tric(t,.7);aura(maman,.28);const out=t<61.45;SCN.sejour.P.rotation.y=-1.7*(out?e01(t,60.3,60.7)*(1-e01(t,61.1,61.4)):e01(t,61.45,61.75));if(out){const s=e01(t,60.1,61.2);pose(moi20,X-1.10-.22*s,lerp(-1.0,-2.75,s),PI+.05,'neutre');marche(moi20,t,1.8,.5);moi20.g.visible=t<61.25}else{const s=e01(t,61.5,62.7);pose(moi20,X-1.32+.44*e01(s,.55,1),lerp(-2.7,-.55,s),.10+.85*e01(s,.5,1),'joie');if(s<.98)marche(moi20,t,1.8,.5);em(moi20,'joie',{lx:.5,open:.4})}tete(maman,-.6,.05);em(maman,'doux',{lx:-.6});if(!out)em(maman,'joie',{lx:-.6})},
// 30. à trente ans, je défaisais encore
(t,u)=>{sal();NT();NF(t);C([X+.35,1.36,4.7,X-.15,.80,-.1],[X+.0,1.36,4.5,X-.15,.80,-.1],u,45);AIGs();defait(moi30,X-.45,-.45,.25,t,.2+.6*u,.50,'neutre');em(moi30,'neutre',{ly:.5,mouth:'plat',lid:.2})},
// 31. je croyais qu'elle ne s'était jamais rendu compte
(t,u)=>{sal();SO();NF(t);C([X+.05,1.36,5.2,X-.02,1.02,-.2],[X+.10,1.36,4.9,X-.02,1.02,-.2],u,45);tric(t,.3);aura(maman,.32);pose(moi30,X-.62,.12,-.35,'neutre');em(moi30,'neutre',{lx:-.3,mouth:'plat'});tete(moi30,-.15,.03);for(const q of[-1,1])bras(moi30,q,-.05,.08,-.2);const s=e01(t,66.9,67.3);tete(maman,-.45*s,.17-.10*s);em(maman,'doux',{lx:-.6*s,ly:.4*(1-s),mouth:'sourire',dis:.4*s})},
// 32. ma fille est née, en plein hiver
(t,u)=>{sal();JS({hem:2.2,hc:0xe4ecff,cle:1.2});neige(t,{x:X,z:-4.6,w:7,h:4.5,d:4.4,v:.8,s:1.3});C([X-.65,1.42,5.0,X-.25,1.0,-.2],[X-.30,1.42,4.9,X-.22,1.0,-.2],u,46);berceau(t);pose(moi30,X-.55,-.52,.05,'emu');em(moi30,'emu',{ly:.6,wet:1,mouth:'sourire'});tete(moi30,.0,.26);vise(moi30,1,X-.88,.72,.0);vise(moi30,-1,X-.22,.72,.0)},
// 33. elle avait froid
(t,u)=>{sal();JS({hem:1.9,hc:0xccdaff,cle:.9,cc:0xdfe8ff});neige(t,{x:X,z:-4.6,w:7,h:4.5,d:4.4,v:.8,s:1.3});C([X-.62,1.42,2.35,X-.66,.60,.28],[X-.66,1.38,2.05,X-.70,.62,.28],u,40);berceau(t,e01(t,72.4,72.7))},
// 34. maman l'a regardée longtemps
(t,u)=>{sal();SO();NF(t);C([X-.05,1.42,5.2,X-.25,1.0,-.2],[X-.25,1.42,4.6,X-.25,1.02,-.2],u,46);berceau(t);pose(maman,X-.26,-.42,-.25,'emu');aura(maman,.38);em(maman,'emu',{lx:-.4,ly:.6,wet:1});tete(maman,-.15,.28);for(const q of[-1,1])bras(maman,q,-.35,.05,-.9);pose(moi30,X-1.06,-.46,.30,'emu');em(moi30,'emu',{lx:.6,ly:.1});tete(moi30,.45,.06);for(const q of[-1,1])bras(moi30,q,-.06,.06,-.2)},
// 35. elle a repris ses aiguilles
(t,u)=>{sal();SO();NF(t);C([X+.10,1.34,3.4,X+CX-.12,.84,-.35],[X+.18,1.34,3.2,X+CX-.12,.85,-.35],u,43);tric(t,.88+.04*u,1.5);em(maman,'doux',{ly:.75});aura(maman,.32)},
// 36. et moi, je n'ai rien défait
(t,u)=>{sal();NT();NF(t);C([X+.35,1.36,4.9,X+.04,.90,-.2],[X+.08,1.36,4.7,X+.04,.92,-.2],u,46);laisse(.97);pose(moi30,X-.48,-.42,1.0,'emu');em(moi30,'emu',{lx:.4,ly:.5,wet:1,mouth:'plat'});tete(moi30,.15,.18);const s=e01(t,78.0,78.4)*(1-e01(t,78.8,79.2));bras(moi30,-1,-.1-.7*s,.1,-.3-.4*s);bras(moi30,1,-.1,.1,-.3)},
// 37. le dernier rang
(t,u)=>{sal();SO();NF(t);C([X+.24,1.10,2.6,X+CX-.10,.70,-.1],[X+.28,1.10,2.5,X+CX-.10,.70,-.1],u,38);tric(t,.985,.9);em(maman,'doux',{ly:.75});aura(maman,.25)},
// 38. l'écharpe autour de ma fille
(t,u)=>{sal();SO();NF(t);C([X-.35,1.42,4.2,X-.45,.92,-.1],[X-.45,1.42,3.9,X-.45,.92,-.1],u,45);const s=e01(t,81.5,82.6);berceau(t,0,lerp(.35,1,s));pose(maman,X-.42,-.42,-.10,'emu');maman.corps.rotation.x=.10;aura(maman,.38);em(maman,'emu',{ly:.6,wet:1,mouth:'sourire'});tete(maman,-.1,.26);vise(maman,1,X-.60,.80,-.02);vise(maman,-1,X-.42,.78,lerp(.02,.0,s))},
// 39. elle m'a embrassé sur le front
(t,u)=>{sal();SO();NF(t);C([X+.02,1.42,4.7,X-.10,1.08,.2],[X-.10,1.42,3.9,X-.10,1.14,.2],cl(u*1.2),44);const s=e01(t,83.4,84.3)*(1-e01(t,85.9,86.28)*.4);pose(moi30,X-.53-.05*(1-s),.22,1.35,'emu');moi30.corps.rotation.x=.12*s;moi30.clin=0;em(moi30,'emu',{eye:s>.7?.05:1,wet:1,tear:.9*e01(t,84.6,86),mouth:'sourire'});tete(moi30,0,.34*s);pose(maman,X+.33+.06*(1-s),.22,-1.35,'emu');maman.corps.rotation.x=.07*s;maman.clin=0;em(maman,'doux',{eye:s>.7?.05:1,mouth:s>.7?'o':'sourire',open:.05});tete(maman,0,-.10*s);aura(maman,.38);for(const q of[-1,1])vise(maman,q,X-.22,.84,.22+q*-.20);for(const q of[-1,1])bras(moi30,q,-.1,.08,-.3)},
// 40. « Voilà, mon cœur. J'ai fini. »
(t,u)=>{sal();const d=e01(t,89.0,90.2);SO({pts:[[X+LP[0],LP[1],LP[2],2.8,0xffc070,5],[X+.2,1.7,1.0,1.7*(1-.6*d),0xffd9a0,5]]});NF(t);C([X-.06,1.42,4.4,X-.10,1.08,.2],[X-.10,1.42,4.0,X-.10,1.12,.2],cl(u*1.6),45);pose(moi30,X-.56,.22,1.15,'emu');em(moi30,'emu',{lx:.3,wet:1,tear:1,mouth:d>.3?'vague':'sourire'});for(const q of[-1,1])bras(moi30,q,-.08,.08,-.2);pose(maman,X+.36,.22,-1.05,'emu');maman.parle=t>87.15&&t<88.95&&!(t>88.05&&t<88.4);em(maman,'joie',{happy:0,lx:-.3,wet:1,tear:.6*e01(t,88,89),mouth:maman.parle?'ouvert':'sourire'});tete(maman,0,.0);maman.D.u.value=d*1.02;aura(maman,.42*(1-d));lueurs(t,X+.36,.25,e01(t,88.6,89.1),1.9,0xffd890,.35);for(const q of[-1,1])bras(maman,q,-.1,.08,-.3)},
// 41. le lendemain soir, le fauteuil était vide
(t,u)=>{sal();SO();NF(t);C([X+.35,1.30,3.7,X+.40,.80,-.4],[X-.05,1.36,5.5,X+.02,.95,-.3],u,46);pose(moi30,X-.72,.0,1.05,'triste');em(moi30,'triste',{lx:.5,ly:.3,wet:1,mouth:'plat'});tete(moi30,.1,.10);for(const q of[-1,1])bras(moi30,q,-.05,.06,-.2)},
// 42. j'ai pris l'écharpe dans mes mains
(t,u)=>{sal();SO();NF(t);C([X-.10,1.38,3.9,X-.18,1.0,-.1],[X-.15,1.38,3.7,X-.18,1.0,-.1],u,44);pose(moi30,X-.25,-.15,.10,'triste');em(moi30,'triste',{ly:.6,wet:1,mouth:'plat'});tete(moi30,0,.22);tenue(moi30,lerp(.80,.92,e01(t,92.76,93.5)))},
// 43. un petit fil qui dépassait
(t,u)=>{sal();SO({pts:[[X-.2,1.5,1.2,2.2,0xffd9a0,4]]});C([X-.22,1.16,1.55,X-.30,.70,.1],[X-.28,1.02,1.18,X-.33,.62,.1],u,38);bout(t)},
// 44. il y en avait un tous les soirs
(t,u)=>{sal();NT();NF(t);C([X+.10,1.15,3.3,X-.28,.52,.1],[X+.02,1.15,3.1,X-.28,.52,.1],u,42);AIGs();defait(moi9,X-.45,-.35,.25,t*.5,.10,.36,'neutre');const a=loc(moi9,.46,-.05,.35),b=loc(moi9,.52,.16,.42);TAS.visible=false;LAI.visible=false;FB.trace([a,loc(moi9,.50,.03,.43),loc(moi9,.52,.10,.37),b]);va(moi9,1,b);em(moi9,'neutre',{ly:.5,mouth:'plat'})},
// 45. je croyais qu'elle avait oublié
(t,u)=>{sal();SO();NF(t);C([X-.10,1.38,3.3,X-.20,1.08,-.1],[X-.14,1.38,2.75,X-.21,1.12,-.1],u,42);pose(moi30,X-.25,-.15,.10,'emu');const s=e01(t,100.2,100.9);tete(moi30,.18*s,.22-.18*s);em(moi30,s>.5?'surpris':'triste',{ly:.6*(1-s),lx:.4*s,wet:1,mouth:s>.5?'o':'plat',open:.12,tear:.8*e01(t,100.6,101.7)});tenue(moi30,.92);const h=loc(moi30,.47,-.22,.42);FB.trace([[h[0],.43,h[2]],[h[0]-.03,.37,h[2]+.02],[h[0]+.02,.32,h[2]+.02],[h[0]-.01,.26,h[2]+.02]])},
// 46. elle le laissait exprès
(t,u)=>{sal();SO();NF(t);C([X-.10,1.36,4.6,X+.02,1.0,-.4],[X-.05,1.36,4.4,X+.02,1.0,-.4],u,45);tric(t,.95,.1);aura(maman,.4);SCN.sejour.P.rotation.y=-1.45;pose(moi9,X-1.05,-1.20,.55,'inquiet');em(moi9,'inquiet',{lx:-.6,mouth:'plat'});tete(moi9,-.2);tete(maman,-.62,.02);em(maman,'doux',{lx:-.6,mouth:'sourire',wet:.8,dis:.3});const a=loc(maman,.52,-.06,.66);FB.trace([a,loc(maman,.62,-.12,.58),loc(maman,.60,-.18,.48),loc(maman,.64,-.15,.38)])},
// 47. pour que je puisse tout défaire
(t,u)=>{sal();NT({pts:[[X+LP[0],LP[1],LP[2],1.9,0xffb868,4.5],[X+.5,1.6,.2,1.6,0xffd890,4],[X-.5,1.7,1.4,1.0,0xaabcf0,4]]});NF(t);C([X-.15,1.36,5.0,X+.05,.90,-.2],[X+.05,1.36,4.8,X+.05,.90,-.2],u,46);defait(moi9,X-.52,-.15,.10,t,.15+.6*u,.36,'neutre');em(moi9,'neutre',{ly:.5,mouth:'plat'});assis(maman,MX,MZ,CR,'emu',.29);maman.D.u.value=.10;aura(maman,.5,3);lueurs(t,MX,MZ,.6,1.8);em(maman,'joie',{happy:0,lx:-.5,ly:.4,wet:1,tear:.7});tete(maman,-.55,.14);mains(maman,.40,.66,.09)},
// 48. fin : l'écharpe contre lui, le fauteuil vide
(t,u)=>{sal();SO({noir:e01(t,107.2,108)});S.userData.n=e01(t,107.2,108);NF(t);C([X+.02,1.38,4.0,X+.05,1.0,-.2],[X+.05,1.40,5.4,X+.05,.98,-.2],u,46);pose(moi30,X-.55,-.05,.45,'emu');const s=e01(t,105.0,105.8);tenue(moi30,lerp(.90,.98,s),1,.10,.38);moi30.clin=0;tete(moi30,.12,.10);em(moi30,'emu',{lx:.4,wet:1,tear:1,mouth:'sourire'});lueurs(t,MX,MZ,.35*e01(t,105.4,106.2),1.7,0xffd890,.4)}];
// ---------- scènes partagées ----------
function peint(t){lieu('rue');lum({...NUI,cible:[0,0,-1],pts:[[-2.2,2.8,-1.2,8],[2.25,2.8,-5.8,8],[.3,1.7,1.4,2.4,0xffd890,5]]});met(PAL,0,0,-.75);const p=t<5.84?t/5.84:1;PAL.r.forEach((r,i)=>{const k=i<6?1:cl(p*3-(i-6));r.visible=k>.01;r.scale.y=Math.max(k,.01)});const i=Math.min(2,Math.floor(p*3)),k=cl(p*3-i),d=e01(t,6.7,7.75),x=-1.12+(6+i)*.28,f=e01(t,5.84,6.2);met(SEAU,.35,0,.05);const y=lerp(1.45,.50,k)+.12*Math.sin(t*7)*(1-f);pose(peintre,Math.min(1.02,x+.52),-.05,lerp(-1.55,-.25,f),'doux');peintre.D.u.value=Math.max(.04,d*1.02);aura(peintre,.45*(1-d),3);lueurs(t,1.0,0,t<6.5?.35:1-e01(t,7.6,7.92),1.8);if(f<.6){vise(peintre,1,x+.06,cl(y,.55,1.42),-.52);met(ROU,x,y,-.665,0,0,0);if(y<.5)ROU.position.y=.5}else met(ROU,.62,.10,.25,.4,PI/2,0);bras(peintre,-1,-.1,.1,-.3);if(f>=.6)bras(peintre,1,-.1,.1,-.3);tete(peintre,-.1*(1-f),0);em(peintre,f>.5?'joie':'neutre',{ly:.1,mouth:f>.5?'rire':'sourire',open:.4})}
function nota(t,m=0){lieu('notaire');IN(NX,{hem:1.75,cle:.8,fog:[0x2c3a5a,12,44],pts:[[NX,2.0,.5,2.6,0xffd9a0,5]]});assis(notaire,NX-.69,-.62,.35,'neutre',.29);notaire.D.u.value=.04;aura(notaire,.42);lueurs(t,NX-.69,-.6,.4,1.7);mains(notaire,.38,.66,.16);tete(notaire,.35);met(GRA,NX+1.06,.70,-1.42,-.35);pose(fils,NX+.42,-.62,-.55,'inquiet');if(m){const b=Math.abs(Math.sin(t*2*PI*1.05));GRA.scale.set(1+.05*b,1-.04*b,1);NOT.forEach((n,i)=>{const q=((t*.7+i*.2)%1);met(n,NX+.95-1.0*q*(i%2?1:.3)+.1*Math.sin(t*3+i),1.35+.95*q,-1.15+.3*(i%3),0,0,.3*Math.sin(t*4+i),q<.1?q*10:q>.8?(1-q)*5:1)})}}
function tapisE(c){assis(c,X-.52,.02,.55,'joie',0);mains(c,.34,.34,.10);vers(c,X+.55,-.4,.75,-.10)}
// tricot laissé sur le fauteuil vide
function laisse(L,o=0){const c={g:{position:V(MX,0,MZ),rotation:{y:CR}}};const a=loc(c,.20,0,.42);met(AIG,a[0],.40,a[2],CR,-1.1,0);AIG.n[0].rotation.z=.9;AIG.n[1].rotation.z=-.9;ECH.trace([loc(c,.22,0,.40),loc(c,.46,0,.38),loc(c,.56,0,.24),loc(c,.62,0,.07),loc(c,.88,-.05,.035),loc(c,1.6,-.35,.035)],L,fr(c,.6));const b=loc(c,.48,.62,.10);met(PEL,b[0],b[1],b[2])}
function AIGs(){const c={g:{position:V(MX,0,MZ),rotation:{y:CR}}},a=loc(c,.10,0,.36);met(AIG,a[0],.36,a[2],CR+.6,-1.45,0);AIG.n[0].rotation.z=.5;AIG.n[1].rotation.z=-.4}
function tasM(w){for(const q of[-1,1])va(maman,q,loc(maman,.40,q*.15,lerp(.66,.84,w)));const a=loc(maman,.44,0,lerp(.66,.82,w));met(TAS,a[0],a[1],a[2],.3,0,0,.95);AIGs()}
function bout(t){const x=X-.33;ECH.trace([[x,.60,.10],[x,.75,.09],[x,.95,.06],[x,1.6,.02]],1,V(0,0,1));const w=.012*Math.sin(t*2.2);FB.trace([[x+.05,.60,.125],[x+.07,.545,.135],[x+.035+w,.49,.13],[x+.075+w,.44,.135],[x+.05+w*2,.385,.13]])}
// MINIATURE
function MINI(t){sal();SO({hem:1.7,exp:1.12,vig:.45,pts:[[X+LP[0],LP[1],LP[2],3.0,0xffc070,5],[X-.8,1.7,1.5,2.0,0xffd9b0,5]]});NF(t);
 C([X+.06,1.0,3.35,X+.06,1.28,0],[X+.06,1.0,3.35,X+.06,1.28,0],0,46);tric(t,.95);maman.clin=0;em(maman,'emu',{lx:-.5,ly:.2,wet:1,mouth:'sourire'});tete(maman,-.42,.06,-.04);maman.D.u.value=.06;aura(maman,.7,3.2);lueurs(t,MX,MZ,1,1.9,0xffd890,.45);
 pose(moi9,X-.42,.22,.35,'emu');moi9.clin=0;em(moi9,'emu',{lx:.6,ly:-.2,wet:1,tear:.9});tete(moi9,.25,-.05,.04);for(const q of[-1,1])bras(moi9,q,-.06,.08,-.2)}
// ---------- boucle ----------
window.SHT=[...T0,FINF];
function poser(t){let i=T0.length-1;while(i&&t<T0[i]-1e-4)i--;const a=T0[i],b=T0[i+1]??FINF;range();S.userData.n=0;for(const c of TOUS)c.g.visible=false;lueurs(t,0,0,0);pluie(0,null);if(t>900){MINI(t);for(const c of TOUS)if(c.g.visible)vit(c,3);return 0}PL[i](t,cl((t-a)/(b-a)),t-a);for(const c of TOUS)if(c.g.visible)vit(c,t);return i+1}
window.rendreImage=t=>{const i=poser(t);peindre(t);return i};
window.verif=(a,b,p=.1)=>{window.VERIF=1;const D={};for(let t=a;t<b;t+=p){const n=poser(t);for(const [x,k,y,l,e] of collisions()){const q=[n,x,k,y,l].join(' '),o=D[q]=D[q]||{n:0,max:0,t:0};o.n++;if(e>o.max){o.max=e;o.t=+t.toFixed(2)}}}return Object.entries(D).sort((a,b)=>b[1].max-a[1].max).map(([k,v])=>k+' | '+v.max+' @'+v.t+' x'+v.n)};
window.pret=true;
