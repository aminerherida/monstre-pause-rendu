// MONSIEUR PAUSE v2 — géant-horloge lisible en silhouette : corps = horloge comtoise (balancier visible),
// jambes = piles de réveils, bras = chaînes de réveils, doigts = aiguilles, tête = cadran fêlé + 2 cloches.
import {THREE,S,PI,rnd,M,B,mesh,SPH,CAP,CYL,rbox,box,tex,TX,glow} from './base.js';
import {G} from './sets.js';
const crackT=tex(512,512,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='rgba(20,14,10,0.95)';g.lineCap='round';
 const br=(x,y,a,l,wd,d)=>{if(d>5||l<8)return;const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;g.lineWidth=wd;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();br(x2,y2,a+(rnd()-0.5)*0.9,l*0.72,wd*0.7,d+1);if(rnd()<0.6)br(x2,y2,a+(rnd()<0.5?-1:1)*(0.5+rnd()*0.6),l*0.5,wd*0.6,d+1)};
 br(330,120,2.2,90,7,0);br(330,120,1.3,70,6,0);br(150,330,-0.4,80,6,0)},1,1);
function woodT(c1,c2){return tex(256,512,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.strokeStyle=c2;g.globalAlpha=0.25+rnd()*0.3;g.lineWidth=1+rnd()*3;g.beginPath();const x=rnd()*w;g.moveTo(x,0);g.bezierCurveTo(x+rnd()*30-15,h*0.3,x+rnd()*30-15,h*0.7,x+rnd()*20-10,h);g.stroke()}g.globalAlpha=1},1,1)}
function alarm(par,own,r,x,y,z,k,mats){const a=new THREE.Group();a.position.set(x,y,z);par.add(a);
 const shell=mesh(CYL(r,r,r*0.75,28),mats.red,0,0,0,a,0.02);shell.rotation.x=PI/2;
 const fc=mesh(CYL(r*0.86,r*0.86,0.02,28),M(0xffffff,own,{map:TX.clock(k%5)}),0,0,r*0.38,a,0);fc.rotation.x=PI/2;
 const rim=mesh(new THREE.TorusGeometry(r*0.88,r*0.07,8,28),mats.brass,0,0,r*0.38,a,0.01);
 return a}
