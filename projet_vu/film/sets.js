// MONSIEUR PAUSE — décors : rue au crépuscule, maison (salon + escalier), classe, boulangerie, tabac
import {THREE,S,PI,cl,rnd,M,B,mesh,SPH,CAP,CYL,rbox,box,plane,tex,TX,glow,perso} from './base.js';
const G={};
// ================= RUE =================
const RUE=new THREE.Group();S.add(RUE);G.RUE=RUE;
const skyT=TX.sky('#2f7fd8','#7fc0f2','#d9f1ff');
const sky=new THREE.Mesh(new THREE.SphereGeometry(180,32,16),B(0xffffff,'',{map:skyT,side:THREE.BackSide}));sky.material.fog=false;RUE.add(sky);G.sky=sky;
// sol
const road=plane(RUE,120,7,M(0xffffff,'',{map:TX.road(16,1)}),0,0,0,-PI/2);
for(let i=-30;i<30;i++)box(RUE,1.4,0.01,0.14,0xd8d2c2,i*3,0.006,0,{th:0,sh:false});
for(let i=0;i<7;i++)box(RUE,0.45,0.012,2.8,0xe8e2d4,4+i*0.0,0.007,0,{th:0,sh:false}).position.x=3.0+i*0.75;
for(const z of[-5.0,5.0]){plane(RUE,120,3,M(0xffffff,'',{map:TX.pave(40,1)}),0,0.12,z,-PI/2);box(RUE,120,0.14,0.22,0xb2aa9c,0,0.07,z>0?3.6:-3.6,{th:0.006,r:0.04})}
// façades
const TOIT=tex(256,256,(g,w,h)=>{g.fillStyle='#b9472f';g.fillRect(0,0,w,h);for(let y=0;y<16;y++)for(let x=0;x<8;x++){g.fillStyle=`hsl(${8+rnd()*8},${55+rnd()*10}%,${40+rnd()*10}%)`;g.beginPath();g.arc(x*32+(y%2)*16+16,y*16+14,15,0,PI);g.fill()}},3,2);
const FAC=[0xf2dfb0,0xf4c9a8,0xf7f1e4,0xe9d27a,0xc9e0ea,0xf0b9a0,0xe8e4cf,0xd8e8b8];
const lit=B(0xbfe0f4),dark=B(0x8fb8d8),curt=[0xb85a4a,0x6f8a6a,0xd9c08a,0x7a6a9a];
function window_(par,x,y,z,w,h,on,ry=0){const gW=new THREE.Group();gW.position.set(x,y,z);gW.rotation.y=ry;par.add(gW);
 box(gW,w+0.18,h+0.18,0.1,0xece4d2,0,0,0.02,{th:0.008});const gl=mesh(new THREE.PlaneGeometry(w,h),on?lit:dark,0,0,0.075,gW,0,false);
 if(on){const c=curt[Math.floor(rnd()*4)];box(gW,w*0.28,h*0.95,0.03,c,-w*0.36,0,0.09,{th:0.005});box(gW,w*0.28,h*0.95,0.03,c,w*0.36,0,0.09,{th:0.005})}
 box(gW,0.05,h,0.05,0xece4d2,0,0,0.1,{th:0.004});box(gW,w,0.05,0.05,0xece4d2,0,h*0.1,0.1,{th:0.004});box(gW,w+0.35,0.08,0.22,0xddd3bd,0,-h/2-0.12,0.1,{th:0.006});
 if(rnd()<0.45)for(const s of[-1,1])box(gW,w*0.5,h+0.1,0.05,[0x5f7f86,0x8a5a4a,0x6c7a58][Math.floor(rnd()*3)],s*(w*0.78+0.1),0,0.07,{th:0.006});
 if(on&&rnd()<0.6){const fl=box(gW,w*0.9,0.18,0.22,0x7a5034,0,-h/2-0.02,0.24,{th:0.006});for(let k=0;k<4;k++)mesh(SPH(0.09,10,8),M([0xd65a5a,0xe8c050,0xd87aa0][k%3]),-w*0.35+k*w*0.23,-h/2+0.14,0.25,gW,0.005)}
 return gW}
