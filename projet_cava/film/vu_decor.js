// LE VU — décors en plus : cuisine ouverte (plans de travail, frigo + photos de maman, carrelage), mur avant avec fenêtre,
// photos du salon, chaussons, tasse fumante, bols de soupe, interphone et scooter du livreur
import {THREE,S,PI,M,B,mesh,SPH,CYL,box,plane,tex,TX,glow} from './base.js';
import {G} from './sets.js';
const MAI=G.MAI,RUE=G.RUE;
// ---------- photo dessinée (maman souriante, ou maman + enfant) ----------
function photoT(k){return tex(256,320,(g,w,h)=>{g.fillStyle=['#bfe0f4','#f6d8a8','#cfe8c0','#f4c8d8'][k%4];g.fillRect(0,0,w,h);
 g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(200,60,40,0,7);g.fill();
 const fig=(cx,cy,s,hair,top,long)=>{g.fillStyle=top;g.beginPath();g.ellipse(cx,cy+120*s,62*s,70*s,0,PI,0);g.fill();g.fillRect(cx-62*s,cy+120*s,124*s,60*s);
  g.fillStyle=hair;if(long){g.fillRect(cx-48*s,cy-40*s,96*s,120*s)}g.fillStyle='#f0c6a4';g.beginPath();g.ellipse(cx,cy,40*s,48*s,0,0,7);g.fill();
  g.fillStyle=hair;g.beginPath();g.ellipse(cx,cy-28*s,44*s,26*s,0,PI,0);g.fill();
  g.fillStyle='#2a1a12';g.beginPath();g.arc(cx-14*s,cy-4*s,5*s,0,7);g.arc(cx+14*s,cy-4*s,5*s,0,7);g.fill();g.strokeStyle='#a0303a';g.lineWidth=4*s;g.beginPath();g.arc(cx,cy+12*s,15*s,0.25,PI-0.25);g.stroke()};
 if(k%2===0)fig(128,140,1.15,'#5a3424','#5a8ab0',1);else{fig(92,150,0.95,'#5a3424','#5a8ab0',1);fig(180,196,0.7,'#6a4228','#e0a030',0)}
 g.strokeStyle='#ffffff';g.lineWidth=16;g.strokeRect(0,0,w,h)},1,1)}
