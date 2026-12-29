// LES FLÈCHES — film complet, calé sur voix/v.mp3
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,rb,lum,peindre,halo,HALO,CLE} from './base.js';
import {perso,pose,assis,bras,index,vise,marche,vit,TOUS,EM} from './persos.js';
import {collisions} from './collisions.js';
import {pluie} from './decors.js';
import {OBJ,range,met,lueurs,cadreur as C,lieu,SCN,V,objet} from './kit.js';
import {Q,F,B,I,TM,moi,moiM,ines,hugo,gars,lea,ami,dame,papy,petite,dard,nomme,flO,carton,tas,glace,gateau} from './lieux.js';
const FH=flO('HUGO'),FT=flO('TOM'),FL=flO('MAX'),FX=flO(''),BO=carton(),TA=tas(),GL=glace(),GA=gateau(9);
Object.assign(CLE.shadow.camera,{left:-7,right:7,top:7,bottom:-7,far:40});CLE.shadow.mapSize.set(2048,2048);
// ---------- outils ----------
const tete=(c,y=0,x=0,z=0)=>c.cou.rotation.set(x,y,z),em=(c,e,o={})=>{c.em={...EM[e],...o}},e01=(t,a,b)=>sm(a,b,t);
const vers=(c,x,z,k=.8,inc=0)=>{const p=c.g.position;let a=Math.atan2(x-p.x,z-p.z)-c.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));c.cou.rotation.set(inc,cl(a*k,-1,1),0)};
const dit=(c,t,...L)=>{c.parle=L.some(([a,b])=>t>a&&t<b);if(c.parle)c.em.mouth='ouvert'};
const corps=(c,L)=>{c.g.updateMatrixWorld(true);for(const q of[-1,1]){const m=c.corps.localToWorld(V(...L(q)));vise(c,q,m.x,m.y,m.z,1.3)}};
const ventre=(c,k=.5,e=.055)=>corps(c,q=>[q*e,c.tl*k,c.zf(c.tl*k)+.06]);
const HAN=c=>corps(c,q=>[q*.13,c.tl*.36,c.zf(c.tl*.36)+.05]);
const croise=c=>corps(c,q=>[-q*.10,c.tl*(.60+q*.035),c.zf(c.tl*.6)+.085+q*.02]);
const mainL=(c,a,x,y,z,p=1.1)=>{c.g.updateMatrixWorld(true);const m=c.corps.localToWorld(V(x,y*c.tl,z));vise(c,a,m.x,m.y,m.z,p)};
const pointe=(c,a,x,y,z)=>{const s=c.g.localToWorld(V(a*.19,c.jl+c.tl*.83,0)),d=V(x,y,z).sub(s).normalize().multiplyScalar(c.lb*1.85).add(s);vise(c,a,d.x,d.y,d.z,.4);index(c,a,1)};
const secoue=(t,t0,k=.02)=>{const j=t>t0?Math.exp(-(t-t0)*5):0;cam.position.y+=k*j*Math.sin(t*70)};
const QY=(a)=>new THREE.Quaternion().setFromAxisAngle(V(0,1,0),a);
// flèche tenue : l'étiquette pend toujours droite, tournée vers ry
const tenue=(o,x,y,z,rx,ry,rz,face=0,s=1)=>{met(o,x,y,z,ry,rx,rz,s);const q=o.quaternion.clone().invert();o.pl.quaternion.copy(q.clone().multiply(QY(face)));o.pl.position.set(0,.19,0).add(V(Math.sin(face)*.020,0,Math.cos(face)*.020).applyQuaternion(q));return o};
const pos=c=>{c.g.updateMatrixWorld(true);return c};
const nuque=(c,i=0)=>{pos(c);const p=c.fl[i].pl.localToWorld(V(0,-.055,0)),n=V(0,0,-1).applyQuaternion(c.corps.getWorldQuaternion(new THREE.Quaternion()));return [p,n]};
const PRES=(c,i,u,a,b,f=30,lx=0,ly=0)=>{const [p,n]=nuque(c,i),r=V(-n.z,0,n.x),q=d=>[p.x+n.x*d+r.x*lx,p.y+.03+ly,p.z+n.z*d+r.z*lx];C([...q(a),p.x,p.y,p.z],[...q(b),p.x,p.y,p.z],u,f)};
// ---------- lumières ----------
const JOUR=(o={})=>lum({hem:1.95,hc:0xeaf4ff,hs:0xb0987c,cle:1.75,cc:0xfff0d0,dir:[-1.5,2.6,3.0],cible:[Q,0,-1],fog:[0xcfe4f0,26,80],sat:1.13,vig:.36,bl:.24,exp:.92,...o});
const SOIR=(o={})=>lum({hem:1.65,hc:0xffdcc4,hs:0x9a6a60,cle:2.05,cc:0xffbe80,dir:[-2.5,1.8,2.6],cible:[Q,0,-1],fog:[0xf4c8a0,24,76],sat:1.13,vig:.44,bl:.34,exp:.94,pts:[[Q+2.3,2.7,-2.5,2.2,0xffb868,6],[Q-2.3,2.7,-2.5,2.2,0xffb868,6]],...o});
const NUIT=(o={})=>lum({hem:1.45,hc:0xa8b8f4,hs:0x74789e,cle:1.10,cc:0xc4d0fa,dir:[-1.4,2.3,2.8],cible:[Q,0,-1],fog:[0x2a3468,18,66],sat:1.10,vig:.48,bl:.46,exp:1.10,pts:[[Q+2.3,2.6,-2.4,6,0xffb868,7],[Q-2.3,2.6,-2.4,6,0xffb868,7],[Q+.1,1.7,2.6,1.1,0xffd9b8,5]],...o});
const SAL=(o={})=>lum({hem:1.80,hc:0xfff0e0,hs:0x9a7a88,cle:1.35,cc:0xffe4c0,dir:[-.7,1.7,3.6],cible:[F,0,-.6],fog:[0xf0d8c0,20,70],sat:1.12,vig:.42,bl:.30,exp:.94,pts:[[F,2.0,.3,2.4,0xffc080,6]],...o});
const BAIN=(o={})=>lum({hem:2.05,hc:0xffffff,hs:0xa8b0b8,cle:1.15,cc:0xfff4e0,dir:[-.6,1.6,3.6],cible:[B,0,-1.4],fog:[0xd8e4ee,20,70],sat:1.12,vig:.40,bl:.26,exp:.93,...o});
const TJ=(o={})=>lum({hem:2.0,hc:0xfff8ec,hs:0x988a80,cle:1.4,cc:0xffeccc,dir:[-.8,1.6,3.8],cible:[TM,0,-.6],fog:[0xcfe2f2,20,70],sat:1.10,vig:.42,bl:.26,exp:.95,...o});
const TN=(o={})=>lum({hem:1.15,hc:0x98a8ea,hs:0x544c6c,cle:.85,cc:0xb8c4ff,dir:[-.8,1.6,3.8],cible:[TM,0,-.6],fog:[0x26305c,20,70],sat:1.08,vig:.5,bl:.42,exp:1.08,pts:[[TM+1.7,1.2,-1.1,3.6,0xffb868,6]],...o});
const INE=(o={})=>lum({hem:1.60,hc:0xf4d8e8,hs:0x80607c,cle:1.15,cc:0xffdcc0,dir:[-.7,1.7,3.6],cible:[I,0,-.6],fog:[0x4a3a60,20,70],sat:1.12,vig:.46,bl:.36,exp:.99,pts:[[I+1.9,1.25,-.9,3.2,0xffb868,6],[I-.9,2.1,-.8,1.6,0xffc890,5]],...o});
const quai=(m,t,o)=>{lieu('quai');SCN.quai.anime(t,m);({jour:JOUR,soir:SOIR,nuit:NUIT})[m](o)};
const salon=(t,o)=>{lieu('anniv');SAL(o);SCN.anniv.P.rotation.y=0;met(GA,F+.18,.63,-1.36);GA.fs.forEach(f=>f.anim(t))};
const chb=(n,o)=>{lieu('tom');(n?TN:TJ)(o)};
// ---------- figurants ----------
const passe=(t,k=0)=>{const x=-3.4+((t*.55+k)%6.8);pose(dame,Q+x,-1.95,PI/2,'doux');marche(dame,t,1.2,.38);dard(dame,3,-1,1,t);const y=3.4-((t*.42+k*1.7+2)%6.8);pose(papy,Q+y,-1.20,-PI/2,'doux');marche(papy,t,1.0,.32);dard(papy,4,-1,1,t)};
const MEDIT=(t,x,z)=>{pose(lea,Q+x,z,.95,'blase');pose(ami,Q+x+.80,z-.10,-1.05,'joie');vers(lea,Q+x+.8,z,.4);vers(ami,Q+x,z,.4);em(lea,'blase',{lid:.4,lx:.5,mouth:'ouvert',open:.3+.5*Math.abs(Math.sin(t*9))});mainL(lea,1,-.04,.92,.36);bras(lea,-1,.05,.1);ventre(ami,.6);em(ami,'joie',{open:.4+.2*Math.sin(t*8)})};
const TROIS=(t)=>{pose(hugo,Q-.74,.52,.30,'doux');pose(moi,Q,.70,.0,'joie');pose(ines,Q+.74,.52,-.30,'doux')};
// ---------- plans ----------
const T0=[0,2.02,4.02,5.78,7.24,8.82,11.50,12.96,15.84,18.10,19.24,21.54,24.50,26.22,28.36,31.12,32.71,34.11,35.43,38.25,40.05,42.01,43.39,45.70,47.02,50.04,51.92,54.16,56.06,57.78,59.74,63.17,64.63,66.24,67.06,68.05,69.12,70.49,71.87,73.89,75.29,76.70,77.62,79.16,80.95,84.73,86.66,88.54,89.84,91.33,93.15,95.0,97.39,99.72,102.66,104.70],FINF=107.6;
const PL_=[
// 1. dans ma ville, quand quelqu'un parle mal de toi
(t,u)=>{quai('jour',t);pose(gars,Q+.62,-.25,PI-.12,'doux');tete(gars,.05,0);MEDIT(t,-1.05,.55);pose(dame,Q+1.32,-1.15-.12*t,PI+.1,'doux');marche(dame,t,1,.25);dard(dame,4,-1,1,t);C([Q+.05,1.65,6.3,Q+.02,1.28,-1],[Q+.05,1.55,5.6,Q+.05,1.20,-1],u,46)},
// 2. dans ton dos, une flèche s'y plante
(t,u)=>{quai('jour',t);const a=cl((t-2.72)/.34);pose(gars,Q+.42,.05,PI-.15,'doux');dard(gars,0,0,a<1?a:1+(t-3.06),t);if(a>=1){gars.corps.rotation.x=.10*Math.exp(-(t-3.06)*4)}MEDIT(t,-1.10,-.55);C([Q+.30,1.38,4.0,Q+.12,1.02,0],[Q+.38,1.32,3.3,Q+.26,.98,0],u,44);secoue(t,3.06,.022)},
// 3. avec son prénom dessus
(t,u)=>{quai('jour',t);pose(gars,Q+.42,.05,PI-.15,'doux');dard(gars,1,-1,1,t);PRES(gars,0,u,1.25,.80,30,.10,.02)},
// 4. sur le coup, tu sens rien
(t,u)=>{quai('jour',t);const x=lerp(-.45,.35,u);pose(gars,Q+x,.55,.80,'joie');marche(gars,t,1.3,.42);em(gars,'joie',{open:.25});dard(gars,1,-1,1,t);passe(t,1);papy.g.visible=false;C([Q-.35,1.42,4.7,Q-.10,1.02,.3],[Q+.15,1.40,4.6,Q+.16,1.02,.3],u,44)},
// 5. c'est le lendemain que ça fait mal
(t,u)=>{quai('jour',t);pose(gars,Q+.02,.55,1.05,'triste');dard(gars,2,-1,1,t);gars.corps.rotation.x=.22+.02*Math.sin(t*5);em(gars,'triste',{eye:.05,mouth:'vague',brow:.5});tete(gars,-.35,.05);mainL(gars,-1,-.19,.36,-.19,-1);bras(gars,1,-.35,.1,-.5);C([Q-.35,1.32,3.9,Q-.02,.92,.4],[Q-.30,1.30,3.4,Q-.02,.95,.4],u,43)},
// 6. ton dos, tu peux pas le voir
(t,u)=>{quai('jour',t);const r=(t-8.9)*3.1;pose(gars,Q,.45,r,'perplexe');dard(gars,2,-1,1,t);marche(gars,t,2.0,.22);tete(gars,.95,.10);gars.corps.rotation.y=.25;em(gars,'perplexe',{lx:.8});mainL(gars,1,.30,.62,-.06,-1);mainL(gars,-1,-.32,.70,.10);pose(petite,Q+1.15,-.35,-.75,'joie');ventre(petite);passe(t,3);C([Q+.25,1.55,5.6,Q+.12,1.02,.1],[Q+.20,1.48,4.9,Q+.12,1.0,.1],u,45)},
// 7. faut que quelqu'un te le dise
(t,u)=>{quai('jour',t);pose(gars,Q+.40,.35,-.45,'inquiet');dard(gars,2,-1,1,t);em(gars,'inquiet',{lx:-.5});vers(gars,Q-.7,.5,.5);const k=e01(t,12.05,12.4);pose(dame,Q-.62,.45,1.0,'surpris');vers(dame,Q+(k>.5?-2.6:.4),.4,.6);em(dame,k>.5?'blase':'surpris',{lx:k>.5?-.6:.4,ly:0,mouth:k>.5?'plat':'o',open:.2});dard(dame,3,-1,1,t);ventre(dame);HAN(gars);C([Q-.10,1.42,4.4,Q-.08,1.03,.3],[Q-.10,1.40,4.1,Q-.08,1.04,.3],u,44)},
// 8. moi, des flèches, j'en avais jamais eu une seule
(t,u)=>{quai('jour',t);const z=lerp(1.5,-.2,u);pose(moi,Q+.05,z,PI,'doux');marche(moi,t,1.3,.42);pose(dame,Q-.98,.2,PI-.2,'doux');dard(dame,4,-1,1,t);pose(papy,Q+1.08,-.4,PI+.2,'doux');dard(papy,5,-1,1,t);pose(ami,Q-.72,-1.7,PI,'doux');dard(ami,2,-1,1,t);C([Q+.05,1.62,6.8,Q+.04,1.08,0],[Q+.05,1.55,5.3,Q+.05,1.02,-.6],u,45)},
// 9. tout le monde m'aime
(t,u)=>{quai('jour',t);pose(moi,Q+.0,.72,.05,'joie');em(moi,'joie',{open:.35,blush:1.4});mainL(moi,1,.42,1.28+.05*Math.sin(t*11),.14,.6);bras(moi,-1,.05,.22);pose(papy,Q-1.02,-.55,.45,'joie');mainL(papy,1,.36,1.25+.04*Math.sin(t*10),.16,.6);pose(petite,Q+.98,-.35,-.45,'joie');petite.corps.position.y+=.05*Math.abs(Math.sin(t*7));mainL(petite,-1,-.34,1.3,.14,.6);dard(papy,3,-1,1,t);C([Q+.05,1.48,5.2,Q,1.08,.2],[Q+.03,1.42,4.4,Q,1.08,.2],u,45)},
// 10. j'avais deux amis
(t,u)=>{quai('jour',t);TROIS(t);vers(moi,Q,3,.3);em(ines,'doux',{});em(hugo,'doux',{});passe(t,2);bras(moi,1,.05,.2);bras(moi,-1,.05,.2);C([Q-.55,1.52,5.8,Q-.05,1.10,-.2],[Q+.05,1.48,5.4,Q,1.10,-.2],u,46)},
// 11. Hugo : t'es le meilleur
(t,u)=>{quai('jour',t);pose(moi,Q+.36,.45,-.70,'joie');pose(hugo,Q-.36,.40,.75,'joie');vers(moi,Q-.4,.4,.5);vers(hugo,Q+.4,.45,.5);em(moi,'joie',{open:.3,blush:1.6});em(hugo,'doux',{open:.4,lx:.4});dit(hugo,t,[20.55,21.25]);if(!hugo.parle&&t>21.2)em(hugo,'joie',{open:.4});mainL(hugo,1,.20,.86,.38);index(hugo,1,1);bras(hugo,-1,.05,.14);ventre(moi,.6);C([Q-.12,1.40,4.1,Q-.02,1.10,.3],[Q-.10,1.38,3.7,Q-.02,1.12,.3],u,43)},
// 12. Inès : là, t'as tort
(t,u)=>{quai('jour',t);pose(moi,Q-.36,.45,.70,'blase');pose(ines,Q+.36,.40,-.75,'inquiet');vers(moi,Q+.4,.4,.35);vers(ines,Q-.4,.45,.5);em(ines,'inquiet',{lx:-.4,mouth:'plat',bang:.2,brow:-.1});dit(ines,t,[23.1,23.75]);em(moi,'blase',{lx:.4,mouth:'moue',lid:.35});mainL(ines,-1,-.16,.95+.03*Math.sin(t*12),.34);index(ines,-1,1);bras(ines,1,.05,.14);croise(moi);C([Q+.12,1.40,4.1,Q+.02,1.08,.3],[Q+.10,1.38,3.7,Q+.02,1.10,.3],u,43)},
// 13. forcément, je préférais Hugo
(t,u)=>{quai('jour',t);const w=t*1.3;pose(hugo,Q-.98,.75,-1.15+.0,'joie');pose(moi,Q-.30,.72,-1.15,'joie');const x=-.5*u;for(const c of[hugo,moi]){c.g.position.x+=x;marche(c,t,1.3,.4);em(c,'joie',{open:.4})}vers(moi,Q-1.6,2,.3);pose(ines,Q+.88,.10,-.75,'triste');vers(ines,Q-1,.7,.5);em(ines,'triste',{lx:-.4,wet:.4,mouth:'plat'});ventre(ines,.5);C([Q+.02,1.50,5.7,Q-.08,1.05,.2],[Q-.05,1.46,5.3,Q-.10,1.05,.2],u,46)},
// 14. et puis Inès, elle avait un truc bizarre
(t,u)=>{quai('soir',t);pose(moi,Q-.30,.62,.10,'doux');pose(ines,Q+.44,.15,-.62,'inquiet');em(ines,'inquiet',{lx:-.5,ly:.35,mouth:'plat',brow:.3,bang:.5});vers(ines,Q-.3,.3,.6,.14);ventre(ines);bras(moi,1,.05,.14);bras(moi,-1,.05,.14);em(moi,'doux',{});C([Q+.20,1.46,5.0,Q+.05,1.08,.2],[Q+.16,1.42,4.4,Q+.05,1.08,.2],u,45)},
// 15. chaque soir, elle me tapait dans le dos
(t,u)=>{const m=t<29.7?'soir':'nuit';quai(m,t);TAPE(t,0);C([Q+.12,1.40,4.4,Q+.10,1.04,.4],[Q+.10,1.36,3.8,Q+.09,1.06,.4],u,44)},
// 16. j'ai jamais su pourquoi
(t,u)=>{quai('nuit',t);pose(moi,Q-.38,.80,.42,'perplexe');tete(moi,.30,.0,.10);em(moi,'perplexe',{lx:.5});bras(moi,-1,.05,.14);mainL(moi,1,.20,1.30,.30,.7);index(moi,1,1);const d=(t-31.1)*.55;pose(ines,Q+.72+d*.35,-.35-d,PI-.35,'neutre');marche(ines,t,1.2,.36);ventre(ines,.5);C([Q+.02,1.45,4.9,Q+.02,1.05,.2],[Q+.0,1.43,4.6,Q,1.06,.2],u,45)},
// 17. le jour de mon anniversaire
(t,u)=>{salon(t);FETE(t);pose(moi,F-.05,.45,.10,'joie');em(moi,'joie',{open:.35});ventre(moi);pose(ines,F+.52,-.38,-.60,'inquiet');em(ines,'inquiet',{lx:-.5,mouth:'plat',ly:.3});bras(ines,1,.1,.1);C([F+.10,1.65,6.0,F+.05,1.32,-.8],[F+.08,1.56,5.3,F+.05,1.24,-.8],u,47)},
// 18. je me suis retourné d'un coup
(t,u)=>{salon(t);FETE(t);const k=e01(t,34.35,34.72);pose(moi,F-.12,.40,lerp(.25,2.05,k),k>.4?'surpris':'joie');em(moi,k>.4?'surpris':'joie',{open:.3,lx:.3*k});HAN(moi);pose(ines,F+.62,.02,-1.05,'peur');em(ines,k>.3?'peur':'inquiet',{lx:-.5});ARC(ines,1);C([F+.15,1.44,4.5,F+.18,1.05,.1],[F+.17,1.40,4.0,F+.22,1.05,.1],u,45);secoue(t,34.7,.012)},
// 19. elle était derrière moi, avec une flèche dans la main
(t,u)=>{salon(t);FETE(t,0);pose(moi,F-.60,.75,1.55,'surpris');vers(moi,F+.5,.05,.5);em(moi,'surpris',{lx:.4,open:.3});HAN(moi);pose(ines,F+.42,.05,-.62,'peur');em(ines,'peur',{lx:-.4,wet:.5});ARC(ines,1);C([F+.10,1.36,4.2,F+.10,1.02,.2],[F+.36,1.20,2.9,F+.34,.98,.1],sm(.15,1,u),43)},
// 20. devant tout le monde, je lui ai dit
(t,u)=>{salon(t);FETE(t,1);FACE(t);C([F+.05,1.68,6.1,F+.05,1.28,-.7],[F+.05,1.60,5.6,F+.05,1.22,-.7],u,47)},
// 21. sors de ma vie
(t,u)=>{salon(t);FETE(t,1);FACE(t);moi.g.rotation.y=.80;vers(moi,F+.6,.3,.35);em(moi,'triste',{brow:-.9,bang:-1.5,mouth:'moue',lx:.4,lid:0});dit(moi,t,[40.35,41.35]);pointe(moi,1,F+2.2,1.15,.35);ines.g.position.x=F+.86;ines.g.position.z=-.05;ARC(ines,1);C([F-.05,1.38,4.5,F+.20,1.08,.2],[F-.05,1.36,4.15,F+.20,1.09,.2],u,43)},
// 22. elle s'est même pas défendue
(t,u)=>{salon(t);FETE(t,1);pose(ines,F+.42,.20,-.35,'triste');em(ines,'triste',{lx:-.3,wet:1,tear:e01(t,42.3,43.2),mouth:'vague'});tete(ines,-.10,.12);ARC(ines,1);C([F+.30,1.28,2.7,F+.40,1.08,.2],[F+.32,1.27,2.4,F+.40,1.09,.2],u,41)},
// 23. elle a juste caché le prénom avec sa main
(t,u)=>{salon(t);FETE(t,1);pose(ines,F+.42,.20,-.05,'triste');em(ines,'triste',{ly:.5,wet:1,tear:1});tete(ines,0,.24);ARC(ines,1,e01(t,43.7,44.6));C([F+.44,1.05,2.0,F+.43,.88,.3],[F+.44,1.00,1.65,F+.43,.84,.3],u,40)},
// 24. et elle est partie
(t,u)=>{salon(t);FETE(t,1);lea.g.position.set(F+.52,0,-.72);lea.g.rotation.y=.9;vers(lea,F+2,-1.6,.4);ventre(lea);const P=SCN.anniv.P;P.rotation.y=1.75*e01(t,45.5,46.0);const k=(t-45.7)/1.32;pose(ines,F+lerp(1.45,2.12,k),lerp(-.55,-1.70,k),PI-.45,'triste');marche(ines,t,1.5,.42);ventre(ines,.5);pose(moi,F-.35,.50,1.55,'triste');vers(moi,F+2,-1.2,.4);em(moi,'triste',{brow:-.7,bang:-1.2,mouth:'moue',lx:.3});croise(moi);C([F+.45,1.62,6.0,F+.55,1.20,-.7],[F+.55,1.60,5.8,F+.65,1.18,-.7],u,47)},
// 25. toute la soirée, j'ai dit du mal d'elle
(t,u)=>{salon(t);pose(lea,F+1.35,-.45,-.75,'surpris');ventre(lea);em(lea,'surpris',{lx:-.4,open:.2});pose(ami,F-1.45,-.40,.75,'blase');ventre(ami);pose(moi,F+.40,.45,-.75,'triste');pose(hugo,F-.38,.42,.75,'joie');vers(moi,F-.4,.42,.45);vers(hugo,F+.4,.45,.5);em(moi,'triste',{brow:-.7,bang:-1.2,lx:-.3,lid:0});dit(moi,t,[47.1,47.45],[47.5,48.3],[48.5,49.4]);if(!moi.parle)moi.em.mouth='moue';mainL(moi,1,.32,.72+.06*Math.sin(t*7),.26);mainL(moi,-1,-.28,.62+.05*Math.sin(t*6),.28);em(hugo,t>48.7?'joie':'doux',{open:.4,lx:.3});ventre(hugo,.55);C([F-.05,1.50,5.0,F,1.10,.1],[F-.03,1.42,3.9,F,1.10,.2],u,45)},
// 26. le lendemain, j'ai eu mal au dos
(t,u)=>{chb(0);LITT(t,3);em(moi,'triste',{eye:.05,mouth:'vague',brow:.6});tete(moi,.12,.04);moi.corps.rotation.x=.16+.02*Math.sin(t*5);mainL(moi,1,.20,.28,-.14,-1);bras(moi,-1,-.3,.1,-.7);C([TM+.45,1.45,4.2,TM-.32,.98,-1],[TM+.25,1.40,3.4,TM-.36,1.0,-1],u,45)},
// 27. j'arrivais plus à dormir
(t,u)=>{chb(1);LITT(t,6);em(moi,'vide',{lid:.42,ly:.2,cernes:1,mouth:'vague'});tete(moi,-.05,.10,.05*Math.sin(t*1.4));ventre(moi,.45);C([TM+.10,1.36,2.6,TM-.40,1.04,-1],[TM+.05,1.35,2.2,TM-.42,1.06,-1],u,43)},
// 28. dans la rue, les gens se retournaient
(t,u)=>{quai('jour',t);const z=lerp(.0,1.5,u);pose(moi,Q+.02,z,.0,'inquiet');marche(moi,t,1.2,.36);em(moi,'inquiet',{lx:.3*Math.sin(t*3)});dard(moi,9,-1,1,t);pose(papy,Q-1.05,-.40,.75,'surpris');pose(dame,Q+1.08,-.55,-.75,'surpris');pose(petite,Q-.72,-1.45,.45,'surpris');pose(lea,Q+.66,-1.75,-.3,'surpris');for(const c of[papy,dame,petite,lea]){vers(c,moi.g.position.x,moi.g.position.z,.6);em(c,'surpris',{open:.35});ventre(c)}pointe(petite,1,Q,.8,.4);C([Q+.05,1.60,6.8,Q,1.12,-.4],[Q+.05,1.58,6.5,Q,1.10,-.2],u,46)},
// 29. mais personne me disait rien
(t,u)=>{quai('jour',t);const k=e01(t,56.25,56.6);pose(moi,Q+.02,.95,lerp(.1,2.35,k),'inquiet');dard(moi,9,-1,1,t);em(moi,'inquiet',{lx:.3});HAN(moi);for(const [c,x,z,r,s] of[[papy,-.98,-.35,.55,-1],[dame,.98,-.55,-.55,1],[lea,.30,-1.45,-.1,1]]){pose(c,Q+x,z,r,'surpris');tete(c,s*.75*k,-.10*k);em(c,k>.5?'blase':'surpris',{lx:s*.6*k,lid:k>.5?.2:0,mouth:k>.5?'plat':'o',open:.3});ventre(c)}C([Q+.10,1.48,5.4,Q+.02,1.08,-.1],[Q+.08,1.46,5.1,Q+.02,1.08,-.1],u,45)},
// 30. j'ai demandé à Hugo : j'ai un truc dans le dos ?
(t,u)=>{quai('soir',t);DUOH(t);dit(moi,t,[58.85,59.7]);em(moi,'inquiet',{lx:-.35,mouth:moi.parle?'ouvert':'vague'});mainL(moi,1,.24,.50,-.12,-1);C([Q-.10,1.44,4.8,Q,1.08,.2],[Q-.05,1.40,4.2,Q,1.08,.2],u,44)},
// 31. il a souri : mais non, t'es parfait
(t,u)=>{quai('soir',t);DUOH(t);const r=t<60.9;em(hugo,'doux',{lx:r?.55:.35,ly:r?.25:0,lid:.25,brow:r?.1:.3,mouth:'sourire'});dit(hugo,t,[61.05,61.65],[61.78,62.4]);if(t>62.45)em(hugo,'joie',{open:.35});mainL(hugo,1,.24,.80,.32);C([Q+.02,1.34,3.4,Q-.28,1.12,.3],[Q-.06,1.33,2.7,Q-.36,1.16,.3],sm(.1,1,u),42)},
// 32. alors j'ai pris deux miroirs
(t,u)=>{MIR(t,e01(t,63.3,64.1));C([B+1.20,2.02,1.45,B-.14,.98,-1.6],[B+1.12,2.0,1.15,B-.12,1.0,-1.7],u,52)},
// 33. et j'ai lu les prénoms
(t,u)=>{MIR(t,1);moi.g.visible=false;GL.visible=false;C([B+.22,1.92,-.55,B-.34,.90,-2.9],[B+.10,1.80,-1.0,B-.36,.84,-2.9],u,48)},
// 34 à 36. Hugo. Hugo. Hugo.
(t,u)=>{MIR(t,1);moi.g.visible=false;GL.visible=false;PRES(moiM,0,u,.72,.62,30,.06)},
(t,u)=>{MIR(t,1);moi.g.visible=false;GL.visible=false;PRES(moiM,5,u,.72,.62,30,-.06)},
(t,u)=>{MIR(t,1);moi.g.visible=false;GL.visible=false;PRES(moiM,2,u,.72,.62,30,.06)},
// 37. Hugo.
(t,u)=>{MIR(t,1);em(moi,'triste',{ly:.05,wet:1,tear:e01(t,69.3,70.2),mouth:'vague'});GL.visible=false;ventre(moi,.5);C([B+.30,1.34,.95,B-.32,1.12,-1.0],[B+.26,1.33,.75,B-.32,1.13,-1.0],u,46)},
// 38. j'ai couru chez Inès
(t,u)=>{quai('nuit',t);const x=lerp(-1.25,.95,u);pose(moi,Q+x,.60,1.45,'triste');marche(moi,t,2.3,.80);moi.corps.rotation.x=.20;for(const q of[-1,1])moi.coude[q].rotation.x=-1.3;em(moi,'triste',{wet:1,tear:1,mouth:'o',open:.4});dard(moi,12,-1,1,t);tete(moi,-.5,-.05);C([Q-.55,1.45,5.4,Q-.35,1.02,.1],[Q+.35,1.45,5.4,Q+.45,1.02,.1],u,46)},
// 39. sous son lit, y avait un carton
(t,u)=>{lieu('ines');INE();const k=e01(t,72.3,73.2);met(BO,I-.72,0,lerp(-1.36,-.40,k),0);assis(moi,I-1.42,.62,PI-.55,'neutre',.02);dard(moi,12,-1,1,t);for(const q of[-1,1])vise(moi,q,I-1.05+q*.14,.32,lerp(.0,.10,k),.9);moi.corps.rotation.x=.12;pose(ines,I+.75,-.15,-.70,'triste');vers(ines,I-.9,.3,.5,.1);em(ines,'triste',{lx:-.4,ly:.4,wet:1});ventre(ines);C([I-.18,1.62,6.1,I-.36,1.12,-.8],[I-.22,1.54,5.6,I-.38,1.02,-.8],u,46)},
// 40. des centaines de flèches
(t,u)=>{lieu('ines');INE();met(BO,I-.70,0,-.35,0);C([I-.45,1.45,1.35,I-.68,.30,-.35],[I-.62,1.12,.85,I-.70,.32,-.32],u,42)},
// 41. toutes celles qu'elle m'avait enlevées
(t,u)=>{lieu('ines');INE();met(BO,I-.35,0,-.10,0);assis(moi,I-1.18,.02,PI/2-.55,'emu',.02);dard(moi,12,-1,1,t);em(moi,'surpris',{ly:.6,lx:.3,wet:1,tear:.6,open:.2});tete(moi,.20,.20);for(const q of[-1,1])mainL(moi,q,q*.10,.42,.30);C([I-.30,1.18,3.3,I-.68,.64,0],[I-.36,1.12,2.9,I-.70,.64,0],u,43)},
// 42. chaque soir : le geste, vu de derrière
(t,u)=>{quai('soir',t);TAPE(t,1);C([Q+.05,1.38,3.9,Q+.10,1.0,.1],[Q+.06,1.34,3.6,Q+.10,1.0,.1],u,43)},
// 43. depuis des années
(t,u)=>{quai('nuit',t);TAPE(t,2);C([Q+.05,1.38,3.9,Q+.10,1.0,.1],[Q+.05,1.34,3.4,Q+.10,1.0,.1],u,43)},
// 44. pourquoi tu m'as rien dit ?
(t,u)=>{lieu('ines');INE();met(BO,I-1.45,0,-.38,0);FACE2(t);em(moi,'triste',{lx:.35,wet:1,tear:1,mouth:'vague'});dit(moi,t,[79.15,80.3]);C([I+.15,1.42,4.5,I+.10,1.05,.1],[I+.05,1.40,4.0,I+.02,1.07,.1],u,43)},
// 45. t'étais tellement content d'avoir un ami
(t,u)=>{lieu('ines');INE();met(BO,I-1.45,0,-.38,0);FACE2(t);moi.g.visible=false;em(ines,'emu',{lx:-.35,wet:1,tear:e01(t,82,83.6),mouth:t>83.6?'sourire':'vague'});tete(ines,-.12,.04,.05);dit(ines,t,[81.05,81.75],[81.85,82.35],[82.7,83.6]);C([I+.30,1.28,2.9,I+.46,1.08,.1],[I+.34,1.27,2.25,I+.47,1.11,.1],u,41)},
// 46. et là, elle s'est retournée
(t,u)=>{lieu('ines');INE();met(BO,I-1.45,0,-.38,0);FACE2(t);const k=e01(t,85.2,86.3);ines.g.rotation.y=lerp(-.85,-PI+.15,k);tete(ines,.2*k,.15);dard(ines,1,-1,1,t);em(ines,'triste',{wet:1,tear:.8,lx:-.3});ventre(ines);em(moi,'triste',{lx:.35,wet:1,tear:.6,mouth:'plat'});C([I+.10,1.46,4.6,I+.05,1.05,.1],[I+.12,1.42,4.2,I+.10,1.04,.1],u,44)},
// 47. dans son dos, y en avait une
(t,u)=>{lieu('ines');INE();DOSI(t);pose(moi,I-.42,.62,2.2,'surpris');dard(moi,12,-1,1,t);moi.g.visible=false;C([I+.05,1.40,3.0,I+.42,1.0,.1],[I+.12,1.36,2.6,I+.44,1.0,.1],u,42)},
// 48. une seule
(t,u)=>{lieu('ines');INE();DOSI(t);FACE2(t,1);em(moi,'surpris',{lx:.3,ly:.35,wet:1,open:.15});tete(moi,.18,.10);C([I-.05,1.34,3.5,I+.08,1.02,.1],[I-.02,1.32,3.1,I+.10,1.02,.1],u,43)},
// 49. j'ai lu le prénom
(t,u)=>{lieu('ines');INE();DOSI(t);PRES(ines,0,u,1.35,.80,31,-.10)},
// 50. c'était le mien
(t,u)=>{lieu('ines');INE();if(t<92.15){DOSI(t);PRES(ines,0,u*.3,.78,.60,30,-.05)}else{DOSI(t);FACE2(t,1);ines.g.visible=false;moi.g.rotation.y=.35;tete(moi,.05,.22);em(moi,'triste',{ly:.5,wet:1,tear:1,mouth:'vague',eye:t>92.7?.05:1});C([I-.22,1.29,2.45,I-.36,1.08,.2],[I-.24,1.28,2.3,I-.36,1.09,.2],u,41)}},
// 51. tu peux me l'enlever ?
(t,u)=>{lieu('ines');INE();pose(ines,I+.40,.45,.25,'triste');pose(moi,I-.38,-.05,.75,'triste');vers(moi,I+.4,.4,.4,.1);em(moi,'triste',{lx:.3,ly:.2,wet:1,tear:1});HAN(moi);dard(ines,1,-1,1,t);em(ines,'triste',{lx:-.3,wet:1,tear:1,mouth:'vague'});tete(ines,-.22,.10);dit(ines,t,[93.2,94.15]);ventre(ines);C([I+.12,1.36,3.7,I+.10,1.06,.2],[I+.14,1.34,3.4,I+.12,1.07,.2],u,42)},
// 52. toute seule, j'y arrive pas
(t,u)=>{lieu('ines');INE();pose(ines,I+.14,.45,.10,'triste');dard(ines,1,-1,1,t);em(ines,'triste',{lx:-.1,wet:1,tear:1,mouth:'vague',ly:.1});tete(ines,-.08,.12);dit(ines,t,[94.95,95.5],[95.85,96.6]);const k=Math.sin((t-95)*3.2);mainL(ines,1,.27,.34+.06*k,-.10,-1);mainL(ines,-1,-.10,.50,.26);C([I+.08,1.30,2.9,I+.12,1.05,.4],[I+.09,1.29,2.45,I+.13,1.08,.4],u,41)},
// 53. un faux ami te dit que t'as rien dans le dos
(t,u)=>{quai('soir',t);pose(gars,Q+.34,.45,-.95,'inquiet');dard(gars,4,-1,1,t);pose(hugo,Q-.44,.42,.85,'joie');vers(hugo,Q+.3,.45,.5);vers(gars,Q-.4,.42,.4);em(hugo,'joie',{open:.4});em(gars,'doux',{lx:-.3});mainL(hugo,1,.28,.84+.03*Math.sin(t*8),.36);HAN(gars);passe(t,5);C([Q+.35,1.42,4.7,Q+.02,1.05,.2],[Q+.60,1.38,4.2,Q+.03,1.05,.2],u,44)},
// 54. un vrai, il te l'enlève sans rien dire
(t,u)=>{quai('jour',t);const k=e01(t,100.35,101.2);pose(ines,Q+.42,.55,.95,'doux');em(ines,k>.6?'joie':'doux',{open:.25,wet:k>.6?0:.5,blush:1.4});ventre(ines);dard(ines,k<.02?1:0,-1,1,t);pose(moi,Q-.40,.45,1.20,'doux');em(moi,'doux',{lx:.3,ly:.25});vers(moi,Q+.3,.5,.3,.08);const x=Q+lerp(.04,-.10,k),y=lerp(.80,.92,k),z=lerp(.33,.74,k);if(k>=.02)tenue(FT,x+.10*(1-k)+.02,y,z,0,0,lerp(1.30,PI*.5,k),0);vise(moi,1,x-.09,y-.02+.05,z+.03,.8);bras(moi,-1,.05,.12);C([Q+.05,1.42,4.7,Q+.0,1.05,.3],[Q+.02,1.38,4.0,Q,1.05,.3],u,44)},
// 55. le tien, là. Celui à qui tu penses
(t,u)=>{quai('jour',t);passe(t,1);pose(moi,Q-.34,.85,.08,'doux');pose(ines,Q+.40,.72,-.22,'joie');vers(ines,Q-.3,.85,.3);em(ines,'joie',{open:.2});dit(moi,t,[102.7,103.3],[103.6,104.55]);bras(moi,-1,.05,.14);mainL(moi,1,.16,.86,.36);index(moi,1,1);ventre(ines);C([Q+.05,1.38,4.6,Q+.02,1.08,.5],[Q+.03,1.35,3.9,Q+.02,1.10,.5],u,43)},
// 56. il s'appelle comment ?
(t,u)=>{quai('jour',t,{noir:sm(FINF-.55,FINF-.05,t)});pose(moi,Q-.34,.85,.08,'joie');pose(ines,Q+.40,.72,-.22,'joie');dit(moi,t,[104.72,105.6]);if(!moi.parle)em(moi,'joie',{open:.3});em(ines,'joie',{open:.3});ventre(ines);bras(moi,1,.05,.14);bras(moi,-1,.05,.14);pose(papy,Q-1.18,-.95,.55,'doux');pose(lea,Q-1.90,-1.15,.95,'doux');vise(lea,1,Q-1.40,.85,-1.15,1);dard(papy,1,-1,1,t);pose(ami,Q+1.24,-.95,-.55,'doux');dard(ami,1,-1,1,t);pose(dame,Q+1.96,-1.15,-.95,'doux');vise(dame,-1,Q+1.46,.85,-1.15,1);C([Q+.03,1.42,5.0,Q+.02,1.10,.3],[Q+.02,2.35,8.4,Q+.02,1.75,-2.6],sm(.12,1,u),46)}];
// ---------- mises en scène partagées ----------
function TAPE(t,m){ // m=0 vu de face (le mystère) ; 1 et 2 vus de derrière (la vérité)
 const T=m?(m===1?[76.95,77.35]:[77.95,78.6]):null;
 if(!m){pose(moi,Q-.16,.70,.0,'doux');em(moi,t>29.95?'surpris':'doux',{open:.15,blush:1});pose(ines,Q+.50,.48,-1.15,'doux');vers(ines,Q-.1,.6,.5);em(ines,'doux',{lx:-.4});const p=t>29.9?Math.abs(Math.sin((t-29.9)*7.5))*Math.exp(-(t-29.9)*.9):0,k=e01(t,29.3,29.9);vise(ines,-1,Q+lerp(.40,.12,k)+.05*p,lerp(.55,.84,k),lerp(.62,.40,k),.8);bras(ines,1,.05,.12);moi.corps.rotation.x=.05*p;bras(moi,1,.05,.12);bras(moi,-1,.05,.14);return}
 const k=e01(t,T[0],T[1]),nz=.15;pose(moi,Q-.14,nz,PI,'doux');dard(moi,k<.02?1:0,-1,1,t);moi.corps.rotation.x=0;bras(moi,1,.05,.14);bras(moi,-1,.05,.14);pose(ines,Q+.52,nz+.32,-1.90,'inquiet');vers(ines,Q-.1,nz+.2,.5,.12);em(ines,'inquiet',{lx:-.3,ly:.4,mouth:'plat'});
 const f=pos(moi).fl[0].getWorldPosition(V()),x=lerp(f.x,Q+.16,k),y=lerp(f.y,.86,k),z=lerp(f.z+.10,nz+.72,k);if(k>=.02)tenue(m===1?FH:FL,x,y,z,PI/2*(1-k)-.1,0,-PI/2*k,0);vise(ines,1,x+.06+.08*k,y+.06,z+.14*(1-k)+.03,.8);bras(ines,-1,.05,.12)}
