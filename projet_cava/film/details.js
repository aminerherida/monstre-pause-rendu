// MONSIEUR PAUSE — détails de décor + accessoires (on imagine la vraie scène humaine, puis on l'adapte en blocs)
import {THREE,S,PI,rnd,M,B,mesh,SPH,CAP,CYL,rbox,box,plane,tex,TX,glow} from './base.js';
import {G} from './sets.js';
const RUE=G.RUE,MAI=G.MAI,CLA=G.CLA,BOU=G.BOU;
const signT=(t,bg,fg,w=512,h=256,f='900 64px Arial Black')=>TX.sign(t,bg,fg,w,h,f);
// ================= RUE =================
// guirlandes de fanions au-dessus de la rue
const FL=[0xe84a4a,0xf2c040,0x4a8ae8,0x5ac06a,0xf28ac0,0xffffff];
for(let i=-4;i<=5;i++){const x=i*7.5-1.2;const pts=[];const n=18;for(let k=0;k<n;k++){const t=k/(n-1);pts.push(new THREE.Vector3(x+Math.sin(t*PI)*0.4,6.1-Math.sin(t*PI)*1.0,-6.6+t*13.2))}
 mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),30,0.012,4),M(0x2a2a2a),0,0,0,RUE,0,false);
 for(let k=1;k<n-1;k++){const f=mesh(new THREE.ConeGeometry(0.17,0.36,3),M(FL[(k+i)%6]),pts[k].x,pts[k].y-0.2,pts[k].z,RUE,0,false);f.rotation.x=PI;f.rotation.y=PI/2}}
// terrasse du café : tables rondes, chaises, parasols, tasses
for(let i=0;i<3;i++){const x=-5.2+i*1.9,z=-5.85;const t=new THREE.Group();t.position.set(x,0.12,z);RUE.add(t);
 mesh(CYL(0.36,0.36,0.04,20),M(0xf2efe6),0,0.74,0,t,0.006);mesh(CYL(0.03,0.03,0.72,8),M(0x2a2e36),0,0.37,0,t,0.004);mesh(CYL(0.2,0.2,0.03,14),M(0x2a2e36),0,0.02,0,t,0.004);
 for(const s of[-1,1]){const ch=new THREE.Group();ch.position.set(s*0.6,0,0);ch.rotation.y=s*PI/2;t.add(ch);box(ch,0.4,0.04,0.4,0xb5573a,0,0.45,0,{th:0.004});box(ch,0.4,0.42,0.04,0xb5573a,0,0.68,-0.18,{th:0.004});for(const a of[-1,1])for(const b of[-1,1])box(ch,0.03,0.45,0.03,0x2a2e36,a*0.17,0.22,b*0.17,{th:0})}
 mesh(CYL(0.05,0.04,0.07,10),M(0xffffff),0.1,0.8,0.05,t,0.003);mesh(CYL(0.07,0.07,0.01,12),M(0xffffff),0.1,0.765,0.05,t,0);
 mesh(CYL(0.03,0.03,2.3,8),M(0xefe6d2),0,1.15,0,t,0.004);const um=mesh(new THREE.ConeGeometry(1.05,0.45,8,1,true),M(i%2?0x3f6f55:0xefe6d4,'',{side:THREE.DoubleSide}),0,2.3,0,t,0.01)}
// jardinières fleuries le long des façades
for(let i=0;i<16;i++){const x=-30+i*4.1+rnd()*1.2;if(x>-6&&x<0)continue;const g=new THREE.Group();g.position.set(x,0.12,-6.25);RUE.add(g);box(g,1.0,0.35,0.35,[0x8a5a3a,0x6a7a8a,0xd9cbb0][i%3],0,0.18,0,{th:0.006});
 for(let k=0;k<7;k++){mesh(SPH(0.09,8,6),M(0x5f9a45),-0.4+k*0.13,0.4,0,g,0.004);mesh(SPH(0.06,8,6),M([0xe85a6a,0xf2d040,0xffffff,0xc86ad0][(k+i)%4]),-0.4+k*0.13,0.49,0.03,g,0.003)}}