function house(par,x,z,w,hgt,col,ry,shop){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;par.add(g);
 const useBrick=rnd()<0.18;const mat=useBrick?M(0xffffff,'',{map:TX.brick(w/2.2,hgt/2.4,10+rnd()*14,50+rnd()*10)}):M(col,'',{map:TX.plaster('#ffffff',1,1)});
 box(g,w,hgt,0.6,col,0,hgt/2,0,{m:mat,th:0.014,r:0.03});
 box(g,w+0.2,0.2,0.75,0xd9cfb8,0,3.25,0.05,{th:0.008});box(g,w+0.25,0.25,0.8,0xd9cfb8,0,hgt,0.05,{th:0.01});
 // toit
 const rf=mesh(new THREE.CylinderGeometry(0.01,w*0.62,1.6,4,1),M(0xffffff,'',{map:TOIT}),0,hgt+0.8,-0.2,g,0.014);rf.rotation.y=PI/4;rf.scale.set(1,1,0.55);
 if(rnd()<0.7)box(g,0.45,1.1,0.45,0x8a5c48,w*0.25*(rnd()<0.5?-1:1),hgt+1.2,-0.3,{th:0.01});
 // étages
 const nW=Math.max(2,Math.round(w/1.8));for(let fl=0;fl<Math.floor((hgt-3.5)/2.6);fl++)for(let k=0;k<nW;k++){const wx=-w/2+(k+0.5)*w/nW;window_(g,wx,4.6+fl*2.6,0.3,0.95,1.35,rnd()<0.55)}
 // rez-de-chaussée
 if(shop){const sh=shop;box(g,w*0.9,2.3,0.12,sh.c,0,1.4,0.33,{th:0.01});mesh(new THREE.PlaneGeometry(w*0.55,1.5),lit,-w*0.12,1.3,0.4,g,0,false);
  box(g,0.9,2.1,0.1,0x3e3228,w*0.3,1.05,0.4,{th:0.008});mesh(new THREE.PlaneGeometry(w*0.7,0.55),B(0xffffff,'',{map:TX.sign(sh.t,sh.bg,sh.fg)}),0,2.82,0.42,g,0,false);
  const aw=mesh(rbox(w*0.85,0.12,1.0,0.04),M(0xffffff,'',{map:tex(256,64,(q,W,Hh)=>{for(let i=0;i<8;i++){q.fillStyle=i%2?sh.aw:'#efe6d4';q.fillRect(i*W/8,0,W/8,Hh)}})}),0,2.45,0.85,g,0.008);aw.rotation.x=0.35;
  if(sh.items)sh.items(g,w)}
 else{box(g,1.0,2.2,0.12,[0x5a3a2a,0x3d5a5c,0x6a2e2e][Math.floor(rnd()*3)],-w*0.2,1.1,0.33,{th:0.01});mesh(SPH(0.04,8,6),M(0xd9b45a),-w*0.2+0.35,1.1,0.42,g,0);window_(g,w*0.22,1.6,0.3,1.1,1.2,rnd()<0.6);box(g,1.3,0.15,0.5,0xa99f90,-w*0.2,0.08,0.55,{th:0.006})}
 return g}
G.shops={};
const bread=(g,w)=>{for(let i=0;i<5;i++){const b=mesh(CAP(0.05,0.5,4,8),M(0xd29a52),-w*0.32+i*0.16,1.0,0.5,g,0.006);b.rotation.z=1.2}};
const jars=(g,w)=>{for(let i=0;i<6;i++){mesh(CYL(0.09,0.09,0.24,14),M([0xe86a8a,0x7ad0c0,0xf0c050,0xa07ae0][i%4],'',{tr:true,op:0.9}),-w*0.34+i*0.14,0.95,0.48,g,0.005)}};
let X=-34;const shopsAt={2:{t:'BOULANGERIE',bg:'#5b2f26',fg:'#f5d9a0',c:0x7a3a2e,aw:'#b5574a',items:bread},4:{t:'TABAC',bg:'#2e3a52',fg:'#f0e6d0',c:0x2e3a52,aw:'#d0574a',items:jars},6:{t:'CAFÉ',bg:'#2f4a3a',fg:'#f3e3b8',c:0x2f4a3a,aw:'#3f6f55'}};
for(let i=0;i<14;i++){const w=4+rnd()*2.4,hg=7.5+rnd()*4;house(RUE,X+w/2,-7,w,hg,FAC[i%FAC.length],0,shopsAt[i]);X+=w+0.05}
X=-34;for(let i=0;i<14;i++){const w=4+rnd()*2.4,hg=7.5+rnd()*4;house(RUE,X+w/2,7.2,w,hg,FAC[(i+3)%FAC.length],PI,null);X+=w+0.05}
// immeubles du fond (profondeur)
for(let i=0;i<9;i++){const hl=mesh(SPH(14+rnd()*8,24,16),M([0x6fb84a,0x86c45a,0x5aa04a][i%3]),-70+i*18,-4,-48-rnd()*10,RUE,0,false);hl.scale.y=0.55}
for(let i=0;i<10;i++){const w=6+rnd()*4,hg=10+rnd()*6;box(RUE,w,hg,3,[0xf0e2c0,0xe8c8b0,0xd8e4ec][i%3],-40+i*9,hg/2,-20,{th:0.02,r:0.05});for(let k=0;k<10;k++)if(rnd()<0.5)mesh(new THREE.PlaneGeometry(0.8,1.0),rnd()<0.5?lit:dark,-40+i*9-w/2+0.8+rnd()*(w-1.6),2+rnd()*(hg-4),-18.48,RUE,0,false)}
// tour de l'horloge (au bout de la rue)
const TOW=new THREE.Group();TOW.position.set(44,0,0);RUE.add(TOW);G.TOW=TOW;
box(TOW,4,24,4,0xb7a589,0,12,0,{m:M(0xffffff,'',{map:TX.brick(2,10,30,52)}),th:0.02});box(TOW,4.6,0.6,4.6,0xd9cfb8,0,24.3,0,{th:0.015});
const tr=mesh(new THREE.ConeGeometry(3.4,5,4),M(0x4a5266),0,27.1,0,TOW,0.02);tr.rotation.y=PI/4;
const clockF=mesh(CYL(1.5,1.5,0.2,40),M(0xffffff,'',{map:TX.clock(0)}),-2.05,19,0,TOW,0.02);clockF.rotation.z=PI/2;clockF.rotation.y=0;
G.towerHands=[];for(const [l,w] of[[1.0,0.12],[1.35,0.08]]){const hp=new THREE.Group();hp.position.set(-2.2,19,0);TOW.add(hp);box(hp,0.05,l,w,0x1b140e,0,l/2-0.1,0,{th:0});G.towerHands.push(hp)}
G.towerSector=mesh(new THREE.CircleGeometry(1.32,32,0,PI/3),B(0xd84a3a,'',{tr:true,op:0}),-2.17,19,0,TOW,0,false);G.towerSector.rotation.y=-PI/2;
// mobilier
function lampPost(x,z){const g=new THREE.Group();g.position.set(x,0,z);RUE.add(g);mesh(CYL(0.07,0.1,4.2,12),M(0x2a2e36),0,2.1,0,g,0.01);mesh(CYL(0.16,0.24,0.35,12),M(0x2a2e36),0,0.18,0,g,0.01);
 const hd=box(g,0.42,0.5,0.42,0x2a2e36,0,4.35,0,{th:0.01});mesh(SPH(0.16,12,8),B(0xffe2a0),0,4.18,0,g,0,false);glow(g,0,4.15,0,1.4,0xffe0a0,0.12);return g}
