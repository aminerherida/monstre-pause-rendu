// L'AURA — scooter de mamie (sono géante), voiture du gangster, pigeon. Avant = +z.
import {THREE,S,PI,cl,lerp,M,B,mesh,SPH,CYL,tex,TX} from './base.js';
import {bx} from './persos.js';
const b=(p,w,h,d,c,x,y,z,r)=>mesh(bx(w,h,d,r??Math.min(w,h,d)*0.14),typeof c==='number'?M(c):c,x,y,z,p,0);
const GO=()=>M(0xffc21a,'',{e:0x6a4400}),BK=0x1b1b24;
function roue(par,x,y,z,r,w,out){const g=new THREE.Group();g.position.set(x,y,z);par.add(g);const t=mesh(CYL(r,r,w,28),M(0x17171c),0,0,0,g,0);t.rotation.z=PI/2;for(const s of[-1,1]){const j=mesh(CYL(r*0.66,r*0.66,0.03,24),GO(),s*w/2,0,0,g,0);j.rotation.z=PI/2;const c=mesh(CYL(r*0.5,r*0.5,0.035,24),M(0x8a5a10),s*w/2,0,0,g,0);c.rotation.z=PI/2;for(let i=0;i<5;i++){const e=mesh(bx(0.04,r*1.15,r*0.16,0.015),GO(),s*(w/2+0.01),0,0,g,0);e.rotation.x=i/5*PI}}return g}
export function scooter(){const g=new THREE.Group();S.add(g);const c={g,w:[]};const RD=0xc81e4a;const k=c.k=new THREE.Group();g.add(k);
 for(const [x,z] of[[-0.36,0.62],[0.36,0.62],[-0.36,-0.55],[0.36,-0.55]])c.w.push(roue(g,x,0.21,z,0.21,0.15));
 b(k,0.62,0.12,1.35,RD,0,0.30,0.02,0.05);b(k,0.5,0.04,0.55,BK,0,0.375,0.22,0.015);b(k,0.66,0.24,0.66,RD,0,0.41,-0.38,0.1);b(k,0.5,0.06,0.2,0xffffff,0,0.45,-0.68,0.02);
 // siège léopard
 const LEO=M(0xffffff,'',{nocache:1,map:tex(256,256,(q,w,h)=>{q.fillStyle='#f0bb55';q.fillRect(0,0,w,h);for(let i=0;i<70;i++){const x=(i*73)%256,y=(i*131)%256;q.fillStyle='#2a160a';q.beginPath();q.ellipse(x,y,12,9,i,0,7);q.fill();q.fillStyle='#b06a22';q.beginPath();q.ellipse(x,y,6,4,i,0,7);q.fill()}})});
 b(k,0.72,0.14,0.56,LEO,0,0.585,-0.22,0.06);b(k,0.72,0.74,0.14,LEO,0,0.95,-0.50,0.06);
 // colonne, guidon, phare, panier + sono
 const col=mesh(CYL(0.05,0.06,0.85,12),GO(),0,0.74,0.48,k,0);col.rotation.x=-0.26;b(k,0.80,0.07,0.07,BK,0,1.12,0.37,0.03);for(const s of[-1,1])b(k,0.14,0.1,0.1,RD,s*0.35,1.12,0.37,0.03);
 b(k,0.62,0.5,0.22,RD,0,0.55,0.74,0.1);const ph=mesh(SPH(0.10,16,12),B(0xfff2b0),0,0.62,0.86,k,0,false);ph.scale.z=0.5;
 const so=c.so=new THREE.Group();so.position.set(0,0.84,0.84);so.userData.s=1;k.add(so);b(so,0.86,0.40,0.24,BK,0,0,0,0.04);b(so,0.90,0.05,0.26,GO(),0,0.2,0,0.02);c.hp=[];for(const s of[-1,1]){const q=mesh(CYL(0.15,0.15,0.05,22),GO(),s*0.25,-0.01,0.12,so,0);q.rotation.x=PI/2;const h=mesh(CYL(0.12,0.12,0.06,22),M(0x33333f),s*0.25,-0.01,0.13,so,0);h.rotation.x=PI/2;const o=mesh(SPH(0.05,12,8),GO(),s*0.25,-0.01,0.16,so,0);c.hp.push(h,o)}b(so,0.12,0.16,0.04,0x4affc0,0,0.02,0.12,0.01);b(so,0.05,0.12,0.05,BK,-0.3,0.27,0);b(so,0.05,0.12,0.05,BK,0.3,0.27,0);b(so,0.65,0.05,0.05,BK,0,0.33,0);
 // rétros, fanion, plaque
 for(const s of[-1,1]){b(k,0.03,0.24,0.03,GO(),s*0.43,1.24,0.40,0.01);b(k,0.2,0.13,0.04,0xdfeef8,s*0.47,1.38,0.40,0.03)}
 mesh(CYL(0.015,0.015,2.1,6),M(0xffffff),0.40,1.65,-0.62,k,0);const fl=c.fl=new THREE.Mesh(new THREE.PlaneGeometry(0.46,0.28),M(0xffffff,'',{side:THREE.DoubleSide,nocache:1,map:TX.sign('MAMIE','#1a1440','#ffd52e',256,150,'900 62px Arial Black')}));fl.position.set(0.64,2.54,-0.62);k.add(fl);
 const pl=new THREE.Mesh(new THREE.PlaneGeometry(0.42,0.13),M(0xffffff,'',{nocache:1,map:TX.sign('OG 1938','#ffffff','#1a1a2a',256,80,'900 52px Arial Black')}));pl.position.set(0,0.40,0.862);k.add(pl);
 c.set=(x,z,ry,dist,bass)=>{g.visible=true;g.position.set(x,c.y||0,z);g.rotation.y=ry;c.w.forEach(w=>w.rotation.x=dist/0.21);k.position.y=0.018*bass;so.scale.set(1+0.05*bass,1+0.10*bass,1+0.06*bass);fl.rotation.y=0.35*Math.sin(dist*4+bass);c.hp.forEach(h=>h.position.z=(h.geometry.parameters.radius?0.16:0.13)+0.03*bass)};return c}