// vélos garés
function bike(x,z,c,ry=0){const g=new THREE.Group();g.position.set(x,0.12,z);g.rotation.y=ry;RUE.add(g);const fm=M(c);for(const s of[-1,1]){const w=mesh(new THREE.TorusGeometry(0.3,0.03,8,24),M(0x1e1e22),s*0.5,0.33,0,g,0.004);mesh(CYL(0.02,0.02,0.6,6),M(0xbfc3c8),s*0.5,0.33,0,g,0).rotation.x=PI/2}
 const bar=(x1,y1,x2,y2)=>{const l=Math.hypot(x2-x1,y2-y1);const b=mesh(CYL(0.025,0.025,l,6),fm,(x1+x2)/2,(y1+y2)/2,0,g,0.004);b.rotation.z=Math.atan2(x1-x2,y2-y1)};
 bar(-0.5,0.33,0,0.33);bar(0,0.33,0.4,0.72);bar(-0.5,0.33,-0.1,0.72);bar(-0.1,0.72,0.4,0.72);bar(0.5,0.33,0.4,0.85);bar(0,0.33,-0.1,0.8);
 box(g,0.22,0.05,0.1,0x2a2222,-0.1,0.82,0,{th:0.003});box(g,0.04,0.04,0.45,0x2a2a2a,0.42,0.9,0,{th:0});mesh(new THREE.TorusGeometry(0.12,0.02,6,16),M(0x2a2a2a),0.38,0.86,0,g,0).rotation.y=PI/2;return g}
bike(-9.5,-5.7,0xd94a3a,0.1);bike(-8.7,-5.75,0x3a8ad9,-0.08);bike(14,-5.7,0x5ab06a,0.05);bike(-15,5.7,0xf2c040,PI);
// affiches collées aux murs
const POS=[['FÊTE DU VILLAGE','#d94a3a','#fff3d0'],['CHAT PERDU','#f2efe6','#2a2a2a'],['ICI ON\nN\'ATTEND PAS','#2f4a8a','#ffe070'],['CIRQUE','#f2c040','#7a1a1a'],['BROCANTE','#5ab06a','#ffffff']];
for(let i=0;i<9;i++){const P=POS[i%5];const t=tex(256,360,(g,w,h)=>{g.fillStyle=P[1];g.fillRect(0,0,w,h);g.fillStyle=P[2];g.textAlign='center';g.font='900 40px Arial Black';P[0].split('\n').forEach((l,k)=>g.fillText(l,w/2,90+k*48));g.fillRect(40,190,176,110);g.fillStyle=P[1];g.font='bold 22px Arial';g.fillText('SAMEDI 14H',w/2,340);g.strokeStyle='rgba(0,0,0,.15)';g.lineWidth=6;g.strokeRect(3,3,w-6,h-6)});
 const x=-28+i*7.3;if(Math.abs(x+2.5)<4)continue;const p=plane(RUE,0.65,0.9,M(0xffffff,'',{map:t}),x,1.6,-6.66);p.rotation.z=(rnd()-0.5)*0.12}