function FETE(t,m=0){ // les invités : m=1, tout le monde se tait et regarde
 pose(hugo,F-1.05,-.35,.60,'joie');pose(lea,F+1.45,-.62,-.65,'joie');pose(ami,F-1.72,.10,.85,'joie');for(const c of[hugo,lea,ami]){ventre(c,.55);if(m){em(c,'surpris',{open:.3,lx:c===lea?-.4:.4});vers(c,F+.15,.2,.5)}else{em(c,'joie',{open:.3+.25*Math.sin(t*5+c.ph)});c.corps.position.y+=.025*Math.abs(Math.sin(t*5+c.ph))}}if(m)em(hugo,'doux',{lx:.4,lid:.2})}
function FACE(t){pose(moi,F-.32,.40,1.0,'triste');em(moi,'triste',{brow:-.7,bang:-1.2,mouth:'moue',lx:.3,lid:0});vers(moi,F+.6,.3,.3);HAN(moi);pose(ines,F+.60,.20,-.80,'triste');em(ines,'triste',{lx:-.4,wet:.8});vers(ines,F-.3,.4,.4);ARC(ines,1)}
// Inès tient la flèche à l'horizontale devant elle ; h : sa main couvre le prénom
function ARC(c,k=1,h=0){pos(c);const y=c.tl*.52,z=.34,p=c.corps.localToWorld(V(-.20,y,z)),r=c.g.rotation.y;tenue(FX,p.x,p.y,p.z,0,r,-PI/2,r);const a=c.corps.localToWorld(V(-.15,y+.03,z+.0));vise(c,-1,a.x,a.y,a.z,1.1);const q=h>0?c.corps.localToWorld(V(lerp(.13,-.01,h),y+lerp(.03,-.02,h),z+lerp(0,.075,h))):c.corps.localToWorld(V(.13,y+.03,z));vise(c,1,q.x,q.y,q.z,1.1)}
function LITT(t,n){assis(moi,TM-.42,-1.02,.16,'triste',.47);dard(moi,n,-1,1,t)}
function DUOH(t){pose(moi,Q+.42,.45,-.85,'inquiet');dard(moi,11,-1,1,t);vers(moi,Q-.4,.4,.45);pose(hugo,Q-.42,.38,.85,'doux');vers(hugo,Q+.4,.45,.5);bras(hugo,-1,.05,.14);bras(hugo,1,.05,.14);bras(moi,-1,.05,.12)}
function MIR(t,k){lieu('bain');BAIN();const x=B-.36;pose(moi,x,-1.02,0,'inquiet');pose(moiM,x,-2.98,PI,'inquiet');for(const c of[moi,moiM]){dard(c,12,-1,1,t);c.clin=0}const h=k;em(moi,k>.8&&t>64.2?'peur':'inquiet',{ly:.1,wet:.6});tete(moi,.25,.02);tete(moiM,-.25,.02);const gx=x+.20,gy=lerp(.80,.93,h),gz=.40;met(GL,gx,gy,-1.02+gz,PI+.35);vise(moi,1,gx+.0,gy-.22,-1.02+gz,.9);vise(moiM,-1,gx,gy-.22,-2.98-gz,.9);bras(moi,-1,.05,.14);bras(moiM,1,.05,.14)}
function FACE2(t,dos=0){pose(moi,I-.36,.30,dos?.95:.90,'triste');dard(moi,12,-1,1,t);vers(moi,I+.5,.1,.35);HAN(moi);if(dos)return;pose(ines,I+.50,.12,-.85,'triste');vers(ines,I-.4,.3,.4);dard(ines,1,-1,1,t);em(ines,'triste',{lx:-.35,wet:1});ventre(ines)}
function DOSI(t){pose(ines,I+.48,.10,PI+.12,'triste');dard(ines,1,-1,1,t);tete(ines,.10,.18);ventre(ines)}
// MINIATURE
function MINI(){const t=3;quai('jour',t);pose(moi,Q+.10,.55,2.15,'inquiet');dard(moi,8,-1,1,0);tete(moi,-1.35,.02);em(moi,'peur',{lx:-.6,wet:.8});moi.clin=0;bras(moi,1,.05,.2);bras(moi,-1,.05,.2);C([Q-.06,1.02,3.25,Q-.06,1.24,.5],[Q-.06,1.02,3.25,Q-.06,1.24,.5],0,45)}
// ---------- boucle ----------
// certains plans du quai se jouent plus loin, pour varier le fond
const DEC={5:3.4,7:3.4,11:3.5,14:-3.1,15:-3.1,16:-3.1,28:3.2,29:3.2,30:-3.1,31:-3.1,38:3.4,42:-3.1,43:-3.1,54:3.4};
window.SHT=[...T0,FINF];
function poser(t){let i=T0.length-1;while(i&&t<T0[i]-1e-4)i--;const a=T0[i],b=T0[i+1]??FINF;range();for(const c of TOUS){c.g.visible=false;c.cou.visible=true;dard(c,0)}nomme(moi,t<64.6?'~':t>900?'?':null);nomme(ines,t<T0[48]?'~':null);lueurs(t,0,0,0);pluie(0,null);if(t>900)MINI();else PL_[i](t,cl((t-a)/(b-a)),t-a);const dx=DEC[i+1];if(dx&&t<900){cam.position.x+=dx;CLE.position.x+=dx;CLE.target.position.x+=dx;for(const o of OBJ)o.position.x+=dx;for(const c of TOUS)c.g.position.x+=dx}for(const c of TOUS)if(c.g.visible)vit(c,t>900?3:t);return i+1}
window.rendreImage=t=>{const i=poser(t);peindre(t);return i};
window.verif=(a,b,p=.1)=>{window.VERIF=1;const D={};for(let t=a;t<b;t+=p){const n=poser(t);for(const [x,k,y,l,e] of collisions()){const q=[n,x,k,y,l].join(' '),o=D[q]=D[q]||{n:0,max:0,t:0};o.n++;if(e>o.max){o.max=e;o.t=+t.toFixed(2)}}}return Object.entries(D).sort((a,b)=>b[1].max-a[1].max).map(([k,v])=>k+' | '+v.max+' @'+v.t+' x'+v.n)};
window.pret=true;