for(let i=-6;i<=6;i++){lampPost(i*7+1.5,-3.9);lampPost(i*7+5,3.9)}
function tree(x,z,s=1){const g=new THREE.Group();g.position.set(x,0.12,z);RUE.add(g);mesh(CYL(0.09*s,0.13*s,2.2*s,10),M(0x5a4030),0,1.1*s,0,g,0.01);
 const fol=rnd()<0.5?0xf2a8c8:0x7cc04a;for(const [dx,dy,dz,r] of[[0,2.6,0,0.9],[0.5,2.3,0.2,0.65],[-0.5,2.4,-0.1,0.7],[0.1,3.1,-0.2,0.6]])mesh(SPH(r*s,16,12),M(fol),dx*s,dy*s,dz*s,g,0.014);mesh(CYL(0.5,0.5,0.03,16),M(0x5b4636),0,0.02,0,g,0)}
for(let i=-5;i<=5;i++)if(i%2)tree(i*6.4,-4.4,1);
// feu piéton (s'affiche PASSEZ)
const FEU=new THREE.Group();FEU.position.set(2.4,0.12,-3.95);RUE.add(FEU);G.FEU=FEU;mesh(CYL(0.06,0.06,2.6,10),M(0x30343c),0,1.3,0,FEU,0.008);box(FEU,0.42,0.75,0.22,0x30343c,0,2.75,0,{th:0.01});
G.feuTex=TX.sign('PASSEZ','#0f1a12','#6dff8e',256,128,'900 58px Arial Black');G.feuScr=mesh(new THREE.PlaneGeometry(0.34,0.17),B(0xffffff,'',{map:G.feuTex}),0,2.88,0.115,FEU,0,false);
mesh(new THREE.PlaneGeometry(0.34,0.17),B(0x401a14),0,2.62,0.115,FEU,0,false);G.feuGlow=glow(FEU,0,2.88,0.2,0.9,0x6dff8e,0.5);
// panneau « ATTENDS » interdit
const PAN=new THREE.Group();PAN.position.set(-3.2,0.12,-3.95);RUE.add(PAN);G.PAN=PAN;mesh(CYL(0.04,0.04,2.4,10),M(0x8a8f98),0,1.2,0,PAN,0.006);
const panT=tex(256,256,(g)=>{g.fillStyle='#fff';g.beginPath();g.arc(128,128,124,0,7);g.fill();g.strokeStyle='#d0322a';g.lineWidth=26;g.beginPath();g.arc(128,128,110,0,7);g.stroke();g.fillStyle='#15100c';g.font='900 44px Arial Black';g.textAlign='center';g.textBaseline='middle';g.fillText('ATTENDS',128,132);g.strokeStyle='#d0322a';g.lineWidth=24;g.beginPath();g.moveTo(52,52);g.lineTo(204,204);g.stroke()});
mesh(CYL(0.43,0.43,0.03,32),M(0xd9d9d9),0,2.55,0.0,PAN,0.008).rotation.x=PI/2;mesh(new THREE.CircleGeometry(0.42,32),M(0xffffff,'',{map:panT}),0,2.55,0.02,PAN,0);
// bancs, poubelles, boîte aux lettres
function bench(x,z){const g=new THREE.Group();g.position.set(x,0.12,z);RUE.add(g);box(g,1.6,0.08,0.45,0x7a5a3a,0,0.45,0);box(g,1.6,0.35,0.06,0x7a5a3a,0,0.72,-0.2);for(const s of[-1,1])box(g,0.06,0.45,0.4,0x2a2e36,s*0.7,0.22,0)}
bench(-8,-4.4);bench(12,-4.4);
for(const x of[-12,6,18]){mesh(CYL(0.25,0.22,0.8,16),M(0x4f6a5a),x,0.52,-4.5,RUE,0.01)}
box(RUE,0.5,1.0,0.4,0xd9b23a,-5.4,0.62,-4.6,{th:0.01});
// voitures garées + voiture de papa
function car(col,own=''){const g=new THREE.Group();const body=box(g,3.6,0.75,1.65,col,0,0.62,0,{r:0.3,own});const top=box(g,2.0,0.62,1.5,col,-0.2,1.25,0,{r:0.22,own});
 const gl=M(0x9fc3d8,own);for(const s of[-1,1])box(g,1.7,0.45,0.02,0x9fc3d8,-0.2,1.27,s*0.76,{m:gl,th:0.005});const ws=box(g,0.04,0.48,1.3,0x9fc3d8,0.82,1.26,0,{m:M(0xa8cde2,own,{tr:true,op:0.55}),th:0.006});ws.rotation.z=0.5;g.userData.ws=ws;
 for(const [x,z] of[[1.15,0.82],[-1.15,0.82],[1.15,-0.82],[-1.15,-0.82]]){const w=mesh(CYL(0.34,0.34,0.24,20),M(0x1e1e22,own),x,0.34,z,g,0.01);w.rotation.x=PI/2;mesh(CYL(0.16,0.16,0.26,14),M(0xbfc3c8,own),x,0.34,z,g,0)}
 for(const z of[-0.55,0.55]){mesh(SPH(0.13,12,8),B(0xfff2c8,own),1.8,0.72,z,g,0.006);}box(g,0.12,0.2,1.5,0xbfc3c8,1.83,0.4,0,{th:0.006,own});return g}