// chat qui dort sur un rebord + gamelle
const CAT=new THREE.Group();CAT.position.set(9.3,0.12,-6.1);RUE.add(CAT);{const c=M(0xe09a4a);const b=mesh(SPH(0.22,14,10),c,0,0.17,0,CAT,0.006);b.scale.set(1.5,0.75,1);mesh(SPH(0.14,12,10),c,0.3,0.2,0.05,CAT,0.006);for(const s of[-1,1])mesh(new THREE.ConeGeometry(0.05,0.1,4),c,0.32,0.33,0.05+s*0.07,CAT,0.003);const tl=mesh(CAP(0.04,0.4,4,8),c,-0.25,0.08,0.2,CAT,0.004);tl.rotation.set(PI/2,0,0.6);for(const s of[-1,1])box(CAT,0.07,0.01,0.01,0x2a1a10,0.42,0.22,0.05+s*0.05,{th:0})}
// nuages
for(let i=0;i<14;i++){const g=new THREE.Group();g.position.set(-90+i*14+rnd()*6,38+rnd()*16,-110+rnd()*20);RUE.add(g);for(let k=0;k<5;k++){const s=glow(g,(k-2)*4.5,Math.sin(k)*1.2,0,10+rnd()*6,0xffffff,0.75);s.material.blending=THREE.NormalBlending}}
// poussière dorée qui flotte (animée)
G.dust=[];for(let i=0;i<60;i++){const s=glow(RUE,0,0,0,0.05,0xfff2c8,0.5);G.dust.push(s)}
G.dustAt=(T,cx,cz,frozen,tf)=>{G.dust.forEach((s,i)=>{const t=frozen?tf:T;const a=i*2.39;s.position.set(cx+Math.cos(a)*(1+i%7)*0.7+Math.sin(t*0.3+i)*0.3,0.4+((i*0.37+t*0.08)%3),cz+Math.sin(a)*(1+i%5)*0.6);s.visible=true})};
// voiture « ouverte » (habitacle vide pour voir le conducteur), volant
G.carOpen=(col,own='')=>{const g=new THREE.Group();box(g,3.6,0.6,1.65,col,0,0.55,0,{r:0.25,own});box(g,1.0,0.25,1.65,col,1.25,0.95,0,{r:0.1,own});box(g,0.8,0.25,1.65,col,-1.4,0.95,0,{r:0.1,own});
 box(g,2.0,0.08,1.55,col,-0.25,1.56,0,{r:0.04,own});for(const [x,z] of[[0.74,0.76],[0.74,-0.76],[-1.2,0.76],[-1.2,-0.76]])box(g,0.08,0.68,0.06,col,x,1.2,z,{own,th:0.004});
 const ws=mesh(new THREE.PlaneGeometry(1.5,0.72),M(0xbfe0f0,own,{tr:true,op:0.18,side:THREE.DoubleSide}),0.85,1.22,0,g,0,false);ws.rotation.set(0,PI/2,0);ws.rotation.order='YXZ';ws.rotateX(-0.45);
 for(const z of[-0.4,0.4]){box(g,0.5,0.1,0.5,0x3a2a22,-0.15,0.62,z,{own,th:0.004});box(g,0.1,0.65,0.5,0x3a2a22,-0.45,0.95,z,{own,th:0.004})}
 const wh=mesh(new THREE.TorusGeometry(0.17,0.025,8,24),M(0x1e1e22,own),0.38,1.08,-0.4,g,0.004);wh.rotation.y=PI/2;wh.rotation.x=0.4;box(g,0.6,0.15,1.5,0x2a2a2e,0.6,0.9,0,{own,th:0.004});
 for(const [x,z] of[[1.15,0.82],[-1.15,0.82],[1.15,-0.82],[-1.15,-0.82]]){const w=mesh(CYL(0.34,0.34,0.24,20),M(0x1e1e22,own),x,0.34,z,g,0.01);w.rotation.x=PI/2;mesh(CYL(0.16,0.16,0.26,14),M(0xbfc3c8,own),x,0.34,z,g,0)}
 const hl=[];for(const z of[-0.55,0.55]){mesh(SPH(0.13,12,8),B(0xfff2c8,own),1.8,0.62,z,g,0.006);hl.push(glow(g,1.95,0.62,z,2.2,0xfff0c0,0.6))}box(g,0.12,0.2,1.5,0xbfc3c8,1.83,0.35,0,{th:0.006,own});g.userData.hl=hl;return g};
