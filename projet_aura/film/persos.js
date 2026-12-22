// L'AURA — personnages : habitants Roblox (visage simple dessiné à plat) et lapins. Rien d'aléatoire : même image à chaque rendu.
import {THREE,S,PI,cl,lerp,sm,M,B,mesh,SPH,CYL,CAP,rbox,tex} from './base.js';
let sd=7;const R1=()=>(sd=(sd*16807)%2147483647)/2147483647;
const hex=c=>'#'+new THREE.Color(c).getHexString();
// ---------- visage à plat ----------
const FW=512;
const EM={
 cool:{b:0.15,bg:0.35,m:'smirk'},content:{b:0.25,bg:0,m:'smile'},rit:{b:0.5,bg:-0.1,m:'grin',e:'arc'},huss:{b:-0.3,bg:1,m:'o'},fier:{b:0.1,bg:0.8,m:'smirk'},
 wow:{b:0.9,bg:0,m:'O',big:1.15},neutre:{b:0.1,bg:0,m:'line'},parle:{b:0.35,bg:-0.35,m:'o'},honte:{b:0.5,bg:-1.0,m:'sad'},doux:{b:0.35,bg:-0.35,m:'smile'},triste:{b:0.4,bg:-0.8,m:'sad'},effort:{b:-0.2,bg:0.9,m:'grit'}};
