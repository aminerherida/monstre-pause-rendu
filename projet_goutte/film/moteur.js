// LA PIERRE — film complet, calé sur voix/v.mp3
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,rb,lum,peindre,halo,HALO,CLE} from './base.js';
import {perso,pose,assis,bras,index,vise,marche,vit,TOUS,EM} from './persos.js';
import {collisions} from './collisions.js';
import {pluie} from './decors.js';
import {range,met,lueurs,cadreur as C,lieu,SCN,V,objet,neige} from './kit.js';
import {P,K,moi,moiP,lina,papy,dame,gars,petite,plaid,chaussette,pigeon,eclats,jets} from './lieux.js';
const PLD=plaid(),CHA=chaussette(),PIG=[0,1,2,3,4].map(()=>pigeon());Object.assign(CLE.shadow.camera,{left:-7,right:7,top:7,bottom:-7,far:40});CLE.shadow.mapSize.set(2048,2048);
// ---------- outils ----------
const tete=(c,y=0,x=0,z=0)=>c.cou.rotation.set(x,y,z),em=(c,e,o={})=>{c.em={...EM[e],...o}},e01=(t,a,b)=>sm(a,b,t);
const vers=(c,x,z,k=.8,inc=0)=>{const p=c.g.position;let a=Math.atan2(x-p.x,z-p.z)-c.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));c.cou.rotation.set(inc,cl(a*k,-1,1),0)};
const dit=(c,t,...L)=>{c.parle=L.some(([a,b])=>t>a&&t<b);if(c.parle)c.em.mouth='ouvert'};
const MP=(c,a,dx=0,dy=-.09,dz=.02)=>{c.g.updateMatrixWorld(true);return c.main[a].localToWorld(V(dx,dy,dz))};
const corps=(c,L)=>{c.g.updateMatrixWorld(true);for(const q of[-1,1]){const m=c.corps.localToWorld(V(...L(q)));vise(c,q,m.x,m.y,m.z,1.3)}};
const ventre=(c,k=.5,e=.055)=>corps(c,q=>[q*e,c.tl*k,c.zf(c.tl*k)+.06]);
const croise=c=>corps(c,q=>[-q*.10,c.tl*(.60+q*.035),c.zf(c.tl*.6)+.085+q*.02]);
const froid=c=>corps(c,q=>[-q*.11,c.tl*(.66+q*.03),c.zf(c.tl*.66)+.085+q*.018]);
const pierre=(c,y,k=0)=>{c.D.p.value=y;c.D.c.value=k};
const secoue=(t,t0,k=.03)=>{const j=t>t0?Math.exp(-(t-t0)*5):0;cam.position.y+=k*j*Math.sin(t*70)};
// ---------- lumières ----------
const JOUR=(o={})=>lum({hem:1.95,hc:0xeaf4ff,hs:0xb09070,cle:1.75,cc:0xfff0d0,dir:[-1.5,2.6,3.0],cible:[P,0,-1],fog:[0xcfe4f0,26,75],sat:1.12,vig:.38,bl:.24,exp:.92,...o});
const SOIR=(o={})=>lum({hem:1.65,hc:0xffdcc0,hs:0x9a6a58,cle:2.1,cc:0xffc27a,dir:[-2.6,1.7,2.6],cible:[P,0,-1],fog:[0xf6cfa0,22,70],sat:1.12,vig:.45,bl:.34,exp:.95,pts:[[P+2.3,2.7,-.3,1.4,0xffb868,5]],...o});
const NUIT=(o={})=>lum({hem:1.45,hc:0xa8bcf4,hs:0x7484b0,cle:1.10,cc:0xc4d2fa,dir:[-1.4,2.3,2.8],cible:[P,0,-1],fog:[0x2a3c70,16,58],sat:1.08,vig:.5,bl:.45,exp:1.10,pts:[[P+2.25,2.55,.15,5.2,0xffb868,7],[P-1.95,2.7,-3.4,5,0xffb868,7],[P+.2,1.7,2.2,1.0,0xffd9b0,5]],...o});
const AUBE=(o={})=>lum({hem:1.75,hc:0xffe2e0,hs:0xa8a0c8,cle:1.7,cc:0xffd0a8,dir:[-2.2,1.8,2.8],cible:[P,0,-1],fog:[0xf0cfd0,20,66],sat:1.10,vig:.42,bl:.36,exp:.94,pts:[[P+2.25,2.55,.15,1.6,0xffc080,6]],...o});
const CHB=(o={})=>lum({hem:2.05,hc:0xfff4e6,hs:0xa08878,cle:1.4,cc:0xffeccc,dir:[-.8,1.6,3.8],cible:[K,0,-.6],fog:[0xcfe2f2,20,70],sat:1.10,vig:.42,bl:.26,exp:.95,...o});
// ---------- lieux ----------
const place=(m,t)=>{lieu('place');const g=SCN.place;if(m==='jour'){g.mode('jour',0,0);JOUR()}else if(m==='soir'){g.mode('soir',0,1);SOIR()}else if(m==='nuit'){g.mode('nuit',1,1);NUIT()}else{g.mode('aube',1,1);AUBE()}if(m==='jour'||m==='soir'){jets(t,1);PIG.forEach((p,i)=>{const [x,z,r]=[[-.35,-1.6,.6],[.25,-2.0,-.7],[-.75,1.55,1.2],[2.2,1.5,-1.4],[.1,-1.3,2.2]][i];met(p,P+x,0,z,r+.3*Math.sin(t*.7+i));p.t.rotation.x=.5*Math.max(0,Math.sin(t*5+i*2))*(Math.sin(t*.9+i*1.7)>0?1:0)})}};
const NEI=(t,o={})=>neige(t,{x:P+.2,z:-1.2,w:11,d:11,h:6.5,s:1.25,...o});
const BX=1.25,BZ=-.05,BR=-.28;
// Lina sur son banc ; couv : couverture posée
const LINA=(t,e='doux',o={},couv=1,p=-9)=>{assis(lina,P+BX,BZ,BR,e,.26);em(lina,e,o);pierre(lina,p);lina.neige.visible=false;if(couv){lina.g.updateMatrixWorld(true);const m=lina.corps.localToWorld(V(0,.10,.19));met(PLD,m.x,m.y,m.z,BR)}corps(lina,q=>[q*.075,lina.tl*.50,lina.zf(lina.tl*.5)+(couv?.12:.10)])};
const foule=(t,k=0)=>{pose(papy,P+.55,-2.75,2.6,'doux');vers(papy,P,-4.8,.5);ventre(papy);pose(petite,P-.15,-2.62,2.9+.3*Math.sin(t*2),'joie');petite.corps.position.y+=.05*Math.abs(Math.sin(t*6));bras(petite,1,-2.4+.2*Math.sin(t*9),.3,-.3);const x=(-1.6+((t*.42+k)%3.2));pose(dame,P+x,-7.75,PI/2,'doux');marche(dame,t,1.1,.35)};
const ICI=[-1.30,.42];
const LUI=(t,e='neutre',o={},ry=.55,p=-9)=>{pose(moi,P+ICI[0],ICI[1],ry,e);em(moi,e,o);pierre(moi,p)};
// duo d'ouverture : deux passants qui s'aiment et qui attendent
const DUO=(t,p=-9)=>{pose(gars,P-.60,.55,1.18,'inquiet');pose(dame,P+.60,.55,-1.18,'inquiet');vers(gars,P+.6,.55,.55);vers(dame,P-.6,.55,.55);const h=.022*Math.sin(t*2.3);vise(gars,1,P-.10-h-.03,.80,.70,.7);vise(dame,-1,P+.10+h+.03,.80,.70,.7);bras(gars,-1,.05,.1);bras(dame,1,.05,.1);em(gars,'inquiet',{lx:.45,blush:1.3});em(dame,'inquiet',{lx:-.45,blush:1.3});pierre(gars,p);pierre(dame,p)};
// près d'elle, la nuit
const PRES=[.36,.36];
const DEUX=(t,pl=.55,pm=.22)=>{LINA(t,'triste',{wet:1},0,pl);lina.neige.visible=true;pose(moi,P+PRES[0],PRES[1],1.12,'triste');pierre(moi,pm);vers(moi,P+BX,BZ,.55,.12);vers(lina,P+PRES[0],PRES[1],.55,-.12)};
const MAIN_=(k=1)=>{const x=P+.80,y=.70,z=.36;vise(lina,-1,x+.055,y,z,.8);if(k)vise(moi,1,lerp(P+.55,x-.055,k),lerp(.5,y,k),lerp(.55,z+.01,k),.9)};
// après la pierre : debout, face à face
const DEBOUT=(t,x,k=0)=>{pose(lina,P+x,.62,-1.15,'emu');lina.neige.visible=true;pose(moi,P+.02,.50,1.20,'emu');vers(lina,P+.02,.5,.5);vers(moi,P+x,.62,.5)};
// ---------- plans ----------
const T0=[0,2.72,4.45,6.35,8.40,10.90,13.10,16.42,18.45,19.80,21.52,22.90,23.92,25.96,27.50,29.92,32.08,33.70,35.20,36.15,38.28,41.10,42.38,44.00,45.10,47.45,48.70,50.10,52.20,53.30,54.20,57.02,58.62,61.02,63.12,65.76,67.22,68.95,70.92,74.55,76.42,78.25,80.45,82.65,85.25,87.95,90.18,91.62,92.95,95.95,97.68,99.20,101.45],FINF=103.9;
const PL_=[
// 1. dans ma ville, si vous vous aimez
(t,u)=>{place('soir',t);DUO(t);C([P+.10,1.55,6.3,P,1.30,-1],[P+.05,1.48,5.5,P,1.22,-1],u,46)},
// 2. mais que chacun attend que l'autre fasse le premier pas
(t,u)=>{place('soir',t);DUO(t);C([P-.75,1.30,4.0,P+.02,1.02,.4],[P-.45,1.28,3.8,P+.02,1.02,.4],u,44);const s=Math.sin(t*2.2);em(gars,'inquiet',{lx:.5,blush:1.4,ly:.3*s});em(dame,'inquiet',{lx:-.5,blush:1.4,ly:-.3*s})},
// 3. vous vous transformez en pierre
(t,u)=>{place('soir',t);const k=e01(t,4.6,6.0);DUO(4.5,lerp(-.03,1.75,k));gars.clin=dame.clin=k<.6;em(gars,'peur',{lx:.4});em(dame,'peur',{lx:-.4});C([P+.05,1.20,4.5,P,.95,.4],[P+.05,1.18,4.2,P,.97,.4],u,44)},
// 4. sur la grande place, il y en a partout
(t,u)=>{place('soir',t);DUO(4.5,3);C([P+1.5,1.1,5.6,P+.6,1.25,-3],[P-.6,3.3,7.6,P-.1,1.55,-4],u,48);pose(papy,P+.55,-2.75,2.6,'doux');ventre(papy);pose(petite,P-.15,-2.62,2.9,'joie')},
// 5. des couples, face à face, la main tendue
(t,u)=>{place('soir',t);C([P-1.1,1.35,3.0,P-2.0,1.02,-1.9],[P-2.5,1.35,2.75,P-2.36,1.04,-1.9],u,44)},
// 6. il leur manquait un centimètre
(t,u)=>{place('soir',t);C([P-2.05,1.12,.55,P-2.33,.98,-1.78],[P-2.20,1.05,-.35,P-2.33,.955,-1.78],sm(0,.85,u),36)},
// 7. la pierre commence toujours par les pieds
(t,u)=>{place('soir',t);const k=e01(t,13.6,15.7);pose(papy,P-.05,.95,.10,'inquiet');pierre(papy,lerp(-.03,.20,k));tete(papy,0,.34);em(papy,'surpris',{ly:.8,open:.2});C([P+.55,.42,3.1,P-.03,.24,.95],[P+.35,.62,3.3,P-.03,.55,.95],sm(.45,1,u),42);bras(papy,1,-.1,.35);bras(papy,-1,-.1,.35)},
// 8. un matin, j'ai enlevé ma chaussette
(t,u)=>{CHAM(t,0);C([K+.55,1.45,3.5,K-.35,.92,-1.1],[K+.40,1.40,3.1,K-.45,.90,-1.1],u,46)},
// 9. mes orteils étaient gris
(t,u)=>{CHAM(t,1);C([K-.12,.86,.95,K-.42,.58,-.55],[K-.16,.80,.60,K-.42,.58,-.55],u,40)},
// 10. j'ai tapé dessus : toc, toc
(t,u)=>{CHAM(t,2);C([K+.40,1.12,1.75,K-.48,.80,-.9],[K+.38,1.10,1.65,K-.48,.80,-.9],u,42)},
// 11. j'aurais dû avoir peur
(t,u)=>{CHAM(t,1);tete(moiP,.12,.12);em(moiP,'peur',{ly:.5,lx:.1});C([K-.25,1.32,1.7,K-.53,1.14,-1],[K-.28,1.31,1.5,K-.53,1.15,-1],u,42)},
// 12. mais j'ai souri
(t,u)=>{CHAM(t,1);tete(moiP,.12,-.02);em(moiP,'joie',{open:.35,blush:1.5});C([K-.28,1.31,1.5,K-.53,1.15,-1],[K-.29,1.31,1.4,K-.53,1.15,-1],u,42)},
// 13. si je devenais de la pierre, ça voulait dire
(t,u)=>{lieu('chambre');CHB();SCN.chambre.ferme.visible=true;pose(moiP,K+.62,-1.10,2.72,'doux');moiP.D.p.value=-9;vise(moiP,1,K+.42,1.02,-1.72);bras(moiP,-1,.05,.1);vers(moiP,K+1.4,-2.2,.7);em(moiP,'doux',{lx:.4,blush:1.4});C([K-.55,1.45,3.0,K+.55,1.08,-1.3],[K-.25,1.42,2.5,K+.72,1.10,-1.3],u,45)},
// 14. que Lina m'aimait aussi
(t,u)=>{place('jour',t);foule(t);LINA(t,'doux',{lx:-.3,blush:1.5});vers(lina,P-1.3,2.5,.6);C([P+.55,1.22,3.3,P+1.12,.92,0],[P+.62,1.20,2.9,P+1.14,.94,0],u,43)},
// 15. il suffisait d'aller lui parler
(t,u)=>{place('jour',t);foule(t,1);LINA(t,'doux',{lx:-.4,blush:1.4});vers(lina,P-1.3,.4,.6);LUI(t,'inquiet',{lx:.45,blush:1.5},.75,.045);vers(moi,P+1.2,0,.6);corps(moi,q=>[q*.05,moi.tl*.62,moi.zf(moi.tl*.6)+.07]);C([P-.10,1.60,6.9,P,1.15,-.6],[P-.02,1.55,6.2,P,1.12,-.6],u,46)},
// 16. si elle m'aime, elle a qu'à venir
(t,u)=>{place('jour',t);LUI(t,'blase',{lx:.4,brow:-.3,bang:-.5,mouth:'moue'},.30,.045);croise(moi);tete(moi,.20,-.12);dit(moi,t,[30.02,30.7],[30.98,31.7]);C([P-1.05,1.32,3.4,P-1.22,1.08,.4],[P-1.08,1.30,3.0,P-1.24,1.10,.4],u,42)},
// 17. alors j'ai attendu
(t,u)=>{place('soir',t);foule(t);LINA(t,'doux',{lx:-.4,mouth:'plat'});vers(lina,P-1.3,.4,.6);LUI(t,'blase',{lx:-.3},.15,.07);croise(moi);tete(moi,-.25,0);C([P-1.5,1.55,6.2,P-.15,1.10,-.6],[P-.8,1.52,6.3,P-.05,1.10,-.6],u,46)},
// 18. la pierre est montée aux chevilles
(t,u)=>{place('soir',t);LUI(t,'neutre',{},.35,lerp(.05,.125,e01(t,33.9,34.9)));C([P-.75,.40,2.45,P-1.28,.22,.45],[P-.80,.42,2.25,P-1.28,.24,.45],u,42)},
// 19. puis aux genoux
(t,u)=>{place('jour',t);LUI(t,'inquiet',{ly:.6},.25,lerp(.125,.24,e01(t,35.2,36.0)));tete(moi,0,.22);C([P-.95,.80,3.5,P-1.28,.62,.45],[P-.98,.82,3.7,P-1.28,.66,.45],u,44)},
// 20. et elle, tous les jours, elle était là
(t,u)=>{const m=t<36.95?'jour':t<37.6?'soir':'jour';place(m,t+(m==='soir'?3:0));foule(t,t<37?0:2);LINA(t,'doux',{lx:-.2});C([P-.2,1.75,7.0,P+.75,1.15,-.6],[P+.05,1.65,6.2,P+.85,1.10,-.6],u,45)},
// 21. assise sur le même banc, une couverture sur les jambes
(t,u)=>{place('jour',t);foule(t);LINA(t,'doux',{lx:-.2,ly:.2});tete(lina,-.1,.10);C([P+2.35,1.10,3.6,P+1.22,.72,.05],[P+.55,1.12,3.7,P+1.18,.74,.05],u,42)},
// 22. elle me regardait
(t,u)=>{place('soir',t);LINA(t,'triste',{lx:-.5,wet:.7,mouth:'plat'});vers(lina,P-1.3,.9,.5);C([P+.62,1.22,2.6,P+1.12,1.06,0],[P+.66,1.21,2.3,P+1.13,1.07,0],u,40)},
// 23. et elle se levait jamais
(t,u)=>{place('soir',t);foule(t);LINA(t,'triste',{lx:-.4,mouth:'plat'});vers(lina,P-1.3,.4,.6);LUI(t,'triste',{lx:.45},.75,.20);vers(moi,P+1.2,0,.6);C([P-.0,1.50,5.9,P,1.02,-.4],[P,1.54,6.5,P,1.06,-.4],u,46)},
// 24. ça m'a vexé
(t,u)=>{place('soir',t);LUI(t,'triste',{brow:-.7,bang:-1.2,mouth:'moue',lx:.4},.35,.20);croise(moi);tete(moi,.25,.02);C([P-1.05,1.30,2.9,P-1.24,1.12,.4],[P-1.08,1.29,2.6,P-1.25,1.13,.4],u,42)},
// 25. j'ai fait semblant de pas la voir
(t,u)=>{place('jour',t);LINA(t,'triste',{lx:-.5,ly:-.1,wet:.6,brow:.7,mouth:'o',open:.05});const x=lerp(.35,-.75,u);pose(moi,P+x,1.35,-1.35,'blase');pierre(moi,.20);marche(moi,t,1.2,.24);tete(moi,-.15,-.22);em(moi,'blase',{lx:-.3,brow:-.2,eye:.05,mouth:'moue'});vers(lina,P+x,1.35,.7,-.05);bras(lina,-1,-1.5,.25,-.35);C([P+.10,1.48,5.9,P+.25,1.02,.3],[P-.05,1.46,5.7,P+.10,1.02,.3],u,45)},
// 26. quand je me suis retourné
(t,u)=>{place('jour',t);const k=e01(t,47.75,48.35);pose(moi,P-.95,1.20,lerp(-1.1,.55,k),'blase');pierre(moi,.20);tete(moi,.25*k,0);em(moi,k>.6?'surpris':'blase',{lx:.4*k,open:.1});C([P-.75,1.30,4.0,P-.93,1.08,1.2],[P-.75,1.29,3.8,P-.93,1.10,1.2],u,42)},
// 27. elle pleurait
(t,u)=>{place('jour',t);LINA(t,'triste',{lx:-.2,ly:.4,wet:1,tear:e01(t,48.7,49.7),mouth:'vague'});tete(lina,-.15,.16);C([P+.75,1.15,2.5,P+1.14,1.04,0],[P+.78,1.14,2.15,P+1.15,1.05,0],u,40)},
// 28. et puis un soir, il s'est mis à neiger
(t,u)=>{place('nuit',t);NEI(t,{n:e01(t,50.1,51.6)*.8+.2});LINA(t,'triste',{lx:-.2,ly:-.4});tete(lina,-.1,-.12);partent(t,0);C([P-.5,2.6,8.2,P+.1,2.0,-3],[P-.1,2.1,7.5,P+.35,1.55,-2],u,48)},
// 29. tout le monde est rentré
(t,u)=>{place('nuit',t);NEI(t);LINA(t,'triste',{lx:-.3});partent(t,1);C([P-.5,1.55,6.2,P+.1,1.10,-.6],[P-.3,1.55,6.3,P+.2,1.10,-.6],u,46)},
// 30. sauf elle
(t,u)=>{place('nuit',t);NEI(t);LINA(t,'triste',{lx:-.2,wet:.6});C([P+.35,1.45,5.6,P+1.0,.98,-.4],[P+.42,1.42,5.1,P+1.05,.98,-.4],u,45)},
// 31. la neige tombait sur ses cheveux, et elle bougeait pas
(t,u)=>{place('nuit',t);NEI(t);LINA(t,'triste',{lx:-.1,ly:.3,wet:.8,mouth:'plat'});lina.neige.visible=true;tete(lina,-.12,.10);lina.clin=0;C([P+1.95,1.40,3.0,P+1.18,1.02,0],[P+.80,1.32,2.8,P+1.16,1.04,0],u,41)},
// 32. j'ai traîné mes jambes jusqu'à elle
(t,u)=>{place('nuit',t);NEI(t);LINA(t,'triste',{lx:-.3,wet:.8},1);lina.neige.visible=true;const x=lerp(-1.75,-.55,u),w=t*PI*2.2;pose(moi,P+x,.62,1.05,'inquiet');pierre(moi,.22);for(const q of[-1,1]){moi.jambe[q].rotation.x=.20*Math.sin(w+(q>0?PI:0));bras(moi,q,-.45*Math.sin(w+(q>0?PI:0))-.1,.35,-.5)}moi.corps.rotation.x=.16;moi.corps.rotation.z=.07*Math.sin(w);vers(moi,P+1.2,0,.6);em(moi,'inquiet',{lx:.4,wet:.6,mouth:'o',open:.2});C([P-.55,1.32,5.6,P-.15,.92,0],[P-.10,1.30,5.3,P+.20,.92,0],u,45)},
// 33. le vent a soulevé la couverture
(t,u)=>{place('nuit',t);NEI(t,{vz:0});const k=e01(t,59.0,60.7),q=cl((t-59.0)/1.9);DEUX(t);em(lina,'inquiet',{lx:-.4,wet:1});lina.g.updateMatrixWorld(true);const m=lina.corps.localToWorld(V(0,.10,.19));met(PLD,m.x+2.4*q*q,m.y+.95*Math.sin(q*PI*.62)*(q>0?1:0)+.0,m.z+.65*Math.sin(q*PI*.5),BR+.9*q,-.9*q,-1.1*q);PLD.visible=q<1;corps(lina,q2=>[-q2*.02+q2*.09,lina.tl*.62,lina.zf(lina.tl*.6)+.10]);em(moi,t>59.8?'surpris':'inquiet',{lx:.4,ly:.4,open:.3});bras(moi,-1,-.2,.2,-.3);C([P+.70,1.42,5.3,P+.85,.92,.1],[P+.72,1.38,4.9,P+.85,.90,.1],u,45)},
// 34. et là, j'ai compris
(t,u)=>{place('nuit',t);NEI(t);DEUX(t);lina.g.visible=false;moi.g.rotation.y=.62;tete(moi,.12,.20);em(moi,'peur',{lx:.3,ly:.7,wet:1,eye:1.14});C([P+.72,1.24,3.1,P+.40,1.10,.36],[P+.68,1.23,2.4,P+.40,1.13,.36],u,41)},
// 35. elle était en pierre, jusqu'à la taille
(t,u)=>{place('nuit',t);NEI(t);DEUX(t);moi.g.visible=false;HAUT();tete(lina,-.20,.04);em(lina,'triste',{lx:-.4,wet:1});C([P+.62,.62,2.9,P+1.12,.30,.2],[P+.50,1.12,3.5,P+1.14,.76,.1],sm(.05,.8,u),42)},
// 36. c'est pas qu'elle voulait pas venir
(t,u)=>{place('nuit',t);NEI(t);DEUX(t);HAUT();em(moi,'triste',{lx:.4,ly:.4,wet:1,tear:.5});em(lina,'triste',{lx:-.4,wet:1});ventre(moi,.6);C([P+.15,1.36,4.9,P+.80,.92,.1],[P+.35,1.34,4.7,P+.82,.92,.1],u,44)},
// 37. c'est qu'elle pouvait plus
(t,u)=>{place('nuit',t);NEI(t);DEUX(t);moi.g.visible=false;HAUT();tete(lina,-.28,.14);em(lina,'triste',{lx:-.3,ly:.4,wet:1,tear:.7});C([P+.72,1.18,2.7,P+1.14,.98,0],[P+.75,1.17,2.4,P+1.15,1.0,0],u,41)},
// 38. pourquoi tu m'as rien dit ?
(t,u)=>{place('nuit',t);NEI(t);DEUX(t);HAUT();lina.g.visible=false;moi.g.rotation.y=.70;tete(moi,.12,.08);em(moi,'triste',{lx:.35,ly:.2,wet:1,tear:.8});dit(moi,t,[69.05,70.3]);C([P+.74,1.25,2.65,P+.40,1.10,.36],[P+.72,1.24,2.4,P+.40,1.12,.36],u,41)},
// 39. j'avais peur que tu viennes par pitié
(t,u)=>{place('nuit',t);NEI(t);DEUX(t);moi.g.visible=false;HAUT();const s=e01(t,72.7,73.2);tete(lina,-.30+.12*s,-.02+.14*s,.03);em(lina,'emu',{lx:-.45+.3*s,ly:-.1+.5*s,wet:1,tear:e01(t,72,73.5),mouth:'vague'});dit(lina,t,[71.0,71.75],[72.35,73.9]);C([P+.74,1.18,2.55,P+1.14,1.02,0],[P+.78,1.17,2.1,P+1.15,1.05,0],u,40)},
// 40. la pierre montait, ses bras
(t,u)=>{place('nuit',t);NEI(t);const k=e01(t,74.7,76.3);DEUX(t,lerp(.55,.80,k));HAUT();em(lina,'peur',{lx:-.4,wet:1});em(moi,'peur',{lx:.4,wet:1});ventre(moi,.6);C([P+.45,1.32,4.5,P+.86,.94,.1],[P+.55,1.30,4.1,P+.88,.95,.1],u,43)},
// 41. ses épaules, son cou
(t,u)=>{place('nuit',t);NEI(t);DEUX(t,lerp(.80,.985,e01(t,76.4,77.9)));moi.g.visible=false;HAUT();tete(lina,-.30,-.05);em(lina,'peur',{lx:-.4,wet:1,tear:1});C([P+.72,1.14,2.7,P+1.14,.98,0],[P+.76,1.16,2.3,P+1.15,1.02,0],u,41)},
// 42. alors j'ai pris sa main, et je l'ai dit
(t,u)=>{place('nuit',t);NEI(t);DEUX(t,.985);HAUT();MAIN_(e01(t,78.4,79.2));em(lina,'triste',{lx:-.4,wet:1,tear:1});em(moi,'triste',{lx:.4,wet:1,tear:.8});C([P+.40,1.28,3.9,P+.80,.95,.2],[P+.55,1.22,3.1,P+.80,.96,.2],sm(0,.9,u),42)},
// 43. je t'aime, Lina
(t,u)=>{place('nuit',t);NEI(t);DEUX(t,1.0);HAUT();MAIN_();lina.g.visible=false;moi.g.rotation.y=.80;tete(moi,.15,.02);em(moi,'emu',{lx:.35,wet:1,tear:1,mouth:'vague'});dit(moi,t,[80.6,81.7]);C([P+.72,1.24,2.45,P+.40,1.11,.36],[P+.70,1.24,2.05,P+.40,1.14,.36],u,40)},
// 44. rien, elle bougeait plus
(t,u)=>{place('nuit',t);NEI(t);const k=e01(t,82.65,83.6);DEUX(t,lerp(1.0,1.75,k));HAUT();MAIN_();lina.clin=0;tete(lina,-.35,-.02);em(lina,'emu',{lx:-.3,eye:k>.75?.05:1,mouth:'plat',wet:k>.6?0:1});const s=e01(t,83.9,84.9);tete(moi,.35-.1*s,.10+.28*s);em(moi,'triste',{lx:.3,ly:.5*s,eye:s>.7?.05:1,wet:1,tear:1});C([P+.55,1.32,3.7,P+.80,.98,.1],[P+.45,1.42,4.9,P+.80,.98,.1],u,43)},
// 45. un craquement
(t,u)=>{place('nuit',t);NEI(t);const k=.55*e01(t,86.35,86.6)+.45*e01(t,86.95,87.3);DEUX(t,3);HAUT();MAIN_();moi.g.visible=false;lina.D.c.value=k;lina.clin=0;tete(lina,-.35,-.02);em(lina,'emu',{eye:.05,mouth:'plat',wet:0});C([P+.62,1.16,2.6,P+1.12,1.0,0],[P+.70,1.16,2.1,P+1.13,1.02,0],u,41);secoue(t,86.4,.02);secoue(t,87.0,.02)},
// 46. la pierre est tombée, d'abord la sienne
(t,u)=>{place('nuit',t);NEI(t);const o=88.45,k=e01(t,o,o+.35);DEUX(t,k>=1?-9:lerp(1.75,-.1,k));HAUT();MAIN_();lina.D.c.value=t<o+.4?1:0;eclats(t,[[P+BX-.05,BZ+.10,.3,1.2,o]]);lueurs(t,P+BX,BZ+.1,k*(1-e01(t,89.6,90.2)),1.6,0xffd890,.35);const s=e01(t,89.0,89.3);lina.clin=0;tete(lina,-.35,-.04);em(lina,'surpris',{lx:-.4,eye:s<.4?.05:1.1,wet:1,mouth:s<.4?'plat':'o',open:.2});tete(moi,.35,0);em(moi,s>.3?'surpris':'triste',{lx:.4,wet:1,tear:.8,open:.3});C([P+.40,1.36,4.7,P+.80,.95,.1],[P+.45,1.32,4.2,P+.80,.95,.1],u,43);secoue(t,o)},
// 47. puis la mienne
(t,u)=>{place('nuit',t);NEI(t);const o=90.45,k=e01(t,o,o+.25);DEUX(t,-9,k>=1?-9:lerp(.22,-.05,k));HAUT();MAIN_();moi.D.c.value=t<o+.3?e01(t,90.2,90.4):0;lina.g.visible=false;eclats(t,[[P+PRES[0],PRES[1],.02,.24,o]]);tete(moi,.15,.35);em(moi,'surpris',{ly:.7,lx:.2,wet:1,open:.3});C([P+.85,.95,3.6,P+.38,.62,.36],[P+.80,.92,3.3,P+.38,.62,.36],u,43);secoue(t,o,.02)},
// 48. elle s'est levée
(t,u)=>{place('nuit',t);NEI(t);const k=e01(t,91.65,92.5);if(k<.5){LINA(t,'emu',{lx:-.3},0);lina.g.position.y+=.10*k*2}else{pose(lina,P+lerp(1.12,1.05,k),lerp(.25,.58,k),lerp(-.4,-1.0,k),'emu')}lina.neige.visible=true;lina.corps.rotation.x=.30*Math.sin(PI*k);em(lina,'emu',{lx:-.3,wet:1,tear:.6});pose(moi,P-.05,.50,1.20,'emu');vers(moi,P+1.1,.4,.5);em(moi,'emu',{lx:.4,wet:1,tear:.8,mouth:'o',open:.1});bras(moi,1,-.4,.1,-.4);C([P+.45,1.45,5.3,P+.55,1.0,.2],[P+.45,1.42,4.9,P+.55,1.0,.2],u,44)},
// 49. et le premier pas, c'est elle qui l'a fait
(t,u)=>{place('nuit',t);NUIT({exp:1.16});NEI(t);const k=e01(t,93.1,94.3),h=e01(t,94.2,94.9);DEBOUT(t,lerp(1.05,.74,k));if(k>0&&k<1){lina.jambe[1].rotation.x=-.75*Math.sin(PI*k);lina.jambe[-1].rotation.x=.35*Math.sin(PI*k);lina.corps.position.y+=.03*Math.sin(PI*k)}em(lina,'emu',{lx:-.4,wet:1,tear:.7,eye:h>.8?.05:1});em(moi,'emu',{lx:.4,wet:1,tear:1,eye:h>.9?.05:1});const mx=lerp(.62,.36,h);vise(moi,1,P+lerp(.42,.62,h),lerp(.75,.80,h),.76,1);vise(lina,-1,P+lerp(.62,.14,h),lerp(.75,.80,h),lerp(.78,.80,h),1);vise(moi,-1,P+lerp(.1,.55,h),.66,lerp(.8,.26,h)*1,1.2);bras(lina,1,-.5*h,.15,-.6*h);lueurs(t,P+.4,.5,h,1.9,0xffd890,.6);C([P+.42,.62,4.6,P+.40,.52,.5],[P+.40,1.28,4.6,P+.38,1.02,.5],sm(.1,.6,u),43)},
// 50. la personne à qui tu penses, là
(t,u)=>{place('aube',t);NEI(t,{n:.45});pose(moi,P-.30,.95,.12,'doux');pose(lina,P+.46,.80,-.30,'doux');vers(lina,P-.3,.95,.35);em(lina,'joie',{open:.2});em(moi,'doux',{});ventre(lina);dit(moi,t,[96.12,97.5]);tete(moi,.0,0);bras(moi,-1,-.35,.1,-.7);C([P+.05,1.36,4.6,P+.06,1.05,.8],[P+.0,1.34,4.1,P+.02,1.07,.8],u,43)},
// 51. tu crois qu'elle s'en fout
(t,u)=>{place('aube',t);NEI(t,{n:.45});C([P-3.7,1.35,1.9,P-2.45,1.10,-1.9],[P-3.2,1.33,1.6,P-2.40,1.10,-1.9],u,44)},
// 52. et si elle attendait juste que tu viennes ?
(t,u)=>{place('aube',t);NEI(t,{n:.45});const k=e01(t,100.3,101.3);C([P-2.25,1.06,-.45,P-2.33,.965,-1.78],[P-2.30,1.02,-.75,P-2.33,.955,-1.78],u,34);lueurs(t,P-2.33,-1.75,k,1.5,0xffd890,.25)},
// 53. la grande place, à l'aube
(t,u)=>{place('aube',t);NEI(t,{n:.45});AUBE({noir:sm(FINF-.6,FINF-.05,t)});pose(moi,P-.02,.50,1.15,'joie');pose(lina,P+.70,.56,-1.15,'joie');vers(moi,P+.7,.5,.5);vers(lina,P,.5,.5);em(moi,'joie',{open:.3});em(lina,'joie',{open:.3});for(const [c,q,x] of[[moi,1,.31],[lina,-1,.39]])vise(c,q,P+x,.74,.82,1);C([P+.30,1.45,5.4,P+.25,1.10,-.4],[P+.05,2.7,8.6,P+.05,1.9,-3],u,46)}];
// ---------- mises en scène partagées ----------
function HAUT(){corps(lina,q=>[q*.07,lina.tl*.62,lina.zf(lina.tl*.6)+.10])}
function partent(t,k){const a=t-50;const W=[[papy,.9-.0*a,-2.2-.55*a,PI],[petite,.35,-2.1-.55*a,PI],[gars,-1.2-.0*a,-.9-.45*a,PI+.1]];if(k){pose(papy,P-.55,-.6-.5*(t-52.2),PI,'triste');pose(petite,P-.05,-.5-.5*(t-52.2),PI,'triste');marche(papy,t,1.3,.4);marche(petite,t,1.6,.45);return}for(const [c,x,z,r] of W){pose(c,P+x,Math.max(z,-3.0),r,'triste');marche(c,t,1.3,.4)}}
function CHAM(t,m){lieu('chambre');CHB();SCN.chambre.ferme.visible=true;SCN.chambre.ouvert.visible=false;assis(moiP,K-.55,-1.02,.12,'neutre',.47);const j=moiP.jambe[1];j.rotation.x=-1.72;em(moiP,'perplexe',{ly:.5});tete(moiP,.05,.22);
 if(m===0){const k=e01(t,17.2,18.0);j.rotation.x=lerp(-1.95,-1.72,k);moiP.corps.rotation.x=.26*(1-k);moiP.g.updateMatrixWorld(true);const f=j.localToWorld(V(0,-moiP.jl+.03,.06)),x=lerp(f.x,K-.02,k),y=lerp(f.y+.02,1.00,k),z=lerp(f.z+.10,-.62,k);vise(moiP,1,x+.02,y+.10,z-.02,1);bras(moiP,-1,.25,.25,-.2);const p=MP(moiP,1);met(CHA,p.x,p.y-.05,p.z,.4,k*.2,0,1.25);em(moiP,'neutre',{ly:.5})}
 if(m===1){bras(moiP,1,.25,.25,-.2);bras(moiP,-1,.25,.25,-.2);em(moiP,'surpris',{ly:.7,open:.2})}
 if(m===2){j.rotation.x=-1.98;moiP.corps.rotation.x=.26;const h=Math.max(0,Math.sin((t-20.72)*PI*2/.36))*(t>20.7&&t<21.45?1:.0);moiP.g.updateMatrixWorld(true);const f=j.localToWorld(V(0,-moiP.jl+.12,.17));vise(moiP,1,f.x+.03,f.y+.09+.10*h,f.z-.02,1);index(moiP,1,1);bras(moiP,-1,.25,.25,-.2);em(moiP,'perplexe',{ly:.7});tete(moiP,.05,.18)}}