// écureuil
G.ecureuil=(own='ecu')=>{const g=new THREE.Group();const fur=M(0xc8692e,own),bel=M(0xf2d8b0,own),dk=M(0x5a2a12,own);
 const b=mesh(SPH(0.13,16,12),fur,0,0.15,0,g,0.006);b.scale.set(0.85,1.1,1.1);mesh(SPH(0.09,12,10),bel,0,0.14,0.06,g,0.004).scale.set(0.8,1.1,0.6);
 const hd=new THREE.Group();hd.position.set(0,0.31,0.05);g.add(hd);mesh(SPH(0.09,16,12),fur,0,0,0,hd,0.006);mesh(SPH(0.045,10,8),bel,0,-0.03,0.07,hd,0.003);mesh(SPH(0.016,8,6),M(0x2a1a14,own),0,-0.01,0.11,hd,0);
 const eyes=[];for(const s of[-1,1]){const e=new THREE.Group();e.position.set(s*0.045,0.025,0.07);hd.add(e);mesh(SPH(0.026,10,8),M(0x111111,own),0,0,0,e,0);mesh(SPH(0.008,6,4),B(0xffffff,own),0.007,0.009,0.022,e,0);eyes.push(e);
  const ear=mesh(new THREE.ConeGeometry(0.03,0.08,6),fur,s*0.055,0.09,-0.01,hd,0.003);ear.rotation.z=-s*0.3}
 const tail=new THREE.Group();tail.position.set(0,0.1,-0.12);g.add(tail);for(let k=0;k<6;k++){const a=k/5;const s=mesh(SPH(0.09+a*0.03,12,10),fur,0,a*0.38,-Math.sin(a*PI)*0.13-0.02,tail,0.005);s.scale.set(0.9,1.2,0.9)}
 const paws=[];for(const s of[-1,1]){const p=mesh(CAP(0.025,0.07,4,6),fur,s*0.06,0.17,0.11,g,0.003);p.rotation.x=-1.0;paws.push(p);mesh(CAP(0.03,0.07,4,6),fur,s*0.07,0.03,0.04,g,0.003).rotation.x=PI/2}
 const nut=new THREE.Group();nut.position.set(0,0.2,0.15);g.add(nut);mesh(SPH(0.035,10,8),M(0x8a5a2a,own),0,0,0,nut,0.003).scale.set(1,1.25,1);mesh(SPH(0.036,10,8,0,PI*2,0,PI/2),M(0x5a3a1a,own),0,0.02,0,nut,0);
 return{g,hd,eyes,tail,paws,nut}};
// trottinette d'enfant + casque
G.trott=(own='papa')=>{const g=new THREE.Group();box(g,0.9,0.05,0.16,0xe85a8a,0,0.1,0,{own,th:0.004});for(const x of[-0.42,0.42]){const w=mesh(CYL(0.08,0.08,0.05,16),M(0xf2f2f2,own),x,0.08,0,g,0.003);w.rotation.x=PI/2}
 const st=mesh(CYL(0.025,0.025,0.95,8),M(0xbfc3c8,own),0.42,0.55,0,g,0.003);st.rotation.z=0.12;box(g,0.04,0.04,0.5,0xe85a8a,0.36,1.0,0,{own,th:0});for(const s of[-1,1])mesh(SPH(0.04,8,6),M(0xf2c040,own),0.36,1.0,s*0.27,g,0);return g};
// main géante du monstre (paume + doigts-aiguilles)
G.mhand=(own='mon')=>{const g=new THREE.Group();const mt=M(0x5a4a3a,own);const p=mesh(SPH(0.9,18,14),mt,0,0,0,g,0.03);p.scale.set(1,0.7,1.1);
 const cf=mesh(CYL(0.5,0.5,0.1,24),M(0xffffff,own,{map:TX.clock(2)}),0,0.62,0,g,0.02);
 const fingers=[];for(let k=0;k<4;k++){const f=new THREE.Group();f.position.set((k-1.5)*0.38,-0.2,0.8);g.add(f);const bl=box(f,0.16,0.08,1.6,0x15100c,0,0,0.8,{own,th:0.01});mesh(new THREE.ConeGeometry(0.1,0.3,4),M(0x15100c,own),0,0,1.7,f,0.01).rotation.x=PI/2;fingers.push(f)}
 const th=new THREE.Group();th.position.set(-0.85,-0.1,0.2);g.add(th);box(th,0.16,0.08,1.0,0x15100c,0,0,0.5,{own,th:0.01});th.rotation.y=-0.9;fingers.push(th);g.userData.f=fingers;return g};
