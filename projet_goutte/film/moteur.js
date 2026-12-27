// LE VOLEUR — film complet, calé sur voix/v.mp3
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,rb,lum,peindre,halo} from './base.js';
import {perso,pose,assis,bras,index,vise,marche,vit,TOUS,EM} from './persos.js';
import {collisions} from './collisions.js';
import {pluie,LIEU} from './decors.js';
import {range,met,lueurs,cadreur as C,lieu,SCN,V,objet,neige} from './kit.js';
import {K,DO,VI,moip,maman,mamanC,ombre,papa,papaM,chM,chO,cache,assiette,verreO,tableO,billet,souliers,flaqueO,coatO} from './lieux.js';
const AS=[assiette(0xf2ede0),assiette(0xe9b0a0),assiette(0x5a9ad0)],VE=[verreO(),verreO(),verreO()],TB=tableO(),B1=billet(),B2=billet(),SO=souliers(),FL=flaqueO(),CO=coatO();
// ---------- outils ----------
const tete=(c,y=0,x=0,z=0)=>c.cou.rotation.set(x,y,z),em=(c,e,o={})=>{c.em={...EM[e],...o}},e01=(t,a,b)=>sm(a,b,t);
const vers=(c,x,z,k=.8,inc=0)=>{const p=c.g.position;let a=Math.atan2(x-p.x,z-p.z)-c.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));c.cou.rotation.set(inc,cl(a*k,-1,1),0)};
const dit=(c,t,...L)=>{c.parle=L.some(([a,b])=>t>a&&t<b);if(c.parle)c.em.mouth='ouvert'};
const Q=new THREE.Quaternion(),E3=(x,y,z)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z));
const D=K-1.5,TX=K+.75,TZ=-.55,YT=.645;
const mains=(c,X,z=-.90,w=.17,y=.725)=>{for(const q of[-1,1])vise(c,q,X+q*w,y,z)};
const ventre=(c,k=.5,e=.055)=>{c.g.updateMatrixWorld(true);for(const q of[-1,1]){const m=c.corps.localToWorld(V(q*e,c.tl*k,c.zf(c.tl*k)+.06));vise(c,q,m.x,m.y,m.z,1.3)}};
const MP=(c,a,dx=0,dy=-.09,dz=.02)=>{c.g.updateMatrixWorld(true);return c.main[a].localToWorld(V(dx,dy,dz))};
// billet tenu, face à la caméra
const tenu=(o,c,a,rz=0,ry=0,h=.06)=>{const p=MP(c,a,0,-.06,.03);met(o,p.x,p.y+h,p.z+.02,ry,-.12,rz,1)};
const NOIRS=[ombre];
const peau=ombre.tete.children[0].material,visageOn=(c,on)=>{c.tete.children.forEach((m,i)=>{if(m.renderOrder===3||(i&&m!==chO&&m!==cache))m.visible=on});peau.color.set(on?0xf0cdb4:0x2a2638);cache.visible=!on;chO.position.y=on?0:-ombre.Rr*.30};
// ---------- lumières ----------
const NUI=(o={})=>lum({hem:1.38,hc:0xa8bcf2,hs:0x4a4664,cle:1.0,cc:0xbcccf6,dir:[1.0,1.5,3],cible:[K,0,0],fog:[0x24345c,14,46],sat:1.08,vig:.5,bl:.42,exp:1.16,...o});
const LAMPE=(o={})=>lum({hem:1.95,hc:0xfff0e2,hs:0x80707e,cle:1.35,cc:0xffeedc,dir:[-.6,1.25,4],cible:[K,0,0],fog:[0x2c3a5a,14,50],sat:1.06,vig:.5,bl:.32,exp:1.0,pts:[[K,2.1,.5,1.6,0xffd9a0,5]],...o});
const JOUR=(X,o={})=>lum({hem:2.25,hc:0xeef5ff,hs:0xa08c80,cle:1.6,cc:0xfff2d8,dir:[-.8,1.6,3.8],cible:[X,0,.4],fog:[0xcfe2f2,20,70],sat:1.10,vig:.4,bl:.28,exp:.98,...o});
const DEH=(o={})=>lum({hem:1.5,hc:0xa8bcf0,hs:0x7c86a8,cle:1.25,cc:0xc6d4fa,dir:[-1.1,1.7,3.2],cible:[DO,0,1],fog:[0x24345c,12,44],sat:1.05,vig:.5,bl:.42,exp:1.08,pts:[[DO+1.95,2.6,1.4,3.4,0xffb468,6],[DO-.55,1.5,.5,2.4,0xffb060,3.4]],...o});
const NEI=(t,o={})=>neige(t,{x:K-1.5,z:-4.6,w:5,d:4.2,h:3.6,...o}),NEID=(t,o={})=>neige(t,{x:DO,z:1.6,w:8,d:6,h:5,...o});
const mais=(m='nuit',p=0)=>{lieu('mais');const g=SCN.mais;g.jour(m==='jour');g.hal.visible=m==='lampe';g.hal.material.opacity=.3;g.P.rotation.y=p;g.fente.material.opacity=0;met(TB,TX,0,TZ);if(m!=='nuit'){met(HO,K-.42,2.12,-1.955);HO.h.rotation.z=-(m==='jour'?8:7)*PI/6}};
const HO=objet(g=>{A(cyl(.172,.172,.03,30),0xe9e2cf,0,0,.01,g,.006,[PI/2,0,0]);bx(.013,.12,.008,0x150d16,0,.05,.032,g,0);g.h=G(0,0,.032,g);bx(.016,.08,.008,0x150d16,0,.034,0,g.h,0)});
const seuil=(t,ouv=0)=>{lieu('seuil');SCN.seuil.H.P.rotation.y=ouv;SCN.seuil.fente.material.opacity=ouv?0:.55;NEID(t)};
const pas2=(c,t,v,a)=>marche(c,t,v,a);
// table mise pour trois
const dress=(n=[40,40,0])=>{[[.30,0],[1.20,1],[2.05,2]].forEach(([x,i])=>{if(n[i]<0)return;met(AS[i],K+Math.min(x,1.50),YT,-.72,0,0,0,1);AS[i].sert(n[i])})};
const ch=(on,off)=>{chM.visible=on;chO.visible=true};
const OMB=(x,z,ry,t,v=0,a=.3)=>{pose(ombre,x,z,ry,'neutre');visageOn(ombre,false);if(v)marche(ombre,t,v,a);ombre.corps.rotation.x=.10;ombre.cou.rotation.x=.16};
const DUO=(t,o={})=>{pose(moip,D+.30,-.42,.75,'inquiet');pose(mamanC,D+1.12,-.62,-.75,'triste');vers(moip,D+1.12,-.62,.5,-.18);vers(mamanC,D+.30,-.42,.5,.14)};
const frisson=(c,t,k=1)=>{c.corps.rotation.z+=.016*k*Math.sin(t*46);c.cou.rotation.z+=.022*k*Math.sin(t*53+1)};
const froid=c=>{c.g.updateMatrixWorld(true);for(const q of[-1,1]){const m=c.corps.localToWorld(V(-q*.13,c.tl*(.56+q*.03),c.zf(c.tl*.56)+.075+q*.018));vise(c,q,m.x,m.y,m.z,1.25)}};
// ---------- plans ----------
const T0=[0,2.55,3.75,4.80,7.40,9.90,11.75,13.60,15.10,16.00,17.15,18.50,20.22,22.72,23.45,24.60,25.50,27.20,28.60,30.35,31.80,33.25,35.55,37.45,40.55,42.02,44.40,46.00,47.95,50.60,52.15,53.90,56.10,57.98,60.90,63.85,65.05,66.02,68.72,71.85,74.40,77.00],FINF=78.6;
const PL_=[
// 1. un voleur passe chez moi
(t,u)=>{mais();NUI({pts:[[D+.1,1.6,-1.2,1.2,0x9db8ff,4]]});SCN.mais.fente.material.opacity=.5;C([K-.62,1.36,3.7,K-.66,1.0,-.8],[K-.84,1.36,3.7,K-.90,1.0,-.8],u,45);const x=lerp(-.38,-1.02,cl(t/2.6));OMB(K+x,-.75,-1.15,t,1.35,.38);vise(ombre,1,K+x-.36,.78,-.55);const p=MP(ombre,1);met(B1,p.x-.03,p.y+.09,p.z+.05,.1,-.1,.18,1.15);met(B2,p.x-.0,p.y+.10,p.z+.035,.1,-.1,-.12,1.15)},
// 2. et il ne vole rien
(t,u)=>{mais();NUI({pts:[[D+.1,1.6,-1.2,1.2,0x9db8ff,4]]});SCN.mais.fente.material.opacity=.5;C([D+.50,1.20,2.5,D+.28,.86,-1.0],[D+.42,1.12,2.1,D+.20,.80,-1.0],u,43);const s=e01(t,2.6,3.5);OMB(D+.42,-1.10,-2.25,t);ombre.corps.rotation.x=.10+.42*s;const x=D+.06,y=lerp(.62,.34,s),z=-1.30;vise(ombre,-1,x,y+.06,z);met(B1,x-.02,y-.04,z+.05,.1,-.3,.12,1.15);met(B2,x+.03,y-.05,z+.04,.1,-.3,-.16,1.15)},
// 3. il laisse de l'argent
(t,u)=>{mais();NUI({hem:1.5,pts:[[D,1.0,-.9,1.6,0xffe0b0,3]]});SCN.mais.fente.material.opacity=.6;C([D+.05,.80,-.35,D,.05,-1.62],[D+.04,.70,-.55,D,.05,-1.62],u,42);const f=(o,x,z,a,t0)=>{const k=cl((t-t0)/.55),q=1-(1-k)**2;met(o,x+.05*Math.sin(k*7)*(1-k),lerp(.75,.042,k*k*(3-2*k)),z,a+.8*(1-q),-PI/2+.5*Math.sin(k*9)*(1-k),0,1.25)};f(B1,D-.13,-1.62,.18,3.70);f(B2,D+.14,-1.57,-.22,3.98)},
// 4. chaque matin, vingt euros
(t,u)=>{mais('jour');JOUR(K);C([D+.62,1.30,3.9,D+.30,.92,-.8],[D+.36,1.20,2.7,D+.10,.92,-.8],sm(.1,.9,u),44);const s=e01(t,5.5,5.95);pose(moip,D+.05,-.98,.12,'surpris');moip.corps.rotation.x=.32*(1-s);if(s<.5){met(B1,D-.24,.045,-.70,.2,-PI/2);met(B2,D+.24,.045,-.62,-.3,-PI/2);bras(moip,1,-.5,.1);bras(moip,-1,-.5,.1);tete(moip,0,.35);em(moip,'surpris',{ly:.7})}else{vise(moip,-1,D-.24,.78,-.58);vise(moip,1,D+.32,.78,-.58);tenu(B1,moip,-1,.12);tenu(B2,moip,1,-.12);em(moip,'joie',{open:.8});tete(moip,.08,-.04)}},
// 5. je l'ai dit à ma mère
(t,u)=>{mais('jour');JOUR(K);C([K-.32,1.40,4.6,K-.32,.98,-.4],[K-.30,1.40,4.2,K-.30,1.0,-.4],u,44);pose(moip,K-.76,-.05,.60,'joie');pose(maman,K+.16,-.12,-.42,'doux');vers(moip,K+.16,-.1,.5,-.16);vers(maman,K-.76,0,.5,.12);vise(moip,1,K-.44,.58,.30);tenu(B1,moip,1,-.1);vise(moip,-1,K-.84,.54,.36);tenu(B2,moip,-1,.1);dit(moip,t,[7.5,8.2]);em(moip,'joie',{open:.6,lx:.3});if(moip.parle)moip.em.mouth='rire';const s=e01(t,8.55,9.3);maman.blanc(s);em(maman,s>.35?'peur':'doux',{lx:-.35,ly:.35,mouth:s>.35?'o':'sourire',open:.15});ventre(maman)},
// 6. ne cherche pas à savoir qui c'est
(t,u)=>{mais('jour');JOUR(K);C([K+.10,1.36,3.1,K+.12,1.14,-.1],[K+.12,1.34,2.6,K+.14,1.16,-.1],u,40);pose(maman,K+.16,-.12,-.16,'peur');maman.blanc(1);em(maman,'peur',{lx:-.3,ly:.2,mouth:'vague'});tete(maman,-.06,.06);dit(maman,t,[10.0,10.6],[10.65,11.4]);ventre(maman)},
// 7. alors j'ai cherché
(t,u)=>{mais();NUI();C([K+.22,1.34,4.5,K+.18,.92,-.3],[K+.35,1.30,3.6,K+.36,.90,-.3],u,44);const x=lerp(-.20,.62,sm(0,1,u));pose(moip,K+x,.28,.95,'inquiet');marche(moip,t,1.35,.34);em(moip,'inquiet',{lx:.5,mouth:'plat'});tete(moip,-.45,.05)},
// 8. caché sous la table
(t,u)=>{mais();TB.scale.y=1.32;NUI({hem:1.35});C([TX-.02,.80,3.0,TX,.60,-.4],[TX,.70,2.3,TX,.54,-.4],u,43);CACHE(t);em(moip,'inquiet',{lx:-.35*Math.sin(t*2.4),mouth:'plat',eye:1.1})},
// 9. trois heures
(t,u)=>{mais();TB.visible=false;NUI({hem:1.3});C([K-.42,2.08,-.55,K-.42,2.08,-2],[K-.42,2.10,-.85,K-.42,2.10,-2],u,40)},
// 10. une ombre est passée
(t,u)=>{mais();TB.scale.y=1.32;NUI({pts:[[D+.1,1.5,-1.0,1.5,0x9db8ff,4]]});C([K+.10,1.12,4.5,K+.0,.86,-.6],[K-.02,1.10,4.2,K-.12,.86,-.6],u,46);CACHE(t);em(moip,'peur',{lx:-.6,mouth:'o',open:.1});const x=lerp(-.30,-.88,u);OMB(K+x,-1.0,-1.35,t,1.5,.38)},
// 11. et j'ai reconnu son manteau
(t,u)=>{mais();TB.visible=false;NUI({hem:1.45,pts:[[D+.6,1.3,.8,2.2,0xffd9b0,3.2]]});C([D+.62,1.05,2.8,D+.40,.92,-1.0],[D+.50,.98,1.8,D+.40,.82,-1.0],sm(.1,.9,u),42);OMB(D+.38,-1.0,2.65,t);ombre.corps.rotation.y=.12*Math.sin(t*1.4)},
// 12. celui de mon père
(t,u)=>{lieu('avant');JOUR(VI,{teinte:[1.08,1.0,.88],bl:.5,vig:.62,sat:.98});C([VI+.0,1.42,5.5,VI+.0,1.06,1.4],[VI+.0,1.40,5.0,VI+.0,1.08,1.4],u,44);pose(ombre,VI+.30,1.45,-.30,'joie');visageOn(ombre,true);pose(moip,VI-.42,1.55,.45,'joie');vers(ombre,VI-.42,1.55,.5,.12);vers(moip,VI+.3,1.45,.45,-.16);em(ombre,'joie',{open:.6});em(moip,'joie',{open:.9});vise(ombre,-1,VI-.07,.68,1.62);vise(moip,1,VI-.13,.66,1.66);bras(ombre,1,-.2,.35,-.6)},
// 13. disparu depuis six mois : la chaise vide
(t,u)=>{mais('lampe');LAMPE();C([K+1.12,1.48,4.7,K+1.12,.94,-.8],[K+1.24,1.46,4.2,K+1.22,.92,-.8],sm(.1,.95,u),45);dress([38,38,-1]);assis(moip,K+.30,-1.32,.12,'triste',.32);assis(maman,K+1.20,-1.34,.05,'triste');const X=K+1.72;met(AS[2],X-.02,YT,-.62);AS[2].sert(0);for(const [c,x] of[[moip,K+.30],[maman,K+1.20]]){mains(c,x,-.92,.2);vers(c,K+2.3,-.9,.55,.08);em(c,'triste',{lx:.45,ly:.25,wet:.7})}},
// 14. j'ai couru
(t,u)=>{mais();TB.scale.y=1.32;NUI({hem:1.3});C([K-.45,1.18,4.2,K-.55,.90,-.6],[K-.70,1.18,3.9,K-.90,.92,-.6],u,46);const x=lerp(.02,-.72,u);pose(moip,K+x,lerp(.10,-.42,u),-1.35,'inquiet');marche(moip,t,2.7,.75);moip.corps.rotation.x=.22;em(moip,'surpris',{lx:-.4});OMB(D+.10,-1.05,2.8,t)},
// 15. j'ai attrapé la manche
(t,u)=>{mais();TB.visible=false;NUI({hem:1.4,pts:[[D+.6,1.3,.8,1.8,0xffd9b0,3.2]]});C([D+.50,1.26,3.4,D+.46,.96,-.9],[D+.48,1.24,3.0,D+.46,.96,-.9],u,43);ATTR(t,0)},
// 16. il s'est retourné
(t,u)=>{mais();TB.visible=false;NUI({hem:1.25,pts:[[D+.6,1.3,.8,1.2,0xffd9b0,3.2]]});C([D+.48,1.26,3.0,D+.46,.98,-.9],[D+.44,1.26,2.8,D+.42,1.0,-.9],u,43);ATTR(t,e01(t,24.65,25.5))},
// 17. et c'était pas mon père
(t,u)=>{mais();TB.visible=false;NUI({hem:1.45,pts:[[D+.6,1.4,.8,1.8,0xffd9b0,3.2]]});C([D+.78,1.08,2.1,D+.76,.88,-.6],[D+.77,1.06,1.55,D+.75,.90,-.6],u,41);pose(moip,D+.74,-.60,-.25,'surpris');tete(moip,-.14,-.22);const s=e01(t,25.6,26.1);em(moip,s>.5?'peur':'inquiet',{lx:-.3,ly:-.5,mouth:'o',open:.15+.35*s,wet:.8*s,eye:1.05+.1*s})},
// 18. c'était ma mère
(t,u)=>{mais();TB.visible=false;NUI({hem:lerp(1.0,1.55,e01(t,27.2,27.5)),pts:[[D+.5,1.5,.8,3.0*e01(t,27.2,27.6),0xffd9b0,3.6]]});C([D+.20,1.32,2.5,D+.20,1.14,-.9],[D+.20,1.32,1.95,D+.20,1.18,-.9],sm(0,.55,u),41);pose(mamanC,D+.20,-1.0,.08,'triste');chM.visible=true;em(mamanC,'triste',{lx:.25,ly:.35,wet:1,eye:1.04});tete(mamanC,.10,.04);ventre(mamanC)},
// 19. pourquoi t'as mis son manteau
(t,u)=>{mais();TB.visible=false;NUI({hem:1.5,pts:[[D+.7,1.7,.6,2.4,0xffd9b0,4]]});C([D+.72,1.38,3.9,D+.72,.98,-.6],[D+.72,1.36,3.5,D+.72,1.0,-.6],u,44);DUO(t);chM.visible=true;em(moip,'inquiet',{lx:.35,ly:-.4,wet:.7});dit(moip,t,[28.6,28.95],[29.15,30.1]);bras(moip,1,-1.0,.05,-.3);em(mamanC,'triste',{lx:-.3,ly:.4,wet:.7})},
// 20. elle a baissé les yeux
(t,u)=>{mais();TB.visible=false;NUI({hem:1.5,pts:[[D+.9,1.7,.6,2.4,0xffd9b0,4]]});C([D+1.02,1.36,2.6,D+1.08,1.12,-.6],[D+1.04,1.34,2.3,D+1.09,1.12,-.6],u,41);pose(mamanC,D+1.12,-.62,-.35,'triste');chM.visible=false;const s=e01(t,30.4,30.9);tete(mamanC,-.05,.24*s);em(mamanC,'triste',{ly:.7*s,lx:-.1,lid:.3*s,wet:1});dit(mamanC,t,[31.5,31.8]);ventre(mamanC)},
// 21. tu l'attends tous les soirs à la fenêtre
(t,u)=>{mais('lampe');LAMPE({teinte:[1.05,1.0,.92],bl:.42,vig:.62});TB.visible=false;C([K+1.35,1.42,2.5,K+1.0,1.12,-1.6],[K+1.28,1.40,2.1,K+1.0,1.14,-1.6],u,44);pose(moip,K+.75,-1.46,2.75,'triste',.30);em(moip,'triste',{lx:.3,wet:1});tete(moip,-.55,-.02);for(const q of[-1,1])vise(moip,q,K+.80-q*.13,.93,-1.82);met(TBR,K+.75,0,-1.46);NEI(t,{x:K+1,z:-4.4,n:1})},
// 22. je voulais que tu croies qu'il pense à toi
(t,u)=>{mais();TB.visible=false;NUI({hem:1.55,pts:[[D+.9,1.7,.6,2.6,0xffd9b0,4]]});C([D+1.04,1.34,2.3,D+1.09,1.15,-.6],[D+1.05,1.33,1.85,D+1.10,1.17,-.6],u,41);pose(mamanC,D+1.12,-.62,-.30,'emu');tete(mamanC,-.06,.08);em(mamanC,'triste',{ly:.25,lx:-.3,wet:1,tear:e01(t,33.6,35)});dit(mamanC,t,[33.48,34.27],[34.44,35.06]);ventre(mamanC)},
// 23. j'ai pleuré
(t,u)=>{mais();TB.visible=false;NUI({hem:1.5,pts:[[D+.6,1.6,.6,2.4,0xffd9b0,4]]});C([D+.74,1.36,3.5,D+.72,.98,-.6],[D+.74,1.34,3.1,D+.72,1.0,-.6],u,44);pose(mamanC,D+1.08,-.70,-.66,'emu');pose(moip,D+.36,-.42,.95,'triste');vers(mamanC,D+.36,-.42,.5,.22);em(mamanC,'emu',{lx:-.3,ly:.4,wet:1,tear:.5});tete(moip,.25,.02);em(moip,'triste',{eye:.05,tear:1,mouth:'moue'});vise(mamanC,-1,D+.60,.50,-.22);vise(moip,1,D+.70,.40,-.20)},
// 24. mais maman, vingt euros par nuit, on les a pas
(t,u)=>{mais();TB.visible=false;NUI({hem:1.5,pts:[[D+.5,1.5,.7,2.4,0xffd9b0,4]]});C([D+.42,1.12,2.7,D+.36,.86,-.4],[D+.40,1.10,2.2,D+.36,.88,-.4],u,42);pose(moip,D+.30,-.42,.38,'inquiet');tete(moip,.12,-.12);em(moip,'inquiet',{lx:.35,ly:-.4,wet:.9,tear:.35});dit(moip,t,[37.55,38.1],[38.45,39.2],[39.45,40.2]);vise(moip,-1,D+.10,.70,.02);tenu(B1,moip,-1,.12);vise(moip,1,D+.60,.70,.0);tenu(B2,moip,1,-.12)},
// 25. elle m'a regardé bizarrement
(t,u)=>{mais();TB.visible=false;NUI({hem:1.5,pts:[[D+.7,1.7,.6,2.4,0xffd9b0,4]]});C([D+.72,1.38,3.7,D+.72,.98,-.6],[D+.76,1.36,3.2,D+.78,1.02,-.6],u,44);DUO(t);em(moip,'inquiet',{lx:.35,ly:-.4,wet:.8});vise(moip,1,D+.55,.74,-.02);tenu(B2,moip,1,-.1);const s=e01(t,40.9,41.3);em(mamanC,'perplexe',{lx:-.35,ly:.4,mouth:'plat'});mamanC.cou.rotation.z=.16*s;ventre(mamanC)},
// 26. « Vingt ? Moi, j'en mets dix. »
(t,u)=>{mais();TB.visible=false;NUI({hem:1.55,pts:[[D+.9,1.7,.6,2.6,0xffd9b0,4]]});C([D+1.06,1.36,2.7,D+1.10,1.06,-.6],[D+1.08,1.34,2.1,D+1.11,1.10,-.6],sm(0,.9,u),42);pose(mamanC,D+1.12,-.62,-.20,'perplexe');tete(mamanC,-.10,.04);const s=e01(t,42.9,43.8);em(mamanC,s>.5?'peur':'perplexe',{lx:-.3,ly:.1,mouth:s>.5?'plat':'biais'});dit(mamanC,t,[42.1,42.45],[42.62,43.05],[43.12,43.9]);vise(mamanC,1,D+1.44,.86,-.18);tenu(B1,mamanC,1,-.06);bras(mamanC,-1,-.1,.15,-.3)},
// 27. et là, derrière la porte
(t,u)=>{mais();TB.visible=false;NUI({pts:[[D+.7,1.6,.6,1.5,0xffd9b0,4]]});C([D+.66,1.42,5.0,D+.66,1.02,-.8],[D+.62,1.40,4.6,D+.62,1.02,-.8],u,45);const s=e01(t,44.95,45.4);pose(moip,D+.62,-.30,lerp(.7,2.7,s),'peur');pose(mamanC,D+1.30,-.55,lerp(-.7,-2.0,s),'peur');vers(moip,D,-2,.35);vers(mamanC,D,-2,.35);SCN.mais.fente.material.opacity=.7},
// 28. on a entendu des pas
(t,u)=>{mais();TB.visible=false;NUI({hem:.95,pts:[[D,.5,-1.4,.9,0xbfd4ff,2.5]]});C([D+.02,.62,.75,D,.55,-2],[D+.01,.50,.25,D,.42,-2],u,44);const f=SCN.mais.fente;f.material.opacity=1.2;f.scale.set(1.5,.26,1);const x=D+lerp(.9,.02,sm(46.3,47.3,t));met(OMP,x-.13,.05,-1.90);met(OMP2,x+.13,.05,-1.90)},
// 29. un billet a glissé sous la porte
(t,u)=>{mais();TB.visible=false;NUI({hem:1.15,pts:[[D,.7,-1.2,1.5,0xcfdcff,2.6]]});C([D+.05,.50,-.10,D,.10,-1.75],[D+.03,.44,-.42,D,.07,-1.62],sm(.05,.9,u),42);const f=SCN.mais.fente;f.material.opacity=1.2;f.scale.set(1.5,.26,1);const k=e01(t,48.35,49.15);if(t<49.6){met(OMP,D-.20,.05,-1.90);met(OMP2,D+.24,.05,-1.90)}met(B1,D+.02,lerp(.012,.042,cl(k*3-1)),lerp(-2.12,-1.60,k),lerp(0,.22,k),-PI/2,0,1.25)},
// 30. maman a ouvert
(t,u)=>{const s=e01(t,50.95,51.7);mais('nuit',-1.75*s);TB.visible=false;NUI({pts:[[D+.6,1.6,.6,1.5,0xffd9b0,4],[D,1.4,-2.8,2.2*s,0xbcd0ff,4]]});C([D+.62,1.40,4.9,D+.58,1.02,-1.0],[D+.58,1.38,4.5,D+.56,1.04,-1.0],u,45);pose(mamanC,D+.72,-1.12,-2.35,'peur');vise(mamanC,-1,lerp(D+.42,D+.36,s),.95,lerp(-1.78,-1.30,s));pose(moip,D+1.22,-.62,-2.4,'peur');NEI(t);if(s>.3)PAPDEH(t)},
// 31. un homme, dans la neige
(t,u)=>{mais('nuit',-1.75);TB.visible=false;NUI({pts:[[D+.6,1.6,.6,1.3,0xffd9b0,4],[D+.3,1.5,-1.6,1.5,0xdde6ff,4]]});C([D+.18,1.30,3.1,D+.04,1.0,-2.4],[D+.10,1.28,2.3,D+.0,1.0,-2.4],u,44);PAPDEH(t);NEI(t)},
// 32. sans manteau, il tremblait
(t,u)=>{FACE(t);C([DO+4.35,1.34,4.6,DO+4.35,1.0,1.6],[DO+4.35,1.34,4.0,DO+4.35,1.02,1.6],u,43);froid(papa);frisson(papa,t,1.3);em(papa,'inquiet',{ly:.6,mouth:'vague'});tete(papa,0,.30);frisson(papa,t,1.2)},
// 33. c'était mon père
(t,u)=>{FACE(t);C([DO+4.35,1.40,4.1,DO+4.35,1.16,1.6],[DO+4.35,1.40,3.6,DO+4.35,1.20,1.6],u,41);froid(papa);const s=e01(t,56.15,56.75);tete(papa,0,.30*(1-s));frisson(papa,t,.8);em(papa,'triste',{ly:lerp(.6,.1,s),wet:1,tear:.6*e01(t,56.9,57.8)})},
// 34. j'ai perdu mon travail
(t,u)=>{FACE(t);C([DO+4.32,1.40,4.6,DO+4.35,1.08,1.6],[DO+4.32,1.40,4.1,DO+4.35,1.12,1.6],u,41);froid(papa);tete(papa,-.12,.06+.14*e01(t,59.4,60.2));frisson(papa,t,.8);em(papa,'triste',{ly:.2+.45*e01(t,59.4,60.2),lx:-.2,wet:1,tear:.7});dit(papa,t,[58.15,59.15],[59.5,60.7])},
// 35. il venait toutes les nuits
(t,u)=>{seuil(t);DEH();C([DO+.35,1.60,7.6,DO-.0,1.22,.6],[DO+.20,1.56,6.7,DO-.1,1.18,.6],u,45);const k=sm(60.9,61.9,t),b=e01(t,61.9,62.5);pose(papa,DO+lerp(.95,-.30,k),lerp(2.1,1.28,k),lerp(-1.9,-2.75,k),'triste');if(k<.98)marche(papa,t,1.4,.36);papa.corps.rotation.x=.12+.55*b;if(b>.02){vise(papa,-1,DO+.10,lerp(.7,.42,b),.86);met(B1,DO+.13,lerp(.74,.46,b),.88,0,-.2,.2,1.3)}},
// 36. maman n'a rien dit
(t,u)=>{mais('nuit',-1.75);TB.visible=false;NUI({hem:1.5,pts:[[D+.3,1.6,.6,2.6,0xffd9b0,4]]});C([D+.02,1.36,2.6,D+.0,1.14,-1.0],[D+.02,1.35,2.3,D+.0,1.15,-1.0],u,41);pose(mamanC,D+.02,-1.05,.05,'emu');em(mamanC,'triste',{wet:1,tear:.7,mouth:'plat',brow:.5});tete(mamanC,0,.02);NEI(t);vise(mamanC,1,D+.12,.76,-.70,1.3);vise(mamanC,-1,D-.08,.76,-.70,1.3)},
// 37. elle a enlevé le manteau
(t,u)=>{seuil(t,1.9);DEH();C([DO+.10,1.50,6.0,DO+.05,1.08,1.4],[DO+.10,1.48,5.5,DO+.10,1.08,1.4],u,44);COUPLE(t);const s=e01(t,65.1,65.95),x=DO+lerp(-.42,-.28,s);met(CO,x+.02,lerp(1.02,1.10,s),1.86,.35,0,0,.86);vise(maman,1,x+.20,lerp(.98,1.06,s),1.82);vise(maman,-1,x-.17,lerp(.98,1.06,s),1.86)},
// 38. elle l'a posé sur ses épaules
(t,u)=>{seuil(t,1.9);DEH();C([DO+.10,1.46,6.0,DO+.10,1.08,1.4],[DO+.30,1.46,6.5,DO+.30,1.08,1.4],sm(0,.95,u),44);pose(papaM,DO+.36,1.42,-.30,'emu');pose(maman,DO-.46,1.42,.42,'emu');vers(papaM,DO-.46,1.42,.45,.10);vers(maman,DO+.36,1.42,.45,-.06);vise(maman,1,DO+.14,.98,1.66);vise(maman,-1,DO-.30,.72,1.76,1.2);em(papaM,'emu',{eye:t>67.2?.05:1,lx:-.3,wet:1,tear:1,mouth:'moue'});em(maman,'emu',{lx:.3,wet:1,tear:.6});ventre(papaM);if(t>66.9){const k=e01(t,66.9,67.6);pose(moip,DO+lerp(1.55,1.02,k),1.62,-1.15,'emu');marche(moip,t,1.8*(k<1),.4*(k<.98));em(moip,'emu',{eye:.05,tear:.8});vise(moip,-1,DO+.70,.62,1.72);vise(moip,1,DO+.86,.56,1.84)}},
// 39. le lendemain matin, il n'y avait plus d'argent
(t,u)=>{mais('jour');JOUR(K);TB.visible=false;C([D+.85,1.42,4.9,D+.80,.96,-.8],[D+.55,1.38,3.9,D+.36,.90,-.8],u,45);const k=sm(68.7,70.2,t);pose(moip,D+lerp(1.65,.80,k),lerp(-.1,-.72,k),lerp(-1.5,-1.9,k),'inquiet');if(k<.98)marche(moip,t,1.5,.4);moip.corps.rotation.x=.12;vers(moip,D,-1.6,.5,.12);em(moip,t>70.9?'surpris':'inquiet',{lx:-.4,ly:.4,mouth:t>70.9?'o':'plat',open:.2});met(SO,D,.03,-1.62,.0)},
// 40. il y avait ses chaussures
(t,u)=>{mais('jour');JOUR(K,{pts:[[D+.3,.9,-.8,1.2,0xffe2b0,3]]});TB.visible=false;C([D+.10,.78,.05,D,.12,-1.62],[D+.05,.50,-.50,D,.12,-1.62],sm(0,.9,u),42);met(SO,D,.03,-1.62,.10);met(FL,D+.02,.033,-1.56)},
// 41. et toi, tu l'aurais laissé rentrer ?
(t,u)=>{FINAL(t);C([K+1.12,1.48,4.6,K+1.12,.96,-.8],[K+1.12,1.46,4.1,K+1.12,.98,-.8],u,45)},
// 42. le silence
(t,u)=>{FINAL(t);JOUR(K,{noir:sm(FINF-.7,FINF-.05,t)});C([K+1.12,1.46,4.1,K+1.12,.98,-.8],[K+1.02,1.56,5.9,K+1.02,1.02,-.8],u,45);em(moip,'joie',{open:.3})}];
// ---------- mises en scène partagées ----------
const TBR=objet(g=>{A(cyl(.19,.19,.05,22),0x8a5a34,0,.275,0,g,.009);for(let i=0;i<4;i++){const a=i*PI/2+.7;A(cyl(.02,.024,.27,8),0x6c4630,Math.cos(a)*.13,.135,Math.sin(a)*.13,g,.006)}});
const pied=()=>objet(g=>{const m=A(rb(.15,.05,.02,.008),new THREE.MeshBasicMaterial({color:0x0c1226}),0,0,0,g,0)}),OMP=pied(),OMP2=pied();
function CACHE(t){pose(moip,TX,-.86,0,'peur',-.05);moip.corps.rotation.x=1.36;moip.cou.rotation.set(-1.30,.18*Math.sin(t*1.3),0);for(const q of[-1,1]){moip.jambe[q].rotation.x=1.5;vise(moip,q,TX+q*.27,.05,-.46)}}
function ATTR(t,k){pose(moip,D+.80,-.62,-1.05,'inquiet');OMB(D+.12,-1.02,lerp(3.0,1.35,k),t);ombre.cou.rotation.set(.18,lerp(0,-.2,k),0);const y=.66,x=D+.40,z=-.80;vise(ombre,k<.5?-1:-1,x-.02,y,z-.06);vise(moip,1,x+.04,y,z+.04);vise(moip,-1,x+.06,y-.08,z+.12);vers(moip,D+.12,-1.0,.5,-.18);em(moip,'inquiet',{lx:-.35,ly:-.5,mouth:'o',open:.2,wet:.7})}
function PAPDEH(t){pose(papa,D-.02,-2.95,.05,'triste',-.02);froid(papa);tete(papa,0,.26);frisson(papa,t,1.2);em(papa,'triste',{ly:.5,mouth:'vague'})}
function FACE(t){lieu('seuil');SCN.seuil.H.P.rotation.y=0;SCN.seuil.fente.material.opacity=.5;NEID(t,{x:DO+4.35});DEH({cible:[DO+4.35,0,1],pts:[[DO+4.0,1.7,3.4,2.4,0xffc080,4],[DO+6.2,2.6,1.4,3.0,0xffb468,6]]});pose(papa,DO+4.35,1.6,.02,'triste')}
function COUPLE(t){pose(papa,DO+.52,1.42,-.45,'emu');pose(maman,DO-.42,1.42,.55,'emu');vers(papa,DO-.42,1.42,.4,.14);vers(maman,DO+.52,1.42,.4,-.06);froid(papa);frisson(papa,t,.8);em(papa,'triste',{lx:-.35,wet:1,tear:.7});em(maman,'emu',{lx:.35,wet:1,tear:.6})}
function FINAL(t){mais('jour');JOUR(K);dress([34,34,-1]);met(AS[2],K+1.66,YT,-.72);AS[2].sert(34);AS[1].position.x=K+1.10;AS[0].position.x=K+.36;assis(moip,K+.30,-1.32,.06,'doux',.32);assis(maman,K+1.20,-1.34,.10,'doux');assis(papa,K+2.05,-1.34,-.22,'emu');papa.o.cernes=0;mains(moip,K+.32,-.93,.20);mains(maman,K+1.18,-.93,.18);mains(papa,K+1.80,-.93,.17);const s=e01(t,74.2,74.8);moip.cou.rotation.set(0,lerp(.6,.10,s),0);em(moip,'doux',{lx:.35*(1-s)});dit(moip,t,[74.5,74.75],[75.1,76.1]);vers(maman,K+2.05,-1.2,.45,.02);em(maman,'doux',{lx:.4,wet:.7});vers(papa,K+1.2,-1.2,.35,.12);em(papa,'emu',{lx:-.3,ly:.3,wet:1});met(CO,K-.42,1.60,-1.86,0,0,0,1);met(SO,D,.03,-1.62,.0)}
// MINIATURE : l'ombre au manteau rouge, vingt euros à la main ; l'enfant sous la table
function MINI(t){mais();TB.visible=false;NUI({hem:1.55,exp:1.2,pts:[[D+.6,1.5,1.0,3.0,0xffd9b0,4],[D+.1,1.5,-1.3,1.6,0x9db8ff,3]]});SCN.mais.fente.material.opacity=.6;C([D+.58,1.26,3.6,D+.58,1.28,-.6],[D+.58,1.26,3.6,D+.58,1.28,-.6],0,46);OMB(D+.98,-.80,.0,t);ombre.corps.rotation.x=0;ombre.cou.rotation.set(.10,-.1,0);vise(ombre,-1,D+.74,.70,-.24);const p=MP(ombre,-1);met(B1,p.x-.05,p.y+.12,p.z+.05,.0,-.05,.16,1.5);met(B2,p.x+.04,p.y+.13,p.z+.03,.0,-.05,-.16,1.5);pose(moip,D+.12,-.42,.30,'peur');moip.clin=0;em(moip,'peur',{lx:.6,ly:-.3,mouth:'o',open:.4});tete(moip,.2,-.08)}
// ---------- boucle ----------
// temps réel -> temps d'origine : la réplique « Je voulais que tu croies… » (voix de femme) dure 0,8 s de plus
const VT=t=>t<33.3||t>900?t:t<36.3?33.3+(t-33.3)*2.2/3:t-.8;
window.SHT=[...T0,FINF].map(t=>t<33.3?t:t<35.5?33.3+(t-33.3)*3/2.2:t+.8);
function poser(t){t=VT(t);let i=T0.length-1;while(i&&t<T0[i]-1e-4)i--;const a=T0[i],b=T0[i+1]??FINF;range();for(const c of TOUS)c.g.visible=false;chM.visible=false;chO.visible=true;visageOn(ombre,true);maman.blanc(0);papa.o.cernes=1;TB.scale.y=1;lueurs(t,0,0,0);pluie(0,null);if(t>900){MINI(t);for(const c of TOUS)if(c.g.visible)vit(c,3);return 0}PL_[i](t,cl((t-a)/(b-a)),t-a);for(const c of TOUS)if(c.g.visible)vit(c,t);return i+1}
window.rendreImage=t=>{const i=poser(t);peindre(t);return i};
window.verif=(a,b,p=.1)=>{window.VERIF=1;const D={};for(let t=a;t<b;t+=p){const n=poser(t);for(const [x,k,y,l,e] of collisions()){const q=[n,x,k,y,l].join(' '),o=D[q]=D[q]||{n:0,max:0,t:0};o.n++;if(e>o.max){o.max=e;o.t=+t.toFixed(2)}}}return Object.entries(D).sort((a,b)=>b[1].max-a[1].max).map(([k,v])=>k+' | '+v.max+' @'+v.t+' x'+v.n)};
window.pret=true;