export function bagnole(){const g=new THREE.Group();S.add(g);const c={g,w:[]};const k=c.k=new THREE.Group();g.add(k);const VI=0x6a22c8,V2=0x8a3ae8;
 for(const [x,z] of[[-0.86,1.45],[0.86,1.45],[-0.86,-1.35],[0.86,-1.35]])c.w.push(roue(g,x,0.33,z,0.33,0.24));
 b(k,1.92,0.42,4.7,VI,0,0.62,0,0.14);b(k,1.84,0.16,1.55,V2,0,0.87,1.5,0.07);b(k,1.84,0.16,1.15,V2,0,0.87,-1.72,0.07);for(const s of[-1,1]){b(k,0.1,0.26,1.9,VI,s*0.90,0.92,-0.2,0.05);b(k,0.03,0.07,4.3,GO(),s*0.97,0.60,0,0.01);b(k,0.05,0.05,0.24,GO(),s*0.97,0.80,-0.45,0.02)}
 // flammes dorées sur les côtés
 for(const s of[-1,1])for(let i=0;i<5;i++){const f=mesh(new THREE.ConeGeometry(0.075,0.62-i*0.05,4),M([0xffc21a,0xff7a1e][i%2]),s*0.965,0.74-(i%2)*0.07,1.75-i*0.36,k,0);f.rotation.x=-PI/2;f.scale.x=0.3}
 // intérieur, pare-brise
 b(k,1.62,0.1,2.0,0x2a1a3a,0,0.72,-0.2);for(const s of[-1,1]){b(k,0.62,0.18,0.6,0xfff0dc,s*0.42,0.86,-0.32,0.07);b(k,0.62,0.62,0.18,0xfff0dc,s*0.42,1.14,-0.68,0.07)}b(k,1.6,0.52,0.2,0xfff0dc,0,1.03,-1.1,0.08);b(k,1.66,0.2,0.3,0x2a1a3a,0,0.98,0.62);const vo=mesh(new THREE.TorusGeometry(0.17,0.03,8,20),GO(),0.42,1.12,0.42,k,0);vo.rotation.x=-0.5;
 const pb=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.5),new THREE.MeshLambertMaterial({color:0xbfe8ff,transparent:true,opacity:0.4,side:THREE.DoubleSide}));pb.position.set(0,1.20,0.70);pb.rotation.x=-0.42;k.add(pb);for(const s of[-1,1]){const m=b(k,0.05,0.54,0.05,GO(),s*0.80,1.20,0.70,0.02);m.rotation.x=-0.42}{const m=b(k,1.65,0.05,0.05,GO(),0,1.44,0.59,0.02)}
 // avant : calandre, phares, pare-chocs, plaque
 b(k,1.05,0.26,0.08,0xdfe4ee,0,0.66,2.36,0.03);for(let i=0;i<7;i++)b(k,0.04,0.22,0.04,0x4a4a5a,-0.42+i*0.14,0.66,2.41,0.01);for(const s of[-1,1])for(const q of[0,1]){const f=mesh(CYL(0.12,0.12,0.06,20),B(0xfffbe0),s*(0.64+q*0.22),0.68,2.36,k,0,false);f.rotation.x=PI/2;f.scale.set(q?0.8:1,1,q?0.8:1)}
 b(k,1.98,0.15,0.18,GO(),0,0.42,2.40,0.06);b(k,1.98,0.15,0.18,GO(),0,0.42,-2.40,0.06);for(const s of[-1,1])b(k,0.4,0.13,0.05,0xff3040,s*0.65,0.68,-2.35,0.03);const pl=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.17),M(0xffffff,'',{nocache:1,map:TX.sign('GANGSTA','#ffffff','#1a1a2a',256,70,'900 44px Arial Black')}));pl.position.set(0,0.43,2.50);k.add(pl);
 const q=mesh(CYL(0.03,0.03,0.16,8),GO(),0,1.0,2.15,k,0);const e=mesh(SPH(0.07,12,10),GO(),0,1.1,2.15,k,0);
 const sh=new THREE.Mesh(new THREE.PlaneGeometry(2.2,5),new THREE.MeshBasicMaterial({color:0x0a1030,transparent:true,opacity:0.3,depthWrite:false}));sh.rotation.x=-PI/2;sh.position.y=0.015;g.add(sh);
 c.set=(x,z,ry,h=0,tilt=0)=>{g.visible=true;g.position.set(x,0,z);g.rotation.y=ry;k.position.y=h;k.rotation.z=tilt;k.rotation.x=-h*0.25};return c}