function drawFace(c,k,blink,lx){const key=k+(blink?'b':'')+Math.round(lx*4);if(c.fk===key)return;c.fk=key;const g=c.fg,p=EM[k]||EM.neutre,K='#1a1210';g.clearRect(0,0,FW,FW);g.lineCap='round';g.lineJoin='round';
 const cx=256,ey=215,ex=82;
 g.fillStyle='rgba(240,110,100,.33)';for(const s of[-1,1]){g.beginPath();g.ellipse(cx+s*132,ey+76,34,22,0,0,7);g.fill()}
 for(const s of[-1,1]){const x=cx+s*ex+lx*18;
  if(blink||p.e==='arc'){g.strokeStyle=K;g.lineWidth=15;g.beginPath();if(p.e==='arc')g.arc(x,ey+16,28,PI*1.12,PI*1.88);else{g.moveTo(x-26,ey+4);g.lineTo(x+26,ey+4)}g.stroke()}
  else{const q=p.big||1;g.fillStyle=K;g.beginPath();g.ellipse(x,ey,25*q,38*q,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(x-8,ey-14,9,12,0,0,7);g.fill();g.beginPath();g.arc(x+8,ey+15,5,0,7);g.fill();
   if(c.o.lashes){g.strokeStyle=K;g.lineWidth=8;for(const j of[0,1]){g.beginPath();g.moveTo(x+s*20,ey-24+j*12);g.lineTo(x+s*38,ey-36+j*14);g.stroke()}}}
  g.strokeStyle=hex(c.o.brow||0x2a1a12);g.lineWidth=17;const by=ey-66-p.b*22;g.beginPath();g.moveTo(cx+s*(ex-34)+lx*10,by+p.bg*15);g.lineTo(cx+s*(ex+34)+lx*10,by-p.bg*13);g.stroke()}
 const my=ey+112,mx=cx+lx*12;g.strokeStyle=K;g.fillStyle=K;g.lineWidth=13;g.beginPath();
 if(c.o.must){g.save();g.fillStyle=hex(c.o.must);g.beginPath();g.ellipse(mx-34,my-28,44,17,-0.18,0,7);g.ellipse(mx+34,my-28,44,17,0.18,0,7);g.fill();g.restore();g.beginPath()}
 if(p.m==='smile'){g.arc(mx,my-30,50,PI*0.18,PI*0.82);g.stroke()}
 else if(p.m==='smirk'){g.moveTo(mx-36,my+6);g.quadraticCurveTo(mx+14,my+20,mx+50,my-18);g.stroke()}
 else if(p.m==='line'){g.moveTo(mx-30,my);g.lineTo(mx+30,my);g.stroke()}
 else if(p.m==='sad'){g.arc(mx,my+44,46,PI*1.2,PI*1.8);g.stroke()}
 else if(p.m==='o'){g.ellipse(mx,my,24,27,0,0,7);g.fill()}
 else if(p.m==='O'){g.ellipse(mx,my+8,34,46,0,0,7);g.fill();g.fillStyle='#d8505a';g.beginPath();g.ellipse(mx,my+34,22,15,0,0,7);g.fill()}
 else if(p.m==='grit'){g.roundRect(mx-46,my-18,92,38,12);g.fill();g.fillStyle='#fff';g.fillRect(mx-39,my-11,78,24);g.fillStyle=K;for(let i=-1;i<2;i++)g.fillRect(mx+i*22-2,my-11,4,24)}
 else{g.moveTo(mx-62,my-24);g.quadraticCurveTo(mx,my-14,mx+62,my-24);g.quadraticCurveTo(mx+48,my+52,mx,my+52);g.quadraticCurveTo(mx-48,my+52,mx-62,my-24);g.fill();g.save();g.clip();g.fillStyle='#fff';g.fillRect(mx-60,my-28,120,24);g.fillStyle='#e0525e';g.beginPath();g.ellipse(mx,my+50,34,24,0,0,7);g.fill();g.restore()}
 c.ft.needsUpdate=true}
// ---------- vêtements ----------
function shirt(o){return tex(256,256,(g,w,h)=>{g.fillStyle=hex(o.top);g.fillRect(0,0,w,h);
 for(let i=0;i<500;i++){g.fillStyle=R1()<.5?'rgba(0,0,0,.035)':'rgba(255,255,255,.04)';g.fillRect(R1()*w,R1()*h,3,3)}
 const s=o.shirt;if(s==='huss'){g.fillStyle='rgba(0,0,30,.22)';g.beginPath();g.moveTo(w*.2,h*.95);g.lineTo(w*.28,h*.68);g.lineTo(w*.72,h*.68);g.lineTo(w*.8,h*.95);g.fill();g.fillStyle='#ffc928';g.font='900 70px Arial Black';g.textAlign='center';g.strokeStyle='#8a5a00';g.lineWidth=7;g.lineJoin='round';g.strokeText('HUSS',w/2,h*.56);g.fillText('HUSS',w/2,h*.56);for(const q of[.42,.58]){g.fillRect(w*q-4,0,8,h*.24);g.beginPath();g.arc(w*q,h*.25,8,0,7);g.fill()}}
 if(s==='plaid'){g.fillStyle='rgba(0,0,0,.2)';for(let i=0;i<w;i+=64){g.fillRect(i,0,22,h);g.fillRect(0,i,w,22)}g.fillStyle='rgba(255,255,255,.2)';for(let i=36;i<w;i+=64){g.fillRect(i,0,6,h);g.fillRect(0,i,w,6)}}
 if(s==='stripe'){g.fillStyle='rgba(255,255,255,.85)';for(let i=20;i<h;i+=62)g.fillRect(0,i,w,26)}
 if(s==='star'){g.fillStyle='#fff';g.font='900 120px Arial';g.textAlign='center';g.fillText('★',w/2,h*.62)}
 if(s==='hoodie'){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(w*.24,h*.62,w*.52,h*.28);g.fillStyle='#fff';for(const q of[.42,.58])g.fillRect(w*q-3,0,7,h*.3)}
 if(s==='apron'){g.fillStyle='#fbf6ea';g.fillRect(w*.16,h*.2,w*.68,h);g.fillRect(w*.24,0,14,h*.24);g.fillRect(w*.7,0,14,h*.24);g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=4;g.strokeRect(w*.32,h*.52,w*.36,h*.24)}
 if(s==='leo'){g.fillStyle='#f0bb55';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){const x=(i*73)%256,y=(i*131)%256;g.fillStyle='#2a160a';g.beginPath();g.ellipse(x,y,12,9,i,0,7);g.fill();g.fillStyle='#b06a22';g.beginPath();g.ellipse(x,y,6,4,i,0,7);g.fill()}}
 if(s==='suit'){g.fillStyle='#fff';g.beginPath();g.moveTo(w*.34,0);g.lineTo(w/2,h*.5);g.lineTo(w*.66,0);g.fill();g.fillStyle='#c8303a';g.beginPath();g.moveTo(w*.46,0);g.lineTo(w*.54,0);g.lineTo(w*.56,h*.36);g.lineTo(w/2,h*.46);g.lineTo(w*.44,h*.36);g.fill()}
 g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,h-10,w,10)})}