function monstre(own='mon'){const g=new THREE.Group();S.add(g);
 const wood=M(0xffffff,own,{map:woodT('#5a3420','#2a160c')}),woodL=M(0xffffff,own,{map:woodT('#7a4a2a','#3a2010')}),brass=M(0xc8962e,own),dk=M(0x1a120c,own),red=M(0x8a2a22,own),mats={brass,red};
 // pieds : cloches de laiton retournées
 for(const s of[-1,1]){mesh(CYL(0.55,1.0,0.6,24),brass,s*1.45,0.3,0.25,g,0.02);
  // jambes : 3 réveils empilés + tige
  mesh(CYL(0.22,0.22,4.2,12),dk,s*1.45,2.6,0,g,0.01);
  for(let k=0;k<3;k++)alarm(g,own,0.78-k*0.04,s*1.45,1.25+k*1.15,0.1,k+(s>0?2:0),mats)}
 // corps = horloge comtoise
 const body=new THREE.Group();body.position.set(0,4.6,0);g.add(body);
 box(body,4.8,0.9,2.8,0,0,0,0,{m:woodL,own,th:0.03,r:0.12});                       // socle
 box(body,4.2,4.8,2.4,0,0,2.85,0,{m:wood,own,th:0.04,r:0.1});                       // caisse
 box(body,4.9,0.55,2.9,0,0,5.45,0,{m:woodL,own,th:0.03,r:0.12});                    // corniche
 for(const s of[-1,1]){box(body,0.3,4.6,0.3,0,s*2.05,2.85,1.15,{m:woodL,own,th:0.02,r:0.08});mesh(SPH(0.22,12,8),brass,s*2.05,5.85,1.3,body,0.01)}
 // porte vitrée + intérieur sombre + balancier
 box(body,3.0,3.9,0.12,0,0,2.75,1.18,{m:woodL,own,th:0.02,r:0.05});
 mesh(new THREE.PlaneGeometry(2.5,3.4),B(0x24160e,own),0,2.75,1.25,body,0,false);
 const pend=new THREE.Group();pend.position.set(0,4.35,1.3);body.add(pend);
 mesh(CYL(0.05,0.05,2.6,8),brass,0,-1.3,0,pend,0);const bob=mesh(CYL(0.55,0.55,0.12,28),brass,0,-2.75,0.02,pend,0.01);bob.rotation.x=PI/2;glow(pend,0,-2.75,0.15,1.6,0xffc860,0.35);
 const gl=mesh(new THREE.PlaneGeometry(2.5,3.4),M(0xaad0e0,own,{tr:true,op:0.06}),0,2.75,1.34,body,0,false);
 const crk=mesh(new THREE.PlaneGeometry(2.5,3.4),B(0xffffff,own,{map:crackT,tr:true}),0,2.75,1.35,body,0,false);
 // horloges cassées collées sur les flancs (rapiéçage), en biais
 const faces=[];for(let i=0;i<8;i++){const s=i%2?1:-1,r=0.45+rnd()*0.35;const c=mesh(CYL(r,r,0.15,24),M(0xffffff,own,{map:TX.clock(i%5)}),s*2.15,1.3+Math.floor(i/2)*1.1,-0.4+rnd()*0.8,body,0.02);c.rotation.set(0,0,s*PI/2);c.rotation.x=rnd()*0.4;faces.push(c);
  const ck=mesh(new THREE.PlaneGeometry(r*1.8,r*1.8),B(0xffffff,own,{map:crackT,tr:true}),s*2.24,c.position.y,c.position.z,body,0,false);ck.rotation.y=s*PI/2}
 // engrenages aux épaules et aux hanches
 const gears=[];for(const [x,y,R0] of[[-2.5,5.0,0.9],[2.5,5.0,0.9],[-2.35,0.4,0.6],[2.35,0.4,0.6],[0,6.0,0.7]]){const gr=new THREE.Group();mesh(CYL(R0,R0,0.25,24),brass,0,0,0,gr,0.02);mesh(CYL(R0*0.35,R0*0.35,0.3,12),dk,0,0,0,gr,0);
  for(let k=0;k<12;k++){const t=box(gr,0.22,0.24,R0*0.35,0xc8962e,Math.cos(k/12*PI*2)*R0,0,Math.sin(k/12*PI*2)*R0,{m:brass,own,th:0.01});t.rotation.y=-k/12*PI*2}
  gr.position.set(x,y,x===0?-0.6:0.2);if(x!==0)gr.rotation.z=PI/2;else gr.rotation.x=0;body.add(gr);gears.push(gr)}
 // cou
 mesh(CYL(0.7,0.9,0.6,16),dk,0,10.55,0.2,g,0.02);
 // tête : grand cadran fêlé + cloches + sourcils-aiguilles + bouche à dents de verre
 const head=new THREE.Group();head.position.set(0,12.4,0.5);g.add(head);
 const hf=mesh(CYL(2.35,2.35,1.1,48),M(0xf4ead2,own,{map:TX.clock(5)}),0,0,0,head,0.05);hf.rotation.x=PI/2;
 mesh(new THREE.TorusGeometry(2.4,0.3,14,48),brass,0,0,0.5,head,0.03);
 const hc=mesh(new THREE.CircleGeometry(2.3,40),B(0xffffff,own,{map:crackT,tr:true}),0,0,0.57,head,0,false);
 for(const s of[-1,1]){const bl=mesh(SPH(0.85,24,14,0,PI*2,0,PI/2),brass,s*1.35,2.1,0,head,0.03);bl.rotation.z=-s*0.45;mesh(SPH(0.14,10,8),brass,s*1.75,2.95,0,head,0)}
 const hm=new THREE.Group();hm.position.set(0,2.3,0);head.add(hm);mesh(CYL(0.06,0.06,0.9,8),dk,0,0.45,0,hm,0);mesh(SPH(0.2,10,8),brass,0,0.92,0,hm,0);
 mesh(new THREE.TorusGeometry(0.9,0.09,8,24,PI),dk,0,2.25,-0.3,head,0.01);
 const eyes=[];for(const s of[-1,1]){const e=new THREE.Group();e.position.set(s*0.9,0.45,0.6);head.add(e);mesh(CYL(0.62,0.62,0.12,28),B(0xffd84a,own),0,0,0,e,0.03).rotation.x=PI/2;
  const pu=mesh(SPH(0.27,16,12),B(0x15100c,own),0,0,0.1,e,0);pu.scale.z=0.3;glow(e,0,0,0.25,3.0,0xffc830,0.55);
  const brw=new THREE.Group();brw.position.set(0,0.82,0.12);brw.rotation.z=s*-0.38;e.add(brw);box(brw,1.35,0.16,0.06,0x15100c,-s*0.05,0,0,{m:dk,own,th:0});const tip=mesh(new THREE.ConeGeometry(0.17,0.35,4),dk,-s*0.85,0,0,brw,0);tip.rotation.z=s*PI/2;
  eyes.push(e)}
 const mouthBack=mesh(new THREE.CircleGeometry(1.25,32,PI,PI),B(0x1a0805,own),0,-0.7,0.61,head,0,false);
 const glass=M(0xd8f2ff,own,{tr:true,op:0.75});
 for(let k=0;k<7;k++){const t=mesh(new THREE.ConeGeometry(0.13,0.42+((k*37)%3)*0.08,4),glass,-0.95+k*0.32,-0.92,0.66,head,0.008);t.rotation.z=PI}
 const jaw=new THREE.Group();jaw.position.set(0,-0.7,0.6);head.add(jaw);box(jaw,2.6,0.42,0.7,0,0,-0.25,0,{m:brass,own,th:0.03,r:0.15});
 for(let k=0;k<7;k++)mesh(new THREE.ConeGeometry(0.12,0.38,4),glass,-0.95+k*0.32,-0.42,0.15,jaw,0.008);
 // bras : chaînes de réveils, mains en laiton, doigts = aiguilles
 const arms_={};for(const s of[-1,1]){const A=new THREE.Group();A.position.set(s*2.75,9.5,0.1);g.add(A);
  for(let k=0;k<5;k++)alarm(A,own,0.62-k*0.03,0,-0.5-k*1.0,0,k+s,mats);mesh(CYL(0.14,0.14,5,8),dk,0,-2.5,-0.25,A,0);
  const hand=new THREE.Group();hand.position.set(0,-5.6,0.1);A.add(hand);const palm=mesh(SPH(0.75,18,12),brass,0,0,0,hand,0.03);palm.scale.set(1,0.8,0.6);
  for(let k=0;k<4;k++){const f=new THREE.Group();f.position.set((k-1.5)*0.32,-0.45,0.1);f.rotation.z=(k-1.5)*0.18;hand.add(f);box(f,0.13,1.5,0.06,0x15100c,0,-0.75,0,{m:dk,own,th:0});const tp=mesh(new THREE.ConeGeometry(0.15,0.35,4),dk,0,-1.6,0,f,0);tp.rotation.z=PI}
  A.rotation.z=s*0.22;arms_[s]=A;A.userData.hand=hand}
 const steam=[];for(let i=0;i<20;i++){const sp=glow(g,0,0,0,1,0xf2f2f2,0);sp.material.blending=THREE.NormalBlending;steam.push(sp)}
 return{g,head,jaw,eyes,gears,arms:arms_,faces,steam,body,pend,hammer:hm}}
