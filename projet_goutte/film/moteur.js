// LES CHEVEUX BLANCS — film complet, calé sur voix/v.mp3
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,rb,lum,peindre,halo} from './base.js';
import {perso,pose,assis,bras,index,vise,marche,vit,TOUS,EM} from './persos.js';
import {collisions} from './collisions.js';
import {pluie,LIEU} from './decors.js';
import {range,met,lueurs,cadreur as C,lieu,SCN,V,objet} from './kit.js';
import {K,CB,VI,EC,moip,moi,maman,vieille,menteur,copine,dame,maire,vendeur,e1,e2,e3,epi,epiM,der,chap,assiette,part,fourchette,verreO,ours,bourse,oignon,facture,couture} from './lieux.js';
const AS=assiette(0xf2ede0),AS2=assiette(0x5a9ad0),PT=part(),FO=fourchette(),VE=verreO(),VE2=verreO(),OU=ours(),BO=bourse(),OI=oignon(),FA=facture(),CO=couture();
const ETI=objet(g=>{g.a=halo(0,0,0,.9,0xfff2c0,0,g);g.b=halo(0,0,0,.25,0xffffff,0,g);for(const m of[g.a,g.b]){m.material.depthTest=false;m.renderOrder=9}});
// ---------- outils ----------
const tete=(c,y=0,x=0,z=0)=>c.cou.rotation.set(x,y,z),em=(c,e,o={})=>{c.em={...EM[e],...o}},e01=(t,a,b)=>sm(a,b,t);
const vers=(c,x,z,k=.8,inc=0)=>{const p=c.g.position;let a=Math.atan2(x-p.x,z-p.z)-c.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));c.cou.rotation.set(inc,cl(a*k,-1,1),0)};
const dit=(c,t,...L)=>{c.parle=L.some(([a,b])=>t>a&&t<b);if(c.parle)c.em.mouth='ouvert'};
const Q=new THREE.Quaternion(),E3=(x,y,z)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z));
const YT=.645,mains=(c,X,z=-.58,w=.17,y=.725)=>{for(const q of[-1,1])vise(c,q,X+q*w,y,z)};
const oriente=(o,a,b)=>{o.visible=true;o.position.copy(a).lerp(b,.42);o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize())};
function mange(c,k,px,pz,f=FO){c.g.updateMatrixWorld(true);const R=c.Rr,b=c.tete.localToWorld(V(.02,-R*.62,R*1.06)),h1=c.tete.localToWorld(V(.13,-R*.86,R*1.34)),h0=V(px+.17,YT+.17,pz-.06),h=h0.lerp(h1,k),pt=V(px+.03,YT+.05,pz).lerp(b,k);vise(c,1,h.x,h.y,h.z,1.4);oriente(f,h,pt);vise(c,-1,px-.24,YT+.06,pz-.08)}
// l'éclat quand un cheveu blanchit
const ting=(c,p,t,t0,s=1)=>{const u=t-t0;if(u<0||u>1.1)return;c.g.updateMatrixWorld(true);ETI.visible=true;ETI.position.copy(c.tete.localToWorld(p.clone()));const k=Math.sin(PI*Math.min(1,u/1.1))*Math.exp(-u*1.2);ETI.a.scale.setScalar((.4+.4*u)*s);ETI.a.material.opacity=.75*k;ETI.b.scale.setScalar(.24*s*(1-u*.5));ETI.b.material.opacity=1.6*k};
const PM=c=>V(c.Rr*1.0,c.Rr*.55,c.Rr*.62),PC=c=>V(-c.Rr*1.1,-c.Rr*.25,c.Rr*.5);
// maman : teinte des six parties de la chevelure, et la dernière mèche brune
const mam=(T,d=0)=>{maman.teint(...T);der.visible=true;der.k(d)},TB=[1,1,1,1,1,1];
// ---------- lumières ----------
const SOIR=(X,o={})=>{X===K&&SCN.cuis.jour(0);lum({hem:2.15,hc:0xfff4ea,hs:0x90787e,cle:1.4,cc:0xfff2e4,dir:[-.6,1.25,4],cible:[X,0,0],fog:[0x2c3a5a,14,50],sat:1.06,vig:.5,bl:.32,exp:1.0,pts:[[X,2.1,.5,1.8,0xffd9a0,5],[X+1.5,1.4,-.6,1.0,0xffb070,3]],...o})};
const NUIT=(X,o={})=>lum({hem:1.6,hc:0xb8c0e0,hs:0x5a5068,cle:1.05,cc:0xe8e0ec,dir:[-.5,1.25,4],cible:[X,0,0],fog:[0x2c3a5a,14,50],sat:1.02,vig:.58,bl:.38,exp:1.05,pts:[[X+.1,1.9,.4,2.4,0xffc890,4.2]],...o});
const JOUR=(X,o={})=>lum({hem:2.35,hc:0xeaf4ff,hs:0xb0a088,cle:2.0,cc:0xfff0cc,dir:[-1.2,2.4,3.6],cible:[X,0,.8],fog:[0xcfe6f6,24,80],sat:1.12,vig:.34,bl:.28,exp:.97,...o});
const SOUV=(X,o={})=>SOIR(X,{sat:.92,teinte:[1.07,1.0,.90],bl:.48,vig:.66,...o}); // souvenirs
const cuis=(j=0,p=0)=>{lieu('cuis');SCN.cuis.jour(j);SCN.cuis.P.rotation.y=p;SCN.cuis.hal.material.opacity=.3};
const ville=()=>{lieu('ville');JOUR(VI)},ecole=()=>{lieu('ecole');JOUR(EC)};
const main2=(a,b,q,x,y,z)=>{vise(a,q,x-.03*q,y,z,.6);vise(b,-q,x+.03*q,y,z,.6)};
const repas=(n1,n2)=>{met(AS,K-.42,YT,-.44,0,0,0,1.15);AS.sert(n1);met(AS2,K+.62,YT,-.44,0,0,0,1.15);AS2.sert(n2);met(VE,K-.10,YT,-.30);met(VE2,K+.94-.05,YT,-.25)};
// ---------- plans ----------
const T0=[0,2.25,5.50,8.15,10.70,13.20,17.45,20.90,22.00,24.55,26.80,29.00,31.72,34.30,36.80,40.05,42.05,44.90,47.45,50.00,52.62,55.22,58.05,61.15,64.25,66.45,68.75,72.25,74.55,76.95,79.70,81.80,85.15,88.30],FINF=91.6;
const DUO=(t)=>{pose(menteur,VI-.42,1.5,.28,'joie');pose(copine,VI+.42,1.5,-.35,'doux');epiM.visible=true;vers(menteur,VI+.42,1.5,.35);vers(copine,VI-.42,1.5,.45,-.05)};
const TABL=(t,o={})=>{cuis(0);SOIR(K,o);assis(moi,K-.42,-1.04,.12,'doux');assis(vieille,K+.62,-1.04,-.12,'doux');epi.visible=true;vers(moi,K+.62,-.9,.42);vers(vieille,K-.42,-.9,.42)};
const NUITE=(o={},p=-1.9)=>{cuis(0,p);NUIT(K,o);mam(TB,1)};
const PL_=[
// 1. à chaque mensonge
(t,u)=>{ville();C([VI+.0,1.36,5.35,VI+.0,1.12,1.5],[VI+.0,1.36,5.0,VI+.0,1.13,1.5],u,44);DUO(t);em(menteur,'joie',{open:.8});menteur.parle=t>.15&&t<1.9;em(copine,'doux',{lx:-.4});bras(menteur,-1,-.5,.35,-1.1+.25*Math.sin(t*7));epiM.k(0)},
// 2. un de tes cheveux devient blanc. Pour toujours
(t,u)=>{ville();C([VI-.20,1.46,4.3,VI-.26,1.28,1.5],[VI-.32,1.50,3.70,VI-.36,1.36,1.5],cl(u*1.6),40);DUO(t);copine.g.position.x=VI+.52;const s=e01(t,3.10,3.60);epiM.k(s);epiM.scale.setScalar(1+.18*Math.sin(PI*cl((t-3.05)/.6)));ting(menteur,epiM.bout,t,3.12);const r=e01(t,3.7,3.95);em(menteur,r>.5?'surpris':'joie',r>.5?{ly:-.8,lx:.1,mouth:'plat'}:{open:.5});if(r>.5)em(menteur,'inquiet',{ly:-.9,lx:.15,mouth:'vague'});em(copine,t>3.6?'blase':'doux',{lx:-.5,ly:-.4});tete(copine,-.55,-.08)},
// 3. les menteurs, ça se voit
(t,u)=>{ville();C([VI-4.0,1.42,7.5,VI-4.0,1.14,1.5],[VI-4.0,1.42,7.1,VI-4.0,1.14,1.5],u,45);const x=lerp(-.24,.20,u);pose(menteur,VI-4+x,2.1,.35,'inquiet');marche(menteur,t,1.5,.42);epiM.visible=true;epiM.k(1);em(menteur,'inquiet',{lx:.3,mouth:'vague'});menteur.g.updateMatrixWorld(true);{const h=menteur.tete.localToWorld(V(menteur.Rr*1.16,menteur.Rr*.70,menteur.Rr*.35));vise(menteur,1,h.x,h.y,h.z,-1)}pose(dame,VI-4.95,1.35,.7,'perplexe');pose(copine,VI-3.05,1.30,-.7,'perplexe');for(const c of[dame,copine]){vers(c,VI-4+x,2.1,.6);em(c,'perplexe',{lx:c===dame?.4:-.4,mouth:'biais'})}},
// 4. le maire porte un chapeau, même en été
(t,u)=>{ville();C([VI+.08,1.42,6.0,VI+.08,1.24,1.5],[VI+.08,1.40,5.6,VI+.08,1.26,1.5],u,44);pose(maire,VI+.0,1.5,.10,'doux');maire.mouille=.7;const s=e01(t,9.35,9.75)*(1-e01(t,10.35,10.62));chap.position.set(maire.Rr*.55*s,maire.Rr*.95*s,.05*s);chap.rotation.set(0,0,-.42*s);maire.g.updateMatrixWorld(true);const h=chap.localToWorld(V(maire.Rr*1.55,maire.Rr*.55,maire.Rr*.25));vise(maire,1,h.x,h.y-.02,h.z,-1);em(maire,s>.3?'joie':'doux',s>.3?{open:.5}:{lx:.2});tete(maire,.05,.02+.06*s,.03);bras(maire,-1,-.05,.2,-.2)},
// 5. le vendeur de voitures s'est rasé la tête
(t,u)=>{ville();C([VI-11.40,1.46,8.7,VI-11.40,1.10,2.4],[VI-11.32,1.44,8.2,VI-11.32,1.12,2.4],u,45);pose(vendeur,VI-10.85,3.15,-.18,'joie');em(vendeur,'joie',{open:.6});vendeur.parle=t<12.4;bras(vendeur,-1,-.35,1.25,-.25);const s=e01(t,12.15,12.5);vendeur.g.updateMatrixWorld(true);const h=vendeur.tete.localToWorld(V(vendeur.Rr*.95,vendeur.Rr*1.02,vendeur.Rr*.15));if(s>.02)vise(vendeur,1,lerp(VI-10.45,h.x,s),lerp(.62,h.y,s),lerp(3.3,h.z,s),-1);else bras(vendeur,1,-.1,.2,-.3);ting(vendeur,V(-vendeur.Rr*.35,vendeur.Rr*.92,vendeur.Rr*.45),t,11.55,.8)},
// 6. et ma mère, à trente-quatre ans
(t,u)=>{cuis(1);JOUR(K,{hem:2.2,cle:1.35,dir:[-.6,1.3,4],exp:1.0,vig:.45,sat:1.08});C([K+.0,1.42,4.7,K+.0,1.08,.5],[K+.02,1.42,3.15,K+.02,1.20,.5],sm(.08,.92,u),43);pose(maman,K+.0,.62,.06,'doux');mam(TB,0);em(maman,'doux',{lx:.1,blush:1.1});tete(maman,-.10+.16*Math.sin((t-13.2)*.8),.02,.04);mainsJ(maman)},
// 7. « le fils de la menteuse »
(t,u)=>{ecole();C([EC+.12,1.38,7.1,EC+.12,1.0,.4],[EC+.12,1.36,6.8,EC+.12,1.0,.4],u,45);pose(moip,EC-.88,1.0,.25,'triste');pose(e1,EC+.10,.62,-.55,'joie');pose(e2,EC+.66,.95,-.75,'joie');pose(e3,EC+1.18,.55,-.75,'joie');for(const [c,a] of[[e1,-1],[e2,-1]]){const p=c.g.position;vise(c,a,p.x-.42,.60,p.z+.22);index(c,a,1)}[e1,e2,e3].forEach((c,i)=>{vers(c,EC-.88,1.0,.45);em(c,'joie',{open:.8});dit(c,t,[18.9+i*.12,20.4]);if(!c.parle&&t>20.4)em(c,'joie',{open:.9});c.corps.rotation.x=.04*Math.sin(t*11+i)});em(moip,'triste',{ly:.5,lx:-.2,wet:.8});tete(moip,-.25,.16)},
// 8. j'avais honte
(t,u)=>{ecole();C([EC-.86,1.06,3.25,EC-.86,.84,1.0],[EC-.86,1.04,2.95,EC-.86,.86,1.0],u,40);pose(moip,EC-.88,1.0,.12,'triste');em(moip,'triste',{ly:.7,wet:1,tear:.3*e01(t,21.2,21.9)});tete(moip,-.10,.18);const m=moip.corps;for(const q of[-1,1])bras(moip,q,-.25,.02,-.5)},
// 9. l'attendre au coin de la rue
(t,u)=>{ecole();C([EC-2.32,1.40,7.7,EC-2.32,1.04,.3],[EC-2.32,1.40,7.4,EC-2.32,1.04,.3],u,45);pose(maman,EC-3.02,.95,.45,'doux');mam(TB,0);vers(maman,EC-1.4,1.7,.45);em(maman,'doux',{lx:.35,wet:.7});const w=.22*Math.sin(t*8);maman.g.updateMatrixWorld(true);vise(maman,-1,EC-3.50+w*.35,1.22,1.12,-1);pose(moip,EC-1.66+.10*u,1.55,.85,'triste');marche(moip,t,1.0,.26);em(moip,'triste',{ly:.45,lx:.2,mouth:'moue'});tete(moip,.12,.14)},
// 10. un soir, j'ai craqué
(t,u)=>{cuis(0);SOIR(K);C([K-.06,1.42,5.3,K-.06,1.04,.4],[K-.06,1.42,4.95,K-.06,1.04,.4],u,45);pose(maman,K+.38,.68,-.45,'doux');mam(TB,0);pose(moip,K-.50,.78,.50,'triste');vers(maman,K-.5,.78,.45,.12);vers(moip,K+.38,.68,.5,-.12);em(moip,'inquiet',{mouth:'moue',lx:.3,ly:-.3,wet:.8});em(maman,'doux',{lx:-.3,ly:.3});for(const q of[-1,1])bras(moip,q,.05,.10,-.15)},
// 11. « Maman, tu mens à qui ? »
(t,u)=>{cuis(0);SOIR(K);C([K-.38,1.10,3.35,K-.40,.86,.8],[K-.40,1.08,3.0,K-.42,.87,.8],u,41);pose(moip,K-.50,.78,.35,'inquiet');tete(moip,.10,-.14);em(moip,'inquiet',{lx:.3,ly:-.35,wet:1,mouth:'moue',brow:.7});dit(moip,t,[26.9,27.3],[27.5,28.5])},
// 12. elle a souri : « À personne, mon cœur »
(t,u)=>{cuis(0);SOIR(K);C([K+.26,1.36,3.7,K+.30,1.12,.7],[K+.28,1.36,3.3,K+.31,1.15,.7],u,41);pose(maman,K+.38,.68,-.25,'doux');mam(TB,0);tete(maman,-.12,.10,.06);em(maman,'doux',{lx:-.25,ly:.25,wet:.8,blush:1.2});dit(maman,t,[30.8,31.25],[31.38,31.7]);if(!maman.parle)maman.em.mouth='sourire';mainsJ(maman)},
// 13. et devant moi
(t,u)=>{cuis(0);SOIR(K);C([K-.06,1.40,5.0,K-.06,1.05,.5],[K-.05,1.40,4.6,K-.05,1.06,.5],u,44);pose(maman,K+.38,.68,-.40,'doux');mam(TB,0);pose(moip,K-.50,.78,.50,'surpris');vers(maman,K-.5,.78,.4,.10);vers(moip,K+.38,.68,.5,-.16);em(maman,'doux',{lx:-.3,ly:.3,wet:.8});em(moip,t>33?'surpris':'inquiet',{lx:.35,ly:-.4,mouth:t>33?'o':'moue',open:.2})},
// 14. son dernier cheveu brun est devenu blanc
(t,u)=>{cuis(0);SOIR(K);C([K+.40,1.38,3.3,K+.42,1.20,.7],[K+.44,1.36,2.75,K+.46,1.22,.7],cl(u*1.3),40);pose(maman,K+.38,.68,-.05,'doux');const s=e01(t,35.55,36.2);mam(TB,s);ting(maman,PM(maman),t,35.65,1.1);tete(maman,-.10,.03,.03);em(maman,'doux',{lx:-.1,wet:1,mouth:'sourire'});if(t>36)em(maman,'emu',{lx:.3,ly:-.1,mouth:'plat'})},
// 15. cette nuit-là, je me suis levé
(t,u)=>{lieu('chamb');SCN.chamb.jour(0);SCN.chamb.hal.visible=false;SCN.chamb.P.rotation.y=-1.9;lum({hem:1.35,hc:0xa0b0e4,hs:0x4a4868,cle:.95,cc:0xc8d0f4,dir:[-.6,1.3,4],cible:[CB,0,0],fog:[0x2c3a5a,14,50],sat:1.0,vig:.58,bl:.4,exp:1.1,pts:[[CB+1.35,1.5,-1.5,4.2,0xffb860,4.0]]});C([CB+.05,1.42,4.9,CB+.05,1.0,-.6],[CB+.25,1.40,4.4,CB+.25,1.0,-.6],u,46);const k=e01(t,38.0,39.9),x=lerp(-.42,.95,k),z=lerp(-.15,-.55,k);pose(moip,CB+x,z,lerp(.5,1.6,e01(t,37.7,38.3)),'inquiet');if(k>.01&&k<.99)marche(moip,t,1.5,.4);em(moip,'inquiet',{lx:.5,mouth:'plat'});tete(moip,.3,0)},
// 16. elle était seule dans la cuisine
(t,u)=>{NUITE({});C([K-.10,1.46,5.6,K-.05,1.02,-.6],[K-.06,1.44,5.2,K-.02,1.02,-.6],u,46);dine(t);em(maman,'triste',{ly:.4,mouth:'plat'})},
// 17. elle mangeait ce que j'avais laissé
(t,u)=>{NUITE({});C([K+.35,1.42,3.2,K+.40,.98,-.6],[K+.42,1.36,2.5,K+.48,.94,-.6],u,43);dine(t)},
// 18. et là, j'ai tout compris
(t,u)=>{NUITE({pts:[[K-1.3,1.7,.2,2.6,0xffc890,4]]});maman.g.visible=false;C([K-1.42,1.10,1.75,K-1.48,.88,-1.2],[K-1.46,1.06,1.25,K-1.50,.89,-1.2],u,41);pose(moip,K-1.52,-1.25,.40,'emu');em(moip,'inquiet',{lx:.35,wet:1,mouth:t>46.2?'o':'plat',open:.1,tear:.6*e01(t,46.3,47.3),brow:.7});tete(moip,.10,.0)},
// 19. « Mange, moi j'ai pas faim »
(t,u)=>{cuis(0);SOUV(K);C([K+.10,1.42,4.3,K+.10,1.02,-.6],[K+.10,1.40,3.9,K+.10,1.03,-.6],u,45);assis(moip,K-.42,-.97,.15,'joie',.32);assis(maman,K+.62,-1.04,-.12,'doux');const s=e01(t,48.6,49.3);mam([0,0,0,0,0,s]);ting(maman,PC(maman),t,48.8);vers(maman,K-.42,-.9,.42);vers(moip,K+.62,-.9,.35);const p=e01(t,47.5,48.3);met(AS,K+lerp(.35,-.34,p),YT,-.42,0,0,0,1.15);AS.sert(60);vise(maman,-1,K+lerp(.60,.02,p),YT+.06,-.44);vise(maman,1,K+.80,.72,-.56);for(const q of[-1,1])vise(moip,q,K-.42+q*.26,.72,-.52);em(maman,'doux',{lx:-.35});dit(maman,t,[47.6,48.0],[48.2,49.0]);em(moip,'joie',{open:.6});met(VE,K+.86,YT,-.25)},
// 20. « Mais non, je suis pas fatiguée »
(t,u)=>{cuis(0,-1.9);SOUV(K,{hem:1.65,cle:1.0,pts:[[K+.6,1.8,.2,2.4,0xffd090,4]]});C([K-.22,1.44,5.1,K-.22,1.04,-.6],[K-.18,1.42,4.7,K-.18,1.05,-.6],u,45);assis(maman,K+.62,-1.04,-.10,'doux');const s=e01(t,51.4,52.1);mam([0,0,0,0,s,1]);ting(maman,V(maman.Rr*1.1,-maman.Rr*.25,maman.Rr*.5),t,51.6);met(CO,K+.60,YT,-.40);const c=.5+.5*Math.sin(t*5);vise(maman,1,K+.82,YT+.10+.12*c,-.44);vise(maman,-1,K+.44,YT+.10,-.46);em(maman,'blase',{lid:.38,mouth:'sourire',ly:.2,lx:-.2});dit(maman,t,[50.1,50.65],[50.85,51.8]);vers(maman,K-1.3,-.6,.35);if(!maman.o.cernes){maman.o.cernes=1;maman.F.k=''}pose(moip,K-1.18,-.75,.75,'inquiet');vers(moip,K+.6,-.9,.35);em(moip,'inquiet',{lx:.4,mouth:'plat'})},
// 21. « Prends-le, ça coûte rien »
(t,u)=>{ville();JOUR(VI,{sat:.98,teinte:[1.06,1.0,.92],bl:.42,vig:.6});C([VI+3.84,1.42,7.3,VI+3.84,1.24,1.4],[VI+3.84,1.38,6.1,VI+3.86,1.12,1.4],u,45);pose(maman,VI+4.18,1.55,-.55,'doux');const s=e01(t,53.8,54.5);mam([0,s,0,s,1,1]);ting(maman,V(maman.Rr*.35,maman.Rr*.95,maman.Rr*.6),t,54.0);pose(moip,VI+3.32,1.60,.60,'joie');vers(maman,VI+3.3,1.6,.45,.10);vers(moip,VI+4.18,1.5,.4,-.10);const p=e01(t,52.8,53.4),x=VI+lerp(3.88,3.70,p),z=1.92;met(OU,x,.56,z,-.05,0,0,.92);vise(maman,-1,x+.12,.62,z-.02);vise(moip,1,x-.07,.60,z+.02);vise(moip,-1,x-.17,.66,z+.03);met(BO,VI+4.56,.50,1.86,-.25,.35,0,1.05);vise(maman,1,VI+4.58,.44,1.82);em(maman,'doux',{lx:-.35});dit(maman,t,[52.8,53.2],[53.45,54.1]);em(moip,'joie',{open:.9})},
// 22. « Je pleure pas, c'est les oignons »
(t,u)=>{cuis(0);SOUV(K);if(maman.o.cernes){maman.o.cernes=0;maman.F.k=''}C([K+.50,1.50,3.4,K+.52,1.00,-.6],[K+.55,1.52,2.7,K+.58,.98,-.6],u,43);assis(maman,K+.62,-1.04,-.05,'emu');const s=e01(t,56.9,57.6);mam([s,1,s,1,1,1]);ting(maman,V(-maman.Rr*.4,maman.Rr*.95,maman.Rr*.55),t,57.0);met(OI,K+.40,YT,-.20,.1,0,0,1.0);met(FA,K+.80,YT+.004,-.18,-.12,0,0,1.0);vise(maman,1,K+.86,.72,-.50);maman.g.updateMatrixWorld(true);const h=maman.tete.localToWorld(V(-maman.Rr*.72,-maman.Rr*.30,maman.Rr*1.12)),w=t<56.3?1:1-e01(t,56.3,56.7);vise(maman,-1,lerp(K+.40,h.x,w),lerp(.73,h.y,w),lerp(-.52,h.z,w));em(maman,'emu',{wet:1,tear:.9,mouth:'sourire',lx:-.1});dit(maman,t,[55.4,56.1],[56.4,57.2]);tete(maman,-.06,.05)},
// 23. tous ses mensonges, c'était pour moi
(t,u)=>{NUITE({hem:1.8});C([K-.20,1.42,5.2,K-.20,1.02,-.4],[K-.12,1.40,4.7,K-.12,1.02,-.4],u,45);dine(t,1);const k=e01(t,58.1,59.7);pose(moip,K+lerp(-1.45,-.30,k),lerp(-.95,-.94,k)*0+lerp(-.80,.50,0)*0-.92+0,1.35,'emu');moip.g.position.set(K+lerp(-1.75,-.98,k),0,lerp(-1.1,-.55,k));if(k>.02&&k<.98)marche(moip,t,1.6,.35);vers(moip,K+.62,-.9,.3);em(moip,'emu',{lx:.4,wet:1,tear:.8,mouth:'moue'});vers(maman,K-.98,-.55,.42);em(maman,t>58.9?'surpris':'triste',{lx:-.35,wet:1,mouth:'plat'});if(t>60)em(maman,'emu',{lx:-.35,wet:1,tear:.4})},
// 24. le lendemain, je lui ai tenu la main
(t,u)=>{ecole();C([EC-.75,1.40,6.0,EC-.75,1.0,.6],[EC-.05,1.40,5.4,EC-.05,1.0,.6],u,45);const x=lerp(-1.35,-.32,u);paire(t,maman,moip,x,1);mam(TB,1);em(moip,'joie',{open:.4});em(maman,'emu',{lx:.3,wet:1,mouth:'sourire'})},
// 25. devant tout le monde
(t,u)=>{ecole();C([EC+.14,1.44,8.7,EC+.14,1.06,.5],[EC+.14,1.42,8.4,EC+.14,1.06,.5],u,46);mam(TB,1);paire(t,maman,moip,-.42,0);pose(e1,EC+1.00,.98,-.45,'surpris');pose(e2,EC+1.62,.62,-.50,'surpris');pose(e3,EC-1.38,.45,.55,'surpris');for(const c of[e1,e2,e3]){vers(c,EC-.3,1.2,.5,-.05);em(c,'surpris',{mouth:'o',open:.2,lx:c===e3?.4:-.4})}em(moip,'joie',{open:.5});em(maman,'emu',{wet:1,tear:.5,mouth:'sourire'})},
// 26. aujourd'hui, j'ai grandi (même endroit, même main)
(t,u)=>{ecole();C([EC+.12,1.40,5.5,EC-.05,1.05,.5],[EC+.05,1.40,5.0,EC-.05,1.10,.5],u,46);JOUR(EC,{cc:0xffe0b0,sat:1.08,pts:[]});paire(t,vieille,moi,-.42,0,.80);epi.visible=true;epi.k(0);em(moi,'doux',{lx:-.2,blush:1.1});em(vieille,'doux',{lx:.3,blush:1.1});vers(moi,EC-.42,1.2,.25);vers(vieille,EC+.4,1.2,.3)},
// 27. il restait une seule part
(t,u)=>{TABL(t);epi.k(0);C([K+.10,1.48,4.7,K+.10,1.0,-.6],[K+.10,1.52,3.5,K+.10,.92,-.6],sm(.1,1,u),45);met(PT,K+.10,YT,-.30,0,0,0,1.35);met(VE,K-.62,YT,-.16);met(VE2,K+.84,YT,-.16);mains(moi,K-.42,-.60,.16);mains(vieille,K+.62,-.60,.16);const s=t>70.6;em(moi,'doux',{lx:.35,ly:s?.6:0});em(vieille,'doux',{lx:-.35,ly:s?.6:0});if(s){moi.cou.rotation.x=.12;vieille.cou.rotation.x=.12}},
// 28. j'ai poussé l'assiette vers elle
(t,u)=>{TABL(t);epi.k(0);C([K+.10,1.62,3.5,K+.10,.90,-.6],[K+.14,1.58,3.2,K+.14,.92,-.6],u,45);const p=e01(t,72.45,73.6);pousse(p);em(moi,'doux',{lx:.35,ly:.5});em(vieille,'surpris',{lx:-.3,ly:.5,mouth:'plat',eye:1.04,pup:.85});mains(vieille,K+.66,-.66,.17);moi.cou.rotation.x=.08},
// 29. « Mange, maman. Moi, j'ai pas faim »
(t,u)=>{TABL(t);epi.k(0);C([K-.26,1.46,2.6,K-.34,1.16,-.9],[K-.30,1.44,2.2,K-.36,1.18,-.9],u,42);pousse(1);vieille.g.visible=false;em(moi,'doux',{lx:.35,wet:.5,blush:1.1});dit(moi,t,[74.7,75.25],[75.62,75.9],[76.1,76.8]);tete(moi,.28,.02,.03)},
// 30. elle a regardé mes cheveux
(t,u)=>{TABL(t);epi.k(e01(t,77.0,77.5));C([K+.44,1.42,2.7,K+.54,1.12,-.9],[K+.48,1.40,2.35,K+.56,1.15,-.9],u,42);pousse(1);moi.g.visible=false;mains(vieille,K+.66,-.66,.20);const s=e01(t,77.4,77.8);em(vieille,s>.5?'surpris':'doux',{lx:-.45,ly:-.35*s,mouth:s>.5?'o':'sourire',open:.1,wet:.6*s});vieille.cou.rotation.set(-.10*s,-.42,0)},
// 31. et elle s'est mise à pleurer
(t,u)=>{TABL(t);epi.k(1);C([K+.52,1.38,2.0,K+.60,1.16,-.9],[K+.55,1.36,1.65,K+.61,1.18,-.9],u,40);pousse(1);moi.g.visible=false;const s=e01(t,79.9,81.2);em(vieille,'emu',{lx:-.35,ly:-.2,wet:1,tear:s,mouth:t>80.8?'sourire':'moue',brow:.7});vieille.cou.rotation.set(-.04,-.25,0);const h=vieille.corps;mains(vieille,K+.66,-.66,.20)},
// 32. mon premier cheveu blanc
(t,u)=>{TABL(t);epi.k(1);C([K-.40,1.40,2.6,K-.40,1.16,-.9],[K-.38,1.60,1.35,K-.38,1.40,-.9],sm(.05,.8,u),42);pousse(1);vieille.g.visible=false;em(moi,'emu',{lx:.3,ly:t>83?-.6:0,wet:1,mouth:'sourire'});moi.cou.rotation.set(.02,.10,0);ting(moi,epi.bout,t,83.45,1.0)},
// 33. et toi, ta mère…
(t,u)=>{fin(t);C([K+.10,1.44,4.4,K+.10,1.05,-.6],[K+.10,1.42,3.9,K+.10,1.06,-.6],u,45);const s=e01(t,85.3,85.75);moi.cou.rotation.set(0,lerp(.4,-.10,s),0);em(moi,'doux',{lx:.35*(1-s),wet:.8});dit(moi,t,[85.35,85.7],[86.05,86.5],[86.9,88.1])},
// 34. le silence, une bouchée partagée
(t,u)=>{fin(t);C([K+.10,1.42,3.9,K+.10,1.06,-.6],[K+.10,1.60,6.0,K+.10,1.15,-.6],u,45);lum0(t);em(moi,'joie',{open:.3});vers(moi,K+.62,-.9,.42);em(vieille,'joie',{open:.4,tear:.5})}];
const lum0=t=>SOIR(K,{noir:sm(FINF-.8,FINF-.05,t)});
const mainsJ=c=>{c.g.updateMatrixWorld(true);for(const q of[-1,1]){const m=c.corps.localToWorld(V(q*.055,c.tl*.50,c.zf(c.tl*.5)+.06));vise(c,q,m.x,m.y,m.z,1.3)}};
function dine(t,arr=0){assis(maman,K+.62,-1.04,-.08,'triste');met(AS2,K+.62,YT,-.44,0,0,0,1.15);AS2.sert(16);met(VE2,K+.88,YT,-.26);const k=arr&&t>58.8?0:.5+.5*Math.sin((t-40)*2.6-1.4);mange(maman,k,K+.62,-.44);em(maman,'triste',{ly:.5*(1-k),mouth:k>.8?'o':'plat',open:.1,wet:.6});tete(maman,-.05,.14*(1-k))}
function paire(t,A1,B1,x,va,d=.66){const p=va?.55:.0;pose(A1,EC+x,1.25,p,'doux');pose(B1,EC+x+d,1.25+(va?.10:.12),p,'joie');if(va){marche(A1,t,1.15,.34);marche(B1,t+.4,1.35,.38)}const y=B1.o.kid?.60:.62;main2(A1,B1,1,EC+x+d*.52,y,1.42);if(!va){vers(A1,EC+x+d,1.3,.25,.04);vers(B1,EC+x,1.3,.2)}}
function pousse(p){met(PT,K+lerp(.10,.52,p),YT,lerp(-.30,-.34,p),0,0,0,1.35);met(VE,K-.62,YT,-.16);met(VE2,K+.88,YT,-.14);vise(moi,1,K+lerp(-.12,.27,p),YT+.06,lerp(-.36,-.38,p));vise(moi,-1,K-.58,.72,-.58)}
function fin(t){TABL(t);epi.k(1);pousse(1);PT.position.x=K+.12;vise(moi,1,K-.10,.70,-.42);vise(vieille,-1,K+.33,.70,-.42);vise(vieille,1,K+.80,.72,-.58);em(vieille,'emu',{lx:-.35,wet:1,tear:.6,mouth:'sourire'})}
// MINIATURE : maman, cheveux blancs sauf une mèche ; son fils la regarde
function MINI(t){cuis(0);SOIR(K,{hem:2.3,exp:1.1});C([K-.07,1.32,4.25,K-.07,1.36,.7],[K-.07,1.32,4.25,K-.07,1.36,.7],0,46);pose(maman,K+.32,.70,-.16,'emu');mam(TB,0);maman.clin=0;em(maman,'emu',{lx:-.2,wet:1,tear:1});tete(maman,-.05,.02,.03);pose(moip,K-.46,.85,.40,'surpris');moip.clin=0;em(moip,'surpris',{lx:.4,ly:-.5,mouth:'o',open:.3});tete(moip,.15,-.14);mainsJ(maman)}
// ---------- boucle ----------
window.SHT=[...T0,FINF];
function poser(t){let i=T0.length-1;while(i&&t<T0[i]-1e-4)i--;const a=T0[i],b=T0[i+1]??FINF;range();for(const c of TOUS)c.g.visible=false;for(const p of[epi,epiM,der])p.visible=false;chap.position.set(0,0,0);chap.rotation.set(0,0,0);if(maman.o.cernes&&i!==19){maman.o.cernes=0;maman.F.k=''}lueurs(t,0,0,0);pluie(0,null);if(t>900){MINI(t);for(const c of TOUS)if(c.g.visible)vit(c,3);return 0}PL_[i](t,cl((t-a)/(b-a)),t-a);for(const c of TOUS)if(c.g.visible)vit(c,t);return i+1}
window.rendreImage=t=>{const i=poser(t);peindre(t);return i};
window.verif=(a,b,p=.1)=>{window.VERIF=1;const D={};for(let t=a;t<b;t+=p){const n=poser(t);for(const [x,k,y,l,e] of collisions()){const q=[n,x,k,y,l].join(' '),o=D[q]=D[q]||{n:0,max:0,t:0};o.n++;if(e>o.max){o.max=e;o.t=+t.toFixed(2)}}}return Object.entries(D).sort((a,b)=>b[1].max-a[1].max).map(([k,v])=>k+' | '+v.max+' @'+v.t+' x'+v.n)};
window.pret=true;