G.photoT=photoT;
// ---------- carrelage de la cuisine ----------
const tileT=tex(256,256,(g)=>{for(let i=0;i<8;i++)for(let k=0;k<8;k++){g.fillStyle=(i+k)%2?'#e9e4da':'#5f7f8f';g.fillRect(i*32,k*32,32,32)}g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32,256);g.stroke();g.beginPath();g.moveTo(0,i*32);g.lineTo(256,i*32);g.stroke()}},2.4,0.8);
plane(MAI,6.1,2.2,M(0xffffff,'',{map:tileT}),3.15,0.007,4.0,-PI/2);
// ---------- mur avant (derrière la cuisine) avec fenêtre ----------
const wpk=M(0xffffff,'',{map:TX.paper('#e2d3ae','#d6c69e',8,3)});
const front=new THREE.Group();MAI.add(front);G.frontWall=front;
box(front,3.3,4,0.2,0,-4.55,2,5.1,{m:wpk,th:0,r:0.01});box(front,6.1,4,0.2,0,3.15,2,5.1,{m:wpk,th:0,r:0.01});
box(front,3.0,1.1,0.2,0,-1.4,0.55,5.1,{m:wpk,th:0,r:0.01});box(front,3.0,1.0,0.2,0,-1.4,3.5,5.1,{m:wpk,th:0,r:0.01});
G.frontSky=mesh(new THREE.PlaneGeometry(6,4),B(0x9fd0f0),-1.4,2.05,8.5,front,0,false);G.frontSky.rotation.y=PI;
for(const [x,y,r,c] of[[-2.4,1.6,0.8,0x6fae4a],[-0.4,2.0,1.0,0x7cc04a]])mesh(SPH(r,14,10),M(c),x,y,6.6,front,0.01);
box(front,2.2,4.2,0.3,0xe8c8b0,-1.0,2.6,7.8,{th:0.01});for(let i=0;i<3;i++)box(front,0.5,0.6,0.05,0x6d7fa8,-1.6+i*0.6,3.2,7.62,{th:0.004});
for(const [x,y,w,h] of[[-1.4,3.0,3.2,0.1],[-1.4,1.1,3.2,0.12],[-2.9,2.05,0.1,2.0],[0.1,2.05,0.1,2.0],[-1.4,2.05,0.06,1.9]])box(front,w,h,0.1,0xefe6d2,x,y,5.0,{th:0.004});
for(const s of[-1,1])box(front,0.55,2.3,0.08,0xd9a040,-1.4+s*1.75,2.0,4.95,{th:0.006});
box(front,3.4,0.06,0.06,0x5a3a26,-1.4,3.2,4.95,{th:0.004});
{const pl=new THREE.Group();pl.position.set(-0.6,1.12,4.85);MAI.add(pl);mesh(CYL(0.1,0.08,0.16,12),M(0xc8693a),0,0.08,0,pl,0.004);for(let i=0;i<6;i++){const a=i/6*PI*2;const lf=mesh(SPH(0.09,8,6),M(0x5f8a52),Math.cos(a)*0.07,0.25,Math.sin(a)*0.07,pl,0.004);lf.scale.set(0.5,1.3,0.5)}}
box(MAI,1.6,0.6,0.1,0xeae2d0,-1.4,0.45,4.92,{th:0.006});
// ---------- plans de travail (x 1.6 → 5.0, le long du mur avant) ----------
box(MAI,3.4,0.9,0.7,0x6f8a9a,3.3,0.45,4.62,{th:0.008});box(MAI,3.5,0.06,0.78,0xe9e2d2,3.3,0.93,4.6,{th:0.004});
for(let i=0;i<4;i++){box(MAI,0.8,0.75,0.04,0x7f9aaa,1.95+i*0.85,0.45,4.26,{th:0.004});mesh(SPH(0.03,8,6),M(0xd9d0c0),1.95+i*0.85+0.3,0.65,4.23,MAI,0)}
for(let i=0;i<3;i++)box(MAI,1.05,0.7,0.4,0x7f9aaa,2.0+i*1.15,2.65,4.85,{th:0.006});
{const cr=plane(MAI,3.4,0.8,M(0xffffff,'',{map:tileT}),3.3,1.4,4.99,0);cr.rotation.y=PI}
box(MAI,0.7,0.02,0.5,0x1a1a1e,2.9,0.97,4.6,{th:0});for(const [x,z] of[[2.75,4.48],[3.05,4.72]])mesh(new THREE.TorusGeometry(0.09,0.012,6,20),M(0x3a3a40),x,0.985,z,MAI,0).rotation.x=PI/2;
G.pan=new THREE.Group();G.pan.position.set(2.8,1.0,4.5);MAI.add(G.pan);mesh(CYL(0.17,0.15,0.05,20),M(0x2a2a2e),0,0.02,0,G.pan,0.004);box(G.pan,0.35,0.03,0.05,0x2a2a2e,-0.3,0.04,0,{th:0});
G.crepe=mesh(CYL(0.14,0.14,0.012,20),M(0xe8b860),0,0.05,0,G.pan,0);
G.crepes=new THREE.Group();G.crepes.position.set(3.55,0.96,4.5);MAI.add(G.crepes);mesh(CYL(0.18,0.18,0.02,20),M(0xf2ede2),0,0,0,G.crepes,0.004);for(let i=0;i<7;i++)mesh(CYL(0.15,0.15,0.012,20),M(i%2?0xd9a050:0xe8b860),0,0.02+i*0.014,0,G.crepes,0);
box(MAI,0.7,0.06,0.45,0xbfc3c8,4.4,0.95,4.6,{th:0.004});mesh(CYL(0.02,0.02,0.35,8),M(0xbfc3c8),4.4,1.12,4.85,MAI,0);
mesh(CYL(0.11,0.13,0.24,16),M(0xd94a3a),2.05,1.08,4.75,MAI,0.004);
mesh(CYL(0.07,0.07,0.18,12),M(0xc9b48a),4.85,1.05,4.78,MAI,0.003);for(let i=0;i<3;i++)box(MAI,0.02,0.3,0.02,0x6a4a2a,4.82+i*0.03,1.2,4.78,{th:0});
G.cup=new THREE.Group();G.cup.position.set(3.95,0.96,4.42);MAI.add(G.cup);mesh(CYL(0.06,0.05,0.12,16),M(0xf2ede2),0,0.06,0,G.cup,0.003);{const an=mesh(new THREE.TorusGeometry(0.035,0.01,6,12),M(0xf2ede2),0.07,0.06,0,G.cup,0);an.rotation.y=PI/2}mesh(CYL(0.052,0.052,0.005,14),M(0x6a3a22),0,0.11,0,G.cup,0);
G.steam=[];for(let i=0;i<8;i++){const sp=glow(G.cup,0,0.15,0,0.12,0xffffff,0);sp.material.blending=THREE.NormalBlending;G.steam.push(sp)}
G.steamAt=(T,on)=>{G.steam.forEach((s,i)=>{if(!on){s.material.opacity=0;return}const t=(T*0.6+i/8)%1;s.position.set(Math.sin(i*2.3+T)*0.03*(1+t*2),0.15+t*0.4,Math.cos(i*1.7)*0.02);s.scale.setScalar(0.06+t*0.18);s.material.opacity=0.45*(1-t)})};
// ---------- frigo + photos aimantées ----------
const FR=new THREE.Group();FR.position.set(5.6,0,4.55);MAI.add(FR);G.FRIGO=FR;box(FR,0.95,2.1,0.75,0xeef0f2,0,1.05,0,{th:0.01,r:0.06});box(FR,0.93,0.02,0.02,0xc9cdd2,0,1.45,-0.38,{th:0});box(FR,0.04,0.45,0.06,0xbfc3c8,-0.38,1.75,-0.4,{th:0});box(FR,0.04,0.5,0.06,0xbfc3c8,-0.38,1.0,-0.4,{th:0});
G.fphotos=[];for(let i=0;i<5;i++){const [x,y,r]=[[-0.15,1.8,0.08],[0.2,1.82,-0.1],[-0.1,1.15,0.12],[0.22,1.1,-0.06],[0.02,0.6,0.05]][i];const p=mesh(new THREE.PlaneGeometry(0.26,0.33),M(0xffffff,'',{map:photoT(i),nocache:1}),x,y,-0.385,FR,0,false);p.rotation.set(0,PI,r);
 const wh=mesh(new THREE.PlaneGeometry(0.27,0.34),B(0xffffff,'',{tr:true,op:0}),x,y,-0.39,FR,0,false);wh.rotation.set(0,PI,r);mesh(SPH(0.02,8,6),M([0xd94a3a,0x3a7ad9,0xf0c040][i%3]),x,y+0.15,-0.4,FR,0);G.fphotos.push(wh)}