G.monstre=monstre;
// main géante (plans dans la maison) : paume en laiton, doigts-aiguilles, poignet en chaîne de réveils
G.mhand=(own='mon')=>{const g=new THREE.Group();const brass=M(0xc8962e,own),dk=M(0x1a120c,own),red=M(0x8a2a22,own);const p=mesh(SPH(0.9,18,14),brass,0,0,0,g,0.03);p.scale.set(1,0.6,1.1);
 const cf=mesh(CYL(0.55,0.55,0.08,24),M(0xffffff,own,{map:TX.clock(2)}),0,0.52,0,g,0.01);
 const fingers=[];for(let k=0;k<4;k++){const f=new THREE.Group();f.position.set((k-1.5)*0.38,-0.1,0.8);g.add(f);box(f,0.17,0.09,1.6,0x15100c,0,0,0.8,{m:dk,own,th:0});const tp=mesh(new THREE.ConeGeometry(0.13,0.35,4),dk,0,0,1.75,f,0);tp.rotation.x=PI/2;fingers.push(f)}
 const th=new THREE.Group();th.position.set(-0.85,-0.1,0.2);g.add(th);box(th,0.17,0.09,1.0,0x15100c,0,0,0.5,{m:dk,own,th:0});th.rotation.y=-0.9;fingers.push(th);
 for(let k=0;k<2;k++)alarm(g,own,0.6+k*0.03,0,0,-1.1-k*1.05,k,{brass,red});g.userData.f=fingers;return g};
// escalier : on retire les barreaux qui dépassaient sur le palier
{const st=G.STA;for(const o of st.children.slice()){if(o.geometry&&o.geometry.type==='CylinderGeometry'&&Math.abs(o.position.x+4.78)<0.01&&o.position.z<-0.85)st.remove(o)}}
