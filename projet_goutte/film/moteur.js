// NEUF HEURES — film complet, calé sur voix/v.mp3
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,rb,lum,peindre,halo,CLE} from './base.js';
import {pose,assis,bras,index,vise,marche,vit,TOUS,EM} from './persos.js';
import {collisions} from './collisions.js';
import {pluie} from './decors.js';
import {OBJ,range,met,lueurs,cadreur as C,lieu,SCN,V,objet} from './kit.js';
import {Q,CH,PE,CI,GA,BO,SA,E,PX,DX,LX,LZ,RG,sam,samk,ines,inesT,bruno,yv,albert,maman,pere,pereJ,hugo,lea,lina,eclats,reveil,mot,dette,soupe,mobile,lampeO} from './lieux.js';
const RE=reveil(),MO=mot(),SO=soupe(),TE=mobile(),D1=dette(),D2=dette(),D3=dette(),LA=lampeO(),VAL=objet(g=>{A(rb(.46,.32,.15,.04),0x7a4a2e,0,.17,0,g,.010);for(const q of[-1,1])bx(.035,.325,.158,0xd6a640,q*.13,.17,0,g,.004);bx(.14,.03,.03,0x3a2620,0,.36,0,g,.005)}),SAC=objet(g=>{A(rb(.24,.26,.13,.03),0xe8c89a,0,.13,0,g,.008);for(const [x,h] of[[-.05,.12],[.04,.16]])A(new THREE.CapsuleGeometry(.032,h,6,10),0xd8944a,x,.30,0,g,.006,[0,0,-x*3])});
Object.assign(CLE.shadow.camera,{left:-7,right:7,top:7,bottom:-7,far:40});CLE.shadow.mapSize.set(2048,2048);
// ---------- outils ----------
const tete=(c,x=0,y=0,z=0)=>c.cou.rotation.set(x,y,z),em=(c,e,o={})=>{c.em={...EM[e],...o}},e01=(t,a,b)=>sm(a,b,t);
const vers=(c,x,z,k=.8,inc=0)=>{const p=c.g.position;let a=Math.atan2(x-p.x,z-p.z)-c.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));c.cou.rotation.set(inc,cl(a*k,-1,1),0)};
const dit=(c,t,...L)=>{c.parle=L.some(([a,b])=>t>a&&t<b);if(c.parle)c.em.mouth='ouvert'};
const corps=(c,L)=>{c.g.updateMatrixWorld(true);for(const q of[-1,1]){const m=c.corps.localToWorld(V(...L(q)));vise(c,q,m.x,m.y,m.z,1.3)}};
const ventre=(c,k=.42,e=.055)=>corps(c,q=>[q*e,c.tl*k,c.zf(c.tl*k)+.06]);
const HAN=c=>corps(c,q=>[q*.13,c.tl*.34,c.zf(c.tl*.34)+.05]);
const croise=c=>corps(c,q=>[-q*.10,c.tl*(.44+q*.035),c.zf(c.tl*.45)+.085+q*.02]);
const mainL=(c,a,x,y,z,p=1.1)=>{c.g.updateMatrixWorld(true);const m=c.corps.localToWorld(V(x,y*c.tl,z));vise(c,a,m.x,m.y,m.z,p)};
const loc=(c,x,y,z)=>{c.g.updateMatrixWorld(true);return c.corps.localToWorld(V(x,y*c.tl,z))};
const secoue=(t,t0,k=.02)=>{const j=t>t0?Math.exp(-(t-t0)*5):0;cam.position.y+=k*j*Math.sin(t*70)};
const poings=c=>{for(const a of[-1,1]){bras(c,a,-.10,.24,-.45);c.main[a].scale.set(1,.72,1.15)}};
// assis au sol, genoux relevés ; au lit, jambes tendues sous la couverture
const auSol=(c,x,z,ry,e)=>{assis(c,x,z,ry,e,.05);for(const a of[-1,1]){c.jambe[a].rotation.x=-2.15;c.genou[a].rotation.x=2.02}corps(c,q=>[q*.09,c.tl*.42,c.zf(c.tl*.4)+.20]);return c};
const auLit=(c,x,z,e)=>{assis(c,x,z,-PI/2,e,.46);for(const a of[-1,1]){c.jambe[a].rotation.x=-1.52;c.genou[a].rotation.x=0}return c};
// feuille tenue face au lecteur
const feuille=(o,c,x=0,y=.62,z=.30,inc=-.95,s=1)=>{const p=loc(c,x,y,z);met(o,p.x,p.y,p.z,0,0,0,s);o.quaternion.copy(c.corps.getWorldQuaternion(new THREE.Quaternion())).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-inc,PI,0,'YXZ')));return p};
// ---------- lumières ----------
const JOUR=(o={})=>lum({hem:1.95,hc:0xeaf4ff,hs:0xb0987c,cle:1.75,cc:0xfff0d0,dir:[-1.0,2.8,3.0],cible:[Q,0,0],fog:[0xcfe4f0,26,80],sat:1.13,vig:.36,bl:.24,exp:.92,...o});
const SOIR=(o={})=>lum({hem:1.45,hc:0xc8b4f0,hs:0x7a5a78,cle:1.15,cc:0xffc0a0,dir:[-1.4,2.0,2.6],cible:[Q,0,0],fog:[0xb088b0,24,76],sat:1.14,vig:.46,bl:.42,exp:.98,...o});
const NUIT=(o={})=>lum({hem:1.02,hc:0x8f9fe6,hs:0x565a84,cle:.72,cc:0xb4c4fa,dir:[-1.0,2.6,2.8],cible:[Q,0,0],fog:[0x222c5c,18,62],sat:1.12,vig:.50,bl:.50,exp:1.10,...o});
const PIN=(X,o={})=>lum({hem:.95,hc:0x8896e0,hs:0x443e62,cle:.46,cc:0xb0c0ff,dir:[-.8,1.7,3.6],cible:[X,0,-.8],fog:[0x1e2850,20,70],sat:1.12,vig:.52,bl:.50,exp:1.12,...o});
const PIJ=(X,o={})=>lum({hem:1.85,hc:0xfff4e6,hs:0x98806e,cle:1.35,cc:0xffe8c8,dir:[-.8,1.6,3.6],cible:[X,0,-.6],fog:[0xe8dcc8,20,70],sat:1.12,vig:.40,bl:.28,exp:.94,...o});
const rue=(m,t,o,k=1)=>{lieu('vil');SCN.vil.anime(t,m,k);SCN.vil.mp.P.rotation.y=0;({jour:JOUR,soir:SOIR,nuit:NUIT})[m](o)};
const ch=(enf,o)=>{lieu('ch');PIN(CH,o);SCN.ch.mode(enf);SCN.ch.hal.visible=false};
const pe=o=>{lieu('pe');PIN(PE,o);SCN.pe.hal.visible=false};
const sal=(t,o)=>{lieu('sal');PIN(SA,{hem:.95,hc:0xb0a0d8,exp:1.08,pts:[[SA+1.78,1.2,-1.2,2.4,0xffb060,5]],...o});SCN.sal.mp.lum(1,t);const k=.75+.25*Math.sin(t*9)*Math.sin(t*3.7);SCN.sal.ecr.material.color.setRGB(.55*k,.85*k,1.3*k)};
const rev=(X,t,son=0,s=1)=>{met(RE,X+LX+1.20,.50,LZ+.42,-.25,0,son?.09*Math.sin(t*62):0,s);RE.position.y+=son?.012*Math.abs(Math.sin(t*41)):0};
// ---------- à la porte du père ----------
const HX=Q+PX,FACE={hem:1.12,pts:[[HX+.05,1.35,E+.45,1.9,0xffc983,6]]};
const PORTE=(t,k=1)=>{SCN.vil.mp.P.rotation.y=1.75*k;met(RE,HX+.86,.955,E-1.55,-.15)};
const PER=(t,e='doux',o={},z=.18)=>{pose(pere,HX+.02,E+z,.05,e,.30);em(pere,e,o);pere.k=1;vers(pere,HX+.12,E+1.2,.6,.10);bras(pere,1,.03,.12);bras(pere,-1,.03,.12)};
const SAMP=(t,e='triste',o={},x=.10,z=1.30)=>{pose(sam,HX+x,E+z,PI-.10,e);em(sam,e,o);tete(sam,-.16,0)};
const SAMD=(t,e='triste',o={})=>{pose(sam,HX+.84,E+1.50,-2.62,e);em(sam,e,o);vers(sam,HX,E+.2,.4,-.12);bras(sam,1,.04,.13);bras(sam,-1,.04,.13)},DUO=(u,a=4.7,b=4.2)=>C([HX+.42,1.55,E+a,HX+.36,1.20,E+.7],[HX+.42,1.52,E+b,HX+.36,1.21,E+.7],u,46);
const MAM=(t,o={},x=.95,z=2.55)=>{pose(maman,HX+x,E+z,PI+.35,'triste');em(maman,'triste',{wet:1,tear:1,mouth:'vague',...o});ventre(maman,.60,.03)};
// ---------- plans ----------
const T0=[0,2.18,3.40,6.12,7.54,10.06,11.74,14.02,15.10,18.10,20.62,23.86,26.62,28.58,31.24,32.48,33.74,37.04,38.60,40.04,42.02,43.23,45.27,46.96,49.96,52.32,55.28,57.70,59.88,62.95,64.67,65.41,66.85,68.77,71.41,73.05,74.91,76.31,78.11,78.87,79.47,80.91,83.21,84.91,86.45,89.83,91.68,93.82,95.36,96.55,99.02,101.04,103.30,104.56,107.60,110.22,112.30,113.73,116.09,118.51,119.51,121.72,124.60,127.26,129.11,130.27,132.37,134.63,138.80,141.00,143.30,146.44,148.03],FINF=151.0;
const PL_=[
// 1. dans ma ville, quand quelqu'un pense à toi
(t,u)=>{rue('soir',t);pose(sam,Q+.02,2.35,.05,'neutre');em(sam,'neutre',{lx:.2*Math.sin(t*2)});bras(sam,1,.05,.14);bras(sam,-1,.05,.14);sam.k=.0;pose(lea,Q-1.20,.75,.55,'joie');pose(hugo,Q-.62,.20,-.75,'joie');vers(lea,Q-.6,.2,.4);vers(hugo,Q-1.2,.7,.4);lea.k=hugo.k=1;ventre(lea);ventre(hugo);pose(albert,Q+1.10,.55-.25*t,.0,'doux');albert.g.rotation.y=PI*.0;albert.g.position.z=-.5+.5*t;marche(albert,t,1.1,.3);albert.k=.75;pose(yv,Q+1.35,-3.0,-.4,'doux');yv.k=.7;C([Q+.05,1.55,7.2,Q+.02,1.22,1],[Q+.03,1.46,6.4,Q+.02,1.16,1.6],u,45)},
// 2. ton cœur s'allume
(t,u)=>{rue('soir',t);pose(sam,Q+.02,2.35,.05,t>2.45?'surpris':'neutre');const k=e01(t,2.34,2.62);sam.k=1.25*k-.2*e01(t,2.7,3.2);if(k>.3)em(sam,'surpris',{ly:.5,open:.4});tete(sam,.18*k,0);mainL(sam,1,lerp(.20,.20,k),lerp(.30,.62,k),lerp(.12,.26,k));mainL(sam,-1,lerp(-.20,-.20,k),lerp(.30,.62,k),lerp(.12,.26,k));pose(lea,Q-1.20,.75,.55,'joie');pose(hugo,Q-.62,.20,-.75,'joie');lea.k=hugo.k=1;ventre(lea);ventre(hugo);pose(albert,Q+1.10,.6,0,'doux');albert.k=.75;C([Q+.10,1.32,5.0,Q+.04,1.10,2.2],[Q+.06,1.28,4.4,Q+.03,1.08,2.2],u,43)},
// 3. le mien, tous les soirs, à neuf heures pile
(t,u)=>{ch(0);const k=e01(t,5.45,5.70);rev(CH,t,0,1.15);assis(sam,CH+LX+.18,-.72,.10,k>.3?'surpris':'blase',.42);sam.k=1.1*k;if(k>.3)em(sam,'surpris',{ly:.5,open:.3});else em(sam,'blase',{lx:.6,lid:.25});vers(sam,CH+2.2,-.4,k>.3?0:.45,.12*k);HAN(sam);C([CH+.95,1.38,3.9,CH+.98,.98,-.8],[CH+.98,1.28,3.1,CH+1.02,.94,-.8],u,44)},
// 4. il éclaire toute ma chambre
(t,u)=>{ch(0);rev(CH,t);assis(sam,CH+LX+.05,-.72,.05,'surpris',.42);sam.k=1.45;em(sam,'surpris',{open:.5});for(const a of[-1,1])mainL(sam,a,a*.36,.86,.20,.6);C([CH+.15,1.60,4.6,CH+.22,1.12,-1],[CH+.12,1.62,5.1,CH+.20,1.16,-1],u,50)},
// 5. et depuis huit ans, je ne sais pas à cause de qui
(t,u)=>{ch(0);assis(sam,CH+LX+.05,-.72,.05,'perplexe',.42);sam.k=1;em(sam,'perplexe',{lx:.7*Math.sin((t-7.5)*2.2),ly:t<8.4?.6:0});tete(sam,t<8.4?.24:0,.25*Math.sin((t-7.5)*2.2));mainL(sam,1,.10,.42,.22);mainL(sam,-1,-.14,.36,.18);C([CH+.62,1.18,2.3,CH+.76,1.0,-.7],[CH+.64,1.16,2.0,CH+.77,1.0,-.7],u,42)},
// 6. ici, on ne peut rien cacher
(t,u)=>{rue('nuit',t);const L=[[lea,-1.35,1.2,.5,1],[hugo,-.70,.75,-.8,1],[albert,1.25,.9,-.5,.8],[lina,.62,.35,.6,.9],[bruno,-.2,-1.3,.1,1.2],[yv,1.5,-2.2,-.4,.7]];L.forEach(([c,x,z,r,k],i)=>{pose(c,Q+x,z,r,'surpris');c.k=k*e01(t,10.05+i*.12,10.35+i*.12);em(c,i%2?'inquiet':'surpris',{ly:.4});corps(c,q=>[q*.045,c.tl*.66,c.sf(.04,c.tl*.66)+.075])});C([Q+.05,1.75,6.4,Q+.05,1.05,0],[Q+.05,1.62,5.7,Q+.05,1.02,0],u,47)},
// 7. au cinéma, les nouveaux amoureux sont interdits
(t,u)=>{CINE(t,e01(t,12.55,12.95));C([CI-.05,1.95,5.4,CI-.05,1.65,-1],[CI-.05,1.80,4.6,CI-.05,1.45,-1],u,48)},
// 8. on ne voit plus l'écran
(t,u)=>{CINE(t,1);C([CI+.05,1.42,3.35,CI+.0,1.02,-.6],[CI+.05,1.38,3.0,CI+.0,1.0,-.6],u,48)},
// 9. Bruno, le garagiste, il brille du matin au soir
(t,u)=>{GAR(t);pose(bruno,GA-.62,.20,.42,'blase');bruno.k=1.4;em(bruno,'inquiet',{mouth:'biais',lx:.3});vers(bruno,GA+.6,.8,.4);mainL(bruno,1,.24,.80+.04*Math.sin(t*9),.32);bras(bruno,-1,.05,.16);C([GA+.05,1.55,5.4,GA+.02,1.18,-.4],[GA-.02,1.46,4.7,GA-.05,1.14,-.3],u,47)},
// 10. il doit de l'argent à toute la ville
(t,u)=>{GAR(t);DETTES(t);C([GA-.22,1.66,6.0,GA-.22,1.10,-.2],[GA-.22,1.58,5.5,GA-.22,1.07,-.1],u,47)},
// 11. même en colère, penser à quelqu'un, ça compte
(t,u)=>{GAR(t);DETTES(t,1);C([GA-.22,1.46,5.2,GA-.23,1.05,.1],[GA-.22,1.42,4.8,GA-.23,1.05,.1],u,47)},
// 12. et au bout de ma rue, une maison aux volets fermés
(t,u)=>{rue('nuit',t);pose(sam,Q+.75,lerp(3.3,2.2,u),PI,'neutre');marche(sam,t,1.1,.32);C([Q-.10,1.75,9.6,Q-.05,1.85,-6],[Q-.10,1.62,5.0,Q-.02,1.95,-6],sm(0,1,u),40)},
// 13. derrière, la lumière ne s'éteint jamais
(t,u)=>{rue('nuit',t);C([Q+.35,1.35,-1.3,Q+.40,2.05,E],[Q+.55,1.40,-2.6,Q+.52,1.95,E],u,46)},
// 14. tous les soirs, Madame Yvonne y porte une soupe
(t,u)=>{rue('nuit',t);const z=lerp(-3.6,-5.2,u);pose(yv,Q-.35,z,PI-.42,'doux');marche(yv,t,1.3,.26);const p=loc(yv,0,.42,.30);met(SO,p.x,p.y,p.z,yv.g.rotation.y);SO.anim(t);corps(yv,q=>[q*.165,yv.tl*.47,.30]);vers(yv,Q+1.2,-3,.35);C([Q+.95,1.45,-.7,Q-.12,1.25,-5.2],[Q+.80,1.45,-1.6,Q-.15,1.25,-5.6],u,47)},
// 15. et quand je lui demande pour qui
(t,u)=>{rue('nuit',t);YVS(t,0);C([Q+.05,1.42,1.9,Q+.02,1.02,-2.6],[Q+.05,1.40,1.4,Q+.02,1.02,-2.6],u,44)},
// 16. elle change de trottoir
(t,u)=>{rue('nuit',t);YVS(t,1,u);C([Q+.05,1.52,2.6,Q+.25,1.02,-2.6],[Q+.10,1.50,2.5,Q+.45,1.02,-2.6],u,46)},
// 17. moi, c'est Sam. cette année, j'ai voulu savoir
(t,u)=>{rue('jour',t);const z=lerp(1.0,2.2,u);pose(sam,Q-.05,z,.0,'doux');marche(sam,t,1.35,.42);em(sam,t>35.7?'colere':'doux',t>35.7?{brow:-.5,bang:-.5,mouth:'plat'}:{});pose(albert,Q+1.25,.2,-.7,'joie');mainL(albert,-1,-.30,1.15+.05*Math.sin(t*10),.12,.6);albert.k=.4;pose(lea,Q-1.45,-.9,.8,'doux');pose(hugo,Q-.95,-1.4,-.4,'doux');lea.k=hugo.k=.9;C([Q+.10,1.40,5.8,Q,1.08,1],[Q+.02,1.36,5.2,Q-.02,1.08,2],u,44)},
// 18. maman ? non
(t,u)=>{sal(t);DODO(t);pose(sam,SA-.62,-.95,.95,'perplexe');vers(sam,SA+.6,-.5,.5,.12);HAN(sam);sam.k=.9*e01(t,37.3,37.6);em(sam,'perplexe',{lx:.4});C([SA+.02,1.55,5.0,SA+.02,1.05,-.6],[SA+.04,1.50,4.6,SA+.04,1.03,-.6],u,47)},
// 19. elle ronfle devant sa série
(t,u)=>{sal(t);DODO(t);C([SA+.10,1.18,2.6,SA+.50,.86,-.5],[SA+.14,1.14,2.2,SA+.52,.86,-.5],u,44)},
// 20. mon ex ? je l'ai appelée
(t,u)=>{ch(0,{hem:1.0,exp:1.12});assis(sam,CH+LX+.05,-.72,.10,'inquiet',.42);sam.k=.9;em(sam,'joie',{happy:0,mouth:'sourire',brow:.3,open:.2});TEL(sam,1);mainL(sam,-1,-.14,.30,.20);tete(sam,.03,.08,.06);C([CH+.60,1.25,2.8,CH+.74,.98,-.7],[CH+.62,1.23,2.5,CH+.75,.98,-.7],u,43)},
// 21. « c'est qui ? »
(t,u)=>{rue('soir',t);pose(lina,Q+.05,1.6,-.10,'blase');em(lina,'blase',{lid:.35,lx:-.5,brow:-.2});dit(lina,t,[42.02,42.92]);TEL(lina,1);mainL(lina,-1,-.24,.18,.06);tete(lina,0,-.15,.08);pose(bruno,Q-1.2,-1.2,.4,'doux');bruno.k=1.2;C([Q+.10,1.30,4.4,Q+.05,1.06,1.5],[Q+.08,1.28,4.1,Q+.05,1.07,1.5],u,42)},
// 22. alors j'ai demandé à Inès, la boulangère
(t,u)=>{BOUL(t);C([BO+.10,1.62,5.2,BO+.12,1.10,-.8],[BO+.10,1.52,4.6,BO+.12,1.06,-.8],u,48)},
// 23. elle a réfléchi
(t,u)=>{BOUL(t);em(inesT,'perplexe',{ly:-.6,lx:.3,mouth:'plat',dis:.4});tete(inesT,-.10,-.10,.06);mainL(inesT,1,.045,1.02,.17);C([BO+.05,1.36,2.6,BO+.42,1.10,-1.2],[BO+.08,1.34,2.2,BO+.44,1.12,-1.2],u,42)},
// 24. « neuf heures… c'était l'heure de quoi ? »
(t,u)=>{BOUL(t);sam.k=.85*e01(t,47.2,47.8);dit(inesT,t,[46.98,47.68],[47.98,49.55]);if(t>49.0)em(sam,'surpris',{open:.25});C([BO+.02,1.40,3.7,BO+.04,1.08,-1],[BO+.02,1.36,3.1,BO+.03,1.08,-1],u,46)},
// 25. l'heure de dormir. j'avais peur du noir
(t,u)=>{ch(1,{hem:.88,exp:1.10});rev(CH,t);SCN.ch.P.rotation.y=.10+.0*u;auLit(samk,CH+LX+.52,LZ,'peur');em(samk,'peur',{lx:.5*Math.sin(t*3)});corps(samk,q=>[q*.08,samk.tl*.58,samk.zf(samk.tl*.58)+.10]);tete(samk,0,.55);C([CH+.25,1.55,4.9,CH+.35,1.02,-1.2],[CH+.42,1.42,3.9,CH+.52,.98,-1.2],u,47)},
// 26. mon père s'asseyait dans le couloir
(t,u)=>{ch(1,{hem:.86});rev(CH,t);SCN.ch.P.rotation.y=1.9;auLit(samk,CH+LX+.52,LZ,'doux');corps(samk,q=>[q*.08,samk.tl*.40,samk.zf(samk.tl*.4)+.10]);vers(samk,CH+DX,-2.7,.6);auSol(pereJ,CH+DX+.10,-2.72,.62,'doux');vers(pereJ,CH+.9,-1.0,.5);const k=e01(t,53.9,54.8);samk.k=1.1*k;pereJ.k=.55;if(t>53.8)em(pereJ,'doux',{happy:1});C([CH+.18,1.45,5.3,CH+.20,.98,-1.5],[CH+.18,1.40,4.9,CH+.20,.96,-1.5],u,50)},
// 27. ma veilleuse, c'était lui
(t,u)=>{ch(1,{hem:.86});auLit(samk,CH+LX+.52,LZ,'joie');em(samk,'doux',{wet:.3,blush:1.3});samk.k=1.25;corps(samk,q=>[q*.075,samk.tl*.52,samk.zf(samk.tl*.5)+.11]);tete(samk,.10,.62);C([CH-.35,1.22,1.9,CH+1.02,.86,-1.3],[CH-.30,1.16,1.3,CH+1.08,.88,-1.3],u,42)},
// 28. mon père est parti il y a huit ans, sans un mot
(t,u)=>{rue('nuit',t,{},.02);const z=lerp(.6,-1.8,u);pose(pereJ,Q-.15,z,PI,'triste');marche(pereJ,t,1.0,.38);const p=pereJ.g.position;met(VAL,p.x+.34,.05,p.z,PI/2);vise(pereJ,-1,p.x+.33,.44,p.z,1);bras(pereJ,1,.05,.12);pose(sam,Q+.55,3.05,PI+.12,'triste');em(sam,'triste');bras(sam,1,.04,.12);bras(sam,-1,.04,.12);C([Q+.30,1.62,7.0,Q+.10,1.10,0],[Q+.30,1.58,6.5,Q+.10,1.10,-1],u,45)},
// 29. « ton père nous a oubliés »
(t,u)=>{sal(t);SCN.sal.mp.lum(.0,t);pose(maman,SA+.08,.35,.55,'triste');em(maman,'triste',{lx:.55,ly:.3,mouth:'plat'});vers(maman,SA+2.5,1.6,.5,.10);croise(maman);dit(maman,t,[61.19,62.6]);pose(sam,SA-.72,.10,1.10,'triste');vers(sam,SA+.1,.4,.5);bras(sam,1,.04,.12);bras(sam,-1,.04,.12);em(sam,'triste',{wet:.6,lx:.4});C([SA-.20,1.42,4.6,SA-.22,1.06,.2],[SA-.14,1.38,3.9,SA-.18,1.07,.2],u,45)},
// 30. depuis, je le déteste
(t,u)=>{ch(0);assis(sam,CH+LX+.05,-.72,.0,'colere',.42);em(sam,'colere',{wet:.5});tete(sam,.10,0);for(const a of[-1,1]){mainL(sam,a,a*.13,.22,.24);sam.main[a].scale.set(1,.72,1.15)}C([CH+.74,1.12,2.2,CH+.77,.98,-.7],[CH+.75,1.08,1.7,CH+.77,.99,-.7],u,41)},
// 31. le jour
(t,u)=>{rue('jour',t);pose(sam,Q,lerp(.2,.7,u),.0,'colere');marche(sam,t,1.5,.45);em(sam,'colere');pose(lea,Q-1.0,-1.4,.6,'joie');pose(hugo,Q+1.1,-1.6,-.6,'joie');lea.k=hugo.k=1;C([Q+.05,1.38,4.6,Q,1.06,.5],[Q+.05,1.36,4.3,Q,1.06,.7],u,43)},
// 32. la nuit, tout le temps
(t,u)=>{ch(0);rev(CH,t);auLit(sam,CH+LX+.50,LZ,'colere');em(sam,'colere',{lid:.05});croise(sam);tete(sam,.05,.75);C([CH+.30,1.42,3.9,CH+.75,.95,-1.2],[CH+.40,1.36,3.3,CH+.85,.93,-1.2],u,45)},
// 33. et lui, il pensait à moi tous les soirs ?
(t,u)=>{ch(0);rev(CH,t);assis(sam,CH+LX+.05,-.72,.05,'triste',.42);sam.k=1.15*e01(t,67.2,67.6);em(sam,'triste',{ly:.55,wet:.9,brow:.6});tete(sam,.26,0);mainL(sam,1,.13,.46,.20);mainL(sam,-1,-.13,.46,.20);C([CH+.68,1.28,3.0,CH+.76,.98,-.7],[CH+.70,1.22,2.5,CH+.77,.98,-.7],u,43)},
// 34. et il n'est jamais revenu ? c'était encore pire
(t,u)=>{ch(0);rev(CH,t);SCN.ch.P.rotation.y=1.9;assis(sam,CH+LX+.18,-.72,-.75,'triste',.42);sam.k=1;em(sam,'triste',{wet:1,tear:e01(t,69.4,70.4),lx:-.5});vers(sam,CH+DX,-2.6,.6);HAN(sam);C([CH+.20,1.55,5.1,CH+.14,1.05,-1.3],[CH+.18,1.50,4.6,CH+.12,1.05,-1.3],u,49)},
// 35. j'ai réveillé maman
(t,u)=>{sal(t);DODO(t,e01(t,71.9,72.2));REV(t);C([SA-.02,1.48,4.4,SA+.16,1.0,-.4],[SA+.0,1.42,3.9,SA+.18,1.0,-.4],u,46)},
// 36. « il est où ? » elle n'a pas répondu
(t,u)=>{sal(t);DODO(t,1);REV(t,1);dit(sam,t,[73.10,73.80]);C([SA+.06,1.34,3.5,SA+.14,1.0,-.4],[SA+.06,1.32,3.1,SA+.18,1.0,-.4],u,45);secoue(t,73.15,.014)},
// 37. elle a regardé par la fenêtre
(t,u)=>{sal(t);DODO(t,1);const k=e01(t,75.2,75.8);em(maman,'triste',{lx:-.6*k,wet:1,mouth:'vague'});tete(maman,.02,lerp(.1,-.85,k),0);C([SA+.05,1.24,2.5,SA+.40,.98,-.6],[SA-.02,1.24,2.4,SA+.28,1.02,-.7],u,46)},
// 38. au bout de la rue. les volets fermés
(t,u)=>{sal(t);SCN.sal.ferme.visible=true;pose(sam,SA-1.10,-.55,PI-.30,'surpris');sam.k=.2;C([SA-.42,1.46,2.0,SA-.45,1.45,-5],[SA-.45,1.52,.75,SA-.45,1.62,-9],sm(.0,.95,u),40)},
// 39. j'ai couru
(t,u)=>{rue('nuit',t);const z=lerp(1.2,-1.4,u);pose(sam,Q-.12,z,PI,'colere');marche(sam,t,2.5,.85);sam.corps.rotation.x=.20;C([Q+.35,1.35,z+3.7,Q-.05,1.35,-4],[Q+.30,1.35,z+3.5,Q-.05,1.35,-4],0,46)},
// 40. j'ai frappé
(t,u)=>{rue('nuit',t);PORTE(t,0);SAMP(t,'colere',{},.08,1.02);const j=Math.max(0,Math.sin((t-78.87)*21));vise(sam,-1,HX+.16,1.28,E+.30+.16*j,.8);sam.main[-1].scale.set(1,.72,1.15);bras(sam,1,.05,.14);C([HX+1.25,1.48,E+3.7,HX+.20,1.22,E+.4],[HX+1.2,1.46,E+3.5,HX+.20,1.22,E+.4],u,45)},
// 41. et mon père a ouvert
(t,u)=>{rue('nuit',t);const k=e01(t,79.65,80.25);PORTE(t,k);PER(t,'doux',{mouth:'plat'});SAMD(t,'surpris');DUO(u,5.0,4.3)},
// 42. huit ans, à trois cents mètres de chez moi
(t,u)=>{rue('nuit',t,FACE);PORTE(t);REVERS(t);em(sam,'surpris',{wet:.6,open:.2,brow:.8});C([HX+.10,1.50,E-.75,HX+.12,1.12,E+1.4],[HX+.10,1.46,E-.45,HX+.12,1.13,E+1.4],u,46)},
// 43. j'avais toutes mes insultes prêtes
(t,u)=>{rue('nuit',t);PORTE(t);PER(t,'doux',{mouth:'plat'});SAMP(t,'colere',{wet:.4});poings(sam);COTE(u,3.4,3.1)},
// 44. il m'a souri
(t,u)=>{rue('nuit',t);PORTE(t);PER(t,'doux',{mouth:t>85.1?'sourire':'plat',happy:0});C([HX+.30,1.52,E+2.9,HX+.05,1.42,E+.2],[HX+.26,1.52,E+2.4,HX+.04,1.45,E+.2],u,42)},
// 45. « bonjour, monsieur. vous venez pour la lumière ? »
(t,u)=>{rue('nuit',t);PORTE(t);PER(t,'doux',{});dit(pere,t,[86.5,87.45],[87.8,89.0]);if(t>87.7)mainL(pere,1,.17,.60,.26);SAMD(t,'perplexe');DUO(u,4.5,3.9)},
// 46. derrière moi, maman pleurait
(t,u)=>{rue('nuit',t,FACE);PORTE(t);REVERS(t,1);C([HX+.22,1.62,E-1.05,HX+.25,1.12,E+1.8],[HX+.23,1.58,E-.80,HX+.26,1.13,E+1.8],u,47)},
// 47. « je ne t'ai pas menti, Sam »
(t,u)=>{rue('nuit',t,{hem:1.2,pts:[[HX+.75,1.4,E+1.3,1.5,0xffc983,6]]});PORTE(t);pose(maman,HX+.78,E+2.7,PI-.05,'triste');em(maman,'triste',{wet:1,tear:1});tete(maman,.0,0);ventre(maman,.60,.03);dit(maman,t,[91.9,93.6]);pose(albert,HX-.6,E+9,PI,'neutre');albert.g.visible=false;C([HX+.62,1.28,E+.55,HX+.76,1.10,E+2.7],[HX+.64,1.26,E+.80,HX+.76,1.12,E+2.7],u,42)},
// 48. « il nous a oubliés »
(t,u)=>{rue('nuit',t);PORTE(t);PER(t,'perplexe',{lx:.5,mouth:'sourire',dis:.3});vers(pere,HX+2.5,E+1.5,.5);MAM(t,{},1.32,2.20);SAMP(t,'surpris',{wet:.8},.72,1.45);vers(sam,HX+1.5,E+2.4,.4);C([HX+.74,1.72,E+6.7,HX+.76,1.18,E+1],[HX+.74,1.66,E+6.2,HX+.76,1.18,E+1],u,45)},
// 49. « il est malade »
(t,u)=>{rue('nuit',t);PORTE(t);PER(t,'doux',{lx:.2,mouth:'sourire'});C([HX+.22,1.52,E+2.7,HX+.03,1.42,E+.2],[HX+.18,1.52,E+2.4,HX+.03,1.44,E+.2],u,40)},
// 50. « il m'a fait promettre de ne rien te dire »
(t,u)=>{lieu('sal');PIJ(SA,{hem:1.25,hc:0xffd8b0,exp:.95,teinte:[1.08,.98,.84],vig:.62,fog:[0x6a5048,20,70]});SCN.sal.mp.lum(0,t);SCN.sal.ecr.material.color.set(0x2a2a3a);pose(pereJ,SA-.36,.35,1.25,'emu');pose(maman,SA+.36,.38,-1.25,'triste');for(const [c,x] of[[pereJ,.4],[maman,-.4]]){vers(c,SA+x,.35,.3);}em(pereJ,'triste',{wet:.8,lx:.3});em(maman,'triste',{wet:1,tear:.8,lx:-.3});dit(pereJ,t,[96.8,98.6]);for(const a of[-1,1]){vise(pereJ,a,SA-.045,.80,.36-a*.06,1);vise(maman,a,SA+.045,.77,.36+a*.06,1)}C([SA+.12,1.42,4.3,SA,1.06,.3],[SA+.06,1.40,3.7,SA,1.08,.3],u,43)},
// 51. « il préférait que tu le détestes »
(t,u)=>{pe({hem:1.5,exp:1.16,teinte:[1.06,.98,.86],vig:.62});SCN.pe.P.rotation.y=.06;assis(pereJ,PE+LX+.05,-.72,.05,'triste',.42);em(pereJ,'triste',{ly:.5,wet:1,tear:1});tete(pereJ,.22,0);const p=feuille(MO,pereJ,0,.36,.25,-1.0,.9);corps(pereJ,q=>[q*.14,pereJ.tl*.33,.25]);C([PE+.45,1.42,4.1,PE+.72,.98,-.7],[PE+.55,1.36,3.4,PE+.75,.98,-.7],u,45)},
// 52. « plutôt que tu le voies t'oublier »
(t,u)=>{rue('nuit',t,FACE);PORTE(t);REVERS(t);em(sam,'triste',{wet:1,tear:e01(t,101.1,102.0),mouth:'vague',brow:.7});C([HX+.14,1.40,E-.20,HX+.13,1.15,E+1.4],[HX+.13,1.37,E+.08,HX+.13,1.16,E+1.4],u,46)},
// 53. et là, j'ai vu son cœur
(t,u)=>{rue('nuit',t);PORTE(t);PER(t,'doux',{});pere.k=1.35;C([HX+.20,1.38,E+2.5,HX+.03,1.25,E+.2],[HX+.14,1.32,E+1.9,HX+.03,1.18,E+.2],u,42)},
// 54. il brillait si fort que ça passait à travers les volets
(t,u)=>{rue('nuit',t,{},1.25);PORTE(t);PER(t,'doux',{});pere.k=1.4;SAMP(t,'surpris',{},.68,1.45);MAM(t,{},1.45,2.5);C([Q+.35,1.45,E+5.6,Q+.05,1.75,E],[Q+.45,1.85,E+8.4,Q+.05,2.15,E],sm(0,1,u),48)},
// 55. « il ne s'éteint jamais »
(t,u)=>{rue('nuit',t);PORTE(t);PER(t,'doux',{ly:t>108.3?.25:0});pere.k=1.2;if(t>107.9){tete(pere,.14,.05);mainL(pere,1,.17,.52,.24)}dit(pere,t,[108.4,109.85]);C([HX+.42,1.50,E+3.1,HX+.06,1.32,E+.2],[HX+.36,1.48,E+2.7,HX+.05,1.34,E+.2],u,42)},
// 56. « quelqu'un doit beaucoup m'aimer »
(t,u)=>{rue('nuit',t);PORTE(t);PER(t,'doux',{});pere.k=1.2;mainL(pere,1,.17,.52,.24);dit(pere,t,[110.3,111.75]);SAMP(t,'triste',{wet:1,tear:1});COTE(u,3.3,2.9)},
// 57. c'était moi
(t,u)=>{rue('nuit',t,FACE);PORTE(t);REVERS(t);sam.clin=0;em(sam,'surpris',{wet:1,tear:1,brow:1,mouth:'vague',open:.1});C([HX+.13,1.36,E-.05,HX+.12,1.15,E+1.4],[HX+.12,1.32,E+.24,HX+.12,1.17,E+1.4],u,44)},
// 58. huit ans que je le détestais, jour et nuit
(t,u)=>{rue('nuit',t,{},.75+.5*Math.abs(Math.sin((t-113.7)*2.6)));pose(sam,Q+.05,2.9,.0,'colere');em(sam,'colere',{wet:.5});poings(sam);tete(sam,.08,0);C([Q+.35,1.42,6.4,Q+.12,1.38,0],[Q+.32,1.40,5.9,Q+.12,1.40,0],u,46)},
// 59. la lumière au bout de la rue, c'était ma colère
(t,u)=>{rue('nuit',t,{},1.15);PORTE(t);PER(t,'doux',{});SAMP(t,'triste',{},.68,1.45);MAM(t,{},1.45,2.5);C([Q+.35,1.7,E+7.5,Q+.05,1.85,E],[Q+.0,3.0,E+15.5,Q+.0,2.3,E],sm(0,1,u),44)},
// 60. j'allais partir
(t,u)=>{rue('nuit',t);PORTE(t);PER(t,'doux',{});pose(sam,HX+.45,E+lerp(1.55,2.1,u),-.0+.35,'triste');marche(sam,t,1.1,.3);em(sam,'triste',{wet:1,tear:1,ly:.4});tete(sam,.2,0);C([HX+.75,1.45,E+5.3,HX+.22,1.16,E+1],[HX+.75,1.43,E+5.2,HX+.22,1.16,E+1],u,45)},
// 61. et un réveil a sonné. neuf heures
(t,u)=>{pe({hem:1.0,exp:1.12,pts:[[PE+1.6,1.2,.4,1.6,0xffc890,4]]});rev(PE,t,1,1.35);C([PE+LX+1.02,.86,.62,PE+LX+1.20,.70,LZ+.4],[PE+LX+1.08,.80,.26,PE+LX+1.20,.71,LZ+.4],u,38)},
// 62. il a sorti un vieux papier de sa poche
(t,u)=>{rue('nuit',t);PORTE(t);PER(t,'doux',{ly:.4,mouth:'plat'});pere.k=1;const k=e01(t,122.2,123.1);tete(pere,.20,0);if(k<.12)mainL(pere,1,.14,.20,.15);else{const p=feuille(MO,pere,lerp(.12,.02,k),lerp(.26,.46,k),lerp(.18,.26,k),-.95,lerp(.6,1,k));mainL(pere,1,lerp(.16,.15,k),lerp(.22,.42,k),lerp(.18,.25,k));if(k>.8)mainL(pere,-1,-.13,.42,.25)}if(k<=.8)bras(pere,-1,.05,.12);SAMD(t,'triste',{wet:1});DUO(u,4.6,4.0)},
// 63. « pense à Sam. c'est ton fils »
(t,u)=>{rue('nuit',t,{hem:1.7,pts:[[HX,2.0,E+.2,1.1,0xffe0b0,4]]});PORTE(t);PER(t,'doux',{});SAMP(t,'triste',{wet:1},.05,1.75);dit(pere,t,[124.7,125.6],[126,126.9]);pere.k=0;const p=feuille(MO,pere,0,.50,.44,-.95,.74);for(const a of[-1,1])mainL(pere,a,a*.172,.43,.40);pere.cou.visible=false;cam.fov=58;cam.updateProjectionMatrix();cam.position.set(p.x+.01,p.y+lerp(.36,.34,u),p.z-lerp(.215,.20,u));cam.lookAt(p.x,p.y-.005,p.z+.01)},
// 64. « il a peur du noir »
(t,u)=>{rue('nuit',t);PORTE(t);PER(t,'emu',{ly:.5,wet:.5});LIT(t);dit(pere,t,[127.3,128.3]);SAMP(t,'triste',{wet:1,tear:1,mouth:'vague'});COTE(u,3.2,2.9)},
// 65. il a fermé les yeux
(t,u)=>{rue('nuit',t);PORTE(t);PER(t,'doux',{});LIT(t);tete(pere,.06,0);const k=e01(t,129.4,129.7);pere.clin=0;if(k>.5)em(pere,'doux',{eye:.05,brow:.4,mouth:'plat'});else em(pere,'doux',{ly:.3});C([HX+.14,1.52,E+2.2,HX+.03,1.44,E+.2],[HX+.10,1.52,E+1.9,HX+.03,1.46,E+.2],u,40)},
// 66. et mon cœur s'est allumé, devant lui
(t,u)=>{rue('nuit',t);PORTE(t);PER(t,'doux',{eye:.05,brow:.4,mouth:'sourire'});pere.clin=0;LIT(t);const k=e01(t,130.75,131.25);SAMP(t,'surpris',{wet:1,tear:1,ly:.4*k,open:.2});sam.k=1.35*k;COTE(u,3.4,3.0)},
// 67. il a regardé le papier. il m'a regardé
(t,u)=>{rue('nuit',t);PORTE(t);const k=e01(t,133.6,133.95);PER(t,'perplexe',{ly:lerp(.6,.1,k),mouth:'plat',dis:.2});LIT(t);tete(pere,lerp(.26,.10,k),.06*k);SAMD(t,'triste',{wet:1});sam.k=1.2;DUO(u,4.4,3.7)},
// 68. « ah… ça marche. »
(t,u)=>{rue('nuit',t);PORTE(t);const k=e01(t,136.5,137);PER(t,'emu',{wet:.8*k+.2,brow:.7,mouth:k>.4?'sourire':'o',open:.2,ly:.1});LIT(t);dit(pere,t,[135.75,136.35],[136.85,137.7]);tete(pere,.10,.05,.05*k);C([HX+.18,1.52,E+2.5,HX+.04,1.42,E+.2],[HX+.12,1.52,E+1.95,HX+.03,1.45,E+.2],u,40)},
// 69. le lendemain, il m'avait encore oublié
(t,u)=>{rue('jour',t);PORTE(t);PER(t,'doux',{mouth:'sourire'});pere.k=.9;mainL(pere,-1,-.32,1.02+.03*Math.sin(t*9),.18,.7);SAMD(t,'doux',{wet:.7});const p=loc(sam,-.14,.36,.28);met(SAC,p.x,p.y-.14,p.z,.2);mainL(sam,-1,-.24,.42,.24);mainL(sam,1,-.02,.34,.27);DUO(u,4.9,4.3)},
// 70. et maintenant, c'est lui qui a peur du noir
(t,u)=>{pe({hem:.95,exp:1.14});rev(PE,t);SCN.pe.P.rotation.y=.10;auLit(pere,PE+LX+.50,LZ,'peur');em(pere,'peur',{lx:.5*Math.sin(t*3)});corps(pere,q=>[q*.09,pere.tl*.56,pere.zf(pere.tl*.56)+.09]);tete(pere,0,.55);C([PE+.25,1.55,4.9,PE+.35,1.02,-1.2],[PE+.42,1.42,3.9,PE+.52,.98,-1.2],u,47)},
// 71. à neuf heures, je m'assois dans son couloir
(t,u)=>{FINAL(t);C([PE+.18,1.45,5.3,PE+.20,.98,-1.5],[PE+.18,1.40,4.9,PE+.20,.96,-1.5],u,50)},
// 72. et je pense à lui
(t,u)=>{FINAL(t);C([PE-.25,1.02,1.7,PE+DX+.12,.74,-2.7],[PE-.32,.98,1.2,PE+DX+.12,.74,-2.7],u,38)},
// 73. très fort
(t,u)=>{FINAL(t);C([PE+.20,1.32,4.6,PE+.24,.96,-1.5],[PE+.18,1.46,5.5,PE+.20,1.02,-1.5],sm(0,1,u),50)}];
// ---------- mises en scène partagées ----------
function CINE(t,k){lieu('cine');lum({hem:.60,hc:0x9a88d8,hs:0x50304a,cle:.42,cc:0xa8c4ff,dir:[.2,1.4,3.6],cible:[CI,0,-.6],fog:[0x1c1028,20,70],sat:1.12,vig:.5,bl:.5,exp:1.10});const L=[[bruno,-2,0],[yv,-1,0],[albert,1,0],[lea,0,1,1],[hugo,1,1,1],[maman,-1,1],[ines,2,1],[lina,-1,2],[sam,0,2],[inesT,9,2]];for(const [c,i,r,am] of L){if(i>5)continue;const [z,y]=RG[r],b=r===1?.0:0;assis(c,CI+(i+b)*.64-(r===1?.32:r===2?.0:0)+(r===0?.32:0),z+.04,0,'neutre',.26+y);if(am){em(c,'joie',{open:.15,blush:1.8});vers(c,CI+(c===lea?1:-1)*3,z+2,.55);c.k=1.55*k;bras(c,c===lea?1:-1,-.7,.06,-.5);bras(c,c===lea?-1:1,-.7,.06,-.5)}else{const cote=c.g.position.x>CI?-1:1;em(c,k>.4?'colere':'doux',k>.4?{eye:.10,mouth:'moue'}:{});if(k>.2){tete(c,.05,-cote*.25*k);corps(c,q=>q===cote?[q*lerp(.14,.055,k),c.tl*lerp(.4,1.20,k),lerp(.2,.33,k)]:[q*.12,c.tl*.28,.22])}else corps(c,q=>[q*.12,c.tl*.28,.22])}}}
function GAR(t){lieu('gar');lum({hem:1.05,hc:0xc0cce8,hs:0x6a6070,cle:.85,cc:0xfff0d8,dir:[-.8,1.7,3.6],cible:[GA,0,-.5],fog:[0x3a4460,20,70],sat:1.12,vig:.46,bl:.44,exp:1.04})}
function DETTES(t,f=0){pose(bruno,GA-.24,.18,.02,'inquiet');bruno.k=f?1.7:1.45;em(bruno,'inquiet',{lx:.6*Math.sin(t*3),open:.3,mouth:'vague'});for(const a of[-1,1])mainL(bruno,a,a*.32,.88,.16,.6);const L=[[albert,-1.16,.62,1.05,D1,1],[yv,.70,.86,-1.10,D2,-1],[lina,-.72,1.18,2.2,D3,1]];L.forEach(([c,x,z,r,o,m],i)=>{if(i===2)return;pose(c,GA+x,z,r,'colere');vers(c,GA-.24,.18,.4);em(c,'colere',{open:.3+.4*Math.abs(Math.sin(t*7+i)),mouth:'ouvert',lx:m*.3});const y=.92+.05*Math.sin(t*(f?14:9)+i*2),p=loc(c,m*.16,y,.33);met(o,p.x,p.y+.07,p.z,0);o.rotation.set(PI/2,0,0);o.rotation.order='YXZ';o.rotation.y=r*.0-m*-.15;mainL(c,m,m*.16,y-.10,.32);bras(c,-m,.05,.14);if(f){mainL(c,-m,-m*.22,1.08+.05*Math.sin(t*15+i),.18,.7);c.main[-m].scale.set(1,.72,1.15)}c.k=0})}
function YVS(t,m,u=0){pose(sam,Q-.48,-2.35,.95,'perplexe');vers(sam,Q+.5,-2.5,.4);em(sam,'perplexe',{lx:.4,open:.4,mouth:m?'moue':'ouvert'});if(!m)sam.parle=1;mainL(sam,1,.20,.62,.26);bras(sam,-1,.05,.14);if(!m){pose(yv,Q+.42,-2.55,-.45,'inquiet');em(yv,'inquiet',{lx:-.5,mouth:'plat'});vers(yv,Q-.4,-2.2,.4)}else{pose(yv,Q+lerp(.55,1.55,u),lerp(-2.45,-2.1,u),1.15,'blase');marche(yv,t,1.9,.34);em(yv,'inquiet',{lx:.5,mouth:'plat'});tete(yv,-.12,.1)}const p=loc(yv,0,.42,.30);met(SO,p.x,p.y,p.z,yv.g.rotation.y);SO.anim(t);corps(yv,q=>[q*.165,yv.tl*.47,.30])}
function DODO(t,k=0){const x=SA+.62-.0,z=-.47;assis(maman,x,z,-.45,k>.5?'surpris':'vide',.27);if(k<.5){maman.clin=0;em(maman,'vide',{eye:.05,mouth:'o',open:.3+.6*(.5+.5*Math.sin(t*2.6)),brow:.2});tete(maman,-.16+.05*Math.sin(t*2.6),0,.22);corps(maman,q=>[q*.10,maman.tl*.30,.20])}else{em(maman,'triste',{wet:.7,lx:-.4,mouth:'plat',brow:.6});vers(maman,SA-.4,.1,.5,-.05);corps(maman,q=>[q*.10,maman.tl*.32,.20])}}
function REV(t,k=0){pose(sam,SA-.32,.18,1.95,'triste');vers(sam,SA+.6,-.45,.4,.16);sam.k=.6;em(sam,k?'colere':'inquiet',{wet:.8,lx:.4,open:.6});if(!k){const j=.03*Math.sin(t*20);mainL(sam,-1,-.10,.72,.36+j);bras(sam,1,.05,.16)}else poings(sam)}
function TEL(c,a){c.g.updateMatrixWorld(true);const p=c.tete.localToWorld(V(a*(c.Rr*.93+.045),-.04,.075));met(TE,p.x,p.y,p.z,0);c.tete.getWorldQuaternion(TE.quaternion);TE.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-.12,a*1.15,0)));const q=c.tete.localToWorld(V(a*(c.Rr*.93+.085),-.125,.070));vise(c,a,q.x,q.y,q.z,1.2)}
function BOUL(t){lieu('boul');SCN.boul.ouvert.visible=false;PIJ(BO,{pts:[[BO+.4,2.0,.6,1.8,0xffc080,6]]});pose(sam,BO-.55,-.70,1.15,'inquiet');vers(sam,BO+.5,-1.4,.5);em(sam,'inquiet',{lx:.4,mouth:'plat'});bras(sam,-1,.05,.14);mainL(sam,1,.16,.50,.26);pose(inesT,BO+.52,-1.38,-.42,'doux');vers(inesT,BO-.5,-.6,.45);em(inesT,'doux',{lx:-.35,blush:1.6});corps(inesT,q=>[q*.12,inesT.tl*.40,.21])}
function REVERS(t,m=0){pose(sam,HX+(m?-.10:.12),E+1.40,-.0,'surpris');sam.g.rotation.y=PI;tete(sam,-.14,0);bras(sam,1,.04,.14);bras(sam,-1,.04,.14);em(sam,'triste',{wet:.8,brow:.6});if(m){MAM(t,{},.60,2.25);maman.g.rotation.y=PI-.05}}
function LIT(t){feuille(MO,pere,0,.46,.26,-.95);for(const a of[-1,1])mainL(pere,a,a*.155,.42,.25)}
function COTE(u,a,b){sam.g.rotation.y=PI-.62;const w=sam.cou.rotation.x;vers(sam,HX,E+.2,.75,w);pere.g.rotation.y=.40;const d=lerp(a,b,u*u*(3-2*u)),q=[HX+d,1.40,E+1.0+d*.16,HX+.06,1.17,E+.76];C(q,q,0,46)}
function FINAL(t){const k=e01(t,147.0,148.3);pe({hem:.95,exp:1.12});rev(PE,t);SCN.pe.P.rotation.y=1.9;auLit(pere,PE+LX+.50,LZ,'doux');em(pere,k>.4?'emu':'inquiet',{wet:.3+.6*k,...(k>.4?{mouth:'sourire'}:{})});corps(pere,q=>[q*.09,pere.tl*.36,pere.zf(pere.tl*.36)+.09]);vers(pere,PE+DX,-2.7,.6,.10*k);pere.k=1.3*k;auSol(sam,PE+DX+.10,-2.72,.62,'doux');vers(sam,PE+.9,-1.0,.5);if(t>146.6){sam.clin=0;em(sam,'emu',{eye:.05,wet:0,tear:e01(t,147.2,148.4),mouth:'sourire'})}}
// MINIATURE
function MINI(){const t=3;rue('nuit',t,{},1.1);pose(sam,Q+.18,2.6,-.12,'surpris');em(sam,'surpris',{ly:.45,open:.8,wet:.4});sam.clin=0;sam.k=1.0;tete(sam,.10,0);for(const a of[-1,1])mainL(sam,a,a*.27,.72,.24,.7);C([Q+.10,1.10,5.55,Q+.05,1.24,2],[Q+.10,1.10,5.55,Q+.05,1.24,2],0,40)}
// ---------- boucle ----------
window.SHT=[...T0,FINF];
function poser(t){let i=T0.length-1;while(i&&t<T0[i]-1e-4)i--;const a=T0[i],b=T0[i+1]??FINF;range();cam.up.set(0,1,0);for(const c of TOUS){c.g.visible=false;c.cou.visible=true;c.k=0}lueurs(t,0,0,0);pluie(0,null);if(t>900)MINI();else PL_[i](t,cl((t-a)/(b-a)),t-a);for(const c of TOUS)if(c.g.visible)vit(c,t>900?3:t);eclats(t);return i+1}
window.rendreImage=t=>{const i=poser(t);peindre(t);return i};
window.verif=(a,b,p=.1)=>{window.VERIF=1;const D={};for(let t=a;t<b;t+=p){const n=poser(t);for(const [x,k,y,l,e] of collisions()){const q=[n,x,k,y,l].join(' '),o=D[q]=D[q]||{n:0,max:0,t:0};o.n++;if(e>o.max){o.max=e;o.t=+t.toFixed(2)}}}return Object.entries(D).sort((a,b)=>b[1].max-a[1].max).map(([k,v])=>k+' | '+v.max+' @'+v.t+' x'+v.n)};
window.pret=true;