export function pigeon(){const g=new THREE.Group();S.add(g);const GR=0x8a93a8;mesh(SPH(0.13,16,12),M(GR),0,0.13,0,g,0).scale.set(0.85,0.85,1.25);mesh(SPH(0.075,14,10),M(0x6a7a9a),0,0.28,0.12,g,0);mesh(CYL(0.06,0.09,0.12,12),M(0x4a9a8a),0,0.21,0.09,g,0);const k=mesh(new THREE.ConeGeometry(0.025,0.08,6),M(0xffa030),0,0.27,0.215,g,0);k.rotation.x=PI/2;for(const s of[-1,1]){mesh(SPH(0.018,8,6),B(0x111111),s*0.06,0.30,0.155,g,0,false);mesh(CYL(0.01,0.01,0.07,5),M(0xff8a5a),s*0.045,0.02,0.01,g,0)}b(g,0.12,0.03,0.2,0x5a647a,0,0.15,-0.2,0.01);const w={};for(const s of[-1,1]){const q=new THREE.Group();q.position.set(s*0.1,0.17,0);g.add(q);const m=b(q,0.24,0.03,0.2,0x767f94,s*0.11,0,-0.02,0.01);w[s]=q}
 return{g,set(x,y,z,ry,fl,T){g.visible=true;g.position.set(x,y,z);g.rotation.y=ry;for(const s of[-1,1])w[s].rotation.z=s*(fl?0.9*Math.sin(T*38):-1.25)}}}