// MINIATURE
function MINI(t){place('nuit',3);NEI(3);DEUX(3,.80);HAUT();MAIN_();for(const c of[moi,lina])c.clin=0;em(lina,'triste',{lx:-.4,wet:1,tear:1});em(moi,'triste',{lx:.4,wet:1,tear:.9});C([P+.62,1.02,3.55,P+.80,1.22,.1],[P+.62,1.02,3.55,P+.80,1.22,.1],0,46)}
// ---------- boucle ----------
window.SHT=[...T0,FINF];
function poser(t){let i=T0.length-1;while(i&&t<T0[i]-1e-4)i--;const a=T0[i],b=T0[i+1]??FINF;range();eclats(0,null);jets(0,0);for(const c of TOUS)c.g.visible=false;lueurs(t,0,0,0);pluie(0,null);if(t>900){MINI(t);for(const c of TOUS)if(c.g.visible)vit(c,3);return 0}PL_[i](t,cl((t-a)/(b-a)),t-a);for(const c of TOUS)if(c.g.visible){if(c.D.p.value>1.4){const e=c.em;c.clin=0;vit(c,0);}else vit(c,t)}return i+1}
window.rendreImage=t=>{const i=poser(t);peindre(t);return i};
window.verif=(a,b,p=.1)=>{window.VERIF=1;const D={};for(let t=a;t<b;t+=p){const n=poser(t);for(const [x,k,y,l,e] of collisions()){const q=[n,x,k,y,l].join(' '),o=D[q]=D[q]||{n:0,max:0,t:0};o.n++;if(e>o.max){o.max=e;o.t=+t.toFixed(2)}}}return Object.entries(D).sort((a,b)=>b[1].max-a[1].max).map(([k,v])=>k+' | '+v.max+' @'+v.t+' x'+v.n)};
window.pret=true;
