// LE CLOWN — film complet, calé sur voix/v.mp3
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,rb,lum,peindre,halo,HALO,CLE} from './base.js';
import {perso,pose,assis,bras,index,vise,marche,vit,TOUS,EM,appliquer} from './persos.js';
import {collisions} from './collisions.js';
import {pluie} from './decors.js';
import {range,met,lueurs,cadreur as C,lieu,SCN,V,objet,surcorps} from './kit.js';
import {P,B,K,moi,moiM,lina,ines,gars,ca,cb,dame,papy,petite,ami,amie,SCR,TEL,nezO} from './lieux.js';
const N1=nezO(),N2=nezO(),BAP=objet(g=>{A(cyl(.011,.013,.30,6),0xfaf0dc,0,-.10,0,g,.004);A(ell(.10,.13,.10,18),0xf8a8cc,0,.13,0,g,.010);A(ell(.075,.07,.075,14),0xffc4dc,.03,.21,.02,g,.008)});
Object.assign(CLE.shadow.camera,{left:-7,right:7,top:7,bottom:-7,far:40});CLE.shadow.mapSize.set(2048,2048);
// ---------- outils ----------
const tete=(c,y=0,x=0,z=0)=>c.cou.rotation.set(x,y,z),em=(c,e,o={})=>{c.em={...EM[e],...o}},e01=(t,a,b)=>sm(a,b,t),pop=(t,a)=>{const u=cl((t-a)/.34);return u<=0?0:u>=1?1:1+Math.sin(u*PI)*.55*(1-u)-(1-u)**3};
const vers=(c,x,z,k=.8,inc=0)=>{const p=c.g.position;let a=Math.atan2(x-p.x,z-p.z)-c.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));c.cou.rotation.set(inc,cl(a*k,-1,1),0)};
const dit=(c,t,...L)=>{c.parle=L.some(([a,b])=>t>a&&t<b);if(c.parle)c.em.mouth='ouvert'};
const corps=(c,L)=>{c.g.updateMatrixWorld(true);for(const q of[-1,1]){const m=c.corps.localToWorld(V(...L(q)));vise(c,q,m.x,m.y,m.z,1.3)}};
const ventre=(c,k=.5,e=.055)=>corps(c,q=>[q*e,c.tl*k,c.zf(c.tl*k)+.06]);
const HAN=c=>corps(c,q=>[q*.13,c.tl*.36,c.zf(c.tl*.36)+.05]);
const pointe=(c,a,x,y,z)=>{const s=c.g.localToWorld(V(a*.19,c.jl+c.tl*.83,0)),d=V(x,y,z).sub(s).normalize().multiplyScalar(c.lb*1.85).add(s);vise(c,a,d.x,d.y,d.z,.4);index(c,a,1)};
const PLEIN={nez:1,blanc:1,maq:1,tou:1,fra:1,ch:1},CL=(c,k=PLEIN)=>{c.K={...k}};
// téléphone tenu à deux mains, écran vers le visage
const TY=.72,TZ=.35,tel=(c,T,s,t=0,tape=1)=>{surcorps(T,c,0,c.tl*TY,TZ,.80,PI,0);T.e.material.map=SCR[s];corps(c,q=>[q*.078,c.tl*TY-.035+(tape&&q>0?.012*Math.sin(t*15)*(Math.sin(t*2.3)>-.3):0),TZ-.030])};
// ce que le personnage voit : la caméra prend la place de sa tête
const POV=(c,u,f0=31,f1=29)=>{const T=TEL[Object.keys(TEL).find(k=>({moi,lina,ines,gars,ca,cb})[k]===c)],m=T.e.material.map;c.cou.visible=false;surcorps(T,c,0,c.tl*.95,.44,.50,PI,0);T.e.material.map=m;T.updateMatrixWorld(true);for(const q of[-1,1]){const L=T.localToWorld(V(-q*.082,-.118,-.026)),R=T.localToWorld(V(q*.082,-.118,-.026)),h=c.corps.worldToLocal(L.clone()).x*q>0?L:R;vise(c,q,h.x,h.y,h.z,1.3)}const n=V(0,0,1).applyQuaternion(T.quaternion),a=T.position.clone().addScaledVector(n,.50),b=T.position;C([a.x,a.y,a.z,b.x,b.y-.012,b.z],[a.x,a.y,a.z,b.x,b.y-.012,b.z],u,lerp(f0,f1,sm(0,1,u)));return T};
const RIR=(c,t,k=1,o={})=>{const w=t*13+c.ph;em(c,'joie',{open:.55+.45*Math.abs(Math.sin(w)),...o});c.corps.position.y+=.018*k*Math.abs(Math.sin(w));c.cou.rotation.x+=-.20*k+.05*Math.sin(w);c.corps.rotation.x-=.06*k};
// nez qui tombe et rebondit
const chute=(t,t0,c,O,vx=.12)=>{if(t<t0)return;c.K={...(c.K||{}),nez:0};c.g.updateMatrixWorld(true);const p=c.KL.nez.getWorldPosition(V());let u=t-t0,y=p.y,v=.5,g=6.5,x=0;const w=u;for(let k=0;k<9;k++){const T=(v+Math.sqrt(v*v+2*g*(y-.055)))/g;if(u<T){y=y+v*u-g*u*u/2;break}u-=T;v=(g*T-v)*.52;y=.055;if(v<.12){u=0;break}}const r=1-Math.exp(-w*1.3);met(O,p.x+vx*r*2,Math.max(.055,y),p.z+.12+.62*r,0,r*5,0)};
const secoue=(t,t0,k=.03)=>{const j=t>t0?Math.exp(-(t-t0)*5):0;cam.position.y+=k*j*Math.sin(t*70)};
// ---------- lumières et lieux ----------
const JOUR=(o={})=>lum({hem:1.95,hc:0xeaf4ff,hs:0xb09090,cle:1.75,cc:0xfff0d0,dir:[-1.5,2.6,3.0],cible:[P,0,-1],fog:[0xcfe4f0,28,80],sat:1.14,vig:.36,bl:.24,exp:.92,...o});
const SOIR=(o={})=>lum({hem:1.7,hc:0xffdcd0,hs:0x9a6a78,cle:1.9,cc:0xffc08a,dir:[-2.4,1.8,2.7],cible:[P,0,-1],fog:[0xf0b8a0,24,76],sat:1.12,vig:.44,bl:.34,exp:.94,pts:[[P,2.6,-3.6,2.4,0xffb868,7]],...o});
const NUIT=(o={})=>lum({hem:1.50,hc:0xc0b4f4,hs:0x8a6a9a,cle:1.15,cc:0xe0d0ff,dir:[-1.4,2.3,2.8],cible:[P,0,-1],fog:[0x4a3570,18,70],sat:1.10,vig:.48,bl:.46,exp:1.08,pts:[[P,2.5,-3.4,7,0xffb060,8],[P+2.45,2.6,-.4,4.5,0xffc078,7],[P-2.55,2.6,-.6,4.5,0xffc078,7],[P+.1,1.7,2.4,1.1,0xffd9c0,5]],...o});
const BAIN=(o={})=>lum({hem:2.15,hc:0xffffff,hs:0xa8b8b8,cle:1.15,cc:0xfff4e0,dir:[-.6,1.6,3.6],cible:[B,0,-1.4],fog:[0xd8ecec,20,70],sat:1.10,vig:.38,bl:.26,exp:.93,...o});
const CHJ=(o={})=>lum({hem:2.0,hc:0xf4f8ff,hs:0x988a90,cle:1.4,cc:0xffeccc,dir:[-.8,1.6,3.8],cible:[K,0,-.6],fog:[0xcfe2f2,20,70],sat:1.10,vig:.42,bl:.26,exp:.95,...o});
const CHN=(o={})=>lum({hem:1.20,hc:0x9aa8e8,hs:0x584a68,cle:.85,cc:0xb8c4ff,dir:[-.8,1.6,3.8],cible:[K,0,-.6],fog:[0x26305c,20,70],sat:1.08,vig:.5,bl:.42,exp:1.06,pts:[[K+1.6,1.15,-1.2,4.2,0xffb868,6],[K-.55,1.0,-.35,0.30,0xb8d4ff,1.6]],...o});
const fete=(m,t,o)=>{lieu('fete');SCN.fete.anime(t,m);({jour:JOUR,soir:SOIR,nuit:NUIT})[m](o)};
const chb=(n,o)=>{lieu('chambre');(n?CHN:CHJ)(o);SCN.chambre.ferme.visible=true;SCN.chambre.ouvert.visible=false};
// ---------- figurants ----------
const passe=(t,k=0)=>{const x=-2.9+((t*.55+k)%5.8);pose(dame,P+x,-2.75,PI/2,'doux');marche(dame,t,1.2,.38);const y=2.9-((t*.42+k+1.5)%5.8);pose(papy,P+y,-1.98,-PI/2,'doux');marche(papy,t,1.0,.32)};
const enfant=t=>{pose(petite,P-1.35,-3.55,2.6,'joie');petite.corps.position.y+=.05*Math.abs(Math.sin(t*6));bras(petite,1,-1.75+.2*Math.sin(t*9),.3,-.3)};
// les autres clowns, au téléphone eux aussi
const CLOWNS=(t,n=2)=>{pose(ca,P-1.10,-.55,.42,'triste');em(ca,'triste',{ly:.6});CL(ca);tel(ca,TEL.ca,'vu',t);tete(ca,0,.28);if(n>1){pose(cb,P+1.12,-1.35,-.35,'triste');em(cb,'triste',{ly:.6});CL(cb);tel(cb,TEL.cb,'vu',t+1);tete(cb,0,.28)}};
const GARS=(t,e='doux',o={},k=null,ec='coucou')=>{pose(gars,P,.75,.12,e);em(gars,e,{ly:.5,...o});if(k)CL(gars,k);tel(gars,TEL.gars,ec,t);tete(gars,0,.22)};
// moi, assis au bord du lit
const LIT=(t,e='doux',o={},k=null,ec='l0')=>{assis(moi,K-.62,-1.02,.14,e,.47);em(moi,e,{ly:.55,...o});if(k)CL(moi,k);tel(moi,TEL.moi,ec,t);tete(moi,0,.22)};
const NEZ={nez:1},BL={nez:1,blanc:1,maq:.0},T3={nez:1,blanc:1,maq:1,tou:1,fra:1,ch:1};
// Lina et ses amis, le soir
const BANDE=(t,rit=0)=>{pose(amie,P-1.42,-.62,.85,'joie');pose(lina,P-.80,-.25,.22,'doux');pose(ami,P-.16,-.66,-.75,'joie');vers(amie,P-.8,-.25,.6);vers(ami,P-.8,-.25,.6);for(const c of[ami,amie]){ventre(c,.55);if(rit)RIR(c,t,.8);else{em(c,'joie',{open:.3+.3*Math.sin(t*3+c.ph)});}}};
const LUI=(t,e='inquiet',o={},ec='l1')=>{pose(moi,P+1.02,.38,-.72,e);em(moi,e,o);CL(moi,T3);tel(moi,TEL.moi,ec,t);tete(moi,0,.22)};
const LTEL=(t,on=1)=>{surcorps(TEL.lina,lina,.10,lina.tl*.80,.34,.80,PI,0);TEL.lina.e.material.map=SCR.notif;lina.g.updateMatrixWorld(true);const m=lina.corps.localToWorld(V(.12,lina.tl*.80-.05,.32));vise(lina,1,m.x,m.y,m.z,1.1);const n=lina.corps.localToWorld(V(-.14,lina.tl*.45,.20));vise(lina,-1,n.x,n.y,n.z,1.2)};
// le banc d'Inès
const SI=[1.70,-.245],SM=[.80,-.445],USE={nez:1,blanc:.94,maq:.9,coul:1,tou:1,fra:1,ch:1};
const INES=(t,e='triste',o={},k=USE)=>{assis(ines,P+SI[0],SI[1],-.26,e,.26);em(ines,e,o);if(k)CL(ines,k)};
const DEB=(t,e='inquiet',o={},k=T3)=>{pose(moi,P+.62,.42,1.05,e);em(moi,e,o);if(k)CL(moi,k);vers(moi,P+SI[0],SI[1],.6,.10)};
const TP=[P+1.18,.80,.22],TR=-.55; // téléphone tendu par Inès
const TEND=(k=1,s='i3')=>{const y=lerp(.55,TP[1],k);met(TEL.ines,TP[0]+.25*(1-k),y,TP[2],TR,-.10);TEL.ines.e.material.map=SCR[s];vise(ines,-1,TP[0]+.25*(1-k)+.035,y-.055,TP[2]-.055,.8);const g=ines.corps.localToWorld(V(.10,ines.tl*.45,.28));vise(ines,1,g.x,g.y,g.z,1.2)};
const INS=(u,a=.60,b=.52,dy=-.01,f=30)=>{const n=[Math.sin(TR),.10,Math.cos(TR)],q=d=>[TP[0]+n[0]*d,TP[1]+n[1]*d+dy,TP[2]+n[2]*d];C([...q(a),TP[0],TP[1]+dy-.012,TP[2]],[...q(b),TP[0],TP[1]+dy-.012,TP[2]],u,f)};
const ASS=(t,e='doux',o={},k=null)=>{assis(moi,P+SM[0],SM[1],-.16,e,.26);em(moi,e,o);if(k)CL(moi,k)};
// ---------- plans ----------
const T0=[0,2.32,4.02,5.02,5.98,7.28,8.62,9.48,10.44,12.35,14.34,15.46,16.52,18.02,19.62,22.05,23.62,24.95,26.02,26.85,28.42,29.68,31.02,32.60,33.88,35.48,37.20,39.08,41.22,43.02,45.02,45.62,47.14,48.40,49.30,51.45,52.25,53.50,55.15,57.20,58.74,61.28,62.48,64.38,65.82,67.26,69.18,71.45,73.10,75.58,77.28,78.88,80.42,81.20,83.32,85.88,88.44],FINF=92.9;
const PL_=[
// 1. dans ma ville, celui qui écrit toujours en premier
(t,u)=>{fete('jour',t);passe(t);enfant(t);CLOWNS(t);GARS(t,'doux',{blush:1.3});C([P+.10,1.62,6.7,P,1.35,-1.4],[P+.05,1.50,5.7,P,1.25,-1.2],u,46)},
// 2. se transforme en clown
(t,u)=>{fete('jour',t);passe(t);CLOWNS(t,1);const k=e01(t,3.0,3.5);tete(ca,.1*k,.28-.30*k);em(ca,'triste',{ly:.6*(1-k),wet:1,tear:.5*k});C([P-.60,1.28,2.9,P-1.08,1.02,-.55],[P-.66,1.26,2.5,P-1.08,1.05,-.55],u,44)},
// 3. au premier coucou
(t,u)=>{fete('jour',t);GARS(t,'joie',{open:.3,blush:1.5});C([P+.30,1.32,3.6,P+.02,1.02,.75],[P+.26,1.30,3.3,P+.02,1.04,.75],u,44)},
// 4. sans retour
(t,u)=>{fete('jour',t);GARS(t,'doux',{},null,'vu');POV(gars,u,31,29)},
// 5. son nez devient rouge
(t,u)=>{fete('jour',t);const n=pop(t,6.30);GARS(t,t>6.3?'surpris':'inquiet',{open:.3,ly:.3,lx:0},{nez:n},'vu');tete(gars,0,.02);C([P+.16,1.28,2.65,P+.02,1.16,.75],[P+.14,1.27,2.3,P+.02,1.18,.75],u,42);secoue(t,6.32,.012)},
// 6. au deuxième, son visage devient blanc
(t,u)=>{fete('jour',t);const k=e01(t,7.75,8.55);GARS(t,'inquiet',{ly:.3},{nez:1,blanc:k},'vu');tete(gars,-.10,.04);C([P-.30,1.28,2.6,P,1.15,.75],[P-.34,1.27,2.4,P,1.16,.75],u,42)},
// 7. devient blanc
(t,u)=>{fete('jour',t);const k=e01(t,8.65,9.25);GARS(t,'peur',{},{nez:1,blanc:1,maq:k},'vu');tete(gars,.05,0);C([P+.02,1.27,2.5,P,1.19,.75],[P+.02,1.27,2.3,P,1.19,.75],u,42)},
// 8. au dixième
(t,u)=>{fete('jour',t);passe(t);GARS(t,'triste',{},{nez:1,blanc:1,maq:1,tou:pop(t,9.6),fra:pop(t,9.95)},'vu');C([P+.10,1.38,4.6,P,1.05,.6],[P+.08,1.36,4.3,P,1.04,.6],u,44)},
// 9. ses chaussures sont énormes
(t,u)=>{fete('jour',t);const a=pop(t,10.85);GARS(t,'surpris',{ly:.9,open:.3},{nez:1,blanc:1,maq:1,tou:1,fra:1,ch:a},'vu');C([P+.38,.52,2.75,P,.24,.8],[P+.30,1.10,4.5,P,.90,.7],sm(.45,1,u),44);secoue(t,10.88,.02)},
// 10. et malgré ça, certains continuent
(t,u)=>{fete('soir',t);CLOWNS(t);GARS(t,'triste',{wet:.6},PLEIN,'vu');C([P-1.0,1.50,6.4,P,1.20,-.8],[P-.4,1.50,6.4,P,1.20,-.8],u,46)},
// 11. encore à écrire
(t,u)=>{fete('nuit',t);GARS(t,'triste',{wet:.8},PLEIN,'vu');C([P+.55,1.30,3.1,P+.02,1.02,.75],[P+.48,1.28,2.8,P+.02,1.04,.75],u,43)},
// 12. alors qu'on les prend de haut
(t,u)=>{fete('nuit',t);GARS(t,'triste',{},PLEIN,'vu');gars.g.position.x=P+.45;gars.g.rotation.y=-.75;tel(gars,TEL.gars,'vu',t);vers(gars,P-.6,.3,.5,-.05);em(gars,'emu',{lx:-.4,wet:1});const x=lerp(-.10,-.95,u);pose(dame,P+x,.05,-PI/2+.35,'blase');marche(dame,t,1.2,.36);tete(dame,.25,-.34);em(dame,'blase',{lid:.55,lx:.3,mouth:'moue',brow:.5});C([P-.10,1.42,5.3,P-.10,1.05,.2],[P-.15,1.40,5.1,P-.15,1.05,.2],u,45)},
// 13. et qu'on ne répond pas
(t,u)=>{fete('nuit',t);GARS(t,'triste',{},PLEIN,'vu');POV(gars,u,30,27);TEL.gars.e.material.map=SCR.vu},
// 14. moi, je me moquais d'eux
(t,u)=>{fete('jour',t);passe(t,2);pose(cb,P+.78,.30,-.55,'triste');em(cb,'triste',{ly:.7,wet:.7});CL(cb);tel(cb,TEL.cb,'vu',t);tete(cb,0,.30);pose(moi,P-.66,.72,.42,'joie');RIR(moi,t,.8);tete(moi,.12,-.14+.05*Math.sin(t*13));pointe(moi,1,P+.78,1.05,.3);C([P-.02,1.42,5.9,P+.03,1.05,.3],[P+.02,1.40,5.6,P+.04,1.05,.3],u,45)},
// 15. jusqu'au matin où je me suis vu dans le miroir
(t,u)=>{MIR(t,0);C([B+1.05,1.52,.85,B-.24,1.12,-2.0],[B+1.02,1.50,.62,B-.24,1.16,-2.0],u,55)},
// 16. j'avais le nez rouge
(t,u)=>{MIR(t,1);moi.g.visible=false;C([B+.06,1.36,.02,B-.02,1.27,-2.6],[B+.04,1.35,-.22,B-.02,1.28,-2.6],u,46)},
// 17. c'était à cause de Lina
(t,u)=>{fete('jour',t);passe(t,1);pose(lina,P-.05,.25,.10,'doux');em(lina,'doux',{blush:1.2,lx:.2});tete(lina,.16+.18*Math.sin((t-23.6)*1.7),-.05,.06);bras(lina,1,-2.2,.55,-1.5);bras(lina,-1,.05,.12);C([P-.40,1.36,4.0,P-.03,1.06,.2],[P-.15,1.33,3.2,P-.02,1.12,.2],u,43)},
// 18. je lui écrivais
(t,u)=>{chb(1);LIT(t,'doux',{blush:1.5},NEZ);C([K+.55,1.45,3.5,K-.30,.95,-1.1],[K+.35,1.42,3.2,K-.36,.95,-1.1],u,46)},
// 19. « Bien rentrée ? »
(t,u)=>{chb(1);LIT(t,'doux',{},NEZ);POV(moi,u,31,29)},
// 20. trois jours après
(t,u)=>{const j=Math.floor((t-26.85)/.262),n=j%2;chb(n);LIT(t,j<4?'inquiet':'triste',{ly:.5,wet:j>3?.5:0},NEZ,'l1');const q=[.0,.14,-.12,.10,-.08,.05][j%6];moi.corps.rotation.z=q;tete(moi,q,.22,-q);C([K+.20,1.38,2.9,K-.42,1.00,-1.1],[K+.16,1.36,2.6,K-.44,1.00,-1.1],u,44)},
// 21. elle répondait : « mdr »
(t,u)=>{chb(0);LIT(t,'doux',{},NEZ,'l2');POV(moi,u,30,25)},
// 22. et moi, j'étais content
(t,u)=>{chb(0);LIT(t,'joie',{},NEZ,'l2');RIR(moi,t,.7,{blush:1.6});moi.corps.position.y+=.03*Math.abs(Math.sin(t*7));surcorps(TEL.moi,moi,0,moi.tl*.55,.27,.15,0,0);corps(moi,q=>[q*.07,moi.tl*.52,.30]);for(const q of[-1,1])moi.jambe[q].rotation.x=-1.45+.22*Math.sin(t*9+q);C([K+.10,1.36,2.6,K-.50,1.02,-1.1],[K+.06,1.35,2.35,K-.50,1.03,-1.1],u,44)},
// 23. pour trois lettres
(t,u)=>{chb(0);const k=e01(t,31.4,32.3);LIT(t,k>.5?'triste':'doux',{ly:.5,mouth:k>.5?'plat':'sourire',wet:k*.6},NEZ,'l2');tete(moi,.05,.16);C([K-.10,1.36,1.55,K-.56,1.20,-1.0],[K-.14,1.35,1.25,K-.56,1.21,-1.0],u,42)},
// 24. alors j'ai continué
(t,u)=>{fete('soir',t);passe(t);const x=lerp(-.9,.35,u);pose(moi,P+x,.62,1.05,'doux');marche(moi,t,1.3,.42);em(moi,'doux',{ly:.5});CL(moi,NEZ);tel(moi,TEL.moi,'l1',t);tete(moi,0,.22);C([P-.35,1.45,5.4,P-.15,1.05,0],[P+.10,1.43,5.4,P+.20,1.05,0],u,45)},
// 25. mon visage est devenu blanc
(t,u)=>{fete('soir',t);const k=e01(t,34.1,35.0);pose(moi,P+.35,.62,.22,'inquiet');em(moi,'inquiet',{ly:.2,wet:.4});CL(moi,{nez:1,blanc:k,maq:e01(t,34.6,35.3)});tel(moi,TEL.moi,'l1',t,0);tete(moi,-.05,.04);C([P+.55,1.28,2.35,P+.36,1.17,.62],[P+.52,1.27,2.0,P+.36,1.19,.62],u,41)},
// 26. dans la rue, les gens riaient
(t,u)=>{fete('jour',t);RUEV(t);const x=lerp(-.30,.28,u);pose(moi,P+x,.95,.95,'triste');marche(moi,t,1.2,.34);HAN(moi);em(moi,'triste',{lx:-.3,wet:.5});CL(moi,T3);tete(moi,-.35,.12);C([P+.05,1.60,6.7,P,1.12,-.3],[P+.05,1.55,6.3,P,1.12,-.3],u,46)},
// 27. et le pire, c'est que moi aussi
(t,u)=>{fete('jour',t);RUEV(t);petite.g.visible=false;pose(moi,P+.28,.95,.12,'joie');CL(moi,T3);const k=e01(t,37.7,38.2);if(k>.4)RIR(moi,t,1);else{em(moi,'triste',{wet:.8,mouth:'vague'})}ventre(moi,.55);C([P+.18,1.42,4.7,P+.24,1.05,.7],[P+.20,1.38,3.9,P+.26,1.06,.7],u,44)},
// 28. un clown, quand il a envie de pleurer
(t,u)=>{fete('soir',t);pose(moi,P+.0,.55,.12,'triste');CL(moi,T3);HAN(moi);em(moi,'triste',{wet:1,tear:e01(t,39.7,41.1),mouth:'vague',ly:.1});C([P+.10,1.30,3.0,P,1.14,.55],[P+.05,1.28,2.1,P,1.19,.55],u,42)},
// 29. il éclate de rire
(t,u)=>{fete('soir',t);pose(moi,P+.0,.55,.12,'joie');CL(moi,{...T3,coul:.45});ventre(moi,.55);RIR(moi,t,1.2,{tear:1});if(t<41.45)em(moi,'triste',{wet:1,tear:1,mouth:'vague'});C([P+.05,1.32,2.5,P,1.16,.55],[P+.05,1.36,3.8,P,1.06,.55],sm(.1,.9,u),43)},
// 30. un soir, je l'ai vue avec ses amis
(t,u)=>{fete('nuit',t);BANDE(t);em(lina,'joie',{open:.3+.3*Math.sin(t*4)});vers(lina,P-.2,-.6,.4);LUI(t,'emu',{lx:-.45,wet:.6});vers(moi,P-.8,-.25,.5);C([P-.35,1.75,7.6,P-.15,1.30,-1.2],[P-.15,1.60,6.9,P-.12,1.15,-.8],u,46)},
// 31. je lui ai écrit
(t,u)=>{fete('nuit',t);LUI(t,'doux',{ly:.5,blush:1.4},'l0');C([P+.80,1.34,3.6,P+1.00,1.04,.4],[P+.82,1.33,3.4,P+1.00,1.05,.4],u,43)},
// 32. son téléphone a sonné
(t,u)=>{fete('nuit',t);BANDE(t);vers(lina,P-.2,-.6,.4);em(lina,'joie',{open:.3});if(t>45.85){LTEL(t);tete(lina,.05,.18);em(lina,'neutre',{ly:.6})}C([P-.60,1.45,4.7,P-.78,1.05,-.4],[P-.64,1.42,4.3,P-.79,1.06,-.4],u,45);if(t<46.4)TEL.lina.position.x+=.006*Math.sin(t*90);LUI(t,'emu',{lx:-.45,wet:.6})},
// 33. elle a regardé mon nom
(t,u)=>{fete('nuit',t);BANDE(t);LTEL(t);tete(lina,.05,.20);em(lina,'blase',{ly:.6,lid:.35});TEL.lina.visible=true;C([P-.86,1.36,-.60,P-.66,.86,.16],[P-.86,1.34,-.56,P-.66,.88,.16],u,34);POVL(u)},
// 34. et elle a dit
(t,u)=>{fete('nuit',t);LUI(t,'emu',{lx:-.45,wet:1,blush:1.5});vers(moi,P-.8,-.25,.35);C([P+.72,1.30,2.75,P+.98,1.12,.4],[P+.76,1.29,2.45,P+.98,1.14,.4],u,42)},
// 35. « c'est rien, c'est le clown »
(t,u)=>{fete('nuit',t);const r=t>50.95;BANDE(t,r);em(lina,'blase',{lid:.45,brow:.3,mouth:'sourire',lx:.3});tete(lina,.28+.06*Math.sin(t*5),-.08,.05);dit(lina,t,[49.42,49.7],[49.8,50.2],[50.58,51.32]);LTEL(t);TEL.lina.visible=true;if(r&&!lina.parle)em(lina,'joie',{open:.6});C([P-.62,1.42,4.2,P-.80,1.07,-.35],[P-.66,1.38,3.55,P-.80,1.09,-.35],sm(0,.8,u),44)},
// 36. (silence)
(t,u)=>{fete('nuit',t);LUI(t,'triste',{lx:-.2,wet:1,tear:.4,mouth:'plat',eye:1.1});vers(moi,P-.8,-.25,.3);C([P+.70,1.29,2.5,P+.93,1.14,.4],[P+.72,1.29,2.35,P+.93,1.15,.4],u,41)},
// 37. je suis parti en riant
(t,u)=>{fete('nuit',t);BANDE(t,1);RIR(lina,t,.7);const x=lerp(1.05,1.55,u);pose(moi,P+x,lerp(.6,1.0,u),1.0,'joie');marche(moi,t,1.6,.5);HAN(moi);CL(moi,{...T3,coul:.4});RIR(moi,t,1,{tear:1});C([P+.1,1.55,7.4,P+.12,1.12,-.2],[P+.2,1.52,7.6,P+.24,1.10,0],u,46)},
// 38. sans pouvoir m'arrêter
(t,u)=>{fete('nuit',t);const x=lerp(-1.0,-.35,u);pose(moi,P+x,.75,.75,'joie');marche(moi,t,1.6,.45);HAN(moi);CL(moi,{...T3,coul:.6});RIR(moi,t,1.2,{tear:1});C([P-.75,1.34,3.7,P-.75,1.08,.7],[P-.10,1.32,3.5,P-.22,1.10,.7],u,43)},
// 39. sur un banc, il y avait un autre clown
(t,u)=>{fete('nuit',t);INES(t,'triste',{eye:.05});corps(ines,q=>[q*.06,ines.tl*.45,.30]);tete(ines,.0,.62);const x=lerp(-.95,-.20,sm(0,.75,u));pose(moi,P+x,.75,1.2,'joie');const a=1-e01(t,56.2,56.8);marche(moi,t,1.4,.42*a+.001);HAN(moi);CL(moi,{...T3,coul:.6});if(a>.5)RIR(moi,t,.8,{tear:1});else em(moi,'surpris',{lx:.4,open:.3,tear:.6});vers(moi,P+SI[0],SI[1],.5);C([P+.30,1.62,7.7,P+.42,1.15,-.8],[P+.50,1.52,7.3,P+.58,1.08,-.5],u,46)},
// 40. encore plus abîmé que moi
(t,u)=>{fete('nuit',t);INES(t,'triste',{eye:.05});corps(ines,q=>[q*.06,ines.tl*.45,.30]);tete(ines,.0,.55);C([P+1.35,.70,3.5,P+1.62,.62,0],[P+1.40,1.12,3.1,P+1.64,.86,-.1],sm(0,.95,u),42)},
// 41. c'était Inès, ma meilleure amie
(t,u)=>{fete('nuit',t);const k=e01(t,58.8,59.7);INES(t,'triste',{wet:1,tear:.9,lx:-.35*k,eye:k<.2?.05:1});corps(ines,q=>[q*.06,ines.tl*.45,.30]);tete(ines,-.30*k,.55-.55*k);C([P+1.42,1.18,2.8,P+1.64,.92,-.1],[P+1.44,1.17,2.15,P+1.64,1.02,-.1],u,41)},
// 42. « Qui t'a fait ça ? »
(t,u)=>{fete('nuit',t);INES(t,'triste',{wet:1,tear:.9,lx:-.4});corps(ines,q=>[q*.06,ines.tl*.45,.30]);vers(ines,P+.62,.42,.55,-.08);DEB(t,'inquiet',{lx:.35,ly:.2,wet:.8});HAN(moi);dit(moi,t,[61.35,62.25]);C([P+.75,1.42,5.2,P+1.10,1.0,0],[P+.80,1.38,4.8,P+1.12,1.0,0],u,44)},
// 43. elle m'a montré son téléphone
(t,u)=>{fete('nuit',t);INES(t,'triste',{wet:1,tear:.9,lx:-.4});vers(ines,P+.62,.42,.5,-.05);ines.g.updateMatrixWorld(true);const m=ines.corps.localToWorld(V(.10,ines.tl*.4,.28));vise(ines,1,m.x,m.y,m.z,1.2);TEND(e01(t,62.7,63.5),'i1');DEB(t,'inquiet',{lx:.35,ly:.4,wet:.8});HAN(moi);C([P+.85,1.38,4.7,P+1.12,1.0,0],[P+.92,1.24,3.8,P+1.14,.98,0],sm(.1,1,u),44)},
// 44. « Bien rentré ? »
(t,u)=>{fete('nuit',t);INES(t,'triste',{wet:1,tear:.9});TEND(1,'i1');INS(u,.62,.56)},
// 45. « T'as mangé ? »
(t,u)=>{fete('nuit',t);INES(t,'triste',{wet:1,tear:.9});TEND(1,'i2');INS(u,.56,.52)},
// 46. « Tu me manques. »
(t,u)=>{fete('nuit',t);INES(t,'triste',{wet:1,tear:.9});TEND(1,'i3');INS(u,.52,.48)},
// 47. tous les jours, depuis un an
(t,u)=>{fete('nuit',t);INES(t,'triste',{wet:1,tear:.9});TEND(1,'an');SCR.an.offset.y=1-800/3900-(3100/3900)*sm(.02,.95,u);INS(u,.52,.52)},
// 48. c'était à moi qu'elle écrivait
(t,u)=>{fete('nuit',t);INES(t,'triste',{wet:1,tear:.9});TEND(1,'moi');INS(u,.56,.46,.014)},
// 49. et j'avais jamais répondu
(t,u)=>{fete('nuit',t);INES(t,'triste',{wet:1,tear:1,lx:-.4});vers(ines,P+.62,.42,.55,-.08);corps(ines,q=>[q*.06,ines.tl*.45,.30]);DEB(t,'triste',{lx:.35,wet:1,tear:e01(t,73.2,74.2),mouth:'vague'},{...T3,coul:.8});HAN(moi);vers(moi,P+SI[0],SI[1],.35,.12+.18*e01(t,74.2,75.2));C([P+.85,1.36,4.4,P+1.10,1.0,0],[P+.86,1.34,4.15,P+1.09,1.01,0],u,43)},
// 50. j'ai supprimé le numéro de Lina
(t,u)=>{fete('nuit',t);pose(moi,P+.45,.70,.10,'triste');CL(moi,{...T3,fra:0});tel(moi,TEL.moi,t<76.75?'sup':'fini',t,0);const k=e01(t,76.2,76.65)*(1-e01(t,76.8,77.1));const T=POV(moi,u,31,29),m=T.localToWorld(V(lerp(.080,.018,k),lerp(-.118,-.052,k),lerp(-.026,.030,k)));vise(moi,1,m.x,m.y,m.z,1.2);index(moi,1,k)},
// 51. et mon nez rouge est tombé
(t,u)=>{fete('nuit',t);const k=1-e01(t,78.0,78.7);pose(moi,P+.45,.70,.10,'surpris');CL(moi,{nez:1,blanc:k,maq:k,coul:.8*k,tou:k,fra:k,ch:k});HAN(moi);em(moi,t>77.95?'surpris':'triste',{ly:.7,wet:1,tear:.4,open:.3});tete(moi,0,.16);chute(t,77.95,moi,N1,.20);C([P+.55,1.18,4.2,P+.46,.86,.7],[P+.55,1.08,4.3,P+.48,.76,.7],u,43);secoue(t,78.0,.008)},
// 52. puis j'ai écrit à Inès
(t,u)=>{fete('nuit',t);INES(t,'triste',{wet:1,tear:.6,ly:.5});corps(ines,q=>[q*.06,ines.tl*.45,.30]);tete(ines,.18,.30);ASS(t,'doux',{ly:.5,wet:.6});tel(moi,TEL.moi,'m1',t);tete(moi,0,.20);C([P+.95,1.38,4.6,P+1.20,.98,-.3],[P+1.0,1.36,4.3,P+1.20,.98,-.3],u,44)},
// 53. en premier
(t,u)=>{fete('nuit',t);INES(t,'triste',{},USE);ASS(t,'doux',{});tel(moi,TEL.moi,'m1',t);POV(moi,u,31,29)},
// 54. et le sien est tombé aussi
(t,u)=>{fete('nuit',t);const k=1-e01(t,82.0,82.7);INES(t,'triste',{},{nez:1,blanc:.94*k,maq:.9*k,coul:k,tou:k,fra:k,ch:k});em(ines,t<81.9?'triste':'emu',{ly:t<81.9?.55:0,lx:t<82.5?0:-.35,wet:1,tear:.6,open:.2});tel(ines,TEL.ines,'m1',t,0);tete(ines,t<82.4?0:-.3*e01(t,82.4,82.9),.25-.25*e01(t,81.8,82.2));chute(t,81.92,ines,N2,-.20);ASS(t,'emu',{lx:.4,wet:.7});vers(moi,P+SI[0],SI[1],.55);ventre(moi,.5);C([P+1.05,1.34,4.6,P+1.22,.90,-.2],[P+1.10,1.32,4.4,P+1.22,.90,-.2],u,43)},
// 55. tu vaux mieux que trois lettres au bout de trois jours
(t,u)=>{fete('nuit',t);INES(t,'doux',{lx:-.2,wet:.5},null);vers(ines,P+SM[0],SM[1],.35);corps(ines,q=>[q*.06,ines.tl*.45,.24]);ASS(t,'doux',{});ventre(moi,.5);dit(moi,t,[83.35,84.45],[84.55,85.75]);tete(moi,.10,.0);C([P+1.02,1.32,3.9,P+1.20,.98,-.3],[P+1.04,1.31,3.75,P+1.22,.98,-.3],u,44)},
// 56. arrête de faire le clown pour quelqu'un qui rit
(t,u)=>{fete('nuit',t);BANDE(t,1);RIR(lina,t,.8);met(N1,P-.52,.055,1.55,0,.3,0);met(N2,P-.36,.055,1.66,0,1.2,0);C([P-.46,.24,2.75,P-.58,.52,0],[P-.46,.30,3.0,P-.62,.62,0],u,44)},
// 57. et va voir qui le fait pour toi
(t,u)=>{const f=sm(FINF-.6,FINF-.05,t);fete('nuit',t,{noir:f});enfant(t);const k=e01(t,88.7,89.6);pose(moi,P-.42,.72,1.12,'joie');pose(ines,P+.42,.68,-1.12,'emu');vers(moi,P+.42,.68,.5);vers(ines,P-.42,.72,.5);em(moi,'joie',{open:.35,blush:1.4});em(ines,t>89.7?'joie':'emu',{open:.4,wet:t>89.7?0:1,blush:1.4});const x=lerp(-.14,.04,k),y=lerp(.56,.66,k);met(BAP,P+x,y+.08,.92);vise(moi,1,P+x-.02,y,.90,.9);vise(ines,-1,P+lerp(.24,.08,k),lerp(.48,.58,k),.90,.9);C([P+.10,1.36,4.4,P,1.04,.5],[P-.05,2.3,8.6,P,1.95,-2.6],sm(.22,1,u),46)}];
// ---------- mises en scène partagées ----------
function RUEV(t){pose(dame,P-1.18,-.05,.85,'joie');pose(papy,P-.62,-.95,.45,'joie');pose(petite,P+1.16,.62,-.95,'joie');pose(ami,P+.70,-1.05,-.40,'joie');for(const c of[dame,papy,petite,ami]){RIR(c,t,.8);ventre(c,.55)}const m=moi.g.visible?moi.g.position:V(P,0,.9);pointe(dame,1,m.x||P,1.0,.9);}
function MIR(t,m){lieu('bain');BAIN();const S0=[moi,moiM],k=m?1:e01(t,20.4,21.1);S0.forEach((c,i)=>{pose(c,B-.02,i?-2.98:-1.02,i?0:PI,'neutre');em(c,m?'peur':k<.5?'neutre':'surpris',{open:.3,ly:m?-.05:0,mouth:m?'vague':undefined});if(em&&!c.em.mouth)c.em.mouth='plat';CL(c,NEZ);tete(c,0,.02)});const h=m?e01(t,22.3,22.8):0;S0.forEach((c,i)=>{const s=i?-1:1,z=i?-2.98+.40:-1.02-.40;if(h>.02){vise(c,s,B-.02+(i?-1:-1)*lerp(.18,.055,h),lerp(.75,1.20,h),z,.9);index(c,s,1)}else bras(c,s,-.1,.16);bras(c,-s,-.1,.16)});moi.clin=moiM.clin=0}
function POVL(u){const p=TEL.lina,q=p.quaternion,n=V(0,0,1).applyQuaternion(q),a=p.position.clone().addScaledVector(n,.52),b=p.position;lina.cou.visible=false;C([a.x,a.y,a.z,b.x,b.y-.01,b.z],[a.x,a.y,a.z,b.x,b.y-.01,b.z],u,lerp(32,29,u))}
// MINIATURE
function MINI(){const t=3;fete('nuit',t);passe(t,1);pose(moi,P+.02,.65,.10,'triste');em(moi,'triste',{wet:1,tear:1,ly:.05});CL(moi,T3);tel(moi,TEL.moi,'l1',0,0);tete(moi,.04,.0);moi.clin=0;C([P+.06,1.12,2.75,P+.02,1.24,.65],[P+.06,1.12,2.75,P+.02,1.24,.65],0,44)}
// ---------- boucle ----------
window.SHT=[...T0,FINF];
function poser(t){let i=T0.length-1;while(i&&t<T0[i]-1e-4)i--;const a=T0[i],b=T0[i+1]??FINF;range();for(const c of TOUS){c.g.visible=false;c.cou.visible=true;c.K=null}lueurs(t,0,0,0);pluie(0,null);if(t>900)MINI();else PL_[i](t,cl((t-a)/(b-a)),t-a);for(const c of TOUS)if(c.g.visible){appliquer(c);vit(c,t>900?3:t)}return i+1}
window.rendreImage=t=>{const i=poser(t);peindre(t);return i};
window.verif=(a,b,p=.1)=>{window.VERIF=1;const D={};for(let t=a;t<b;t+=p){const n=poser(t);for(const [x,k,y,l,e] of collisions()){const q=[n,x,k,y,l].join(' '),o=D[q]=D[q]||{n:0,max:0,t:0};o.n++;if(e>o.max){o.max=e;o.t=+t.toFixed(2)}}}return Object.entries(D).sort((a,b)=>b[1].max-a[1].max).map(([k,v])=>k+' | '+v.max+' @'+v.t+' x'+v.n)};
window.pret=true;
