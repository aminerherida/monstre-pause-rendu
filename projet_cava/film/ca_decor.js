// LE ÇA VA — chambre + couloir, pierres (tas qui devient sable), sacs, valise, brouette, camion du maire, plafond fissuré
import {THREE,S,PI,cl,rnd,M,B,mesh,SPH,CAP,CYL,box,plane,tex,TX,glow} from './base.js';
import {G} from './sets.js';
const MAI=G.MAI,RUE=G.RUE;const ss=(a,b,u)=>{u=cl((u-a)/(b-a),0,1);return u*u*(3-2*u)};
// ---------- pierres ----------
const SG=[0,1,2].map(k=>{const g=new THREE.IcosahedronGeometry(1,1).toNonIndexed();const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const n=1+0.14*Math.sin(x*5.1+k*2)+0.12*Math.sin(y*4.3+k)+0.1*Math.sin(z*6.2-k*3);p.setXYZ(i,x*n,y*n*0.8,z*n)}g.computeVertexNormals();return g});
const SC=[0x8f96a3,0x777e8c,0xa7a49c];
G.stone=(par,x,y,z,s,k=0,own='')=>{const m=mesh(SG[k%3],M(SC[(k*7+1)%3],own),x,y,z,par,0);m.scale.setScalar(s);m.rotation.set(k*1.3,k*2.1,k*0.7);return m};
// ---------- sac à dos plein de pierres ----------
G.sack=(c,s=1,col=0xb98d58,full=true)=>{const u=c.u,g=new THREE.Group();c.chest.add(g);const r=0.95*u*s;g.position.set(0,0.55*u+r*0.15,-0.5*u-r*0.8);const b=mesh(SPH(r,20,16),M(col),0,0,0,g,0);b.scale.set(1.05,1.12,0.85);
 const rim=mesh(new THREE.TorusGeometry(r*0.72,r*0.13,8,20),M(new THREE.Color(col).multiplyScalar(0.8).getHex()),0,r*0.92,0,g,0);rim.rotation.x=PI/2;
 if(full)for(let i=0;i<7;i++){const a=i*0.95;G.stone(g,i?Math.cos(a)*r*0.42:0,r*(i?1.0:1.22),i?Math.sin(a)*r*0.4:0,r*0.33,i)}
 for(const q of[-1,1]){const st=mesh(new THREE.BoxGeometry(0.2*u,1.45*u,0.07*u),M(0x5a3a26),q*0.6*u,0.78*u,0.53*u,c.chest,0);g.userData['st'+q]=st}
 g.userData.top=r*1.15;g.userData.r=r;c.sk=g;return g};
G.sackVis=(c,v)=>{if(!c.sk)return;c.sk.visible=v;c.sk.userData['st-1'].visible=v;c.sk.userData.st1.visible=v};
// ---------- valise géante, brouette, camion ----------
G.valise=()=>{const g=new THREE.Group();box(g,1.0,1.35,0.62,0xa8452e,0,0.82,0,{r:0.12});for(const x of[-0.28,0.28])box(g,0.09,1.38,0.65,0x4a2c1c,x,0.82,0,{r:0.02});box(g,1.03,0.08,0.65,0x4a2c1c,0,0.95,0,{r:0.02});for(const x of[-0.28,0.28])box(g,0.14,0.12,0.03,0xe0b94a,x,0.95,0.33,{r:0.01});
 for(const x of[-0.4,0.4])for(const z of[-0.2,0.2]){const w=mesh(CYL(0.09,0.09,0.07,14),M(0x1e1e22),x,0.09,z,g,0);w.rotation.x=PI/2}for(const z of[-0.2,0.2])mesh(CYL(0.02,0.02,0.5,8),M(0xbfc3c8),-0.42,1.7,z,g,0);mesh(CYL(0.03,0.03,0.46,8),M(0x2a2a2e),-0.42,1.95,0,g,0).rotation.x=PI/2;
 for(let i=0;i<9;i++)G.stone(g,-0.25+(i%4)*0.2,1.55+(i>4?0.14:0),-0.15+(i%3)*0.15,0.15,i);return g};
