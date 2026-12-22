// v2 — décors complétés : boulangerie + tabac fermés (murs, cloison, vitrine réfrigérée, lampes, ardoise, présentoir journaux)
import {THREE,S,PI,rnd,M,B,mesh,SPH,CAP,CYL,rbox,box,plane,tex,TX,glow} from './base.js';
import {G} from './sets.js';
const BOU=G.BOU;
const pl=M(0xffffff,'',{map:TX.plaster('#e6d3b0',2,1)}),pl2=M(0xffffff,'',{map:TX.plaster('#c9d6e0',2,1)});
// murs gauche/droite + cloison entre les deux boutiques
box(BOU,0.2,4,8,0,-7,2,0.6,{m:pl,th:0,r:0.01});box(BOU,0.2,4,8,0,7,2,0.6,{m:pl2,th:0,r:0.01});
box(BOU,0.18,4,3.2,0,0.15,2,-1.0,{m:pl,th:0.006,r:0.01});box(BOU,0.24,4,0.24,0xb89a72,0.15,2,0.62,{th:0.006});
// lambris bas
box(BOU,6.9,0.9,0.06,0x8a5a36,-3.5,0.45,-2.47,{th:0.004});box(BOU,0.06,0.9,6.4,0x8a5a36,-6.88,0.45,0.6,{th:0.004});
// boulangerie : vitrine en verre sur le comptoir, gâteaux et viennoiseries, étiquettes prix
const glass=M(0xe2f2f8,'',{tr:true,op:0.28});
box(BOU,3.0,0.3,0.6,0,-3.5,1.25,-0.45,{m:glass,th:0.004,r:0.02});box(BOU,3.0,0.04,0.6,0xe9e0c8,-3.5,1.21,-0.45,{th:0.003});
for(let i=0;i<6;i++){const x=-4.75+i*0.5;if(i%2){const cr=mesh(new THREE.TorusGeometry(0.1,0.05,8,14,PI*1.2),M(0xd9963e),x,1.29,-0.45,BOU,0.004);cr.rotation.x=-PI/2}
 else{mesh(CYL(0.16,0.16,0.12,18),M([0xc94a5a,0x6a3a22,0xe8c050][i/2]),x,1.3,-0.45,BOU,0.005);mesh(SPH(0.05,8,6),M(0xd0322a),x,1.39,-0.45,BOU,0)}
 mesh(new THREE.PlaneGeometry(0.22,0.1),B(0xffffff,'',{map:TX.sign((1+i*0.4).toFixed(2)+'€','#ffffff','#2a2a2a',128,64,'900 34px Arial')}),x,1.22,-0.14,BOU,0,false)}
// caisse enregistreuse
box(BOU,0.5,0.3,0.4,0x3a3a42,-1.95,1.25,-0.6,{th:0.006});box(BOU,0.35,0.18,0.05,0x6dff8e,-1.95,1.48,-0.72,{m:B(0x9fe8b0),th:0});
// ardoise du menu (mur gauche)
const menuT=tex(512,512,(g,w,h)=>{g.fillStyle='#232a24';g.fillRect(0,0,w,h);g.fillStyle='#f4efe2';g.font='bold 54px "Comic Sans MS",cursive';g.textAlign='center';g.fillText('Nos pains',256,80);g.font='38px "Comic Sans MS",cursive';g.textAlign='left';
 ['Baguette ....... 1,10','Croissant ...... 1,20','Pain choco ..... 1,30','Tarte fraise ... 3,50','Éclair ......... 2,40'].forEach((t,i)=>g.fillText(t,40,170+i*64))});