// ---------- tête Roblox : cylindre à bords arrondis ----------
const HEADG={};function headG(r,h){const k=r.toFixed(3)+h.toFixed(3);if(HEADG[k])return HEADG[k];const b=r*0.36,pts=[new THREE.Vector2(0,-h/2)];for(let i=0;i<=7;i++){const a=-PI/2+i/7*PI/2;pts.push(new THREE.Vector2(r-b+Math.cos(a)*b,-h/2+b+Math.sin(a)*b))}for(let i=0;i<=7;i++){const a=i/7*PI/2;pts.push(new THREE.Vector2(r-b+Math.cos(a)*b,h/2-b+Math.sin(a)*b))}pts.push(new THREE.Vector2(0,h/2));return HEADG[k]=new THREE.LatheGeometry(pts,36)}
const BG={};const bx=(w,h,d,r)=>{const k=[w,h,d,r].map(v=>v.toFixed(3)).join();return BG[k]||(BG[k]=rbox(w,h,d,r,4))};
const shadowG=new THREE.CircleGeometry(1,24),shadowM=new THREE.MeshBasicMaterial({color:0x0a1030,transparent:true,opacity:0.26,depthWrite:false});
function blob(c,r){const s=new THREE.Mesh(shadowG,shadowM);s.rotation.x=-PI/2;s.position.y=0.012;s.scale.setScalar(r);c.g.add(s);c.shadow=s}
// ---------- habitant ----------
function hum(o){const c={o,g:new THREE.Group(),arm:{},elb:{},leg:{},knee:{},foot:{},hand:{},ph:o.ph||0};S.add(c.g);const u=c.u=0.36*(o.h||1);c.hipY=2.0*u;
 const SK=M(o.skin||0xf2c9a2),TOP=M(0xffffff,'',{map:shirt(o),nocache:1}),SL=M(o.sleeve??o.top),PA=M(o.pant||0x2f3d5c),SH=M(o.shoe||0xf4f4f4),HA=M(o.hair||0x4a2c1a),r=0.09*u;
 for(const a of[-1,1]){const l=new THREE.Group();l.position.set(a*0.5*u,c.hipY,0);c.g.add(l);mesh(bx(0.98*u,1.1*u,0.98*u,r),PA,0,-0.47*u,0,l,0);const k=new THREE.Group();k.position.y=-0.95*u;l.add(k);mesh(bx(0.93*u,0.95*u,0.93*u,r),PA,0,-0.38*u,0,k,0);
  const f=new THREE.Group();f.position.y=-0.82*u;k.add(f);mesh(bx(1.0*u,0.34*u,1.22*u,0.1*u),SH,0,-0.06*u,0.12*u,f,0);c.leg[a]=l;c.knee[a]=k;c.foot[a]=f}
 c.corps=new THREE.Group();c.corps.position.y=c.hipY;c.g.add(c.corps);mesh(bx(1.98*u,0.34*u,0.98*u,r),PA,0,0.12*u,0,c.corps,0);c.chest=new THREE.Group();c.chest.position.y=0.2*u;c.corps.add(c.chest);
 mesh(rbox(2*u,1.85*u,1*u,0.1*u,4),[SL,SL,SL,SL,TOP,SL],0,0.9*u,0,c.chest,0);
 if(o.shirt==='huss'||o.shirt==='hoodie')mesh(bx(1.5*u,0.55*u,0.55*u,0.22*u),SL,0,1.72*u,-0.45*u,c.chest,0);
 for(const a of[-1,1]){const A=new THREE.Group();A.position.set(a*1.5*u,1.45*u,0);c.chest.add(A);mesh(bx(0.97*u,1.2*u,0.97*u,0.1*u),SL,0,-0.24*u,0,A,0);const E=new THREE.Group();E.position.y=-0.75*u;A.add(E);mesh(bx(0.92*u,0.78*u,0.92*u,0.1*u),o.short?SK:SL,0,-0.28*u,0,E,0);
  const h=new THREE.Group();h.position.y=-0.66*u;E.add(h);mesh(bx(0.86*u,0.5*u,0.86*u,0.14*u),SK,0,-0.2*u,0,h,0);c.arm[a]=A;c.elb[a]=E;c.hand[a]=h}
 c.neck=new THREE.Group();c.neck.position.y=1.82*u;c.chest.add(c.neck);const HR=0.63*u,HH=1.22*u,hc=c.headC=0.64*u;c.hd=mesh(headG(HR,HH),SK,0,hc,0,c.neck,0);
 const add=(x,y,z,w,h,d,rx=0,ry=0,rz=0,q=0.13)=>{const b=mesh(bx(w*u,h*u,d*u,q*u),HA,x*u,hc+y*u,z*u,c.neck,0);b.rotation.set(rx,ry,rz)};const st=o.style;
 if(st&&st!=='bald'){add(0,0.6,-0.04,1.38,0.36,1.38,0,0,0,0.2);if(st!=='afro')add(0,0.12,-0.56,1.34,0.95,0.26);
  if(st==='boy'){add(-0.42,0.52,0.56,0.5,0.34,0.26,0.25,0,0.3);add(0.08,0.55,0.6,0.55,0.34,0.26,0.3,0,-0.12);add(0.48,0.5,0.56,0.42,0.32,0.26,0.25,0,-0.4);for(const s of[-1,1])add(s*0.62,0.2,0,0.2,0.6,1.1);add(0.2,0.8,0.1,0.6,0.26,0.6,0.2,0.3,0.4);add(-0.3,0.78,-0.25,0.55,0.26,0.55,-0.3,0.2,-0.4)}
  if(st==='short'){add(0,0.52,0.55,1.3,0.24,0.24,0.12);for(const s of[-1,1])add(s*0.62,0.22,-0.05,0.18,0.5,1.05)}
  if(st==='long'){add(0,0.52,0.55,1.34,0.26,0.24,0.1);add(0,-0.45,-0.58,1.4,1.5,0.32);for(const s of[-1,1])add(s*0.65,-0.15,0.0,0.22,1.35,0.95)}
  if(st==='crete'){for(let i=0;i<6;i++){const a=-0.9+i*0.36;const q=mesh(new THREE.ConeGeometry(0.3*u,1.0*u,6),M([o.hair,o.hair2||0xff4ad0][i%2]),0,hc+(0.62+0.42*Math.cos(a))*u,Math.sin(a)*0.62*u,c.neck,0);q.rotation.x=a;q.scale.x=0.6}for(const s of[-1,1])add(s*0.62,0.22,-0.05,0.18,0.5,1.05)}
  if(st==='bun'){add(0,0.52,0.55,1.34,0.24,0.24,0.1);for(const s of[-1,1])add(s*0.62,0.2,0,0.18,0.6,1.05);mesh(SPH(0.36*u,16,12),HA,0,hc+0.98*u,-0.2*u,c.neck,0)}
  if(st==='afro'){for(let i=0;i<14;i++){const a=i*2.4,q=0.25+(i/14)*0.55;mesh(SPH(0.4*u,12,9),HA,Math.cos(a)*q*u,hc+(0.95-q*0.75)*u,(Math.sin(a)*q-0.18)*u,c.neck,0)}}}
 if(o.beanie){const BL=M(o.beanie),GO=M(0xffc928);const d=mesh(SPH(0.71*u,28,18),BL,0,hc+0.42*u,-0.02*u,c.neck,0);d.scale.set(1,0.86,1);mesh(CYL(0.755*u,0.755*u,0.34*u,32),M(o.cuff||o.beanie),0,hc+0.44*u,0,c.neck,0);mesh(SPH(0.2*u,14,10),GO,0,hc+1.07*u,0,c.neck,0);
  const pt=tex(128,128,g=>{g.fillStyle='#ffc928';g.beginPath();g.roundRect(4,4,120,120,22);g.fill();g.fillStyle='#1c2f9a';g.beginPath();g.roundRect(14,14,100,100,14);g.fill();g.fillStyle='#ffc928';g.font='900 84px Arial Black';g.textAlign='center';g.textBaseline='middle';g.fillText('H',64,70)});mesh(bx(0.42*u,0.42*u,0.08*u,0.03*u),M(0xffc928),0,hc+0.46*u,0.74*u,c.neck,0);const q=mesh(new THREE.PlaneGeometry(0.4*u,0.4*u),M(0xffffff,'',{map:pt,nocache:1}),0,hc+0.46*u,0.785*u,c.neck,0,false)}
 if(o.cap){mesh(CYL(0.68*u,0.71*u,0.42*u,28),M(o.cap),0,hc+0.6*u,0,c.neck,0);mesh(bx(1.0*u,0.08*u,0.7*u,0.03*u),M(o.cap),0,hc+0.44*u,0.72*u,c.neck,0)}
 if(o.toque){mesh(CYL(0.66*u,0.66*u,0.4*u,28),M(0xffffff),0,hc+0.62*u,0,c.neck,0);for(let i=0;i<7;i++)mesh(SPH(0.34*u,14,10),M(0xffffff),Math.cos(i*0.9)*0.42*u,hc+1.0*u,Math.sin(i*0.9)*0.42*u,c.neck,0);mesh(SPH(0.5*u,14,10),M(0xffffff),0,hc+1.05*u,0,c.neck,0)}
 if(o.shades){c.shd=new THREE.Group();c.shd.position.set(0,hc+0.1*u,0.64*u);c.neck.add(c.shd);lunettes(c.shd,u,0,0,0.52,0.34)}
 if(o.boa){const s=mesh(new THREE.TorusGeometry(0.74*u,0.27*u,12,30),M(o.boa),0,1.84*u,0,c.chest,0);s.rotation.x=PI/2;s.scale.y=0.86;for(let i=0;i<16;i++){const a=i/16*PI*2;mesh(SPH(0.2*u,10,8),M(i%2?o.boa:0xffa8d8),Math.cos(a)*0.8*u,(1.84+0.12*(i%3-1))*u,Math.sin(a)*0.7*u,c.chest,0)}}
 if(o.chain)chaine(c.chest,u,(o.boa?1.35:1.5)*u,0.52*u,o.chain===2?0.62:0.52);
 const cv=document.createElement('canvas');cv.width=cv.height=FW;c.fg=cv.getContext('2d');c.ft=new THREE.CanvasTexture(cv);c.ft.colorSpace=THREE.SRGBColorSpace;c.ft.anisotropy=8;const f=new THREE.Mesh(new THREE.CylinderGeometry(HR*1.012,HR*1.012,HH*0.98,36,1,true,-0.95,1.9),B(0xffffff,'',{map:c.ft,tr:true,dw:false}));f.position.y=hc;f.renderOrder=2;c.neck.add(f);
 if(o.cigar){const g=new THREE.Group();g.position.set(0.2*u,hc-0.27*u,0.62*u);g.rotation.set(0.12,0.45,0);c.neck.add(g);const a=mesh(CYL(0.075*u,0.085*u,0.62*u,12),M(0x7a4522),0,0,0.3*u,g,0);a.rotation.x=PI/2;const r=mesh(CYL(0.09*u,0.09*u,0.09*u,12),M(0xffc21a),0,0,0.14*u,g,0);r.rotation.x=PI/2;c.cigar=g}
 if(o.pack){mesh(bx(1.5*u,1.5*u,0.6*u,0.18*u),M(o.pack),0,0.95*u,-0.78*u,c.chest,0);mesh(bx(1.0*u,0.6*u,0.2*u,0.08*u),M(o.pack2||0xffc928),0,0.65*u,-1.12*u,c.chest,0);for(const s of[-1,1])mesh(bx(0.24*u,1.75*u,0.07*u,0.03*u),M(o.pack),s*0.62*u,0.98*u,0.52*u,c.chest,0)}
 if(o.phones){const t=mesh(new THREE.TorusGeometry(0.72*u,0.07*u,8,24,PI),M(0x222230),0,hc+0.1*u,0,c.neck,0);for(const s of[-1,1]){const q=mesh(CYL(0.28*u,0.28*u,0.2*u,16),M(o.phones),s*0.72*u,hc+0.05*u,0,c.neck,0);q.rotation.z=PI/2}}
 blob(c,1.35*u);c.top=5.35*u;return c}