// éclats de bois/plâtre (pour les CRUNCH)
G.debris=[];for(let i=0;i<40;i++){const d=box(S,0.12+rnd()*0.2,0.06+rnd()*0.1,0.1+rnd()*0.15,[0x9a4e44,0xb9a088,0x8a5a3a,0xd9cbb0][i%4],0,0,0,{th:0.004});d.visible=false;d.userData.v=new THREE.Vector3(rnd()-0.5,rnd()*1.2+0.4,rnd()-0.5);G.debris.push(d)}
G.debrisAt=(T,t0,x,y,z,n=40,spd=3)=>{G.debris.forEach((d,i)=>{if(i>=n||T<t0){d.visible=false;return}const t=T-t0,v=d.userData.v;d.visible=true;d.position.set(x+v.x*spd*t,Math.max(0.05,y+v.y*spd*t-4.9*t*t),z+v.z*spd*t);d.rotation.set(t*5*v.x+i,t*4+i,t*3*v.z)})};
// doudou (petit ours), feutre, sucette
G.doudou=(own='lea')=>{const g=new THREE.Group();const c=M(0xc89a6a,own);mesh(SPH(0.07,12,10),c,0,0.07,0,g,0.003).scale.set(1,1.2,0.9);mesh(SPH(0.055,12,10),c,0,0.17,0,g,0.003);for(const s of[-1,1])mesh(SPH(0.022,8,6),c,s*0.045,0.22,0,g,0.002);mesh(SPH(0.008,6,4),M(0x111111,own),0.02,0.18,0.05,g,0);mesh(SPH(0.008,6,4),M(0x111111,own),-0.02,0.18,0.05,g,0);box(g,0.08,0.02,0.02,0xe05a80,0,0.12,0.05,{own,th:0});return g};
G.feutre=(own='tom')=>{const g=new THREE.Group();mesh(CYL(0.018,0.018,0.16,8),M(0x2a2a2a,own),0,0,0,g,0.002);mesh(CYL(0.02,0.02,0.05,8),M(0xd94a3a,own),0,0.08,0,g,0.002);return g};
G.sucette=(own='tom')=>{const g=new THREE.Group();mesh(CYL(0.006,0.006,0.16,6),M(0xffffff,own),0,0,0,g,0);const c=mesh(CYL(0.05,0.05,0.02,16),M(0xffffff,own,{map:tex(64,64,(q)=>{q.fillStyle='#f2f2f2';q.fillRect(0,0,64,64);q.strokeStyle='#e8466a';q.lineWidth=7;q.beginPath();for(let a=0;a<14;a+=0.2)q.lineTo(32+Math.cos(a)*a*2.1,32+Math.sin(a)*a*2.1);q.stroke()})}),0,0.1,0,g,0.002);c.rotation.x=PI/2;return g};
// flaques (tremblent quand le monstre arrive)
G.flaques=[];for(let i=0;i<4;i++){const f=mesh(new THREE.CircleGeometry(0.6+i*0.15,24),M(0x7a9ab8,'',{tr:true,op:0.75}),-3+i*2.6,0.013,-1.5+(i%2)*2.2,RUE,0,false);f.rotation.x=-PI/2;f.scale.set(1.6,1,1);G.flaques.push(f)}
// ombre géante
G.ombre=mesh(new THREE.CircleGeometry(6,32),new THREE.MeshBasicMaterial({color:0x000814,transparent:true,opacity:0,depthWrite:false}),0,0.02,0,RUE,0,false);G.ombre.rotation.x=-PI/2;G.ombre.scale.set(1,1.6,1);
// ================= MAISON =================
// dehors derrière le salon (vu par le mur cassé et la fenêtre)
const OUT=new THREE.Group();MAI.add(OUT);plane(OUT,80,40,M(0x7aa05a),0,-0.02,-25,-PI/2);
const sk=new THREE.Mesh(new THREE.PlaneGeometry(160,60),B(0xffffff,'',{map:TX.sky('#2f7fd8','#7fc0f2','#d9f1ff')}));sk.position.set(0,20,-45);OUT.add(sk);G.maiSky=sk;
for(let i=0;i<8;i++){const w=4+rnd()*2,h=6+rnd()*4;box(OUT,w,h,3,[0xf2dfb0,0xf4c9a8,0xc9e0ea,0xe9d27a][i%4],-18+i*5.2,h/2,-22-rnd()*4,{th:0.015,r:0.05});const rf=mesh(new THREE.ConeGeometry(w*0.75,1.6,4),M(0xb9472f),-18+i*5.2,h+0.8,-23,OUT,0.012);rf.rotation.y=PI/4}
for(let i=0;i<6;i++){const t=new THREE.Group();t.position.set(-12+i*5,0,-12-rnd()*3);OUT.add(t);mesh(CYL(0.12,0.16,2.2,8),M(0x5a4030),0,1.1,0,t,0.01);mesh(SPH(1.0,14,10),M(0x7cc04a),0,2.7,0,t,0.012)}
G.winGlass.material=B(0xbfe0f4,'',{tr:true,op:0.25});
// trou du mur plus large (le palier de l'escalier se retrouve devant le vide)
const brk=G.backBroken;while(brk.children.length)brk.remove(brk.children[0]);
const wp=M(0xffffff,'',{map:TX.paper('#7d917a','#728770',8,3)});
box(brk,5.8,4,0.2,0,4.1,2,-3.1,{m:wp,th:0.008,r:0.01});box(brk,7.4,1.0,0.2,0,-2.4,3.5,-3.1,{m:wp,th:0.008,r:0.01});
for(let i=0;i<10;i++){const pts=[];const x0=-6+i*0.72;const b=box(brk,0.35,0.3+rnd()*0.35,0.22,0x7d917a,x0,3.0-rnd()*0.15,-3.1,{th:0.006});b.rotation.z=(rnd()-0.5)*0.6}
for(let i=0;i<4;i++){const b=box(brk,0.3,0.5+rnd()*0.8,0.22,0x7d917a,1.25,0.4+i*0.7,-3.1,{th:0.006});b.rotation.z=(rnd()-0.5)*0.5}
for(let i=0;i<16;i++){const b=box(brk,0.3+rnd()*0.5,0.2+rnd()*0.3,0.3,[0xb9a088,0x7d917a,0x8a5a3a][i%3],-5.5+rnd()*6.4,0.1+rnd()*0.15,-2.7+rnd()*1.4,{th:0.006});b.rotation.y=rnd()*3}
// cadres du mur du fond : à cacher quand le mur est cassé
G.frames=MAI.children.filter(o=>o.position.z<-2.9&&o.position.z>-2.98&&o.position.y>1.7&&o.position.y<3&&o.position.x<1.2&&o!==G.CLK);
// porte-manteau, chaussures, cartable, jouets, plafonnier, rideaux
const PM=new THREE.Group();PM.position.set(5.85,0,-0.6);MAI.add(PM);mesh(CYL(0.03,0.04,1.8,8),M(0x5a3a26),0,0.9,0,PM,0.004);for(let k=0;k<4;k++){const a=k*PI/2;mesh(CYL(0.012,0.012,0.25,6),M(0x5a3a26),Math.cos(a)*0.1,1.75,Math.sin(a)*0.1,PM,0).rotation.set(Math.sin(a)*0.8,0,-Math.cos(a)*0.8)}
box(PM,0.5,0.9,0.12,0x4f7a4a,-0.12,1.3,0.1,{th:0.006}).rotation.y=0.3;box(PM,0.38,0.7,0.1,0xf28ab0,0.1,1.25,-0.12,{th:0.006});
for(let i=0;i<5;i++){box(MAI,0.12,0.08,0.26,[0x2a2220,0xf2f2f2,0xe05a80,0x3a5a8a,0x6a4a3a][i],5.7-((i%2)*0.15),0.04,1.4+i*0.3,{th:0.003})}
for(let i=0;i<4;i++)mesh(SPH(0.09,10,8),M([0xe84a4a,0x4a8ae8,0xf2c040,0x5ac06a][i]),1.2+i*0.25,0.09,0.9+(i%2)*0.3,MAI,0.004);box(MAI,0.3,0.3,0.3,0xd94a3a,2.0,0.15,1.2,{th:0.006,map:null});
const plaf=mesh(CYL(0.45,0.25,0.35,20,1,true),B(0xffe6b0,'',{side:THREE.DoubleSide}),0,3.7,0,MAI,0.006,false);glow(MAI,0,3.6,0,2.4,0xffd890,0.25);
// tableau de traits à la craie (« on me le dit cinquante fois »)
G.tallyC=document.createElement('canvas');G.tallyC.width=512;G.tallyC.height=512;G.tallyT=new THREE.CanvasTexture(G.tallyC);G.tallyT.colorSpace=THREE.SRGBColorSpace;
const tal=plane(MAI,1.6,1.6,B(0xffffff,'',{map:G.tallyT,tr:true}),-6.08,1.55,0.9,0,PI/2);
G.tally=(n)=>{const g=G.tallyC.getContext('2d');g.clearRect(0,0,512,512);g.strokeStyle='rgba(250,250,245,.92)';g.lineWidth=7;g.lineCap='round';let k=0;for(let r=0;r<5;r++)for(let gp=0;gp<2;gp++){for(let i=0;i<5;i++){if(k>=n)break;const x0=40+gp*230,y0=30+r*96;if(i<4){g.beginPath();g.moveTo(x0+i*36,y0+(k%3)*2);g.lineTo(x0+i*36+4,y0+70);g.stroke()}else{g.beginPath();g.moveTo(x0-12,y0+60);g.lineTo(x0+130,y0+8);g.stroke()}k++}}G.tallyT.needsUpdate=true};G.tally(0);
// chaises du coin repas
G.dinCh=[];for(const [x,z,ry] of[[-0.8,-0.8,0],[0,-0.8,0],[0.8,-0.8,0],[-0.8,0.8,PI],[0,0.8,PI],[0.8,0.8,PI],[1.55,0,-PI/2]]){const c=new THREE.Group();c.position.set(x,0,z);c.rotation.y=ry;G.DIN.add(c);box(c,0.45,0.05,0.45,0x7a4a2a,0,0.46,0,{th:0.004});box(c,0.45,0.55,0.05,0x7a4a2a,0,0.75,-0.21,{th:0.004});for(const a of[-1,1])for(const b of[-1,1])box(c,0.04,0.46,0.04,0x6a3a22,a*0.19,0.23,b*0.19,{th:0});G.dinCh.push(c)}
for(const x of[-0.8,0,0.8])for(const z of[-0.3,0.3]){mesh(CYL(0.17,0.15,0.03,18),M(0xf6f2ea),x,0.835,z,G.DIN,0.003);mesh(SPH(0.09,10,8),M([0xe0a050,0x6aa04a,0xd9643a][(x*2+z*4+9)%3|0]),x,0.86,z,G.DIN,0.003).scale.y=0.4}
mesh(CYL(0.05,0.05,0.28,10),M(0x2f6a4a,'',{tr:true,op:0.7}),-0.4,0.96,0,G.DIN,0.003);mesh(CAP(0.06,0.5,4,8),M(0xd8a058),0.4,0.88,0,G.DIN,0.004).rotation.z=PI/2;
// tricot de mamie
G.tricot=(own='mamie')=>{const g=new THREE.Group();const y=mesh(SPH(0.09,12,10),M(0xd94a6a,own),0,0,0,g,0.003);for(const s of[-1,1]){const n=mesh(CYL(0.008,0.008,0.35,6),M(0xd9d0bc,own),s*0.05,0.08,0.05,g,0);n.rotation.z=s*0.7}box(g,0.22,0.12,0.02,0xd94a6a,0,0.1,0.06,{own,th:0.002});return g};
// ================= CLASSE =================
for(let i=0;i<12;i++){const d=G.desks[i];box(CLA,0.28,0.32,0.14,[0xd94a3a,0x3a7ad9,0xf0c040,0x5ab06a,0x8a6aa0][i%5],d.position.x+0.3,0.55,d.position.z+0.82,{th:0.004});box(CLA,0.2,0.05,0.06,[0x2a6ad9,0xe86a8a][i%2],d.position.x-0.25,0.67,d.position.z,{th:0.002})}
const fr=tex(1024,64,(g,w,h)=>{g.fillStyle='#f2ead6';g.fillRect(0,0,w,h);g.font='900 44px Arial Black';const L='ABCDEFGHIJKLMNOPQRSTUVWXYZ';for(let i=0;i<26;i++){g.fillStyle=['#d94a3a','#3a7ad9','#f0a020','#3aa05a'][i%4];g.fillText(L[i],10+i*39,50)}});
plane(CLA,15.5,0.5,M(0xffffff,'',{map:fr}),0,3.6,-3.48);
const glb=new THREE.Group();glb.position.set(-3.0,0.85,-2.6);CLA.add(glb);mesh(SPH(0.22,20,14),M(0x3a8ad9),0,0.3,0,glb,0.005);mesh(new THREE.TorusGeometry(0.25,0.015,6,24),M(0xd9b45a),0,0.3,0,glb,0).rotation.y=PI/2;mesh(CYL(0.08,0.1,0.06,12),M(0x3a2a20),0,0.03,0,glb,0.003);
for(let i=0;i<4;i++)box(CLA,0.24,0.06,0.32,[0xd94a3a,0x3a7ad9,0xf0c040,0x5ab06a][i],-4.0+i*0.05,0.9+i*0.06,-2.55,{th:0.003});
G.examSheets=[];for(const d of G.desks){const s=box(CLA,0.42,0.012,0.3,0xffffff,d.position.x+0.05,0.655,d.position.z,{th:0.002});s.visible=false;G.examSheets.push(s)}
// ================= TABAC =================
for(let i=0;i<8;i++){const t=tex(128,160,(g,w,h)=>{g.fillStyle=['#d94a3a','#3a7ad9','#f0c040','#5ab06a'][i%4];g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='900 22px Arial Black';g.fillText(['FOOT','STARS','AUTO','MODE'][i%4],8,30);g.fillRect(14,46,100,80)});plane(BOU,0.32,0.4,M(0xffffff,'',{map:t}),5.3,0.6+Math.floor(i/4)*0.45,-1.6+(i%4)*0.36,0,-PI/2)}
box(BOU,0.5,0.35,0.3,0x3a3a42,4.3,1.27,-0.7,{th:0.006});mesh(new THREE.PlaneGeometry(0.44,0.25),B(0x8ad0a0),4.3,1.3,-0.54,BOU,0,false);
export {G};
// mur du fond avec une vraie ouverture de fenêtre (on voit dehors)
{const bw=new THREE.Group();MAI.add(bw);G.backWin=bw;const wp2=M(0xffffff,'',{map:TX.paper('#7d917a','#728770',8,3)}),wain2=M(0xffffff,'',{map:TX.wood(3,1,24,30)});
 box(bw,8.4,4,0.2,0,-2.8,2,-3.1,{m:wp2,th:0,r:0.01});box(bw,4.0,4,0.2,0,5.0,2,-3.1,{m:wp2,th:0,r:0.01});box(bw,1.6,1.05,0.2,0,2.2,0.52,-3.1,{m:wp2,th:0,r:0.01});box(bw,1.6,1.25,0.2,0,2.2,3.38,-3.1,{m:wp2,th:0,r:0.01});
 box(bw,8.4,1.0,0.22,0,-2.8,0.5,-3.0,{m:wain2,th:0.006,r:0.01});box(bw,4.0,1.0,0.22,0,5.0,0.5,-3.0,{m:wain2,th:0.006,r:0.01});box(bw,14,0.08,0.1,0xd9cba8,0,1.02,-2.88,{th:0.005});G.backFull.visible=false}