G.brouette=()=>{const g=new THREE.Group();const t=box(g,1.1,0.45,0.75,0x3f8a5a,0,0.62,0,{r:0.08});t.rotation.z=-0.08;const w=mesh(new THREE.TorusGeometry(0.2,0.07,8,20),M(0x1e1e22),0.72,0.27,0,g,0);mesh(CYL(0.05,0.05,0.2,10),M(0xe0b94a),0.72,0.27,0,g,0).rotation.x=PI/2;
 for(const z of[-0.3,0.3]){const h=mesh(CYL(0.03,0.03,1.9,8),M(0x8a5a36),-0.35,0.62,z,g,0);h.rotation.z=PI/2-0.14;box(g,0.06,0.45,0.06,0x2a2a2e,-0.35,0.24,z,{r:0.01})}
 for(let i=0;i<16;i++)G.stone(g,-0.38+(i%5)*0.19,0.9+Math.floor(i/10)*0.18,-0.22+(i%3)*0.22,0.18,i);return g};
G.camion=()=>{const g=new THREE.Group();const c=0x2f6ab0;box(g,1.5,1.5,1.9,c,2.0,1.35,0,{r:0.18});box(g,0.05,0.65,1.6,0xa8cde2,2.76,1.65,0,{r:0.02});for(const s of[-1,1])box(g,0.8,0.6,0.04,0xa8cde2,2.1,1.65,s*0.96,{r:0.02});box(g,0.12,0.3,1.8,0xbfc3c8,2.8,0.75,0,{r:0.03});for(const s of[-1,1])mesh(SPH(0.14,12,8),B(0xfff2c8),2.8,1.05,s*0.65,g,0);
 box(g,3.5,0.25,1.7,0x2a2e36,-0.4,0.68,0,{r:0.04});for(const s of[-1,1])box(g,3.3,1.0,0.1,0xe0a52e,-0.5,1.3,s*0.95,{r:0.03});box(g,0.1,1.0,1.9,0xe0a52e,-2.15,1.3,0,{r:0.03});box(g,0.1,1.3,1.9,0xe0a52e,1.15,1.45,0,{r:0.03});
 const pt=tex(512,128,q=>{q.fillStyle='#e0a52e';q.fillRect(0,0,512,128);q.fillStyle='#1c2a52';q.font='900 74px Arial Black';q.textAlign='center';q.fillText('MAIRIE',256,92)});for(const s of[-1,1]){const p=mesh(new THREE.PlaneGeometry(2.4,0.6),M(0xffffff,'',{map:pt}),-0.5,1.3,s*1.01,g,0,false);if(s<0)p.rotation.y=PI}
 for(const [x,z] of[[1.9,0.85],[1.9,-0.85],[-1.2,0.85],[-1.2,-0.85]]){const w=mesh(CYL(0.42,0.42,0.3,20),M(0x1e1e22),x,0.42,z,g,0);w.rotation.x=PI/2;mesh(CYL(0.2,0.2,0.32,14),M(0xbfc3c8),x,0.42,z,g,0).rotation.x=PI/2}
 for(let i=0;i<60;i++){const x=-1.9+(i%10)*0.31,z=-0.65+(Math.floor(i/10)%3)*0.62,l=i>=30?1:0;G.stone(g,x+l*0.12,1.75+l*0.32+0.35*Math.cos((x+0.5)*0.9),z*(1-l*0.35),0.3,i)}return g};