function lunettes(par,u,y,z,w,h){const K=M(0x101014);for(const s of[-1,1])mesh(bx(w*u,h*u,0.1*u,0.04*u),K,s*0.3*u*(w/0.52),y,z,par,0);mesh(bx(0.3*u,0.08*u,0.1*u,0.03*u),K,0,y+0.08*u,z,par,0);for(const s of[-1,1]){const g=mesh(new THREE.PlaneGeometry(0.07*u,h*0.7*u),B(0xffffff,'',{tr:true,op:0.75}),s*0.3*u*(w/0.52)-0.1*u,y,z+0.056*u,par,0,false);g.rotation.z=-0.5}}
function chaine(par,u,y,z,r){const G=M(0xffc21a,'',{e:0x6a4400});for(let i=0;i<11;i++){const a=PI*(0.08+0.84*i/10);mesh(SPH(0.1*u,10,8),G,Math.cos(a)*r*u,y-Math.sin(a)*r*1.25*u,z+0.04*u,par,0)}const p=mesh(CYL(0.24*u,0.24*u,0.1*u,20),G,0,y-r*1.55*u,z+0.07*u,par,0);p.rotation.x=PI/2}
// ---------- lapin ----------
const FURS={};function fur(c){if(FURS[c])return FURS[c];const k=new THREE.Color(c);return FURS[c]=M(0xffffff,'',{nocache:1,map:tex(256,256,(g,w,h)=>{g.fillStyle='#'+k.getHexString();g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const l=R1();g.strokeStyle=l<.5?'rgba(40,20,5,.10)':'rgba(255,240,210,.13)';g.lineWidth=2;const x=R1()*w,y=R1()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+R1()*4-2,y+7+R1()*5);g.stroke()}},2,2)})}
function lapin(o){const c={o,lapin:1,g:new THREE.Group(),arm:{},elb:{},leg:{},knee:{},foot:{},hand:{},ear:{},earT:{},lid:{},pup:{},ph:o.ph||0};S.add(c.g);const u=c.u=0.36*(o.h||1);c.hipY=1.75*u;const F=fur(o.fur||0x9a6b3f),W=fur(0xf6ead4),PK=M(0xf09a9a),K=M(0x17100c),DK=fur(o.dark||0x5a3a20);
 for(const a of[-1,1]){const l=new THREE.Group();l.position.set(a*0.62*u,c.hipY,0);c.g.add(l);mesh(SPH(0.66*u,20,14),F,0,-0.2*u,0,l,0).scale.set(0.95,1.15,1.05);const k=new THREE.Group();k.position.y=-0.82*u;l.add(k);mesh(CAP(0.4*u,0.4*u,6,16),F,0,-0.28*u,0,k,0);
  const f=new THREE.Group();f.position.y=-0.72*u;k.add(f);const q=mesh(SPH(0.5*u,20,12),W,0,-0.02*u,0.38*u,f,0);q.scale.set(0.95,0.42,1.75);for(const s of[-1,0,1])mesh(SPH(0.16*u,10,8),W,s*0.27*u,0.0,1.08*u,f,0);c.leg[a]=l;c.knee[a]=k;c.foot[a]=f}
 c.corps=new THREE.Group();c.corps.position.y=c.hipY;c.g.add(c.corps);c.chest=new THREE.Group();c.chest.position.y=0.25*u;c.corps.add(c.chest);
 mesh(SPH(1.12*u,28,20),F,0,0.02*u,0,c.corps,0).scale.set(1,0.8,0.86);mesh(SPH(1.08*u,28,20),F,0,0.95*u,0,c.chest,0).scale.set(1.0,1.12,0.8);const be=mesh(SPH(0.82*u,24,18),W,0,0.62*u,0.36*u,c.chest,0);be.scale.set(0.95,1.35,0.75);mesh(SPH(0.36*u,16,12),W,0,0.1*u,-1.0*u,c.corps,0);
 for(const a of[-1,1]){const A=new THREE.Group();A.position.set(a*1.02*u,1.55*u,0);c.chest.add(A);mesh(CAP(0.34*u,0.62*u,6,16),F,a*0.05*u,-0.38*u,0,A,0);const E=new THREE.Group();E.position.set(a*0.05*u,-0.82*u,0);A.add(E);mesh(CAP(0.31*u,0.55*u,6,16),F,0,-0.32*u,0,E,0);const h=new THREE.Group();h.position.y=-0.75*u;E.add(h);mesh(SPH(0.4*u,18,14),W,0,-0.12*u,0,h,0);mesh(SPH(0.17*u,10,8),W,-a*0.1*u,-0.05*u,0.32*u,h,0);c.arm[a]=A;c.elb[a]=E;c.hand[a]=h}
 c.neck=new THREE.Group();c.neck.position.y=2.0*u;c.chest.add(c.neck);const hc=c.headC=0.62*u;c.hd=mesh(rbox(1.75*u,1.45*u,1.5*u,0.62*u,8),F,0,hc,0,c.neck,0);
 for(const s of[-1,1]){mesh(SPH(0.42*u,18,14),W,s*0.27*u,hc-0.3*u,0.72*u,c.neck,0).scale.set(1,0.8,0.75);const ey=mesh(SPH(0.31*u,18,14),B(0xffffff),s*0.4*u,hc+0.2*u,0.72*u,c.neck,0);ey.scale.set(0.98,1.12,0.62);const pu=mesh(SPH(0.14*u,14,10),B(0x17100c),s*0.36*u,hc+0.13*u,0.885*u,c.neck,0,false);pu.scale.set(1,1.25,0.4);c.pup[s]=pu;
  const li=mesh(new THREE.SphereGeometry(0.34*u,24,12,0,PI*2,0,PI/2),F,s*0.4*u,hc+0.2*u,0.715*u,c.neck,0);li.scale.set(1.02,1.12,0.68);c.lid[s]=li;const br=mesh(bx(0.62*u,0.17*u,0.2*u,0.07*u),DK,s*0.42*u,hc+0.57*u,0.84*u,c.neck,0);br.rotation.z=s*0.22;c['br'+s]=br;
  for(let i=0;i<3;i++){const w=mesh(CYL(0.014*u,0.014*u,0.85*u,5),M(0xffffff),s*0.85*u,hc-(0.18+0.13*i)*u,0.86*u,c.neck,0,false);w.rotation.z=PI/2+s*(0.22-0.2*i)}
  const e=new THREE.Group();e.position.set(s*0.42*u,hc+0.62*u,-0.1*u);c.neck.add(e);const mk=(par,len,rr,tip)=>{const m=mesh(CAP(rr*u,len*u,8,16),tip?DK:F,0,len*0.5*u,0,par,0);m.scale.z=0.42;const n=mesh(CAP(rr*0.6*u,len*0.9*u,6,12),PK,0,len*0.48*u,0.075*u,par,0);n.scale.z=0.42};mk(e,1.05,0.3,0);const t=new THREE.Group();t.position.y=1.05*u;e.add(t);const m1=mesh(CAP(0.29*u,0.75*u,8,16),F,0,0.42*u,0,t,0);m1.scale.z=0.42;const n1=mesh(CAP(0.18*u,0.7*u,6,12),PK,0,0.38*u,0.07*u,t,0);n1.scale.z=0.42;const tp=mesh(SPH(0.25*u,14,10),DK,0,0.92*u,0,t,0);tp.scale.set(0.95,1,0.42);c.ear[s]=e;c.earT[s]=t}
 mesh(SPH(0.17*u,14,10),PK,0,hc-0.08*u,1.02*u,c.neck,0).scale.set(1.2,0.8,0.8);c.jaw=mesh(rbox(0.52*u,0.3*u,0.25*u,0.1*u,4),M(0x5a1a1e),0,hc-0.62*u,0.72*u,c.neck,0);for(const s of[-1,1])mesh(bx(0.17*u,0.3*u,0.1*u,0.03*u),B(0xfffdf4),s*0.095*u,hc-0.58*u,0.95*u,c.neck,0);
 if(o.shades)lunettes(c.neck,u,hc+0.22*u,0.98*u,0.7,0.42);if(o.chain)chaine(c.chest,u,1.75*u,0.86*u,0.6);
 if(o.scarf){const s=mesh(new THREE.TorusGeometry(0.72*u,0.2*u,10,28),M(o.scarf),0,1.86*u,0.02*u,c.chest,0);s.rotation.x=PI/2;s.scale.y=0.85}
 blob(c,1.5*u);c.top=(1.75+0.25+2.0+0.62+0.7)*u+2.0*u;return c}