box(BOU,0.06,1.5,1.3,0x6a4a30,-6.86,2.3,0.4,{th:0.006});mesh(new THREE.PlaneGeometry(1.2,1.4),M(0xffffff,'',{map:menuT}),-6.82,2.3,0.4,BOU,0,false).rotation.y=PI/2;
// paniers de baguettes au mur du fond
for(let k=0;k<3;k++){const bx=-5.6+k*0.55;box(BOU,0.42,0.5,0.3,0x8a5a32,bx,0.95,-2.3,{th:0.004});for(let i=0;i<5;i++){const bg=mesh(CAP(0.035,0.75,4,8),M(0xd8a058),bx-0.12+i*0.06,1.35,-2.3,BOU,0.004);bg.rotation.z=(i-2)*0.06}}
// lampes suspendues
for(const x of[-4.8,-2.2,2.2,4.8]){mesh(CYL(0.01,0.01,0.9,6),M(0x2a2a2a),x,3.55,0.2,BOU,0);mesh(CYL(0.08,0.32,0.28,18,1,true),M(0x2f4a3a,'',{side:THREE.DoubleSide}),x,3.0,0.2,BOU,0.004);mesh(SPH(0.09,10,8),B(0xfff0c8),x,2.9,0.2,BOU,0,false);glow(BOU,x,2.85,0.2,1.8,0xffd090,0.35)}
// tapis d'entrée, sacs en papier, plante
plane(BOU,1.6,0.9,M(0x7a3a2e),-3.0,0.01,2.6,-PI/2);plane(BOU,1.6,0.9,M(0x3a4a62),3.4,0.01,2.6,-PI/2);
for(let i=0;i<3;i++)box(BOU,0.28,0.4,0.18,0xc9a06a,-6.0+i*0.32,1.28,-0.45,{th:0.004});
{const pt=new THREE.Group();pt.position.set(-6.3,0,1.8);BOU.add(pt);box(pt,0.45,0.5,0.45,0xd8cbb0,0,0.25,0,{r:0.1});for(let i=0;i<9;i++){const a=i/9*PI*2;const lf=mesh(SPH(0.22,12,8),M(0x5f8a52),Math.cos(a)*0.2,0.85+(i%3)*0.18,Math.sin(a)*0.2,pt,0.006);lf.scale.set(0.45,1.3,0.4);lf.rotation.z=Math.cos(a)*0.5}}
// tabac : présentoir à journaux, affiche LOTO, magazines, tourniquet de cartes postales
{const pr=new THREE.Group();pr.position.set(5.9,0,1.4);pr.rotation.y=-PI/2;BOU.add(pr);box(pr,1.4,1.3,0.5,0x3a4658,0,0.65,0,{th:0.008});
 for(let s=0;s<3;s++)for(let i=0;i<4;i++){const c=[0xd94a3a,0xf0e6d0,0x3a7ad9,0xf0c040][(i+s)%4];const mg=box(pr,0.28,0.36,0.03,c,-0.5+i*0.33,0.45+s*0.38,0.27,{th:0.003});mg.rotation.x=-0.25}}
const lotoT=TX.sign('LOTO','#f0c040','#d0322a',256,128,'900 80px Arial Black');mesh(new THREE.PlaneGeometry(1.0,0.5),B(0xffffff,'',{map:lotoT}),6.88,2.6,-0.6,BOU,0,false).rotation.y=-PI/2;
const journT=TX.sign('LE JOURNAL','#f2efe6','#1a1a1a',256,128,'900 40px Arial');mesh(new THREE.PlaneGeometry(1.0,0.5),B(0xffffff,'',{map:journT}),6.88,1.9,0.8,BOU,0,false).rotation.y=-PI/2;
{const tq=new THREE.Group();tq.position.set(1.3,0,1.6);BOU.add(tq);mesh(CYL(0.03,0.03,1.7,8),M(0x8a8f98),0,0.85,0,tq,0);for(let k=0;k<4;k++)for(let r=0;r<3;r++){const a=k*PI/2;const cd=mesh(new THREE.PlaneGeometry(0.2,0.28),M([0x8ab0c8,0xf0b9a0,0xc9e0ea,0xe8d27a][(k+r)%4],'',{side:THREE.DoubleSide}),Math.sin(a)*0.12,0.9+r*0.32,Math.cos(a)*0.12,tq,0);cd.rotation.y=a}}