// ---------- salon : plafond fissuré ----------
const crT=tex(512,512,(g)=>{g.clearRect(0,0,512,512);g.strokeStyle='#2a1c14';g.lineCap='round';let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;const br=(x,y,a,l,w)=>{for(let i=0;i<l&&w>0.8;i++){const nx=x+Math.cos(a)*22,ny=y+Math.sin(a)*22;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();x=nx;y=ny;a+=(r()-0.5)*1.1;w*=0.9;if(r()<0.35&&w>2)br(x,y,a+(r()<0.5?-0.9:0.9),l-i,w*0.6)}};for(let k=0;k<7;k++)br(256,256,k*0.9+r()*0.4,11,13)},1,1);
G.crack=mesh(new THREE.PlaneGeometry(3.4,3.0),B(0xffffff,'',{map:crT,tr:true,op:0,dw:false}),0.2,3.935,-0.5,MAI,0,false);G.crack.rotation.x=PI/2;
G.bulge=mesh(SPH(1.0,24,12),M(0xe9e0cc),0.2,4.0,-0.5,MAI,0);G.bulge.scale.set(1.3,0.01,1.1);
// ================= CHAMBRE (x −4..4, z −3.4..4) + couloir (x 4.1..6.6) =================
const CHA=new THREE.Group();CHA.position.set(800,0,0);S.add(CHA);G.CHA=CHA;const HT=3.4;
plane(CHA,16,14,M(0xffffff,'',{map:TX.wood(6,5,28,40)}),1.5,0,2.0,-PI/2);
const mk=(a,b)=>M(0xffffff,'',{map:TX.paper(a,b,8,3)});const wl=[mk('#b79ac8','#a98abc'),mk('#7fa3c4','#7397ba')];const wh=mk('#e2d3ae','#d6c69e');
const W=[];const wall=(w,h,d,x,y,z)=>{const m=box(CHA,w,h,d,0,x,y,z,{m:wl[0],r:0.01});W.push(m);return m};
wall(2.6,HT,0.2,-2.9,HT/2,-3.5);wall(3.8,HT,0.2,2.3,HT/2,-3.5);wall(2.1,1.0,0.2,-0.6,0.5,-3.5);wall(2.1,0.75,0.2,-0.6,3.05,-3.5);
wall(0.2,HT,8,-4.1,HT/2,0.5);wall(0.1,HT,3.9,4.0,HT/2,-1.55);wall(0.1,HT,2.7,4.0,HT/2,2.85);wall(0.1,1.1,1.1,4.0,2.85,0.95);
box(CHA,16,0.2,14,0xe9e0cc,1.5,HT+0.1,2.0,{r:0.01});box(CHA,8,0.14,0.05,0xf2ead8,0,0.07,-3.38,{r:0.01});
// fenêtre : ciel, lune, étoiles
G.chaSky=mesh(new THREE.PlaneGeometry(9,6),B(0x18224a),-0.6,2.3,-7,CHA,0,false);G.chaStars=new THREE.Group();CHA.add(G.chaStars);for(let i=0;i<26;i++)mesh(new THREE.CircleGeometry(0.02+rnd()*0.02,8),B(0xfff6d8),-2.6+rnd()*4,1.2+rnd()*2.8,-6.8,G.chaStars,0,false);mesh(new THREE.CircleGeometry(0.28,24),B(0xfff2c0),0.0,2.9,-6.75,G.chaStars,0,false);
for(let i=0;i<5;i++)box(CHA,1.2,1.5+rnd()*1.0,0.5,[0xb9826a,0x8aa0b0,0xd9b98a][i%3],-2.8+i*1.15,0.6,-5.6,{r:0.02});
for(const [x,y,w,h] of[[-0.6,2.7,2.2,0.1],[-0.6,1.0,2.3,0.13],[-1.63,1.85,0.1,1.75],[0.43,1.85,0.1,1.75],[-0.6,1.85,0.06,1.65],[-0.6,1.95,2.0,0.05]])box(CHA,w,h,0.12,0xf6f0e2,x,y,-3.4,{r:0.02});
for(const s of[-1,1])box(CHA,0.5,2.0,0.1,0xe8839a,-0.6+s*1.32,1.9,-3.28,{r:0.04});
// guirlande lumineuse
G.fairy=[];for(let i=0;i<17;i++){const x=-3.8+i*0.475,y=3.05-0.16*Math.abs(Math.sin(i*0.78));mesh(SPH(0.035,8,6),B([0xffd27a,0xff9ab0,0x9ad8ff][i%3]),x,y,-3.3,CHA,0,false);G.fairy.push(glow(CHA,x,y,-3.25,0.35,[0xffd27a,0xff9ab0,0x9ad8ff][i%3],0.5))}
// lit
const BED=new THREE.Group();BED.position.set(-2.75,0,-2.55);CHA.add(BED);G.BED=BED;box(BED,2.3,0.35,1.25,0xb98a5a,0,0.25,0,{r:0.05});box(BED,2.2,0.22,1.15,0xf6f2ea,0,0.5,0,{r:0.08});box(BED,0.12,1.1,1.3,0xb98a5a,-1.15,0.6,0,{r:0.05});box(BED,0.5,0.16,0.85,0xffffff,-0.8,0.68,0,{r:0.07});
const cvT=(a,b)=>tex(128,128,g=>{g.fillStyle=a;g.fillRect(0,0,128,128);g.fillStyle=b;for(let i=0;i<4;i++)for(let k=0;k<4;k++){g.beginPath();g.arc(16+i*32,16+k*32,7,0,7);g.fill()}},2,1);
G.lina=new THREE.Group();G.tomR=new THREE.Group();CHA.add(G.lina,G.tomR);
G.roomSkin=k=>{W.forEach(m=>m.material=wl[k]);G.lina.visible=k===0;G.tomR.visible=k===1};
box(G.lina,1.45,0.14,1.24,0,-2.35,0.64,-2.55,{m:M(0xffffff,'',{map:cvT('#e8839a','#fbdbe2')}),r:0.06});G.blanket=box(G.tomR,1.35,0.3,1.24,0,-2.3,0.72,-2.55,{m:M(0xffffff,'',{map:cvT('#3f6ab0','#f0c84a')}),r:0.12});
// affiches
const post=(par,x,y,w,h,bg,fn)=>{const p=plane(par,w,h,M(0xffffff,'',{map:tex(256,340,(g)=>{g.fillStyle=bg;g.fillRect(0,0,256,340);fn(g)}),nocache:1}),x,y,-3.385);p.rotation.z=(rnd()-0.5)*0.08;return p};
const smile=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#2a1a12';for(const s of[-1,1]){g.beginPath();g.arc(x+s*r*0.35,y-r*0.2,r*0.12,0,7);g.fill()}g.strokeStyle='#2a1a12';g.lineWidth=r*0.1;g.beginPath();g.arc(x,y+r*0.05,r*0.55,0.2,PI-0.2);g.stroke()};
post(G.lina,1.2,2.2,0.75,1.0,'#ffe27a',g=>{smile(g,128,140,80,'#ffb52e');g.fillStyle='#7a2a4a';g.font='900 42px Arial Black';g.textAlign='center';g.fillText('SOURIS !',128,290)});
post(G.lina,2.1,2.35,0.65,0.85,'#7fd0c8',g=>{g.fillStyle='#fff';g.font='900 46px Arial Black';g.textAlign='center';g.fillText('REINE',128,130);g.fillText('DU RIRE',128,190);g.fillStyle='#ffd23a';g.beginPath();g.moveTo(70,80);g.lineTo(90,30);g.lineTo(128,65);g.lineTo(166,30);g.lineTo(186,80);g.fill()});
post(G.tomR,1.2,2.2,0.75,1.0,'#1c2a52',g=>{g.fillStyle='#f0e0b0';g.beginPath();g.arc(128,150,60,0,7);g.fill();g.fillStyle='#fff';for(let i=0;i<24;i++)g.fillRect((i*71)%256,(i*113)%340,4,4);g.font='900 40px Arial Black';g.textAlign='center';g.fillText('ESPACE',128,290)});
post(G.tomR,2.1,2.3,0.65,0.85,'#e85a3a',g=>{g.fillStyle='#fff';g.beginPath();g.arc(128,150,70,0,7);g.fill();g.fillStyle='#222';g.beginPath();g.arc(128,150,24,0,7);g.fill();g.font='900 40px Arial Black';g.textAlign='center';g.fillStyle='#fff';g.fillText('FOOT',128,290)});
// bureau, lampe, étagère, peluches
box(CHA,1.5,0.07,0.65,0xc99a62,2.6,0.8,-3.0,{r:0.02});for(const x of[1.95,3.25])box(CHA,0.07,0.8,0.55,0xa87a48,x,0.4,-3.0,{r:0.02});box(CHA,0.4,0.05,0.3,0x5ab0a0,2.4,0.86,-2.95);box(CHA,0.35,0.05,0.28,0xf0c040,2.42,0.91,-2.95);mesh(CYL(0.09,0.11,0.04,14),M(0xe85a5a),3.05,0.86,-3.05,CHA,0);mesh(CYL(0.015,0.015,0.35,8),M(0xe85a5a),3.05,1.04,-3.05,CHA,0);mesh(new THREE.ConeGeometry(0.14,0.18,18,1,true),B(0xffdc96,'',{side:THREE.DoubleSide}),3.05,1.24,-3.05,CHA,0,false);G.chaLamp=glow(CHA,3.05,1.2,-2.9,2.0,0xffc070,0.6);
for(let k=0;k<2;k++)box(CHA,0.28,0.05,2.2,0xb98a5a,-3.88,1.7+k*0.6,0.6,{r:0.01});for(let i=0;i<14;i++)box(CHA,0.2,0.3+rnd()*0.12,0.09,[0xa84a3a,0x3e6a7a,0xd9b24a,0x5a7a4a,0x8a6aa0][i%5],-3.88,1.9+(i>6?0.6:0),-0.35+(i%7)*0.13,{r:0.01});
const bear=(x,y,z,c,s=1,ry=0)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);CHA.add(g);const m=M(c);mesh(SPH(0.16,14,10),m,0,0.15,0,g,0);mesh(SPH(0.13,14,10),m,0,0.38,0.02,g,0);for(const q of[-1,1]){mesh(SPH(0.05,8,6),m,q*0.1,0.49,0,g,0);mesh(SPH(0.06,8,6),m,q*0.14,0.08,0.12,g,0);mesh(SPH(0.05,8,6),m,q*0.17,0.22,0.05,g,0);mesh(SPH(0.014,6,4),M(0x111111),q*0.045,0.41,0.14,g,0)}mesh(SPH(0.05,8,6),M(0xf2e2c0),0,0.35,0.12,g,0);return g};
bear(-3.85,1.72,1.35,0xc98a4a,0.9,1.2);bear(-3.85,2.32,0.95,0xf2f2f2,0.8,1.4);
plane(CHA,2.6,1.9,M(0xffffff,'',{map:tex(256,192,g=>{g.fillStyle='#f0e4c8';g.fillRect(0,0,256,192);for(let i=0;i<6;i++){g.strokeStyle=['#e8839a','#f0c040','#7fd0c8'][i%3];g.lineWidth=7;g.strokeRect(8+i*13,8+i*13,240-i*26,176-i*26)}}),nocache:1}),0.3,0.012,0.4,-PI/2);
// porte (s'ouvre vers l'intérieur), encadrement, couloir
G.cdoor=new THREE.Group();G.cdoor.position.set(4.0,0,0.4);CHA.add(G.cdoor);box(G.cdoor,0.07,2.28,1.08,0xf6f0e2,0,1.15,0.55,{r:0.02});for(const y of[0.65,1.65])for(const s of[-1,1])box(G.cdoor,0.02,0.75,0.75,0xe6dcc6,s*0.04,y,0.55,{r:0.01});for(const s of[-1,1])mesh(SPH(0.045,10,8),M(0xd9b45a),s*0.08,1.1,0.98,G.cdoor,0);
mesh(new THREE.PlaneGeometry(0.62,0.24),M(0xffffff,'',{map:TX.sign('LINA','#e8839a','#ffffff'),nocache:1}),0.055,1.72,0.55,G.cdoor,0,false).rotation.y=PI/2;
for(const z of[0.35,1.55])box(CHA,0.2,2.4,0.1,0xffffff,4.0,1.2,z,{r:0.02});box(CHA,0.2,0.1,1.3,0xffffff,4.0,2.36,0.95,{r:0.02});
box(CHA,0.02,HT,3.8,0,4.07,HT/2,-1.6,{m:wh,r:0.002});box(CHA,0.02,HT,4.4,0,4.07,HT/2,3.8,{m:wh,r:0.002});box(CHA,0.2,HT,12,0,6.7,HT/2,1,{m:wh,r:0.01});box(CHA,2.8,HT,0.2,0,5.4,HT/2,-3.5,{m:wh,r:0.01});
box(CHA,0.03,0.12,12,0xf6f0e2,6.58,0.06,1,{r:0.005});plane(CHA,1.2,5.5,M(0xffffff,'',{map:tex(64,256,g=>{g.fillStyle='#9a3d3d';g.fillRect(0,0,64,256);g.fillStyle='#e0b04a';g.fillRect(4,0,4,256);g.fillRect(56,0,4,256)}),nocache:1}),5.4,0.01,0.8,-PI/2);
for(let i=0;i<4;i++){const z=-2.2+i*1.5;box(CHA,0.04,0.7,0.55,0x4a2f1e,6.57,1.75,z,{r:0.01});const p=mesh(new THREE.PlaneGeometry(0.45,0.6),M(0xffffff,'',{map:G.photoT(i),nocache:1}),6.54,1.75,z,CHA,0,false);p.rotation.y=-PI/2}
box(CHA,0.7,0.75,0.35,0x8a5a36,5.9,0.38,-3.2,{r:0.02});mesh(CYL(0.09,0.07,0.25,12),M(0x3f8ab0),5.9,0.88,-3.2,CHA,0);for(let i=0;i<6;i++)mesh(SPH(0.07,8,6),M([0xe85a6a,0xf2d040,0xffffff][i%3]),5.9+Math.cos(i)*0.1,1.1+(i%2)*0.07,-3.2+Math.sin(i)*0.1,CHA,0);
mesh(CYL(0.16,0.22,0.16,16),B(0xffe6b0),5.4,HT-0.1,1,CHA,0,false);glow(CHA,5.4,HT-0.25,1,1.6,0xffd890,0.5);
// ---------- le tas de pierres ; k=1 plein → 0 vide (celles du haut partent en premier) ----------
const HF=G.pileH=(x,z)=>{const ax=0,az=0.3,bx=3.5,bz=0.95;const t=cl(((x-ax)*(bx-ax)+(z-az)*(bz-az))/((bx-ax)**2+(bz-az)**2),0,1);const d=Math.hypot(x-ax-t*(bx-ax),z-az-t*(bz-az));const u=ss(0.75,2.3,d);const cor=Math.max(ss(1.3,3.3,-x),ss(1.0,3.0,x)*(1-ss(-1.6,0.2,z)));let h=0.95*u+2.35*cor*u;h*=1-0.72*ss(1.0,2.4,z);return Math.max(0,Math.min(h,3.2))};
const ST=[];{const n=0.29;for(let i=0;i<27;i++)for(let k=0;k<25;k++){const x=-3.85+i*n+(rnd()-0.5)*0.14,z=-3.2+k*n+(rnd()-0.5)*0.14;const h=HF(x,z);if(h<0.1){if(rnd()<0.13&&h>0.0)ST.push([x,0.08,z,0.09+rnd()*0.06,rnd()]);continue}for(let l=0;l<3;l++){const y=h-l*0.27;if(y<0.05)break;ST.push([x+(rnd()-0.5)*0.12,y,z+(rnd()-0.5)*0.12,0.17+rnd()*0.12,rnd()])}}}
const IM=SG.map((g,k)=>{const n=Math.ceil(ST.length/3);const m=new THREE.InstancedMesh(g,M(SC[k],'pile'+k),n);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;CHA.add(m);return m});
const O=new THREE.Object3D();let last=-1;
G.pile=k=>{IM.forEach(m=>m.visible=k>0.001);if(k===last||k<=0.001)return;last=k;IM.forEach(m=>{O.position.set(0,-9,0);O.scale.setScalar(1e-4);O.updateMatrix();m.setMatrixAt(m.count-1,O.matrix)});ST.forEach((s,i)=>{const o=0.62*(1-s[1]/3.3)+0.38*s[4];const a=cl((k-(1-o)*0.92)/0.08,0,1);O.position.set(s[0],s[1]*(0.6+0.4*a),s[2]);O.rotation.set(s[4]*9,s[4]*23,s[4]*5);O.scale.setScalar(Math.max(1e-4,s[3]*a));O.updateMatrix();IM[i%3].setMatrixAt(Math.floor(i/3),O.matrix)});IM.forEach(m=>m.instanceMatrix.needsUpdate=true)};
const sg=new THREE.PlaneGeometry(8,7.6,60,56);sg.rotateX(-PI/2);G.sandH=(x,z)=>0.13+0.05*Math.sin(x*2.1+z)+0.04*Math.sin(z*3.1-x*1.3)+HF(x,z)*0.2;{const p=sg.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,G.sandH(p.getX(i),p.getZ(i)+0.3));sg.computeVertexNormals()}
const sT=tex(256,256,g=>{g.fillStyle='#e8c98c';g.fillRect(0,0,256,256);for(let i=0;i<5000;i++){g.fillStyle=`rgba(${rnd()<0.5?'150,105,50':'255,240,200'},.25)`;g.fillRect(rnd()*256,rnd()*256,2,2)}},4,4);
G.sand=mesh(sg,M(0xffffff,'',{map:sT}),0,0,0.3,CHA,0);G.sandK=k=>{G.sand.visible=k>0.01;G.sand.scale.y=Math.max(0.01,k);G.sand.position.y=-0.03*(1-k)};
// pierres du couloir (passées par la porte) + onze pierres de Tom
G.spill=new THREE.Group();CHA.add(G.spill);for(let i=0;i<12;i++)G.stone(G.spill,3.75+(i%4)*0.17+(i>7?0.25:0),0.13+(i<4?0.24:0),1.25+(i%3)*0.17-(i>7?0.1:0),0.12+(i%3)*0.03,i);
G.gap=new THREE.Group();CHA.add(G.gap);for(let i=0;i<22;i++)G.stone(G.gap,3.62-(i%2)*0.22,0.15+Math.floor(i/4)*0.3,0.75+(i%4)*0.24,0.21,i);
G.onze=new THREE.Group();CHA.add(G.onze);const lab=(t)=>tex(128,64,g=>{g.clearRect(0,0,128,64);g.fillStyle='#fff';g.font='900 34px "Comic Sans MS",cursive';g.textAlign='center';g.fillText(t,64,44)});
for(let i=0;i<11;i++){const x=i===0?-1.05:-0.55+((i-1)%5)*0.36,z=i===0?1.35:1.1+Math.floor((i-1)/5)*0.42;const s=i===0?0.19:0.15;G.stone(G.onze,x,s*0.75,z,s,i);const p=mesh(new THREE.PlaneGeometry(0.28,0.14),B(0xffffff,'',{map:lab(i===0?'REX':'6eB'),tr:true}),x,s*1.15,z+s*0.9,G.onze,0,false);p.rotation.x=-0.5}
G.rex=new THREE.Group();G.rex.position.set(-1.35,0,0.95);G.onze.add(G.rex);box(G.rex,0.34,0.42,0.03,0x4a2f1e,0,0.24,0,{r:0.01}).rotation.x=-0.15;
{const p=mesh(new THREE.PlaneGeometry(0.28,0.36),M(0xffffff,'',{map:tex(256,320,g=>{g.fillStyle='#bfe0f4';g.fillRect(0,0,256,320);g.fillStyle='#8cc06a';g.fillRect(0,230,256,90);g.fillStyle='#c98a4a';g.beginPath();g.ellipse(128,250,70,80,0,0,7);g.fill();g.beginPath();g.ellipse(128,140,62,56,0,0,7);g.fill();g.fillStyle='#8a5a2a';for(const s of[-1,1]){g.beginPath();g.ellipse(128+s*62,140,20,46,s*0.3,0,7);g.fill()}g.fillStyle='#f6e6c8';g.beginPath();g.ellipse(128,165,32,26,0,0,7);g.fill();g.fillStyle='#1a120c';for(const s of[-1,1]){g.beginPath();g.arc(128+s*24,130,8,0,7);g.fill()}g.beginPath();g.ellipse(128,155,12,9,0,0,7);g.fill();g.fillStyle='#e8839a';g.beginPath();g.ellipse(128,190,10,16,0,0,7);g.fill()}),nocache:1}),0,0.245,0.022,G.rex,0,false);p.rotation.x=-0.15}