// classe : murs manquants (fond, côté droit) avec fenêtres, porte-manteaux, dessins
{const pw=M(0xffffff,'',{map:TX.plaster('#d9c99a',3,1)});box(CLA,16,4,0.2,0,0,2,5.9,{m:pw,th:0,r:0.01});box(CLA,0.2,4,12,0,7.9,2,0,{m:pw,th:0,r:0.01});box(CLA,16,1.1,0.22,0x6f8a7a,0,0.55,5.8,{th:0.006,r:0.01});
 for(let i=0;i<8;i++){box(CLA,0.08,0.08,0.2,0x3a3a42,-5+i*1.3,1.6,5.72,{th:0});box(CLA,0.45,0.6,0.15,[0xd94a3a,0x3a7ad9,0xf0c040,0x5ab06a][i%4],-5+i*1.3,1.25,5.68,{th:0.005})}
 for(let i=0;i<6;i++){const t=tex(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.strokeStyle=['#d94a3a','#3a7ad9','#3aa05a'][i%3];g.lineWidth=6;g.beginPath();g.arc(64,56,30,0,7);g.stroke();g.fillStyle='#f0c040';g.fillRect(20,96,88,16)});plane(CLA,0.7,0.7,M(0xffffff,'',{map:t}),-4+i*1.6,2.6,5.78,0,PI)}
 for(let i=0;i<3;i++){const wq=new THREE.Group();wq.position.set(7.78,2.1,-1.6+i*2.6);wq.rotation.y=-PI/2;CLA.add(wq);mesh(new THREE.PlaneGeometry(1.6,1.8),B(0xb9d2e8),0,0,0,wq,0,false);box(wq,1.8,0.1,0.08,0xefe6d2,0,0.92,0.04,{th:0.004});box(wq,1.8,0.12,0.08,0xefe6d2,0,-0.92,0.04,{th:0.004});box(wq,0.08,1.8,0.08,0xefe6d2,0,0,0.04,{th:0.004})}}
