// LA PORTE CLAQUÉE — film complet, calé sur voix/v.mp3
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,rb,lum,peindre,halo,HALO} from './base.js';
import {perso,pose,assis,bras,index,vise,marche,vit,TOUS,EM} from './persos.js';
import {collisions} from './collisions.js';
import {pluie} from './decors.js';
import {range,met,lueurs,cadreur as C,lieu,SCN,V,objet,neige,fumee,telephone} from './kit.js';
import {K,DO,BO,BU,WX,moi,moiM,moi7,frere,maman,mamanF,boul,cliente,thermo,assiette,tableO,chaiseO,tabouret,sacO,painO,plaid,plantes,traces,objetL} from './lieux.js';
const AS=[assiette(0xf2ede0),assiette(0xe9b0a0),assiette(0x5a9ad0)],TB=tableO(),CH=[chaiseO(),chaiseO(),chaiseO()],TBR=tabouret(),SAC=sacO(),PAIN=painO(),PLD=plaid(),PLT=plantes(),TEL=telephone(),THM=thermo(),TRA=traces(46),TRB=traces(46);
// ---------- outils ----------
const tete=(c,y=0,x=0,z=0)=>c.cou.rotation.set(x,y,z),em=(c,e,o={})=>{c.em={...EM[e],...o}},e01=(t,a,b)=>sm(a,b,t);
const vers=(c,x,z,k=.8,inc=0)=>{const p=c.g.position;let a=Math.atan2(x-p.x,z-p.z)-c.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));c.cou.rotation.set(inc,cl(a*k,-1,1),0)};
const dit=(c,t,...L)=>{c.parle=L.some(([a,b])=>t>a&&t<b);if(c.parle)c.em.mouth='ouvert'};
const MP=(c,a,dx=0,dy=-.09,dz=.02)=>{c.g.updateMatrixWorld(true);return c.main[a].localToWorld(V(dx,dy,dz))};
const ventre=(c,k=.5,e=.055)=>{c.g.updateMatrixWorld(true);for(const q of[-1,1]){const m=c.corps.localToWorld(V(q*e,c.tl*k,c.zf(c.tl*k)+.06));vise(c,q,m.x,m.y,m.z,1.3)}};
const froid=c=>{c.g.updateMatrixWorld(true);for(const q of[-1,1]){const m=c.corps.localToWorld(V(-q*.13,c.tl*(.56+q*.03),c.zf(c.tl*.56)+.075+q*.018));vise(c,q,m.x,m.y,m.z,1.25)}};
const frisson=(c,t,k=1)=>{c.corps.rotation.z+=.014*k*Math.sin(t*46);c.cou.rotation.z+=.018*k*Math.sin(t*53+1)};
const genoux=c=>{c.g.updateMatrixWorld(true);for(const q of[-1,1]){const m=c.corps.localToWorld(V(q*.11,.13,c.zf(.1)+.16));vise(c,q,m.x,m.y,m.z,1.2)}};
const BU_=[0,1].map(()=>objet(g=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:HALO,color:0xe8eef8,transparent:true,depthWrite:false}));m.renderOrder=8;g.add(m);g.m=m}));
const buee=(c,t,k=1.6)=>{c.g.updateMatrixWorld(true);const m=c.tete.localToWorld(V(0,-c.Rr*.62,c.Rr*1.25)),r=c.g.rotation.y+c.cou.rotation.y,a=((t+c.ph)%k)/k,o=BU_.find(b=>!b.visible);if(!o||a>.75)return;const u=a/.75;met(o,m.x+Math.sin(r)*u*.22,m.y+u*.05,m.z+Math.cos(r)*u*.22);o.m.scale.setScalar(.08+.26*u);o.m.material.opacity=.34*Math.sin(PI*Math.sqrt(u))}
// ---------- lumières ----------
const NUI=(o={})=>lum({hem:1.5,hc:0xa8bcf2,hs:0x55506c,cle:1.05,cc:0xbcccf6,dir:[1.0,1.5,3],cible:[K,0,0],fog:[0x24345c,14,46],sat:1.08,vig:.5,bl:.42,exp:1.16,pts:[[K-2.3,1.15,.0,2.2,0xffb868,4.5]],...o});
const LAMPE=(o={})=>lum({hem:1.95,hc:0xfff0e2,hs:0x80707e,cle:1.35,cc:0xffeedc,dir:[-.6,1.25,4],cible:[K,0,0],fog:[0x2c3a5a,14,50],sat:1.06,vig:.5,bl:.32,exp:1.0,pts:[[K,2.1,.5,1.6,0xffd9a0,5]],...o});
const SOUV=(o={})=>LAMPE({teinte:[1.10,1.0,.84],sat:.86,vig:.72,bl:.5,exp:1.0,...o});
const JOUR=(X,o={})=>lum({hem:2.15,hc:0xeef5ff,hs:0xa08c80,cle:1.5,cc:0xfff2d8,dir:[-.8,1.6,3.8],cible:[X,0,.4],fog:[0xcfe2f2,20,70],sat:1.10,vig:.4,bl:.26,exp:.95,...o});
const MATIN=(X,o={})=>JOUR(X,{hem:1.95,hs:0x9aa4be,cle:1.25,cc:0xffe4c0,exp:.92,fog:[0xd4e2f0,16,60],...o});
const MATI2=()=>JOUR(K,{hem:2.35,exp:.92,cc:0xffe8c8,pts:[[FW,1.55,-.1,2.0,0xffe6c8,4],[FW,2.2,1.2,1.4,0xffe6c8,6]]});
const DEH=(X,o={})=>lum({hem:1.5,hc:0xa8bcf0,hs:0x7c86a8,cle:1.25,cc:0xc6d4fa,dir:[-1.1,1.7,3.2],cible:[X,0,1],fog:[0x24345c,12,44],sat:1.05,vig:.5,bl:.42,exp:1.08,pts:[[X-2.25,2.6,1.6,3.0,0xffb468,6],[X+WX,1.5,.6,2.6,0xffb868,3.2],[X+WX,1.9,-1.1,3.2,0xffc888,4]],...o});
// ---------- lieux ----------
const FW=K+WX;
const mais=(m='nuit',{p=0,ouv=1,pl=1,ch=1}={})=>{lieu('mais');const g=SCN.mais;g.jour(m==='jour');g.hal.visible=m==='lampe';g.lampe.visible=m!=='jour';g.P.rotation.y=p;g.ferme.visible=ouv<.02;g.ouvert.visible=ouv>=.02;g.ouvert.children.forEach((v,i)=>v.rotation.y=-(i?1:-1)*1.9*ouv);g.rid.forEach((r,i)=>r.rotation.set(0,0,0));if(pl)met(PLT,K-1.5,0,-1.72);if(ch)met(CH[0],K+1.78,0,-1.02,-1.15)};
const rideaux=(t,k=1)=>SCN.mais.rid.forEach((r,i)=>{r.rotation.x=-k*(.10+.09*Math.sin(t*2.1+i));r.rotation.z=k*.03*Math.sin(t*1.7+i*2)});
const NIN=(t,n=1)=>neige(t,{x:FW,z:-3.3,w:3.4,h:3,d:4.2,n,vz:.35,sauf:(X,Z,Y)=>Z>-2.12&&(Math.abs(X-FW)>.5||Y>1.95-(Z+2)*.9||Y<.95-(Z+2)*.9)});
const NEX=(t,X,o={})=>neige(t,{x:X,z:1.9,w:9,d:7,h:5.4,...o});
const seuil=(m='nuit',ouv=1)=>{lieu('seuil');const g=SCN.seuil;g.jour(m==='jour');g.ouvre(ouv);g.P.rotation.y=0;g.lum.visible=m!=='jour'};
const bus=(m='jour')=>{lieu('bus');SCN.bus.jour(m==='jour')};
// maman sur sa chaise, tournée vers la fenêtre
const MAM=(c,t,e='triste',ry=-1.15,tx=null)=>{assis(c,K+1.78,-1.02,ry,e,.26);if(tx===null)vers(c,FW,-2.2,.8,.02);genoux(c);c.g.updateMatrixWorld(true);const m=c.corps.localToWorld(V(0,.07,.17));met(PLD,m.x,m.y,m.z,ry)};
const mur=()=>{};
const porteP=(a,d,y)=>{const hx=K-1.94,hz=-2.02;return [hx+d*Math.cos(a)+.05*Math.sin(a),y,hz-d*Math.sin(a)+.05*Math.cos(a)]};
// l'enfant de 7 ans pousse la porte (a : angle, 0 = fermée)
const POUSSE=(t,a,rec=0)=>{const n=[Math.sin(a),Math.cos(a)],q=porteP(a,.52,0);pose(moi7,q[0]+n[0]*(.42+rec),q[2]+n[1]*(.42+rec),Math.atan2(-n[0],-n[1]),'triste');for(const s of[-1,1]){const d=.52-s*.13,h=porteP(a,d,.74);vise(moi7,s,h[0]+n[0]*.05,h[1],h[2]+n[1]*.05)}};
const MB=(t)=>{for(let i=0;i<0;i++);};
// ---------- plans ----------
const T0=[0,1.96,3.38,6.42,8.62,11.12,12.58,15.18,17.40,19.50,21.45,22.62,24.82,26.84,28.05,29.72,31.30,32.40,34.90,36.68,37.90,38.98,40.52,43.45,45.18,46.50,48.10,50.20,52.50,54.05,57.15,59.10,62.00,64.20,66.12,68.15,70.30,72.80,75.50,78.00,79.50,80.44,82.95,84.34,86.34,87.84,89.20,90.40,92.95,95.95,97.20,99.45],FINF=101.9;
const PL_=[
// 1. une porte claquée
(t,u)=>{mais('lampe',{pl:0,ch:0,ouv:0});LAMPE();TIRE(t);C([K-1.22,1.20,3.3,K-1.36,.98,-1.2],[K-1.28,1.18,2.9,K-1.40,.98,-1.2],u,44)},
// 2. ne se rouvre plus jamais
(t,u)=>{mais('lampe',{pl:0,ch:0,ouv:0});LAMPE();TIRE(t);em(moi,'inquiet',{lx:-.2,ly:-.3,mouth:'rire',open:.12,brow:-.2,bang:.9,wet:.8});tete(moi,.25,-.02);C([K-2.12,1.22,.10,K-1.10,.94,-1.45],[K-2.10,1.20,-.05,K-1.10,.94,-1.45],u,44)},
// 3. le boulanger a claqué la sienne
(t,u)=>{lieu('boul');SCN.boul.jour(1);SCN.boul.ouvre(1);JOUR(BO);C([BO+.15,1.60,7.2,BO+.10,1.55,0],[BO+.10,1.55,6.3,BO+.05,1.50,0],u,46);pose(boul,BO+WX,-.62,-.25,'blase');em(boul,'triste',{brow:-.5,bang:-1.1,mouth:'moue',lx:-.5});tete(boul,-.35+.1*Math.sin(t*3),.05);froid(boul);NEX(t,BO,{n:.5})},
// 4. il vend son pain par la fenêtre
(t,u)=>{lieu('boul');SCN.boul.jour(1);SCN.boul.ouvre(1);JOUR(BO);C([BO+.55,1.40,4.9,BO+.62,1.20,0],[BO+.55,1.38,4.4,BO+.62,1.22,0],u,46);pose(boul,BO+WX+.10,-.50,-.35,'doux');const k=e01(t,6.6,7.5);pose(cliente,BO+.18,.95,2.45,'joie');vers(cliente,BO+WX,-.4,.7,-.05);em(cliente,'doux',{lx:.4});em(boul,'doux',{lx:-.35,ly:.15});const x=lerp(BO+.92,BO+.72,k),y=lerp(1.12,1.10,k),z=lerp(.02,.34,k);vise(boul,-1,x+.02,y-.05,z-.03);bras(boul,1,-.3,.1,-.5);if(k>.7)vise(cliente,-1,x-.02,y-.10,z+.05);met(PAIN,x,y+.02,z,0,0,.35);NEX(t,BO,{n:.5})},
// 5. chez moi, la porte est bloquée depuis trois ans
(t,u)=>{mais('jour');JOUR(K);rideaux(t,.6);C([K-1.0,1.42,4.2,K-1.05,.98,-1],[K-1.12,1.36,3.2,K-1.20,.95,-1],u,45);pose(moiM,K-.72,-.95,-.45,'blase');vers(moiM,K-1.5,-2,.6,-.02);em(moiM,'blase',{lx:-.5});bras(moiM,1,-.1,.12,-.3)},
// 6. alors on passe par la fenêtre
(t,u)=>{mais('jour',{ch:0});JOUR(K);rideaux(t,.6);C([K+.90,1.42,3.3,K+.95,1.12,-1.6],[K+.92,1.40,3.0,K+.95,1.10,-1.6],u,44);const k=e01(t,11.0,12.0);assis(moiM,FW,lerp(-2.0,-1.74,k),0,'joie',.90);moiM.corps.rotation.x=lerp(.30,.12,k);moiM.cou.rotation.x=-.08;em(moiM,'joie',{open:.6});for(const q of[-1,1]){vise(moiM,q,FW+q*.40,.96,-1.80);moiM.jambe[q].rotation.x=-1.35+.25*Math.sin(t*7+q)}met(TBR,FW,0,-1.40)},
// 7. ma mère ne la ferme jamais
(t,u)=>{mais('jour');JOUR(K);rideaux(t);NIN(t);C([K+1.10,1.46,4.4,K+1.20,1.0,-1],[K+1.22,1.42,3.7,K+1.28,1.02,-1],u,45);MAM(mamanF,t,'doux',-.95,0);tete(mamanF,-.25,.0);em(mamanF,'triste',{lx:-.5,mouth:'plat',wet:.4});buee(mamanF,t)},
// 8. même la nuit, même quand il neige
(t,u)=>{seuil('nuit',1);DEH(DO);NEX(t,DO);C([DO+.35,1.75,7.6,DO+.30,1.75,0],[DO+.55,1.62,6.2,DO+.52,1.55,0],u,46);DEDANS(mamanF)},
// 9. maman, pourquoi tu la fermes pas
(t,u)=>{mais('nuit');NUI({hem:1.7});rideaux(t);NIN(t);C([K+1.10,1.42,3.9,K+1.18,.98,-.9],[K+1.12,1.40,3.6,K+1.20,1.0,-.9],u,45);MAM(mamanF,t,'triste',-.75,0);pose(moi,K+.74,-1.12,.95,'inquiet');tete(moi,.15,-.10);em(moi,'inquiet',{lx:.3});dit(moi,t,[17.6,17.95],[18.15,19.3]);vers(mamanF,K+.74,-1.0,.45,.12);froid(moi);buee(moi,t)},
// 10. j'ai chaud, mon cœur
(t,u)=>{mais('nuit');NUI({hem:1.75});rideaux(t);NIN(t);C([K+1.40,1.34,2.4,K+1.70,1.10,-.9],[K+1.42,1.33,2.1,K+1.70,1.12,-.9],u,42);MAM(mamanF,t,'doux',-.45,0);tete(mamanF,-.12,.06,.05);em(mamanF,'doux',{lx:-.35,ly:.15,wet:.5});dit(mamanF,t,[19.6,20.35],[20.5,21.1]);buee(mamanF,t,1.2)},
// 11. elle tremblait
(t,u)=>{mais('nuit');NUI({hem:1.6});rideaux(t);NIN(t);C([K+1.36,1.22,2.9,K+1.62,.84,-.9],[K+1.38,1.18,2.6,K+1.62,.82,-.9],u,41);MAM(mamanF,t,'triste',-.45,0);tete(mamanF,-.1,.16);froid(mamanF);em(mamanF,'inquiet',{ly:.4,mouth:'vague'});frisson(mamanF,t,1.6);buee(mamanF,t,1.0)},
// 12. elle attendait mon grand frère
(t,u)=>{seuil('nuit',1);DEH(DO);NEX(t,DO);C([DO+.95,1.42,3.9,DO+WX,1.40,0],[DO+.95,1.42,3.2,DO+WX,1.40,0],u,42);DEDANS(mamanF,1);em(mamanF,'triste',{wet:1,lx:.3*Math.sin(t*1.4)})},
// 13. un soir, ils s'étaient disputés
(t,u)=>{mais('lampe',{pl:0,ch:0,ouv:0});SOUV();C([K-.05,1.52,5.0,K-.05,1.0,-.6],[K+.0,1.50,4.6,K+.0,1.02,-.6],u,46);const w=Math.sin(t*9);pose(maman,K+.76,-.55,-1.0,'inquiet');pose(frere,K-.74,-.60,1.0,'inquiet');for(const [c,o] of[[maman,frere],[frere,maman]]){vers(c,o.g.position.x,o.g.position.z,.5,0);em(c,'triste',{brow:-.7,bang:-1.2,mouth:'ouvert',open:.6});c.parle=c===maman?(t%1.1<.6):(t%1.1>.5)}bras(maman,1,-.75+.18*w,.25,-.9);bras(maman,-1,-.35,.3,-.7);bras(frere,-1,-.75-.18*w,.25,-.9);bras(frere,1,-.35,.3,-.7);pose(moi7,K+.02,-1.45,.0,'peur');em(moi7,'peur',{lx:.4*Math.sin(t*3),wet:1})},
// 14. il a pris son sac
(t,u)=>{mais('lampe',{pl:0,ch:0,ouv:0,p:-1.15});SOUV();C([K-.70,1.42,4.4,K-.85,1.0,-1],[K-.90,1.40,4.0,K-1.05,1.0,-1],u,45);const x=lerp(K-.35,K-1.02,u),z=lerp(-.55,-1.15,u);pose(frere,x,z,-2.25,'triste');marche(frere,t,1.6,.42);em(frere,'triste',{brow:-.4,bang:-.6,mouth:'moue'});vise(frere,1,x-.12,.60,z+.34);frere.g.updateMatrixWorld(true);const p=MP(frere,1);met(SAC,p.x,p.y-.36,p.z,-2.25+PI/2,0,0,.92)},
// 15. et la porte a claqué
(t,u)=>{seuil('nuit',0);DEH(DO);NEX(t,DO);SCN.seuil.lum.visible=true;C([DO-.90,1.44,4.6,DO-.90,1.12,.4],[DO-.88,1.42,4.2,DO-.88,1.12,.4],u,43);const k=e01(t,28.28,28.42);SCN.seuil.P.rotation.y=0;FRS(t);const j=Math.exp(-Math.max(0,t-28.40)*5)*(t>28.40?1:0);cam.position.y+=.03*j*Math.sin(t*70);frere.corps.position.y+=.03*j;em(frere,t>28.38?'surpris':'triste',{lx:t>28.38?-.5:0,mouth:t>28.38?'o':'moue',open:.1,wet:.6});if(t>28.38)tete(frere,-.45*e01(t,28.4,28.8),0)},
// 16. trois ans, pas un appel
(t,u)=>{mais('nuit');NUI({hem:1.65,pts:[[K-2.1,1.2,.4,2.6,0xffb868,4.5],[K+1,1.8,.6,1.2,0xc0d0ff,4]]});rideaux(t);NIN(t);met(TBR,K+.62,0,-.30);met(TEL,K+.62,.31,-.30,.25,0,0,1.05);C([K+1.10,1.26,3.4,K+1.20,.86,-.8],[K+1.08,1.22,3.0,K+1.18,.84,-.8],u,45);MAM(mamanF,t,'triste',-.95,0);vers(mamanF,K+.62,-.3,.5,.22);em(mamanF,'triste',{lx:-.4,ly:.3,wet:.6})},
// 17. pas une lettre
(t,u)=>{mais('jour',{ch:0});JOUR(K,{exp:.86});C([K-1.10,1.26,3.1,K-1.18,.76,-1.5],[K-1.14,1.20,2.6,K-1.20,.72,-1.5],u,43);pose(moi,K-.74,-1.10,-1.15,'triste');moi.cou.rotation.set(.26,.10,0);em(moi,'triste',{ly:.6,lx:-.4})},
// 18. il faisait moins dix
(t,u)=>{seuil('nuit',1);DEH(DO,{hc:0x90acf0});NEX(t,DO,{v:1.0,vz:-.5});met(THM,DO+1.62,1.50,.16,0,0,0,.92);THM.visible=false;C([DO+.40,1.62,6.8,DO+.35,1.55,0],[DO+.62,1.58,5.6,DO+.62,1.48,0],u,46);DEDANS(mamanF);met(THM,DO-.30,1.40,.09,0,0,0,1.0)},
// 19. maman s'était endormie sur sa chaise
(t,u)=>{mais('nuit');NUI();rideaux(t);NIN(t);C([K+1.12,1.46,4.4,K+1.22,.96,-.9],[K+1.20,1.42,3.7,K+1.30,.98,-.9],u,45);DORT(t);buee(mamanF,t,2)},
// 20. alors je me suis levé
(t,u)=>{mais('nuit');NUI();rideaux(t);NIN(t);C([K+.62,1.42,4.3,K+.82,.94,-.9],[K+.72,1.40,4.0,K+.90,.96,-.9],u,46);DORT(t);const x=lerp(K-.55,K+.35,u);pose(moi,x,lerp(-.35,-.95,u),1.75,'inquiet');marche(moi,t,1.3,.30);froid(moi);tete(moi,-.55,.02);em(moi,'inquiet',{lx:.4,mouth:'vague'});buee(moi,t,1.2)},
// 21. et j'ai fermé la fenêtre
(t,u)=>{const k=e01(t,38.02,38.75);mais('nuit',{ouv:1-k,ch:0});NUI({hem:1.6});rideaux(t,1-k);NIN(t);if(k>.98)NIN2(t);C([K+.80,1.50,2.7,K+.93,1.22,-1.8],[K+.82,1.48,2.4,K+.93,1.24,-1.8],u,44);met(TBR,FW,0,-1.30);pose(moi,FW,-1.30,PI,'inquiet',.30);for(const q of[-1,1])vise(moi,q,FW+q*lerp(.46,.34,k),1.30,lerp(-1.60,-1.76,k));tete(moi,0,-.05)},
// 22. juste une fois
(t,u)=>{mais('nuit',{ouv:0});NUI({hem:1.55});NIN2(t);C([K+1.14,1.44,3.9,K+1.24,.96,-.9],[K+1.16,1.42,3.6,K+1.26,.98,-.9],u,45);DORT(t);pose(moi,K+.80,-1.10,.75,'doux');tete(moi,.25,-.02);em(moi,'doux',{lx:.3,lid:.25});ventre(moi)},
// 23. des traces de pas dans la neige
(t,u)=>{seuil('jour',1);MATIN(DO);TRC();C([DO+.55,2.35,6.9,DO+.55,.92,.6],[DO+.60,2.15,5.9,DO+.60,.90,.6],u,46);LUCARNE(t);em(moi,t>41.9?'surpris':'neutre',{ly:.6,lx:.2,mouth:t>41.9?'o':'plat',open:.4})},
// 24. elles venaient jusqu'à notre fenêtre
(t,u)=>{seuil('jour',1);MATIN(DO);TRC();C([DO+3.1,1.15,4.7,DO+1.9,.45,1.6],[DO+2.3,1.10,3.9,DO+1.15,.62,.6],u,45);LUCARNE(t);em(moi,'surpris',{ly:.6,lx:.4,mouth:'o',open:.3})},
// 25. et elles repartaient
(t,u)=>{seuil('jour',1);MATIN(DO);TRC();C([DO+.35,1.70,5.6,DO+.0,.60,1.4],[DO-1.5,1.62,5.4,DO-1.9,.55,1.7],sm(.1,.95,u),46);LUCARNE(t);em(moi,'peur',{lx:-.6,ly:.5,mouth:'o',open:.3})},
// 26. j'ai couru, en pyjama
(t,u)=>{seuil('jour',1);MATIN(DO);TRC();const x=DO+lerp(-1.1,-3.7,u);C([x-.25,1.25,4.9,x-.12,.80,2.0],[x-.25,1.22,4.6,x-.12,.80,2.0],u,44);COURT(t,x,2.45,-PI/2);buee(moi,t,.9)},
// 27. les traces jusqu'à l'arrêt de bus
(t,u)=>{bus();MATIN(BU);TRC2();C([BU+1.15,2.15,8.6,BU+1.0,1.10,.6],[BU+1.0,1.95,7.8,BU+.85,1.10,.6],u,47);ATT(t);COURT(t,BU+lerp(2.9,1.45,u),lerp(3.0,2.5,u),-1.75)},
// 28. et il était là, avec son sac
(t,u)=>{bus();MATIN(BU);TRC2();C([BU-.05,1.32,4.9,BU-.10,1.02,.4],[BU-.10,1.28,3.9,BU-.15,1.0,.4],u,44);ATT(t);buee(frere,t);const s=e01(t,51.2,51.8);vers(frere,BU+2.0,2.6,.75*s,.24*(1-s));em(frere,s>.5?'surpris':'triste',{lx:.45*s,ly:.4*(1-s),mouth:s>.5?'o':'plat',open:.1})},
// 29. pourquoi t'es reparti ?
(t,u)=>{FACEF(t);C([BU+.42,1.42,5.45,BU+.40,.98,1.45],[BU+.42,1.40,5.05,BU+.40,1.0,1.45],u,45);em(moi,'triste',{lx:-.3,ly:-.4,wet:1});dit(moi,t,[52.55,53.6]);em(frere,'triste',{lx:.3,ly:.35,wet:.6});moi.corps.rotation.x=.08+.03*Math.sin(t*9)},
// 30. la fenêtre était fermée
(t,u)=>{FACEF(t);C([BU+.20,1.44,4.15,BU-.05,1.18,1.45],[BU+.16,1.43,3.65,BU-.06,1.20,1.45],u,42);moi.g.visible=false;frere.g.rotation.y=.45;const s=e01(t,55.3,56);tete(frere,.12,.10+.12*s);em(frere,'triste',{lx:.3,ly:.3+.3*s,wet:1});dit(frere,t,[54.15,55.0],[55.45,56.55]);buee(frere,t,1.4)},
// 31. pourquoi t'es pas venu avant ?
(t,u)=>{FACEF(t);C([BU+.62,1.16,4.15,BU+.82,.88,1.45],[BU+.64,1.14,3.75,BU+.82,.90,1.45],u,42);frere.g.visible=false;moi.g.rotation.y=-.45;tete(moi,-.15,-.14);em(moi,'triste',{lx:-.3,ly:-.4,wet:1,tear:.5});dit(moi,t,[57.25,58.7]);buee(moi,t,1.2)},
// 32. parce que maman a claqué la porte derrière moi
(t,u)=>{FACEF(t);C([BU+.18,1.44,3.95,BU-.05,1.20,1.45],[BU+.14,1.43,3.25,BU-.06,1.22,1.45],u,41);moi.g.visible=false;frere.g.rotation.y=.42;const s=e01(t,60.3,61.2);tete(frere,.10-.35*s,.05+.12*s);em(frere,'triste',{brow:-.1,bang:.5,lx:.3-.6*s,ly:.1+.3*s,wet:1,tear:.8*e01(t,60.6,61.9)});dit(frere,t,[59.2,61.35])},
// 33. et là, j'ai arrêté de respirer
(t,u)=>{FACEF(t);C([BU+.66,1.10,3.75,BU+.84,.90,1.45],[BU+.72,1.08,3.20,BU+.84,.92,1.45],sm(0,.9,u),41);frere.g.visible=false;moi.g.rotation.y=-.35;tete(moi,-.12,-.10);const s=e01(t,62.1,62.6);em(moi,'peur',{lx:-.2,ly:-.3,mouth:'plat',wet:1,eye:1.02+.12*s,pup:.8-.25*s})},
// 34. parce que c'était pas maman
(t,u)=>{FACEF(t);C([BU+.42,1.44,5.25,BU+.40,.98,1.45],[BU+.42,1.44,5.55,BU+.40,.98,1.45],u,45);const s=e01(t,64.3,65.1);vers(moi,BU-.05,1.5,.5*(1-s),.32*s);em(moi,'triste',{ly:.7*s,wet:1,tear:.9});em(frere,'perplexe',{lx:.3,ly:.4,mouth:'plat',wet:.8})},
// 35. c'était moi
(t,u)=>{const a=-1.15*(1-e01(t,66.12,66.50)**1.6);mais('lampe',{pl:0,ch:0,ouv:0,p:a});SOUV({vig:.8});C([K-.95,1.10,2.5,K-1.45,.86,-1.5],[K-1.02,1.06,1.9,K-1.45,.86,-1.5],u,44);POUSSE(t,a);const j=t>66.5?Math.exp(-(t-66.5)*5):0;cam.position.y+=.03*j*Math.sin(t*70);tete(moi7,.75*e01(t,66.9,67.4),0);em(moi7,'triste',{lx:.4,wet:1,tear:1})},
// 36. j'avais sept ans, je voulais pas qu'il parte
(t,u)=>{mais('lampe',{pl:0,ch:0,ouv:0,p:-1.15});SOUV();C([K-.55,1.30,4.3,K-.72,.92,-.8],[K-.60,1.28,3.8,K-.76,.92,-.8],u,45);pose(moi7,K-.28,-.55,-.55,'triste');vers(moi7,K-1.1,-1.5,.5,-.12);em(moi7,'triste',{lx:-.5,ly:-.2,wet:1,tear:.9});const x=lerp(K-.98,K-1.36,u),z=lerp(-1.12,-1.58,u);pose(frere,x,z,-2.55,'triste');marche(frere,t,1.0,.26);frere.g.updateMatrixWorld(true);vise(frere,1,x+.24,.55,z-.16);const p=MP(frere,1);met(SAC,p.x+.02,p.y-.34,p.z,-2.55+PI/2,0,0,.82);vise(moi7,1,K-.50,.52,-.92)},
// 37. une porte claquée, ça ne se rouvre plus
(t,u)=>{mais('lampe',{pl:0,ch:0,ouv:0,p:-1.15});SOUV();C([K-.62,1.02,2.5,K-.55,.84,-.6],[K-.58,1.00,1.9,K-.50,.86,-.6],u,42);pose(moi7,K-.50,-.55,-.25,'inquiet');const s=e01(t,71.3,71.9);tete(moi7,-.25,-.06);em(moi7,s>.5?'surpris':'triste',{lx:-.45,ly:-.1,wet:1,tear:.5,mouth:s>.5?'o':'moue',open:.1})},
// 38. alors je l'ai claquée, pour qu'il reste
(t,u)=>{const k=e01(t,72.9,73.45),a=-1.15*(1-k);mais('lampe',{pl:0,ch:0,ouv:0,p:a});SOUV();C([K-.80,1.36,4.0,K-1.15,.92,-1.2],[K-.88,1.32,3.3,K-1.25,.92,-1.2],sm(.1,1,u),45);const j=t>73.45?Math.exp(-(t-73.45)*5):0;if(t<74.0)POUSSE(t,a);else{const s=e01(t,74.0,74.4);pose(moi7,K-1.42,-1.52,lerp(PI,0,s)+(1-s)*0,'doux');em(moi7,'joie',{open:.5});if(s>.9){em(moi7,'doux',{lx:0,wet:1})}for(const q of[-1,1])bras(moi7,q,.25,.35,-.1)}cam.position.y+=.03*j*Math.sin(t*70)},
// 39. mais il était déjà dehors
(t,u)=>{seuil('nuit',0);DEH(DO);NEX(t,DO);C([DO-.40,1.62,6.2,DO-.55,1.25,.4],[DO-.30,1.66,7.0,DO-.45,1.30,.4],u,46);FRS(t);tete(frere,-.35,.10);em(frere,'triste',{lx:-.4,wet:1,tear:.8});buee(frere,t)},
// 40. mon frère n'a rien dit
(t,u)=>{FACEF(t);C([BU+.20,1.44,4.05,BU-.04,1.16,1.45],[BU+.17,1.43,3.65,BU-.05,1.18,1.45],u,42);moi.g.visible=false;frere.g.rotation.y=.40;tete(frere,.12,.14);em(frere,'emu',{lx:.3,ly:.4,wet:1,tear:1,mouth:'plat'})},
// 41. il a posé son sac
(t,u)=>{FACEF(t,1);C([BU+.24,1.30,5.3,BU+.22,.86,1.45],[BU+.24,1.26,5.0,BU+.22,.84,1.45],u,44);const k=e01(t,79.6,80.1);frere.corps.rotation.x=.32*Math.sin(PI*cl((t-79.5)/1.0));const y=lerp(.30,0,k);met(SAC,BU-.50,y,1.80,.25);vise(frere,-1,BU-.46,y+.38,1.76);em(moi,'triste',{lx:-.3,ly:.1,wet:1,tear:1});em(frere,'emu',{lx:.2,ly:.3,wet:1,tear:.7})},
// 42. il m'a serré dans ses bras
(t,u)=>{CALIN(t);C([BU+.32,1.42,5.15,BU+.28,.98,1.45],[BU+.34,1.38,4.65,BU+.30,.96,1.45],sm(0,.9,u),43)},
// 43. on est rentrés par la fenêtre
(t,u)=>{mais('jour',{ouv:1});MATI2();rideaux(t,.5);C([K+1.0,1.46,4.5,K+1.03,1.02,-1.2],[K+1.02,1.44,4.2,K+1.04,1.02,-1.2],u,45);DORT(t);const k=e01(t,82.7,83.9);assis(frere,FW,lerp(-1.98,-1.74,k),0,'emu',.88);frere.corps.rotation.x=lerp(.42,.34,k);tete(frere,.15,-.10);em(frere,'emu',{lx:.4,ly:.3});for(const q of[-1,1]){vise(frere,q,FW+q*.42,.95,-1.72);frere.jambe[q].rotation.x=-1.3}pose(moi,K+.28,-.95,1.0,'joie');vers(moi,FW,-1.6,.5,-.25);em(moi,'doux',{lx:.4,ly:-.3})},
// 44. maman s'est réveillée, elle n'a pas crié
(t,u)=>{mais('jour',{ouv:1});MATI2();rideaux(t,.5);TROIS(t);C([K+.98,1.50,4.6,K+1.0,1.0,-.8],[K+1.0,1.48,4.2,K+1.02,1.02,-.8],u,46);const s=e01(t,84.6,85.2);tete(mamanF,-.35*s+.1*(1-s),.30*(1-s)-.12*s);em(mamanF,s>.4?'surpris':'neutre',{eye:s>.4?1.1:.05,lx:-.4*s,ly:-.3*s,wet:s,mouth:s>.4?'o':'plat',open:.2})},
// 45. elle a juste dit
(t,u)=>{mais('jour',{ouv:1});MATI2();rideaux(t,.5);C([K+1.35,1.32,2.6,K+1.62,1.06,-.9],[K+1.37,1.31,2.1,K+1.64,1.10,-.9],u,41);MAM(mamanF,t,'emu',-.55,0);tete(mamanF,-.12,-.06);em(mamanF,'emu',{lx:-.35,ly:-.35,wet:1,tear:e01(t,86.5,87.6),mouth:'vague'})},
// 46. t'as mangé ?
(t,u)=>{mais('jour',{ouv:1});MATI2();rideaux(t,.5);C([K+1.40,1.32,2.1,K+1.65,1.11,-.9],[K+1.41,1.32,1.9,K+1.66,1.12,-.9],u,41);MAM(mamanF,t,'emu',-.55,0);tete(mamanF,-.12,-.04,.05);mamanF.clin=0;em(mamanF,'emu',{lx:-.35,ly:-.35,wet:1,tear:1});dit(mamanF,t,[87.9,88.95])},
// 47. le frère rit et pleure
(t,u)=>{mais('jour',{ouv:1});MATI2();rideaux(t,.5);TROIS(t);C([K+.40,1.42,3.3,K+.40,1.0,-.8],[K+.40,1.41,3.05,K+.40,1.02,-.8],u,43);tete(frere,.12,.05+.03*Math.sin(t*11));em(frere,'joie',{open:.5,tear:1});em(moi,'joie',{open:.7});mamanF.g.visible=true},
// 48. ce soir-là, il faisait encore moins dix
(t,u)=>{seuil('nuit',1);DEH(DO);NEX(t,DO);met(THM,DO-.30,1.40,.09,0,0,0,1.0);C([DO+.30,1.75,7.4,DO+.25,1.68,0],[DO+.48,1.66,6.3,DO+.46,1.55,0],u,46);pose(frere,DO+.66,-1.35,.55,'doux');pose(moi,DO+1.22,-1.05,-.5,'doux',.25);vers(frere,DO+1.3,-1,.5,.1);em(moi,'joie');em(frere,'joie',{open:.4})},
// 49. pour la première fois depuis trois ans, ma mère
(t,u)=>{const k=e01(t,95.15,95.85);mais('lampe',{ouv:1-k,ch:0});LAMPE();rideaux(t,1-k);if(k<.98)NIN(t);else NIN2(t);REPAS(t,0,-.42);C([K+.10,1.50,5.0,K+.12,1.02,-.9],[K+.22,1.48,4.7,K+.24,1.04,-.9],u,46);const v=e01(t,92.9,94.5);pose(maman,FW,lerp(-1.10,-1.34,v),PI-.25,'emu');if(v<.98)marche(maman,t,1.2,.2*(1-v));for(const q of[-1,1])vise(maman,q,FW+q*lerp(.46,.34,k),1.18,lerp(-1.60,-1.76,k));for(const c of[moi,frere]){vers(c,FW,-1.4,.7,-.05);em(c,'doux',{lx:c===moi?.4:.4})}},
// 50. la fenêtre est fermée
(t,u)=>{seuil('nuit',0);DEH(DO);NEX(t,DO);C([DO+.92,1.46,4.3,DO+.93,1.42,0],[DO+.92,1.46,3.9,DO+.93,1.42,0],u,43);pose(maman,DO+WX+.27,-.60,-.12,'emu');tete(maman,0,.04);em(maman,'emu',{tear:.5,wet:1,eye:t>96.5?.05:1});ventre(maman,.62)},
// 51. et toi, tu la laisserais ouverte pour qui ?
(t,u)=>{mais('lampe',{ouv:0,ch:0});LAMPE();NIN2(t);REPAS(t,1);C([K+.52,1.46,4.9,K+.52,.98,-.8],[K+.52,1.44,4.5,K+.52,1.0,-.8],u,46);const s=e01(t,97.3,97.8);tete(moi,lerp(.6,.0,s),.02);em(moi,'doux',{});dit(moi,t,[97.3,97.7],[97.95,99.3])},
// 52. la maison sous la neige
(t,u)=>{seuil('nuit',0);DEH(DO,{noir:sm(FINF-.6,FINF-.05,t)});NEX(t,DO);C([DO+.62,1.55,5.4,DO+.62,1.50,0],[DO+.35,1.95,8.2,DO+.30,1.90,0],u,46);pose(frere,DO+.62,-1.30,.5,'joie');pose(maman,DO+1.28,-1.25,-.5,'emu');vers(frere,DO+1.28,-1.2,.5,.1);vers(maman,DO+.62,-1.2,.5,.0);em(frere,'joie',{open:.4});em(maman,'joie',{open:.3})}];
// ---------- mises en scène partagées ----------
function TIRE(t){const r=.05*Math.sin(t*7);pose(moi,K-.96,-1.22,-2.0,'inquiet');moi.corps.rotation.x=-.26+r;moi.g.position.y=0;for(const q of[-1,1]){moi.jambe[q].rotation.x=.26-r+q*.12;vise(moi,q,K-1.15+q*.022,.90+q*.03,-1.80)}tete(moi,.95,.10,0);em(moi,'inquiet',{lx:.2,mouth:'rire',open:.12,brow:-.2,bang:.9})}
function DEDANS(c,pres=0){assis(c,DO+WX+.05,-.95,pres?-.12:-.25,'triste',.30);vers(c,DO+WX-.3,3,.8,.04);em(c,'triste',{lx:-.2,wet:.7})}
function DORT(t){MAM(mamanF,t,'neutre',-.85,0);tete(mamanF,-.12,.34+.02*Math.sin(t*1.5),.16);mamanF.clin=0;em(mamanF,'neutre',{eye:.05,mouth:'plat'})}
function NIN2(t){neige(t,{x:FW,z:-4.4,w:3.4,h:3,d:4.0,n:1})}
function TRC(){TRA.trace([[DO+5.2,3.9],[DO+3.0,2.9],[DO+1.45,1.75],[DO+1.08,.55]]);TRB.trace([[DO+.72,.55],[DO+.10,1.55],[DO-1.6,2.10],[DO-4.0,2.2],[DO-7.0,2.35]])}
function TRC2(){TRA.trace([[BU+6,3.1],[BU+3.5,2.7],[BU+1.5,1.9],[BU+.1,1.05]])}
function LUCARNE(t){pose(moi,DO+WX,-.40,0,'surpris',.28);tete(moi,-.15,.30);for(const q of[-1,1])vise(moi,q,DO+WX+q*.30,.93,-.02)}
function COURT(t,x,z,ry){pose(moi,x,z,ry,'inquiet');marche(moi,t,2.8,.62);moi.corps.rotation.x=.17;for(const q of[-1,1])moi.coude[q].rotation.x=-1.35;tete(moi,.35,-.12);em(moi,'inquiet',{mouth:'o',open:.4,wet:.7})}
function ATT(t){assis(frere,BU-.15,.42,.05,'triste',.265);tete(frere,0,.24);genoux(frere);em(frere,'triste',{ly:.5});met(SAC,BU+.52,.27,.40,.0,0,0,.95)}
function FACEF(t,pose0){bus();MATIN(BU);TRC2();pose(frere,BU-.06,1.53,.75,'triste');pose(moi,BU+.88,1.65,-1.0,'triste');vers(frere,BU+.88,1.65,.5,.18);vers(moi,BU-.06,1.53,.5,-.22);if(!pose0)met(SAC,BU-.62,0,1.50,.3)}
function CALIN(t){bus();MATIN(BU,{bl:.34});TRC2();const k=e01(t,80.44,81.2);pose(frere,BU+.02,1.53,1.10,'emu');pose(moi,BU+lerp(.95,.66,k),lerp(1.65,1.74,k),-1.72,'emu');frere.corps.rotation.x=.10*k;frere.cou.rotation.set(-.06,-.16*k,.10*k);moi.cou.rotation.set(.04,.30*k,-.06*k);em(frere,'emu',{eye:t>81.3?.05:1,tear:1,mouth:'sourire'});em(moi,'emu',{eye:t>81.1?.05:1,tear:1,mouth:'moue'});const mx=moi.g.position.x,mz=moi.g.position.z;vise(frere,1,mx+.16,.52,mz-.20,1.4);vise(frere,-1,mx+.06,.48,mz+.24,1.4);vise(moi,1,lerp(mx-.2,BU-.02,k),.58,1.80,1.2);vise(moi,-1,lerp(mx-.2,BU+.10,k),.56,1.28,1.2);met(SAC,BU-.50,0,1.80,.25)}
function TROIS(t){MAM(mamanF,t,'emu',-.85,0);pose(frere,K+.72,-.95,.70,'emu');pose(moi,K+.10,-.62,.75,'doux');vers(frere,K+1.78,-1,.6,.14);vers(moi,K+1.78,-1,.55,0);em(frere,'emu',{lx:.4,ly:.3});em(moi,'doux',{lx:.4});ventre(frere);ventre(moi)}
function REPAS(t,trois,dx=.40){const X=K+dx;met(TB,X,0,-.12);met(CH[0],X-.64,0,-.94);met(CH[1],X+.12,0,-.94);if(trois)met(CH[2],X+.88,0,-.94);assis(moi,X-.64,-.90,.08,'doux',.32);assis(frere,trois?X+.88:X+.12,-.92,-.10,'doux');if(trois)assis(maman,X+.12,-.92,.02,'emu');const M=(c,x)=>{for(const q of[-1,1])vise(c,q,x+q*.15,.725,-.46)};M(moi,X-.60);M(frere,trois?X+.76:X+.12);if(trois){M(maman,X+.10);vers(maman,X+.8,-.9,.35,.04);em(maman,'emu',{lx:.4,tear:.3});vers(frere,X+.1,-.9,.35,.08);em(frere,'joie',{open:.4})}[[X-.60,0],[X+.10,1],[X+.70,2]].forEach(([x,i])=>{if(!trois&&i===2)return;met(AS[i],x,.645,-.22);AS[i].sert(36)})}
function FRS(t){pose(frere,DO-.95,1.25,.12,'triste');vise(frere,1,DO-.62,.58,1.32);const p=MP(frere,1);met(SAC,p.x+.02,p.y-.36,p.z,1.35,0,0,.9)}
// MINIATURE
function MINI(t){mais('lampe',{pl:0,ch:0,ouv:0});LAMPE({exp:1.1,pts:[[K-1.1,1.6,.9,2.6,0xffd9a0,5]]});TIRE(.4);moi.clin=0;em(moi,'inquiet',{lx:.1,wet:1,tear:.8,mouth:'rire',open:.2,brow:.3,bang:1});C([K-1.15,1.12,2.75,K-1.28,1.18,-1.2],[K-1.15,1.12,2.75,K-1.28,1.18,-1.2],0,46)}
// ---------- boucle ----------
window.SHT=[...T0,FINF];
function poser(t){let i=T0.length-1;while(i&&t<T0[i]-1e-4)i--;const a=T0[i],b=T0[i+1]??FINF;range();for(const g of objetL)g.visible=false;for(const c of TOUS)c.g.visible=false;lueurs(t,0,0,0);pluie(0,null);if(t>900){MINI(t);for(const c of TOUS)if(c.g.visible)vit(c,3);return 0}PL_[i](t,cl((t-a)/(b-a)),t-a);for(const c of TOUS)if(c.g.visible)vit(c,t);return i+1}
window.rendreImage=t=>{const i=poser(t);peindre(t);return i};
window.verif=(a,b,p=.1)=>{window.VERIF=1;const D={};for(let t=a;t<b;t+=p){const n=poser(t);for(const [x,k,y,l,e] of collisions()){const q=[n,x,k,y,l].join(' '),o=D[q]=D[q]||{n:0,max:0,t:0};o.n++;if(e>o.max){o.max=e;o.t=+t.toFixed(2)}}}return Object.entries(D).sort((a,b)=>b[1].max-a[1].max).map(([k,v])=>k+' | '+v.max+' @'+v.t+' x'+v.n)};
window.pret=true;