// ---------- photos du salon (devant les cadres du mur du fond) : s'effacent ----------
G.wphotos=[];for(const [x,y,w,h,k] of[[-1.4,2.4,0.6,0.75,0],[-0.5,2.6,0.45,0.45,1],[0.25,2.35,0.5,0.62,2],[-2.4,2.2,0.55,0.7,3]]){plane(MAI,w,h,M(0xffffff,'',{map:photoT(k),nocache:1}),x,y,-2.925);const wh=plane(MAI,w,h,B(0xffffff,'',{tr:true,op:0}),x,y,-2.92);G.wphotos.push(wh)}
// cadre posé sur la bibliothèque (plan « même tes photos ») : deux amis, l'un s'efface
G.sframe=new THREE.Group();G.sframe.position.set(4.2,2.42,-2.6);MAI.add(G.sframe);box(G.sframe,0.42,0.5,0.03,0x3a2618,0,0.25,0,{th:0.004});
mesh(new THREE.PlaneGeometry(0.36,0.44),M(0xffffff,'',{map:tex(256,320,(g,w,h)=>{g.fillStyle='#cfe8c0';g.fillRect(0,0,w,h);
 const fig=(cx,cy,s,hair,top)=>{g.fillStyle=top;g.fillRect(cx-55*s,cy+60*s,110*s,120*s);g.fillStyle='#f0c6a4';g.beginPath();g.ellipse(cx,cy,40*s,48*s,0,0,7);g.fill();g.fillStyle=hair;g.beginPath();g.ellipse(cx,cy-28*s,44*s,26*s,0,PI,0);g.fill();g.fillStyle='#2a1a12';g.beginPath();g.arc(cx-14*s,cy-4*s,5*s,0,7);g.arc(cx+14*s,cy-4*s,5*s,0,7);g.fill();g.strokeStyle='#a0303a';g.lineWidth=4;g.beginPath();g.arc(cx,cy+12*s,15*s,0.25,PI-0.25);g.stroke()};
 fig(76,150,1,'#3a2a20','#8a5a4a');fig(180,150,1,'#b88a4a','#4a6a8a');g.strokeStyle='#fff';g.lineWidth=16;g.strokeRect(0,0,w,h)},1,1),nocache:1}),0,0.25,0.02,G.sframe,0,false);