for(const [x,c] of[[-18,0x8a5a4a],[-9,0x5a7a8a],[9,0x9a9a8a],[22,0x6a8a6a]]){const c_=car(c);c_.position.set(x,0,-2.85);RUE.add(c_)}
G.car=car;
// pigeons (figés possibles en l'air)
G.pigeon=(own='')=>{const g=new THREE.Group();const b=mesh(SPH(0.12,14,10),M(0x8d95a6,own),0,0,0,g,0.006);b.scale.set(1.4,0.9,0.9);mesh(SPH(0.07,12,8),M(0x6a7186,own),0.15,0.09,0,g,0.005);mesh(new THREE.ConeGeometry(0.025,0.07,8),M(0xe0a040,own),0.23,0.08,0,g,0).rotation.z=-PI/2;
 const wg=[];for(const s of[-1,1]){const w=box(g,0.2,0.02,0.18,0x9aa2b2,0,0.05,s*0.1,{th:0.004,own});wg.push(w)}g.userData.wings=wg;for(const s of[-1,1])mesh(SPH(0.012,6,4),M(0x111111,own),0.19,0.11,s*0.04,g,0);return g};
// ================= MAISON (salon + escalier + coin repas) =================
const MAI=new THREE.Group();MAI.position.set(200,0,0);S.add(MAI);G.MAI=MAI;
plane(MAI,14,10,M(0xffffff,'',{map:TX.wood(5,4,28,40)}),0,0,0,-PI/2);
const wp=M(0xffffff,'',{map:TX.paper('#7d917a','#728770',8,3)}),wain=M(0xffffff,'',{map:TX.wood(3,1,24,30)});
const back=new THREE.Group();MAI.add(back);G.backFull=back;
box(back,14,4,0.2,0,0,2,-3.1,{m:wp,th:0,r:0.01});box(back,14,1.0,0.22,0,0,0.5,-3.0,{m:wain,th:0.006,r:0.01});box(back,14,0.08,0.1,0xd9cba8,0,1.02,-2.88,{th:0.005});
// mur cassé (même mur avec un trou)
const brk=new THREE.Group();MAI.add(brk);brk.visible=false;G.backBroken=brk;
for(const [x,w] of[[-4.6,4.8],[4.6,4.8]])box(brk,w,4,0.2,0,x,2,-3.1,{m:wp,th:0.008,r:0.01});box(brk,4.4,1.0,0.2,0,0,3.5,-3.1,{m:wp,th:0.008,r:0.01});
for(let i=0;i<14;i++){const b=box(brk,0.3+rnd()*0.5,0.2+rnd()*0.3,0.3,0xb9a088,-2.2+rnd()*4.4,0.1+rnd()*0.2,-2.6+rnd()*1.6,{th:0.006});b.rotation.y=rnd()*3}
const leftW=box(MAI,0.2,4,10,0,-6.2,2,0,{m:wp,th:0,r:0.01}),rightW=box(MAI,0.2,4,10,0,6.2,2,0,{m:wp,th:0,r:0.01});
box(MAI,14,0.2,10,0xe9e0cc,0,4.05,0,{th:0});
// fenêtre du fond
const WIN=new THREE.Group();WIN.position.set(2.2,1.9,-2.95);MAI.add(WIN);G.WIN=WIN;const wg=mesh(new THREE.PlaneGeometry(1.6,1.7),B(0x6d7fa8),0,0,0,WIN,0,false);G.winGlass=wg;
for(const [x,y,w,h] of[[0,0.88,1.8,0.1],[0,-0.88,1.8,0.12],[-0.85,0,0.1,1.8],[0.85,0,0.1,1.8],[0,0,0.06,1.7],[0,0.1,1.7,0.06]])box(WIN,w,h,0.08,0xefe6d2,x,y,0.04,{th:0.006});
for(const s of[-1,1])box(WIN,0.5,2.3,0.12,0xa8533f,s*1.15,-0.05,0.12,{th:0.01});box(WIN,2.9,0.06,0.06,0x5a3a26,0,1.2,0.16,{th:0.004});
// escalier (côté gauche), palier en haut
const STA=new THREE.Group();MAI.add(STA);G.STA=STA;
for(let i=0;i<12;i++){box(STA,1.3,0.22,0.36,0x8a5a3a,-5.4,0.11+i*0.22,2.0-i*0.36,{m:M(0xffffff,'',{map:TX.wood(1,1,26,36)}),th:0.008,r:0.02})}
box(STA,1.3,0.22*12,0.2,0x7a4e34,-5.4,1.32,2.18,{th:0.008});
G.stairPieces=STA.children.slice();
box(STA,2.4,0.24,2.2,0x8a5a3a,-5.0,2.64,-2.0,{m:M(0xffffff,'',{map:TX.wood(1,1,26,36)}),th:0.01});
for(let i=0;i<10;i++)mesh(CYL(0.03,0.03,0.8,8),M(0xefe6d2),-4.72,2.86+i*0.0,-1.0+i*0.0+(-i*0.1),STA,0.004).position.set(-3.85,3.06,-1.05-i*0.2);
box(STA,0.08,0.08,2.2,0x6a4024,-3.85,3.48,-2.0,{th:0.005});
for(let i=0;i<12;i++){const pz=2.0-i*0.36,py=0.22*i+0.95;mesh(CYL(0.025,0.025,0.85,8),M(0xefe6d2),-4.78,py-0.3,pz,STA,0.004)}
const rail=box(STA,0.08,0.08,4.6,0x6a4024,-4.78,1.95,-0.1,{th:0.005});rail.rotation.x=-Math.atan2(0.22,0.36);
// canapé, fauteuil, tapis, table basse, lampe, bibliothèque, cadres, horloge, plante, radiateur
const SOFA=new THREE.Group();SOFA.position.set(0.0,0,-1.9);MAI.add(SOFA);G.SOFA=SOFA;const sc=0x9a4e44;
box(SOFA,2.3,0.45,0.95,sc,0,0.32,0,{r:0.14});box(SOFA,2.3,0.8,0.3,sc,0,0.75,-0.38,{r:0.14});for(const s of[-1,1])box(SOFA,0.3,0.62,0.95,0x8a443c,s*1.2,0.42,0,{r:0.14});
for(const [x,c,rz] of[[-0.6,0xd9b24a,0.15],[0.55,0x6f8f8a,-0.12]])box(SOFA,0.55,0.42,0.16,c,x,0.75,-0.18,{r:0.08}).rotation.z=rz;
const ARM=new THREE.Group();ARM.position.set(-2.9,0,-1.6);ARM.rotation.y=0.55;MAI.add(ARM);G.ARM=ARM;box(ARM,1.0,0.45,0.9,0xc59a48,0,0.3,0,{r:0.14});box(ARM,1.0,0.85,0.25,0xc59a48,0,0.78,-0.36,{r:0.12});for(const s of[-1,1])box(ARM,0.22,0.55,0.9,0xb58a3a,s*0.52,0.42,0,{r:0.1});
const rugT=tex(256,256,(g)=>{g.fillStyle='#8a3d36';g.fillRect(0,0,256,256);g.strokeStyle='#d9b26a';g.lineWidth=10;g.strokeRect(18,18,220,220);g.strokeStyle='#3d5a6a';g.lineWidth=6;g.strokeRect(40,40,176,176);g.fillStyle='#d9b26a';for(let i=0;i<5;i++)for(let k=0;k<5;k++){g.beginPath();g.arc(64+i*32,64+k*32,6,0,7);g.fill()}});
plane(MAI,3.0,2.0,M(0xffffff,'',{map:rugT}),0,0.012,-0.5,-PI/2);
box(MAI,1.1,0.06,0.6,0x6b4126,0,0.42,-0.55);for(const [x,z] of[[-0.48,-0.8],[0.48,-0.8],[-0.48,-0.3],[0.48,-0.3]])box(MAI,0.06,0.4,0.06,0x6b4126,x,0.2,z,{th:0.006});
mesh(CYL(0.1,0.12,0.18,14),M(0xe9e2d0),0.25,0.54,-0.55,MAI,0.006);box(MAI,0.3,0.05,0.22,0xc94a3a,-0.2,0.47,-0.5,{th:0.005});
const LMP=new THREE.Group();LMP.position.set(-3.8,0,-2.4);MAI.add(LMP);mesh(CYL(0.16,0.2,0.08,14),M(0x3a2a20),0,0.04,0,LMP,0.006);mesh(CYL(0.025,0.025,1.5,8),M(0x3a2a20),0,0.8,0,LMP,0.005);mesh(CYL(0.22,0.34,0.38,20,1,true),B(0xffdc96,'',{side:THREE.DoubleSide}),0,1.6,0,LMP,0.008,false);G.lampGlow=glow(LMP,0,1.55,0.1,3.4,0xffc070,0.6);
const SHE=new THREE.Group();SHE.position.set(4.6,0,-2.65);MAI.add(SHE);box(SHE,1.6,2.4,0.4,0x6a4428,0,1.2,0,{r:0.03});for(let s=0;s<4;s++){box(SHE,1.5,0.04,0.36,0x5a3820,0,0.35+s*0.55,0.02,{th:0.004});let x=-0.68;while(x<0.62){const w=0.06+rnd()*0.07,h=0.3+rnd()*0.15;box(SHE,w,h,0.26,[0xa84a3a,0x3e6a7a,0xd9b24a,0x5a7a4a,0x8a6aa0,0xe0d6c0][Math.floor(rnd()*6)],x+w/2,0.37+s*0.55+h/2,0.05,{th:0.003,r:0.005});x+=w+0.012}}
for(const [x,y,w,h,c] of[[-1.4,2.4,0.6,0.75,0xc9a37a],[-0.5,2.6,0.45,0.45,0x8aa0b0],[0.25,2.35,0.5,0.62,0xb98a8a],[-2.4,2.2,0.55,0.7,0xa7b08a]]){box(MAI,w+0.1,h+0.1,0.05,0x3a2618,x,y,-2.96,{th:0.006});plane(MAI,w,h,M(c),x,y,-2.93)}
// horloge murale (tic-tac)
const CLK=new THREE.Group();CLK.position.set(-1.0,3.2,-2.92);MAI.add(CLK);G.CLK=CLK;const cf=mesh(CYL(0.34,0.34,0.06,36),M(0xffffff,'',{map:TX.clock(0)}),0,0,0,CLK,0.012);cf.rotation.x=PI/2;
G.clkH=[];for(const [l,w] of[[0.18,0.035],[0.27,0.022]]){const hp=new THREE.Group();hp.position.z=0.05;CLK.add(hp);box(hp,w,l,0.01,0x1b140e,0,l/2-0.03,0,{th:0});G.clkH.push(hp)}
box(MAI,0.32,1.0,0.12,0xeae2d0,5.2,0.55,-2.9,{th:0.008});for(let i=0;i<6;i++)box(MAI,0.04,0.9,0.14,0xd9d0bc,5.08+i*0.05,0.55,-2.85,{th:0.003});
const pl=new THREE.Group();pl.position.set(3.4,0,-2.5);MAI.add(pl);box(pl,0.4,0.42,0.4,0xd8cbb0,0,0.21,0,{r:0.1});for(let i=0;i<8;i++){const a=i/8*PI*2;const lf=mesh(SPH(0.2,12,8),M(0x5f8a52),Math.cos(a)*0.18,0.75+(i%3)*0.16,Math.sin(a)*0.18,pl,0.008);lf.scale.set(0.45,1.3,0.4);lf.rotation.z=Math.cos(a)*0.5}
// porte d'entrée (mur de droite)
const DOOR=new THREE.Group();DOOR.position.set(6.08,0,0.6);MAI.add(DOOR);box(DOOR,0.12,2.4,1.15,0x5a3a2a,0,1.2,0,{th:0.01});mesh(SPH(0.05,10,8),M(0xd9b45a),-0.09,1.15,0.4,DOOR,0.004);box(DOOR,0.16,2.6,1.35,0xefe6d2,0.03,1.3,0,{th:0.006}).scale.set(1,1,1);DOOR.children[DOOR.children.length-1].position.x=0.05;
// table à manger (coin repas)
const DIN=new THREE.Group();DIN.position.set(3.6,0,1.8);MAI.add(DIN);G.DIN=DIN;box(DIN,2.4,0.08,1.1,0x8a5a36,0,0.78,0,{th:0.01});for(const [x,z] of[[-1.1,-0.45],[1.1,-0.45],[-1.1,0.45],[1.1,0.45]])box(DIN,0.07,0.78,0.07,0x6a4226,x,0.39,z,{th:0.006});
for(const x of[-0.8,0,0.8]){mesh(CYL(0.16,0.16,0.02,20),M(0xf2ede2),x,0.83,-0.25,DIN,0.004)}mesh(CYL(0.12,0.1,0.25,14),M(0xd96a3a),0,0.95,0.2,DIN,0.006);
// lumières MAISON gérées dans shots
// ================= CLASSE =================
const CLA=new THREE.Group();CLA.position.set(400,0,0);S.add(CLA);G.CLA=CLA;
plane(CLA,16,12,M(0xffffff,'',{map:TX.tiles('#b9a98c','#a8987c',10,8)}),0,0,0,-PI/2);
box(CLA,16,4,0.2,0,0,2,-3.6,{m:M(0xffffff,'',{map:TX.plaster('#d9c99a',3,1)}),th:0,r:0.01});box(CLA,0.2,4,12,0,-6.5,2,0,{m:M(0xffffff,'',{map:TX.plaster('#d9c99a',3,1)}),th:0,r:0.01});box(CLA,16,0.2,12,0xece4d0,0,4.05,0,{th:0});
box(CLA,16,1.1,0.22,0x6f8a7a,0,0.55,-3.48,{th:0.006,r:0.01});
G.boardC=document.createElement('canvas');G.boardC.width=1024;G.boardC.height=384;G.boardT=new THREE.CanvasTexture(G.boardC);G.boardT.colorSpace=THREE.SRGBColorSpace;
G.board=(txt,frac=1)=>{const g=G.boardC.getContext('2d');g.fillStyle='#2f4a3c';g.fillRect(0,0,1024,384);for(let i=0;i<300;i++){g.fillStyle='rgba(255,255,255,.03)';g.fillRect(Math.random()*1024,Math.random()*384,30,6)}g.fillStyle='#f2efe6';g.font='bold 120px "Comic Sans MS",cursive';g.textAlign='center';g.textBaseline='middle';const t=txt.slice(0,Math.ceil(txt.length*frac));g.fillText(t,512,200);G.boardT.needsUpdate=true};G.board('PATIENCE');
box(CLA,4.6,1.8,0.08,0x6a4a30,0,2.2,-3.45,{th:0.01});plane(CLA,4.4,1.6,M(0xffffff,'',{map:G.boardT}),0,2.2,-3.4);box(CLA,4.4,0.06,0.16,0x6a4a30,0,1.3,-3.36,{th:0.005});
for(const [x,c] of[[-4.6,0xd9a06a],[4.4,0x8ab0c8],[-3.4,0xc8b06a]]){box(CLA,1.0,1.3,0.04,0xefe6d2,x,2.3,-3.47,{th:0.005});plane(CLA,0.85,1.1,M(c),x,2.3,-3.44)}
const CCK=new THREE.Group();CCK.position.set(3.2,3.25,-3.46);CLA.add(CCK);G.CCK=CCK;const ccf=mesh(CYL(0.3,0.3,0.06,32),M(0xffffff,'',{map:TX.clock(0)}),0,0,0,CCK,0.01);ccf.rotation.x=PI/2;G.cckH=[];for(const [l,w] of[[0.16,0.03],[0.24,0.02]]){const hp=new THREE.Group();hp.position.z=0.05;CCK.add(hp);box(hp,w,l,0.01,0x1b140e,0,l/2-0.03,0,{th:0});G.cckH.push(hp)}
for(let i=0;i<3;i++){const wx=-6.38;const wq=new THREE.Group();wq.position.set(wx,2.1,-1.6+i*2.6);wq.rotation.y=PI/2;CLA.add(wq);mesh(new THREE.PlaneGeometry(1.6,1.8),B(0xb9d2e8),0,0,0,wq,0,false);for(const [x,y,w,h] of[[0,0.92,1.8,0.1],[0,-0.92,1.8,0.12],[-0.85,0,0.1,1.9],[0.85,0,0.1,1.9],[0,0,0.06,1.8]])box(wq,w,h,0.08,0xefe6d2,x,y,0.04,{th:0.005})}
G.desk=(par,x,z)=>{const g=new THREE.Group();g.position.set(x,0,z);par.add(g);box(g,1.0,0.06,0.6,0xc9a06a,0,0.62,0,{th:0.008});for(const [a,b] of[[-0.45,-0.25],[0.45,-0.25],[-0.45,0.25],[0.45,0.25]])box(g,0.05,0.62,0.05,0x4a5060,a,0.31,b,{th:0.004});box(g,0.5,0.05,0.45,0x8aa0b0,0,0.36,0.55,{th:0.005});box(g,0.5,0.5,0.05,0x8aa0b0,0,0.62,0.78,{th:0.005});box(g,0.3,0.02,0.22,0xf5f2ea,0.15,0.66,0,{th:0.003});return g};
G.desks=[];for(let r=0;r<3;r++)for(let k=0;k<4;k++)G.desks.push(G.desk(CLA,-3.3+k*2.2,-1.2+r*1.8));
box(CLA,1.8,0.85,0.8,0x7a5032,-3.5,0.42,-2.6,{th:0.01});
// ================= BOUTIQUES (boulangerie à gauche, tabac à droite) =================
const BOU=new THREE.Group();BOU.position.set(600,0,0);S.add(BOU);G.BOU=BOU;
plane(BOU,14,8,M(0xffffff,'',{map:TX.tiles('#d9cdb4','#a8463c',8,5)}),0,0,0,-PI/2);box(BOU,14,4,0.2,0,0,2,-2.6,{m:M(0xffffff,'',{map:TX.plaster('#e6d3b0',2,1)}),th:0,r:0.01});box(BOU,14,0.2,8,0xefe6d2,0,4.05,0,{th:0});
// boulangerie : comptoir, paniers de baguettes, étagères de pains
box(BOU,3.2,1.05,0.75,0xb5793e,-3.5,0.52,-0.6,{th:0.012});box(BOU,3.3,0.06,0.85,0xe9e0c8,-3.5,1.07,-0.6,{th:0.006});
for(let s=0;s<3;s++){box(BOU,3.2,0.05,0.4,0x8a5a32,-3.5,1.5+s*0.55,-2.35,{th:0.005});for(let i=0;i<7;i++){const b=mesh(SPH(0.16,14,10),M([0xd4964e,0xc07a3a,0xe0b06a][(i+s)%3]),-4.9+i*0.45,1.64+s*0.55,-2.32,BOU,0.006);b.scale.set(1.2,0.75,0.8)}}
const bk=mesh(CYL(0.32,0.26,0.5,16),M(0xa67c48),-2.3,0.25,0.2,BOU,0.01);for(let i=0;i<6;i++){const bg=mesh(CAP(0.045,0.75,4,8),M(0xd8a058),-2.3+Math.cos(i)*0.12,0.75,0.2+Math.sin(i)*0.12,BOU,0.006);bg.rotation.set(Math.cos(i*2)*0.25,0,Math.sin(i*2)*0.25)}
mesh(new THREE.PlaneGeometry(2.6,0.6),B(0xffffff,'',{map:TX.sign('BOULANGERIE','#5b2f26','#f5d9a0')}),-3.5,3.25,-2.48,BOU,0,false);
// tabac : comptoir, bocaux de bonbons, présentoir à journaux, étagère
box(BOU,3.0,1.05,0.75,0x4a5a6e,3.6,0.52,-0.6,{th:0.012});box(BOU,3.1,0.06,0.85,0xd9d0c0,3.6,1.07,-0.6,{th:0.006});
G.jars=[];for(let i=0;i<5;i++){const jg=new THREE.Group();jg.position.set(2.5+i*0.5,1.1,-0.55);BOU.add(jg);mesh(CYL(0.15,0.15,0.36,16),M(0xdff0f5,'',{tr:true,op:0.45}),0,0.18,0,jg,0.006);for(let k=0;k<10;k++)mesh(SPH(0.045,8,6),M([0xe85a7a,0x6ad0b0,0xf0c040,0x9a6ae0,0xff8a3a][(i+k)%5]),(rnd()-0.5)*0.18,0.05+rnd()*0.22,(rnd()-0.5)*0.18,jg,0);mesh(CYL(0.16,0.16,0.05,16),M(0xd0322a),0,0.38,0,jg,0.005);G.jars.push(jg)}
for(let s=0;s<3;s++){box(BOU,3.0,0.05,0.4,0x3a4658,3.6,1.5+s*0.55,-2.35,{th:0.005});for(let i=0;i<10;i++)box(BOU,0.22,0.3,0.06,[0xd94a3a,0x3a7ad9,0xf0c040,0x5ab06a][(i+s)%4],2.3+i*0.28,1.68+s*0.55,-2.28,{th:0.003})}
mesh(new THREE.PlaneGeometry(1.8,0.6),B(0xffffff,'',{map:TX.sign('TABAC','#2e3a52','#f0e6d0')}),3.6,3.25,-2.48,BOU,0,false);
const los=mesh(new THREE.PlaneGeometry(0.5,0.5),B(0xd0322a),4.9,3.25,-2.47,BOU,0,false);los.rotation.z=PI/4;
// ================= MONSIEUR PAUSE =================
function monstre(own='mon'){const g=new THREE.Group();S.add(g);const mt=M(0x5a4a3a,own),br=M(0x8a6a3a,own),dk=M(0x2e2620,own);
 const body=mesh(SPH(3.2,32,24),mt,0,6.2,0,g,0.04);body.scale.set(1,1.35,0.8);
 const faces=[];const clockMs=[0,1,2,3].map(k=>M(0xffffff,own,{map:TX.clock(k+1)}));
 for(let i=0;i<46;i++){const a=rnd()*PI*2,b=(rnd()-0.4)*PI*0.85;const r=0.4+rnd()*0.9;const n=new THREE.Vector3(Math.cos(b)*Math.sin(a),Math.sin(b)*1.35,Math.cos(b)*Math.cos(a)*0.8);
  const c=mesh(CYL(r,r,0.18,28),clockMs[i%4],n.x*3.05,6.2+n.y*3.05,n.z*3.05,g,0.03);c.lookAt(g.localToWorld(new THREE.Vector3(n.x*10,6.2+n.y*10,n.z*10)));c.rotateX(PI/2);faces.push(c)}
 // engrenages
 const gears=[];for(let i=0;i<10;i++){const gr=new THREE.Group();const R0=0.5+rnd()*0.6;mesh(CYL(R0,R0,0.22,20),br,0,0,0,gr,0.02);for(let k=0;k<10;k++){const t=box(gr,0.22,0.22,R0*0.4,0x8a6a3a,Math.cos(k/10*PI*2)*R0,0,Math.sin(k/10*PI*2)*R0,{own,th:0.012});t.rotation.y=-k/10*PI*2}
  const a=rnd()*PI*2;gr.position.set(Math.sin(a)*2.9,4+rnd()*5,Math.cos(a)*2.3);gr.lookAt(0,gr.position.y,0);gr.rotateX(PI/2);g.add(gr);gears.push(gr)}
 // tête = grand cadran
 const head=new THREE.Group();head.position.set(0,10.6,0.6);g.add(head);const hf=mesh(CYL(2.4,2.4,0.9,44),M(0xffffff,own,{map:TX.clock(5)}),0,0,0,head,0.05);hf.rotation.x=PI/2;mesh(new THREE.TorusGeometry(2.45,0.25,12,48),br,0,0,0.3,head,0.03);
 const eyes=[];for(const s of[-1,1]){const e=new THREE.Group();e.position.set(s*0.95,0.55,0.5);head.add(e);mesh(CYL(0.62,0.62,0.2,28),B(0xffd84a,own),0,0,0,e,0.03).rotation.x=PI/2;const pu=mesh(SPH(0.26,16,12),B(0x15100c,own),0,0,0.12,e,0);pu.scale.z=0.3;glow(e,0,0,0.3,3.2,0xffc830,0.5);eyes.push(e)}
 const jaw=new THREE.Group();jaw.position.set(0,-0.6,0.5);head.add(jaw);const mouthBack=mesh(new THREE.CircleGeometry(1.2,32,PI,PI),B(0x1a0f0a,own),0,0,-0.02,head,0,false);mouthBack.position.set(0,-0.6,0.52);
 const jl=box(jaw,2.4,0.35,0.6,0x5a4a3a,0,-0.2,0,{own,th:0.03,r:0.12});for(let k=0;k<7;k++){const t=mesh(new THREE.ConeGeometry(0.11,0.4,6),M(0xefe6cf,own),-0.95+k*0.32,0.12,0.12,jaw,0.012)}
 for(let k=0;k<7;k++){const t=mesh(new THREE.ConeGeometry(0.11,0.4,6),M(0xefe6cf,own),-0.95+k*0.32,-0.45,0.62,head,0.012);t.rotation.z=PI}
 const arms_={};for(const s of[-1,1]){const A=new THREE.Group();A.position.set(s*3.0,8.0,0);g.add(A);for(let k=0;k<6;k++){mesh(SPH(0.55-k*0.03,16,12),k%2?br:mt,0,-0.9*k,0,A,0.03)}
  const hand=new THREE.Group();hand.position.set(0,-5.6,0);A.add(hand);mesh(SPH(0.8,16,12),mt,0,0,0,hand,0.03);for(let k=0;k<4;k++){const f=box(hand,0.16,1.6,0.08,0x15100c,(k-1.5)*0.3,-1.0,0.2,{own,th:0.01});f.rotation.z=(k-1.5)*0.15}A.rotation.z=s*0.25;arms_[s]=A;A.userData.hand=hand}
 for(const s of[-1,1]){mesh(CAP(0.9,2.4),mt,s*1.4,1.8,0,g,0.04);box(g,1.6,0.6,2.0,0x2e2620,s*1.4,0.3,0.3,{own,th:0.03,r:0.2})}
 const steam=[];for(let i=0;i<20;i++){const sp=glow(g,0,0,0,1,0xf2f2f2,0);sp.material.blending=THREE.NormalBlending;steam.push(sp)}
 return{g,head,jaw,eyes,gears,arms:arms_,faces,steam,body}}
G.monstre=monstre;
export {G};