// ---------- poses ----------
function reset(c){c.g.position.y=c.y0||0;c.corps.position.set(0,c.hipY,0);c.corps.rotation.set(0,0,0);c.chest.rotation.set(0,0,0);c.neck.rotation.set(0,0,0);for(const a of[-1,1]){for(const k of['arm','elb','leg','knee','foot','hand'])c[k][a].rotation.set(0,0,0);c.leg[a].position.y=c.hipY;c.leg[a].position.x=a*(c.lapin?0.62:0.5)*c.u;c.leg[a].position.z=0;if(c.ear){c.ear[a].rotation.set(-0.08,0,-a*0.14);c.earT[a].rotation.set(0.05,0,0)}}}
// plie les genoux de d (mètres) sans décoller ni enfoncer les pieds
function crouch(c,d,sx=0){const l=c.lapin?0.78*c.u:0.9*c.u;d=cl(d,0,l*0.9);const th=Math.acos(cl(1-d/(2*l),-1,1));c.corps.position.y=c.hipY-d;c.corps.position.x=sx;const ro=Math.atan2(sx,c.hipY);for(const a of[-1,1]){c.leg[a].position.y=c.hipY-d;c.leg[a].position.x=a*(c.lapin?0.62:0.5)*c.u+sx;c.leg[a].rotation.set(-th,0,ro);c.knee[a].rotation.x=2*th;c.foot[a].rotation.set(-th,0,-ro)}}
// écarte les pieds : jambes ouvertes de w radians
function stance(c,w){for(const a of[-1,1]){c.leg[a].rotation.z+=a*w;c.foot[a].rotation.z-=a*w}}
function idle(c,T,k=1){reset(c);const t=T+c.ph*2.7,b=Math.sin(t*2.1);crouch(c,0.02*c.u*(1+b)*k,0.05*c.u*Math.sin(t*0.8)*k);c.chest.rotation.x=b*0.015;c.neck.rotation.set(Math.sin(t*0.9)*0.03,Math.sin(t*0.6)*0.12*k,Math.sin(t*1.1)*0.03);for(const a of[-1,1]){c.arm[a].rotation.set(Math.sin(t*2.1+a)*0.03,0,a*(c.lapin?0.22:0.06));c.elb[a].rotation.x=-0.15}}
function walk(c,T,v,amp=0.55){reset(c);const w=T*v*PI/(c.u*2.1)+c.ph;for(const a of[-1,1]){const s=Math.sin(w+(a>0?0:PI));c.leg[a].rotation.x=-s*amp;c.knee[a].rotation.x=Math.max(0,Math.cos(w+(a>0?0:PI)))*amp*1.5;c.foot[a].rotation.x=-c.leg[a].rotation.x*0.6-c.knee[a].rotation.x*0.5;c.arm[a].rotation.x=s*amp*0.9;c.elb[a].rotation.x=-0.25;c.arm[a].rotation.z=a*0.06}c.g.position.y=(c.y0||0)-0.06*c.u*Math.abs(Math.sin(w));c.chest.rotation.y=Math.sin(w)*0.1}
function face(c,T,k,lx=0){if(c.lapin){const bl=((T+c.ph*1.3)%2.9)<0.11;const o={cool:-0.30,fier:-0.22,rit:-0.75,wow:-1.2,content:-0.8}[k]??-0.6;for(const s of[-1,1]){c.lid[s].rotation.x=bl?1.2:o;c.pup[s].position.x=(s*0.36+lx*0.09)*c.u;c.pup[s].visible=!bl;c['br'+s].rotation.z=s*({cool:0.22,fier:0.34,rit:-0.2,wow:-0.3,content:-0.1}[k]??0.15)}c.jaw.scale.y=c.jawK??0.4;return}
 drawFace(c,k,((T+c.ph*1.7)%3.3)<0.11,cl(lx,-1,1))}
// assis par terre, jambes devant ; k = 1 genoux repliés
function sitG(c,k=0){const u=c.u,hy=lerp(0.52,0.56,k)*u;reset(c);c.corps.position.y=hy;for(const a of[-1,1]){c.leg[a].position.y=hy;c.leg[a].rotation.set(lerp(-1.5,-2.3,k),0,a*0.06);c.knee[a].rotation.x=lerp(0.02,1.95,k);c.foot[a].rotation.x=lerp(0,0.35,k)}}
// assis sur un siège de hauteur y
function sitS(c,y,k=1){const u=c.u;reset(c);c.corps.position.y=y;for(const a of[-1,1]){c.leg[a].position.y=y;c.leg[a].rotation.set(-1.48,0,a*0.05);c.knee[a].rotation.x=1.42*k;c.foot[a].rotation.x=0.06}}
const put=(c,x,z,ry=0,y=0)=>{c.g.visible=true;c.y0=y;c.g.position.set(x,y,z);c.g.rotation.set(0,ry,0)};
export {hum,lapin,reset,crouch,stance,idle,walk,face,put,bx,sitG,sitS};