G.sframeW=mesh(new THREE.PlaneGeometry(0.17,0.4),B(0xfafafa,'',{tr:true,op:0}),-0.085,0.25,0.025,G.sframe,0,false);
// ---------- chaussons de maman ----------
G.slip=new THREE.Group();G.slip.position.set(3.0,0,3.75);MAI.add(G.slip);for(const s of[-1,1]){const sl=box(G.slip,0.11,0.07,0.27,0xe87aa0,s*0.08,0.035,0,{th:0.004,r:0.03});sl.rotation.y=s*0.15;mesh(SPH(0.045,8,6),M(0xffffff),s*0.08,0.08,0.1,G.slip,0)}
// ---------- bols de soupe sur la table ----------
G.bowls=[];for(const x of[-0.8,0,0.8]){const b=new THREE.Group();b.position.set(x,0.84,-0.25);G.DIN.add(b);mesh(CYL(0.12,0.08,0.09,18),M(0xf2ede2),0,0.045,0,b,0.003);mesh(CYL(0.11,0.11,0.005,18),M(0xd98a3a),0,0.08,0,b,0);G.bowls.push(b)}
// ---------- rue : porte + interphone de l'immeuble du livreur ----------
G.LIVX=9.3;{const d=new THREE.Group();d.position.set(G.LIVX,0.12,-6.62);RUE.add(d);box(d,1.3,2.4,0.12,0x3d5a5c,0,1.2,0,{th:0.01});box(d,0.9,1.2,0.04,0x9fc3d8,0,1.5,0.07,{th:0.004});box(d,1.6,0.14,0.3,0xd9cfb8,0,2.5,0.05,{th:0.006});
 box(d,0.22,0.36,0.05,0xbfc3c8,0.9,1.35,0.08,{th:0.004});for(let i=0;i<6;i++)box(d,0.06,0.03,0.02,0x2a2a2e,0.9,1.47-i*0.05,0.11,{th:0});
 const nT=tex(128,32,(g)=>{g.fillStyle='#f2efe6';g.fillRect(0,0,128,32);g.fillStyle='#222';g.font='bold 22px Arial';g.fillText('N° 12',30,24)});mesh(new THREE.PlaneGeometry(0.3,0.08),M(0xffffff,'',{map:nT}),-0.9,1.9,0.07,d,0,false)}
// ---------- scooter, pizza, casque ----------
G.scoot=()=>{const g=new THREE.Group();const red=M(0xd94a3a);box(g,1.2,0.35,0.45,0,0,0.5,0,{m:red,r:0.12});box(g,0.35,0.9,0.35,0,0.5,0.85,0,{m:red,r:0.1});box(g,0.5,0.12,0.4,0x2a2a2e,-0.25,0.75,0,{th:0.004});box(g,0.08,0.06,0.7,0x2a2a2e,0.6,1.35,0,{th:0});
 for(const x of[-0.45,0.55]){const w=mesh(CYL(0.24,0.24,0.14,18),M(0x1e1e22),x,0.24,0,g,0.006);w.rotation.x=PI/2}box(g,0.55,0.5,0.55,0xf0c040,-0.45,1.07,0,{th:0.006});
 const pt=tex(128,128,(q)=>{q.fillStyle='#f0c040';q.fillRect(0,0,128,128);q.fillStyle='#d0322a';q.font='900 34px Arial Black';q.textAlign='center';q.fillText('PIZZA',64,76)});for(const s of[-1,1]){const pl=mesh(new THREE.PlaneGeometry(0.5,0.45),M(0xffffff,'',{map:pt}),-0.45,1.07,s*0.28,g,0,false);if(s<0)pl.rotation.y=PI}return g};
G.pizza=(own='')=>{const g=new THREE.Group();box(g,0.42,0.06,0.42,0xd9b27a,0,0,0,{th:0.004,r:0.01,own});const pt=tex(128,128,(q)=>{q.fillStyle='#d9b27a';q.fillRect(0,0,128,128);q.strokeStyle='#b0884a';q.lineWidth=4;q.strokeRect(8,8,112,112);q.fillStyle='#d0322a';q.font='900 26px Arial Black';q.textAlign='center';q.fillText('PIZZA',64,72)});const t=mesh(new THREE.PlaneGeometry(0.4,0.4),M(0xffffff,own,{map:pt}),0,0.031,0,g,0,false);t.rotation.x=-PI/2;return g};
