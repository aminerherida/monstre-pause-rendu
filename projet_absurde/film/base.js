// MONSIEUR PAUSE — base : rendu, matériaux (avec effet « temps figé »), textures dessinées, personnages à visage dessiné
import * as THREE from 'three';
const q=new URLSearchParams(location.search),L=+q.get('l')||576,H=+q.get('h')||1024;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(L,H);R.setPixelRatio(1);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
document.body.appendChild(R.domElement);
const S=new THREE.Scene();const cam=new THREE.PerspectiveCamera(38,L/H,0.03,400);
const PI=Math.PI,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,ease=u=>u*u*(3-2*u);
const sm=(a,b,u)=>{u=cl((u-a)/(b-a),0,1);return u*u*(3-2*u)};
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(12345);
// ---------- temps figé : désaturation gris-bleu de tout ce qui n'est pas « libre » ----------
const FZ={uF:{value:0},uC:{value:new THREE.Vector3()},uR:{value:-10}};const REG=[];
function patch(m,own){m.userData.own=own||'';m.userData.uFree={value:0};REG.push(m);
 m.onBeforeCompile=sh=>{sh.uniforms.uF=FZ.uF;sh.uniforms.uC=FZ.uC;sh.uniforms.uR=FZ.uR;sh.uniforms.uFree=m.userData.uFree;
  sh.vertexShader='varying vec3 vFzW;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvFzW=(modelMatrix*vec4(transformed,1.0)).xyz;');
  sh.fragmentShader='uniform float uF,uFree,uR;uniform vec3 uC;varying vec3 vFzW;\n'+sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n{float f=uF*(1.0-uFree)*smoothstep(uR-0.8,uR+0.8,distance(vFzW,uC));float l=dot(gl_FragColor.rgb,vec3(0.3,0.59,0.11));vec3 g=vec3(l*0.78+0.04,l*0.86+0.07,l*0.98+0.13);gl_FragColor.rgb=mix(gl_FragColor.rgb,g,f);}')};
 m.customProgramCacheKey=()=>'fz'+m.type+(m.map?'m':'')+(m.transparent?'t':'');return m}
function freeze(a,free=[],center=null,radius=-10){FZ.uF.value=a;FZ.uR.value=radius;if(center)FZ.uC.value.copy(center);for(const m of REG)m.userData.uFree.value=free.includes(m.userData.own)?1:0}
const MC={};
function M(c,own='',o={}){const k=c+'|'+own+'|'+(o.map?o.map.uuid:'')+(o.e||'');if(!o.nocache&&MC[k])return MC[k];
 const m=patch(new THREE.MeshLambertMaterial({color:c,map:o.map||null,emissive:o.e?new THREE.Color(o.e):new THREE.Color(0),emissiveIntensity:o.ei||1,side:o.side||THREE.FrontSide,transparent:!!o.tr,opacity:o.op??1}),own);if(!o.nocache)MC[k]=m;return m}
function B(c,own='',o={}){return patch(new THREE.MeshBasicMaterial({color:c,map:o.map||null,transparent:!!o.tr,opacity:o.op??1,depthWrite:o.dw??true,side:o.side||THREE.FrontSide,blending:o.add?THREE.AdditiveBlending:THREE.NormalBlending}),own)}
// ---------- contours noirs (coque inversée) ----------
const INK=0x15100c,OUTS={};
function outMat(k){if(OUTS[k])return OUTS[k];const m=new THREE.MeshBasicMaterial({color:INK,side:THREE.BackSide});m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*'+(k/10000).toFixed(5)+';')};m.customProgramCacheKey=()=>'o'+k;return OUTS[k]=m}
function ink(o,th){if(!window.INKON)return o;const s=o.scale;const a=(Math.abs(s.x)+Math.abs(s.y)+Math.abs(s.z))/3;const h=new THREE.Mesh(o.geometry,outMat(Math.max(1,Math.round(th/a*10000))));h.userData.hull=1;o.add(h);return o}
function mesh(g,m,x=0,y=0,z=0,par=S,th=0.012,sh=true){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=sh;o.receiveShadow=true;par.add(o);if(th)ink(o,th);return o}
const SPH=(r,w=36,h=24)=>new THREE.SphereGeometry(r,w,h),CAP=(r,len,s=8,h=20)=>new THREE.CapsuleGeometry(r,len,s,h),CYL=(a,b,h,s=24)=>new THREE.CylinderGeometry(a,b,h,s);
function rbox(w,h,d,r,seg=6){r=Math.min(r,w/2-1e-4,h/2-1e-4,d/2-1e-4);const g=new THREE.BoxGeometry(w,h,d,seg,seg,seg),p=g.attributes.position,n=g.attributes.normal;const hx=w/2-r,hy=h/2-r,hz=d/2-r;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const ix=cl(x,-hx,hx),iy=cl(y,-hy,hy),iz=cl(z,-hz,hz);let dx=x-ix,dy=y-iy,dz=z-iz;const l=Math.hypot(dx,dy,dz);
  if(l>1e-6){dx/=l;dy/=l;dz/=l;p.setXYZ(i,ix+dx*r,iy+dy*r,iz+dz*r);n.setXYZ(i,dx,dy,dz)}}return g}
function box(par,w,h,d,c,x,y,z,o={}){const r=o.r??Math.min(w,h,d)*0.12;return mesh(rbox(w,h,d,r,o.seg||4),o.m||M(c,o.own||'',o),x,y,z,par,o.th??0.01,o.sh??true)}
function plane(par,w,h,m,x,y,z,rx=0,ry=0){const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.receiveShadow=true;par.add(o);return o}
// ---------- textures dessinées ----------
function tex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t}
const hsl=(h,s,l)=>`hsl(${h},${s}%,${l}%)`;
const TX={
 wood:(rx,ry,hue=28,l=38)=>tex(512,512,(g,w,h)=>{const n=8;for(let i=0;i<n;i++){g.fillStyle=hsl(hue+rnd()*6-3,38+rnd()*10,l+rnd()*8-4);g.fillRect(0,i*h/n,w,h/n);
  const off=rnd()*w;g.fillStyle='rgba(30,15,8,.55)';g.fillRect(0,i*h/n,w,3);g.fillRect(off,i*h/n,3,h/n);for(let k=0;k<6;k++){g.strokeStyle='rgba(40,20,10,.12)';g.lineWidth=2;g.beginPath();const y=i*h/n+rnd()*h/n;g.moveTo(0,y);g.bezierCurveTo(w*.3,y+6,w*.6,y-6,w,y);g.stroke()}}},rx,ry),
 brick:(rx,ry,hue=12,l=40)=>tex(512,512,(g,w,h)=>{g.fillStyle='#8f8478';g.fillRect(0,0,w,h);const bh=h/12,bw=w/5;for(let r=0;r<12;r++)for(let c=-1;c<6;c++){const x=c*bw+(r%2)*bw/2;g.fillStyle=hsl(hue+rnd()*8-4,30+rnd()*12,l+rnd()*10-5);g.fillRect(x+3,r*bh+3,bw-6,bh-6);g.fillStyle='rgba(0,0,0,.08)';g.fillRect(x+3,r*bh+bh-8,bw-6,5)}},rx,ry),
 plaster:(c1,rx=1,ry=1)=>tex(256,256,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=`rgba(${rnd()<.5?0:255},${rnd()<.5?0:255},${rnd()<.5?0:255},0.025)`;g.fillRect(rnd()*w,rnd()*h,3+rnd()*8,3+rnd()*8)}},rx,ry),
 paper:(c1,c2,rx,ry)=>tex(256,256,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.fillStyle=c2;for(let i=0;i<4;i++)g.fillRect(i*64+26,0,12,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.beginPath();g.arc(x*64+6,y*64+32,5,0,7);g.fill()}},rx,ry),
 road:(rx,ry)=>tex(512,512,(g,w,h)=>{g.fillStyle='#4c4d52';g.fillRect(0,0,w,h);for(let i=0;i<2500;i++){const v=60+rnd()*40;g.fillStyle=`rgba(${v},${v},${v+6},.35)`;g.fillRect(rnd()*w,rnd()*h,2,2)}g.strokeStyle='rgba(30,30,34,.5)';g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();let x=rnd()*w,y=rnd()*h;g.moveTo(x,y);for(let k=0;k<5;k++){x+=rnd()*60-30;y+=rnd()*60-30;g.lineTo(x,y)}g.stroke()}},rx,ry),
 pave:(rx,ry)=>tex(256,256,(g,w,h)=>{g.fillStyle='#8d877e';g.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const v=150+rnd()*25;g.fillStyle=`rgb(${v},${v-6},${v-14})`;g.fillRect(x*64+3,y*64+3,58,58)}},rx,ry),
 tiles:(c1,c2,rx,ry)=>tex(256,256,(g,w,h)=>{for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=(x+y)%2?c1:c2;g.fillRect(x*32,y*32,32,32)}},rx,ry),
 sign:(txt,bg,fg,w=512,h=128,font='900 76px Arial Black')=>tex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+4)}),
 sky:(top,mid,bot)=>tex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,top);gr.addColorStop(.55,mid);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,w,h)}),
 clock:(cr=0,glow=false)=>tex(256,256,(g,w,h)=>{g.fillStyle=glow?'#ffd84a':'#efe6cf';g.beginPath();g.arc(128,128,124,0,7);g.fill();g.strokeStyle='#2a1d12';g.lineWidth=10;g.stroke();g.fillStyle='#2a1d12';g.font='bold 30px Georgia';g.textAlign='center';g.textBaseline='middle';
  for(let i=1;i<=12;i++){const a=i/12*PI*2;g.fillText(String(i),128+Math.sin(a)*96,128-Math.cos(a)*96)}
  for(let i=0;i<cr;i++){g.strokeStyle='#2a1d12';g.lineWidth=4;g.beginPath();let x=128+rnd()*60-30,y=128+rnd()*60-30;g.moveTo(x,y);for(let k=0;k<4;k++){x+=rnd()*70-35;y+=rnd()*70-35;g.lineTo(x,y)}g.stroke()}})};
const GLOW=tex(128,128,(g)=>{const gg=g.createRadialGradient(64,64,2,64,64,64);gg.addColorStop(0,'rgba(255,200,110,.9)');gg.addColorStop(.35,'rgba(255,180,90,.35)');gg.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=gg;g.fillRect(0,0,128,128)});
function glow(par,x,y,z,s,col=0xffffff,op=.8){const m=new THREE.SpriteMaterial({map:GLOW,color:col,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending});const sp=new THREE.Sprite(m);sp.position.set(x,y,z);sp.scale.set(s,s,1);par.add(sp);return sp}
// ---------- visage dessiné ----------
const FW=1024,FH=800;
function newFace(){const c=document.createElement('canvas');c.width=FW;c.height=FH;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return{c,g:c.getContext('2d'),t}}
const EMO={
 neutre:{eye:1,lid:0,brow:0,bang:0,mouth:'smile',mw:52,curve:.25,open:0,blush:.6},
 content:{eye:1,lid:0,brow:.15,bang:0,mouth:'smile',mw:70,curve:.9,open:0,blush:.85},
 rit:{eye:.35,lid:0,brow:.3,bang:0,mouth:'open',mw:90,curve:1,open:.7,blush:1,happyEye:1},
 crie:{eye:1.05,lid:0,brow:-.2,bang:.8,mouth:'open',mw:80,curve:-.1,open:1,blush:.7},
 colere:{eye:.9,lid:.25,brow:-.4,bang:1,mouth:'flat',mw:60,curve:-.6,open:0,blush:.5},
 surpris:{eye:1.15,lid:0,brow:.9,bang:-.2,mouth:'o',mw:34,curve:0,open:.7,blush:.6},
 peur:{eye:1.15,lid:0,brow:.7,bang:-.9,mouth:'wave',mw:62,curve:-.4,open:.2,blush:.3,small:1},
 effort:{eye:.25,lid:0,brow:-.3,bang:.9,mouth:'teeth',mw:84,curve:-.2,open:.5,blush:1.3,squint:1},
 blase:{eye:.85,lid:.5,brow:0,bang:0,mouth:'flat',mw:44,curve:-.15,open:0,blush:.4,lx:.6,ly:-.9},
 malin:{eye:1,lid:.3,brow:.2,bang:.3,mouth:'smirk',mw:70,curve:.8,open:0,blush:.8},
 triste:{eye:1,lid:.12,brow:.3,bang:-1,mouth:'flat',mw:46,curve:-.6,open:0,blush:.7,wet:.6},
 doux:{eye:.95,lid:.15,brow:.2,bang:-.7,mouth:'smile',mw:50,curve:.45,open:0,blush:1,wet:1},
 dort:{eye:.04,lid:0,brow:0,bang:0,mouth:'smile',mw:40,curve:.3,open:0,blush:.7}};
function drawFace(F,p,o){const g=F.g;g.clearRect(0,0,FW,FH);g.lineCap='round';g.lineJoin='round';const cx=512,ey=380,ex=158,LINE='#16100b';
 const er=p.small?0.82:1;
 // joues
 for(const s of[-1,1]){const x=cx+s*262,y=ey+150;g.fillStyle=`rgba(240,120,125,${0.55*cl(p.blush,0,1.5)})`;g.beginPath();g.ellipse(x,y,64,40,0,0,7);g.fill()}
 // yeux
 for(const s of[-1,1]){const x=cx+s*ex,rx=104*er,ry=118*er*(p.es||1);const open=cl(p.eye,0,1.2);
  if(p.happyEye){g.strokeStyle=LINE;g.lineWidth=24;g.beginPath();g.arc(x,ey+30,70,PI*1.15,PI*1.85);g.stroke();continue}
  if(open<0.12){g.strokeStyle=LINE;g.lineWidth=22;g.beginPath();g.moveTo(x-rx*0.8,ey+10);g.quadraticCurveTo(x,ey+40,x+rx*0.8,ey+10);g.stroke();continue}
  if(p.squint){g.strokeStyle=LINE;g.lineWidth=26;g.beginPath();g.moveTo(x-s*70,ey-40);g.lineTo(x+s*60,ey);g.lineTo(x-s*70,ey+40);g.stroke();continue}
  const ryo=ry*open;g.save();g.beginPath();g.ellipse(x,ey,rx,ryo,0,0,7);g.fillStyle='#fffdf7';g.fill();g.clip();
  const lx=x+(p.lx||0)*40,ly=ey+(p.ly||0)*42;g.fillStyle='#17110c';g.beginPath();g.ellipse(lx,ly,54*er,60*er,0,0,7);g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(lx-18,ly-22,17,0,7);g.fill();g.beginPath();g.arc(lx+16,ly+18,7,0,7);g.fill();
  if(p.wet>0){const gw=g.createLinearGradient(0,ey+ryo*0.2,0,ey+ryo);gw.addColorStop(0,'rgba(170,215,255,0)');gw.addColorStop(1,`rgba(190,228,255,${0.85*p.wet})`);g.fillStyle=gw;g.fillRect(x-rx,ey,rx*2,ryo);g.strokeStyle=`rgba(255,255,255,${0.9*p.wet})`;g.lineWidth=6;g.beginPath();g.ellipse(x,ey,rx-14,ryo-12,0,0.2*PI,0.8*PI);g.stroke()}
  if(p.lid>0){g.fillStyle=o.skinHex;const t1=ey-ryo+ryo*2*p.lid;g.fillRect(x-rx-10,ey-ryo-10,rx*2+20,t1-(ey-ryo-10));g.strokeStyle=LINE;g.lineWidth=16;g.beginPath();g.moveTo(x-rx,t1);g.lineTo(x+rx,t1);g.stroke()}
  g.restore();g.strokeStyle=LINE;g.lineWidth=20;g.beginPath();g.ellipse(x,ey,rx,ryo,0,0,7);g.stroke()}
 // lunettes
 if(o.glasses){g.strokeStyle='#2a1d14';g.lineWidth=16;for(const s of[-1,1]){g.beginPath();g.arc(cx+s*ex,ey,138,0,7);g.stroke()}g.beginPath();g.moveTo(cx-24,ey-10);g.quadraticCurveTo(cx,ey-30,cx+24,ey-10);g.stroke()}
 // sourcils
 g.strokeStyle=o.browHex||'#3b2618';g.lineWidth=26;for(const s of[-1,1]){const x=cx+s*ex,by=ey-150-(p.brow||0)*40;const b=(p.bang||0)*34;g.beginPath();g.moveTo(x-s*70,by+b);g.quadraticCurveTo(x,by-16,x+s*72,by-b*0.5);g.stroke()}
 // nez
 g.strokeStyle='rgba(150,95,75,.6)';g.lineWidth=10;g.beginPath();g.moveTo(cx-16,ey+112);g.quadraticCurveTo(cx,ey+126,cx+16,ey+112);g.stroke();
 // moustache (vraie ou dessinée au feutre)
 const my=ey+230,w=p.mw||50;
 if(o.must){g.fillStyle=o.must;for(const s of[-1,1]){g.beginPath();g.ellipse(cx+s*60,my-34,74,30,s*0.2,0,7);g.fill()}}
 // bouche
 g.strokeStyle=LINE;g.lineWidth=16;const op=cl(p.open||0,0,1.2);
 if(p.mouth==='open'||p.mouth==='teeth'){const oh=34+80*op;g.fillStyle='#6e2a2c';g.beginPath();g.moveTo(cx-w,my-6);g.quadraticCurveTo(cx,my-6-p.curve*26,cx+w,my-6);g.quadraticCurveTo(cx,my+oh,cx-w,my-6);g.closePath();g.fill();
  if(p.mouth==='teeth'){g.fillStyle='#fff';g.fillRect(cx-w*0.8,my-4,w*1.6,18)}else{g.fillStyle='#d9666a';g.beginPath();g.ellipse(cx,my+oh*0.55,w*0.45,oh*0.22,0,0,7);g.fill()}g.stroke()}
 else if(p.mouth==='o'){g.fillStyle='#6e2a2c';g.beginPath();g.ellipse(cx,my+10,w*0.8,28+40*op,0,0,7);g.fill();g.stroke()}
 else if(p.mouth==='wave'){g.beginPath();for(let i=0;i<=16;i++){const u=i/16*2-1;const x=cx+u*w,y=my+Math.sin(u*PI*2.5)*9;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
 else if(p.mouth==='smirk'){g.beginPath();g.moveTo(cx-w*0.8,my);g.quadraticCurveTo(cx+w*0.2,my+18,cx+w,my-26);g.stroke()}
 else{g.beginPath();g.moveTo(cx-w,my-(p.mouth==='flat'?0:p.curve*10));g.quadraticCurveTo(cx,my+p.curve*44,cx+w,my-(p.mouth==='flat'?0:p.curve*10));g.stroke()}
 // moustache dessinée au feutre (gag)
 if(p.felt){g.strokeStyle='#0d0d10';g.lineWidth=14;for(const s of[-1,1]){g.beginPath();g.moveTo(cx,my-40);g.bezierCurveTo(cx+s*60,my-80,cx+s*120,my-20,cx+s*150,my-70);g.bezierCurveTo(cx+s*170,my-100,cx+s*130,my-110,cx+s*120,my-80);g.stroke()}}
 // larmes
 if(p.tear>0)for(const s of[-1,1]){const x0=cx+s*(ex+30),y0=ey+100,len=p.tear*220;g.fillStyle='rgba(185,225,255,.95)';g.strokeStyle='rgba(60,110,170,.9)';g.lineWidth=6;g.beginPath();g.moveTo(x0-14,y0);g.lineTo(x0-9,y0+len-16);g.quadraticCurveTo(x0,y0+len+34,x0+9,y0+len-16);g.lineTo(x0+14,y0);g.closePath();g.fill();g.stroke()}
 // rougeur d'effort
 if(p.red>0){g.fillStyle=`rgba(230,70,60,${0.35*p.red})`;g.fillRect(0,0,FW,FH)}
 F.t.needsUpdate=true}
// ---------- personnage ----------
// o: {own, kid, h, skin, hair, style, top, top2, pant, shoe, glasses, must, apron, bald}
function perso(o){const g=new THREE.Group();S.add(g);const c={g,o,arm:{},leg:{},hand:{}};const own=o.own||'';
 const kid=o.kid!==false,h=o.h||1;const skin=o.skin||0xf6e4d3;o.skinHex='#'+new THREE.Color(skin).getHexString();
 const SK=M(skin,own),TOP=M(o.top,own),PAN=M(o.pant||0x2f3748,own),SHO=M(o.shoe||0x3a2a22,own),HA=M(o.hair||0x5a3a25,own);
 const legL=(kid?0.3:0.6)*h,torH=(kid?0.34:0.56)*h,torW=(kid?0.36:0.5)*h,Rh=(kid?0.235:0.215)*(o.hs||1)*(kid?h:Math.sqrt(h));c.R=Rh;c.legL=legL;c.torH=torH;
 for(const a of[-1,1]){const l=new THREE.Group();l.position.set(a*torW*0.24,legL,0);g.add(l);mesh(CAP(torW*0.13,legL*0.7),PAN,0,-legL*0.5,0,l,0.009);const sh=mesh(rbox(torW*0.32,0.07*h,torW*0.5,0.03),SHO,0,-legL+0.035*h,torW*0.09,l,0.009);c.leg[a]=l}
 c.corps=new THREE.Group();c.corps.position.y=legL;g.add(c.corps);
 const body=mesh(rbox(torW,torH,torW*0.66,torW*0.28,6),TOP,0,torH*0.5,0,c.corps,0.012);c.body=body;
 if(o.apron)mesh(rbox(torW*0.8,torH*0.85,0.02,0.02),M(o.apron,own),0,torH*0.42,torW*0.34,c.corps,0.006);
 // boutons + col/écharpe
 if(o.buttons!==false)for(let i=0;i<3;i++)mesh(SPH(0.016*h,12,8),M(0x2a1d14,own),0,torH*(0.28+i*0.22),torW*0.335,c.corps,0);
 if(o.top2){const sc=mesh(new THREE.TorusGeometry(torW*0.27,torW*0.09,12,28),M(o.top2,own),0,torH*0.98,0,c.corps,0.008);sc.rotation.x=PI/2}
 for(const a of[-1,1]){const A=new THREE.Group();A.position.set(a*torW*0.52,torH*0.86,0);c.corps.add(A);mesh(CAP(torW*0.12,torH*0.62),TOP,0,-torH*0.38,0,A,0.009);const hd=mesh(SPH(torW*0.14,18,12),SK,0,-torH*0.8,0,A,0.009);c.hand[a]=hd;A.rotation.z=a*0.12;c.arm[a]=A}
 c.neck=new THREE.Group();c.neck.position.set(0,torH*1.0,0);c.corps.add(c.neck);
 const hd=mesh(SPH(Rh,48,36),SK,0,Rh*0.92,0,c.neck,0.016);hd.scale.set(1,0.97,0.95);c.hd=hd;
 for(const a of[-1,1])mesh(SPH(Rh*0.16,14,10),SK,a*Rh*0.97,Rh*0.86,-Rh*0.05,c.neck,0.009);
 // cheveux
 const hy=Rh*0.92;
 if(o.style!=='bald'){const cap=mesh(new THREE.SphereGeometry(Rh*1.05,40,24,0,PI*2,0,PI*(o.style==='long'||o.style==='bun'?0.5:0.42)),HA,0,hy,-Rh*0.04,c.neck,0.014);cap.rotation.x=-0.28;
  if(o.style==='boy'||!o.style){[[-.62,.86,.22],[-.3,1.0,.25],[0.05,1.02,.27],[.38,.98,.24],[.66,.84,.2],[-.15,.92,.22],[.2,.9,.22]].forEach(([x,y,r])=>{const b=mesh(SPH(Rh*r,16,12),HA,x*Rh,hy+y*Rh*0.62,Rh*(0.58-Math.abs(x)*0.3),c.neck,0.01);b.scale.set(1.15,0.8,0.8)})}
  if(o.style==='short'){[[-.5,.92,.2],[-.1,1.02,.22],[.3,.98,.21],[.62,.86,.18]].forEach(([x,y,r])=>{const b=mesh(SPH(Rh*r,16,12),HA,x*Rh,hy+y*Rh*0.6,Rh*(0.52-Math.abs(x)*0.25),c.neck,0.01);b.scale.set(1.2,0.6,0.7)})}
  if(o.style==='pig'){[[-.5,.9,.24],[0,1.0,.26],[.5,.9,.24]].forEach(([x,y,r])=>{const b=mesh(SPH(Rh*r,16,12),HA,x*Rh,hy+y*Rh*0.6,Rh*0.55,c.neck,0.01);b.scale.set(1.2,0.6,0.6)});for(const a of[-1,1]){const pt=mesh(SPH(Rh*0.3,18,14),HA,a*Rh*1.12,hy+Rh*0.15,-Rh*0.1,c.neck,0.012);pt.scale.set(0.8,1.3,0.8);mesh(SPH(Rh*0.08,10,8),M(0xd9506e,own),a*Rh*1.0,hy+Rh*0.5,-Rh*0.05,c.neck,0.006)}}
  if(o.style==='bun'){const b=mesh(SPH(Rh*0.36,20,14),HA,0,hy+Rh*1.08,-Rh*0.3,c.neck,0.012);}
  if(o.style==='long'){const b=mesh(rbox(Rh*2.0,Rh*1.5,Rh*0.6,Rh*0.28),HA,0,hy-Rh*0.25,-Rh*0.55,c.neck,0.012)}}
 else{for(const a of[-1,1]){const b=mesh(SPH(Rh*0.3,14,10),HA,a*Rh*0.9,hy+Rh*0.15,-Rh*0.25,c.neck,0.01);b.scale.set(0.6,0.8,1.2)}}
 // visage
 c.F=newFace();const fm=B(0xffffff,own,{map:c.F.t,tr:true,dw:false});
 const fg=new THREE.SphereGeometry(Rh*1.006,48,32,PI/2-0.95,1.9,PI/2-0.72,1.4);const fc=new THREE.Mesh(fg,fm);fc.position.copy(hd.position);fc.scale.copy(hd.scale);fc.renderOrder=2;c.neck.add(fc);c.face=fc;
 c.emo='neutre';c.extra={};
 // ombre au sol douce
 const sh=new THREE.Mesh(new THREE.CircleGeometry(torW*0.75,24),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.22,depthWrite:false}));sh.rotation.x=-PI/2;sh.position.y=0.004;g.add(sh);c.shadow=sh;
 c.allMeshes=[];g.traverse(m=>{if(m.isMesh)c.allMeshes.push(m)});
 return c}
function face(c,T,emo,ex={}){const p=Object.assign({},EMO[emo]||EMO.neutre,ex);
 if(!ex.noblink&&p.eye>0.2&&!p.happyEye&&!p.squint){const ph=((T+(c.o.ph||0))*0.6)%3.4;if(ph<0.09)p.eye=0.05}
 (c.rb?drawRbFace:drawFace)(c.F,p,c.o)}

// ---------- avatar ROBLOX (R6) : blocs, tête arrondie, visage décalque, vêtements dessinés ----------
function shirtTex(o){return tex(256,256,(g,w,h)=>{const c='#'+new THREE.Color(o.top).getHexString();g.fillStyle=c;g.fillRect(0,0,w,h);
 g.fillStyle='rgba(0,0,0,.10)';for(let i=0;i<w;i+=16)g.fillRect(i,0,2,h);
 if(o.shirt==='plaid'){g.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<w;i+=48){g.fillRect(i,0,14,h);g.fillRect(0,i,w,14)}}
 if(o.shirt==='hoodie'){g.fillStyle='rgba(0,0,0,.22)';g.fillRect(w*0.3,h*0.62,w*0.4,h*0.22);g.fillStyle='rgba(255,255,255,.85)';g.fillRect(w*0.44,0,6,h*0.35);g.fillRect(w*0.54,0,6,h*0.3)}
 if(o.shirt==='jacket'){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(w/2-3,0,6,h);g.fillStyle='#'+new THREE.Color(o.top2||0xffffff).getHexString();g.beginPath();g.moveTo(w*0.32,0);g.lineTo(w/2,h*0.38);g.lineTo(w*0.68,0);g.fill();for(let i=0;i<3;i++){g.fillStyle='#2a1d14';g.beginPath();g.arc(w*0.58,h*(0.45+i*0.17),6,0,7);g.fill()}g.fillStyle='rgba(0,0,0,.2)';g.fillRect(w*0.12,h*0.68,w*0.22,5);g.fillRect(w*0.66,h*0.68,w*0.22,5)}
 if(o.shirt==='apron'){g.fillStyle='#f4efe4';g.fillRect(w*0.18,h*0.25,w*0.64,h*0.75);g.fillRect(w*0.3,0,10,h*0.3);g.fillRect(w*0.66,0,10,h*0.3)}
 if(o.shirt==='cardigan'){g.fillStyle='rgba(255,255,255,.25)';g.fillRect(w/2-4,0,8,h);for(let i=0;i<5;i++){g.fillStyle='#f0e6d0';g.beginPath();g.arc(w/2+14,h*(0.15+i*0.17),6,0,7);g.fill()}}
 if(o.shirt==='dress'){g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(w/2,0,w*0.18,0,PI);g.fill();g.fillStyle='rgba(255,255,255,.35)';for(let y=20;y<h;y+=40)for(let x=(y/40%2)*20;x<w;x+=40){g.beginPath();g.arc(x,y,6,0,7);g.fill()}}
 g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,h-14,w,14)})}
function pantTex(o){return tex(128,256,(g,w,h)=>{g.fillStyle='#'+new THREE.Color(o.pant||0x34405a).getHexString();g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.10)';g.fillRect(w*0.1,h*0.06,w*0.3,4);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,0,w,10);g.fillRect(w/2-1,0,2,h*0.5);g.fillStyle='#'+new THREE.Color(o.shoe||0x2a2220).getHexString();g.fillRect(0,h*0.86,w,h*0.14)})}
function drawRbFace(F,p,o){const g=F.g;g.clearRect(0,0,FW,FH);g.lineCap='round';g.lineJoin='round';const cx=512,ey=360,ex=150,K='#1b1410';
 for(const s of[-1,1]){g.fillStyle=`rgba(245,120,120,${0.45*cl(p.blush,0,1.5)})`;g.beginPath();g.ellipse(cx+s*250,ey+150,58,32,0,0,7);g.fill()}
 const er=p.small?0.8:1;
 for(const s of[-1,1]){const x=cx+s*ex,op=cl(p.eye,0,1.2);
  if(p.happyEye){g.strokeStyle=K;g.lineWidth=26;g.beginPath();g.arc(x,ey+30,58,PI*1.15,PI*1.85);g.stroke();continue}
  if(op<0.12){g.strokeStyle=K;g.lineWidth=22;g.beginPath();g.moveTo(x-55,ey+10);g.quadraticCurveTo(x,ey+34,x+55,ey+10);g.stroke();continue}
  if(p.squint){g.strokeStyle=K;g.lineWidth=26;g.beginPath();g.moveTo(x-s*55,ey-36);g.lineTo(x+s*45,ey);g.lineTo(x-s*55,ey+36);g.stroke();continue}
  const rx=(p.big?70:52)*er*(p.es||1),ry=(p.big?92:78)*er*op*(p.es||1);
  if(p.big){g.fillStyle='#fffdf6';g.beginPath();g.ellipse(x,ey,rx+14,ry+14,0,0,7);g.fill();g.strokeStyle=K;g.lineWidth=12;g.stroke()}
  const lx=x+(p.lx||0)*22,ly=ey+(p.ly||0)*22;g.fillStyle=K;g.beginPath();g.ellipse(lx,ly,rx*(p.big?0.62:1),ry*(p.big?0.62:1),0,0,7);g.fill();
  g.fillStyle='#fff';g.beginPath();g.ellipse(lx-rx*0.32,ly-ry*0.38,rx*0.3,ry*0.24,0,0,7);g.fill();g.beginPath();g.arc(lx+rx*0.3,ly+ry*0.35,rx*0.12,0,7);g.fill();
  if(p.lid>0){g.fillStyle=o.skinHex;g.fillRect(x-rx-16,ey-ry-16,rx*2+32,(ry*2+16)*p.lid)}
  if(p.wet>0){g.fillStyle=`rgba(150,205,255,${0.6*p.wet})`;g.beginPath();g.ellipse(x,ey+ry*0.75,rx*0.95,ry*0.3,0,0,7);g.fill()}}
 if(o.glasses){g.strokeStyle='#2a1d14';g.lineWidth=14;for(const s of[-1,1]){g.beginPath();g.arc(cx+s*ex,ey,112,0,7);g.stroke()}g.beginPath();g.moveTo(cx-38,ey-6);g.lineTo(cx+38,ey-6);g.stroke()}
 g.strokeStyle=o.browHex||'#3b2618';g.lineWidth=22;for(const s of[-1,1]){const x=cx+s*ex,by=ey-128-(p.brow||0)*36;const b=(p.bang||0)*30;g.beginPath();g.moveTo(x-s*58,by+b);g.lineTo(x+s*58,by-b*0.6);g.stroke()}
 const my=ey+215,w=(p.mw||50)*0.9;
 if(o.must){g.fillStyle=o.must;for(const s of[-1,1]){g.beginPath();g.ellipse(cx+s*55,my-38,66,26,s*0.25,0,7);g.fill()}}
 g.strokeStyle=K;g.lineWidth=15;const opn=cl(p.open||0,0,1.2);
 if(p.mouth==='open'||p.mouth==='teeth'){const oh=30+76*opn;g.fillStyle='#5a2224';g.beginPath();g.moveTo(cx-w,my-6);g.quadraticCurveTo(cx,my-6-p.curve*20,cx+w,my-6);g.quadraticCurveTo(cx,my+oh,cx-w,my-6);g.closePath();g.fill();
  if(p.mouth==='teeth'){g.fillStyle='#fff';g.fillRect(cx-w*0.8,my-4,w*1.6,16)}else{g.fillStyle='#e0686c';g.beginPath();g.ellipse(cx,my+oh*0.55,w*0.45,oh*0.2,0,0,7);g.fill()}}
 else if(p.mouth==='o'){g.fillStyle='#5a2224';g.beginPath();g.ellipse(cx,my+8,w*0.7,24+34*opn,0,0,7);g.fill()}
 else if(p.mouth==='wave'){g.beginPath();for(let i=0;i<=16;i++){const u=i/16*2-1;const x=cx+u*w,y=my+Math.sin(u*PI*2.5)*9;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
 else if(p.mouth==='smirk'){g.beginPath();g.moveTo(cx-w*0.8,my);g.quadraticCurveTo(cx+w*0.2,my+16,cx+w,my-24);g.stroke()}
 else{g.beginPath();g.moveTo(cx-w,my-(p.mouth==='flat'?0:p.curve*8));g.quadraticCurveTo(cx,my+p.curve*40,cx+w,my-(p.mouth==='flat'?0:p.curve*8));g.stroke()}
 if(p.felt){g.strokeStyle='#0d0d10';g.lineWidth=14;for(const s of[-1,1]){g.beginPath();g.moveTo(cx,my-40);g.bezierCurveTo(cx+s*60,my-80,cx+s*120,my-20,cx+s*150,my-70);g.bezierCurveTo(cx+s*170,my-100,cx+s*130,my-110,cx+s*120,my-80);g.stroke()}}
 if(p.tear>0)for(const s of[-1,1]){const x0=cx+s*(ex+20),y0=ey+80,len=p.tear*220;g.fillStyle='rgba(150,205,255,.95)';g.beginPath();g.moveTo(x0-12,y0);g.lineTo(x0-8,y0+len-14);g.quadraticCurveTo(x0,y0+len+30,x0+8,y0+len-14);g.lineTo(x0+12,y0);g.closePath();g.fill()}
 if(p.red>0){g.fillStyle=`rgba(230,70,60,${0.3*p.red})`;g.fillRect(0,0,FW,FH)}
 F.t.needsUpdate=true}
function rperso(o){const g=new THREE.Group();S.add(g);const c={g,o,arm:{},leg:{},hand:{},rb:1};const own=o.own||'';
 const kid=o.kid!==false,h=o.h||1;const u=(kid?0.24:0.31)*h;const skin=o.skin||0xf3d9c2;o.skinHex='#'+new THREE.Color(skin).getHexString();
 const SK=M(skin,own),TOP=M(0xffffff,own,{map:shirtTex(o),nocache:true}),ARMM=M(o.sleeve??o.top,own),PAN=M(0xffffff,own,{map:pantTex(o),nocache:true}),HA=M(o.hair||0x5a3a25,own);
 const legL=2*u;c.legL=legL;c.torH=2*u;c.R=0.6*u;
 for(const a of[-1,1]){const l=new THREE.Group();l.position.set(a*0.5*u,legL,0);g.add(l);mesh(rbox(0.98*u,2*u,0.98*u,0.06*u),PAN,0,-u,0,l,0);c.leg[a]=l}
 c.corps=new THREE.Group();c.corps.position.y=legL;g.add(c.corps);
 const body=mesh(rbox(2*u,2*u,1*u,0.08*u),[ARMM,ARMM,ARMM,ARMM,TOP,ARMM].map(x=>x),0,u,0,c.corps,0);c.body=body;
 if(o.skirt){const sk=mesh(CYL(1.05*u,1.35*u,0.8*u,20),M(o.skirt,own),0,-0.25*u,0,c.corps,0)}
 for(const a of[-1,1]){const A=new THREE.Group();A.position.set(a*1.5*u,1.75*u,0);c.corps.add(A);mesh(rbox(0.98*u,2*u,0.98*u,0.06*u),ARMM,0,-0.75*u,0,A,0);const hd=mesh(rbox(0.96*u,0.5*u,0.96*u,0.08*u),SK,0,-1.55*u,0,A,0);c.hand[a]=hd;c.arm[a]=A}
 c.neck=new THREE.Group();c.neck.position.set(0,2*u,0);c.corps.add(c.neck);
 const hd=mesh(CYL(0.62*u,0.62*u,1.2*u,40),SK,0,0.62*u,0,c.neck,0);c.hd=hd;mesh(SPH(0.62*u,32,16,0,PI*2,0,PI/2),SK,0,1.2*u,0,c.neck,0).scale.y=0.25;mesh(SPH(0.62*u,32,16,0,PI*2,PI/2,PI/2),SK,0,0.03*u,0,c.neck,0).scale.y=0.25;
 // cheveux en blocs (accessoire)
 const hy=0.62*u,R0=0.62*u;
 if(o.style!=='bald'){const top=mesh(rbox(1.42*u,0.45*u,1.42*u,0.2*u),HA,0,1.32*u,-0.04*u,c.neck,0);
  if(o.style==='boy'||!o.style){for(const [x,y,z,w,hh,d,rz] of[[-0.42,1.0,0.6,0.5,0.55,0.25,0.3],[0.05,1.02,0.66,0.55,0.6,0.25,-0.1],[0.48,1.0,0.6,0.45,0.5,0.25,-0.35],[-0.68,0.85,0.1,0.25,0.8,1.2,0.05],[0.68,0.85,0.1,0.25,0.8,1.2,-0.05],[0,0.8,-0.6,1.4,1.0,0.3,0],[0.15,1.55,0.2,0.7,0.3,0.7,0.4]]){const b=mesh(rbox(w*u,hh*u,d*u,0.1*u),HA,x*u,y*u,z*u,c.neck,0);b.rotation.z=rz}}
  if(o.style==='short'){mesh(rbox(1.4*u,0.5*u,0.3*u,0.12*u),HA,0,1.05*u,0.55*u,c.neck,0);for(const s of[-1,1])mesh(rbox(0.22*u,0.6*u,1.2*u,0.08*u),HA,s*0.66*u,0.95*u,0,c.neck,0);mesh(rbox(1.4*u,0.8*u,0.3*u,0.1*u),HA,0,0.85*u,-0.6*u,c.neck,0)}
  if(o.style==='pig'){mesh(rbox(1.45*u,0.4*u,0.3*u,0.12*u),HA,0,1.1*u,0.56*u,c.neck,0);for(const s of[-1,1]){mesh(rbox(0.25*u,1.0*u,1.3*u,0.1*u),HA,s*0.68*u,0.8*u,0,c.neck,0);const pt=mesh(SPH(0.32*u,16,12),HA,s*0.95*u,0.9*u,-0.25*u,c.neck,0);pt.scale.set(0.8,1.4,0.8);mesh(SPH(0.1*u,10,8),M(0xe05a80,own),s*0.85*u,1.25*u,-0.2*u,c.neck,0)}mesh(rbox(1.4*u,1.0*u,0.3*u,0.1*u),HA,0,0.8*u,-0.6*u,c.neck,0)}
  if(o.style==='bun'){mesh(rbox(1.45*u,0.35*u,0.3*u,0.12*u),HA,0,1.15*u,0.56*u,c.neck,0);for(const s of[-1,1])mesh(rbox(0.22*u,0.7*u,1.2*u,0.08*u),HA,s*0.67*u,0.95*u,0,c.neck,0);mesh(SPH(0.4*u,18,14),HA,0,1.7*u,-0.25*u,c.neck,0)}
  if(o.style==='long'){mesh(rbox(1.5*u,1.7*u,0.4*u,0.15*u),HA,0,0.6*u,-0.58*u,c.neck,0);for(const s of[-1,1])mesh(rbox(0.25*u,1.5*u,1.1*u,0.1*u),HA,s*0.68*u,0.6*u,0,c.neck,0)}}
 else{for(const s of[-1,1])mesh(rbox(0.2*u,0.4*u,0.8*u,0.08*u),HA,s*0.64*u,0.75*u,-0.2*u,c.neck,0)}
 if(o.hat){mesh(CYL(0.72*u,0.72*u,0.5*u,24),M(o.hat,own),0,1.55*u,0,c.neck,0);mesh(CYL(1.0*u,1.0*u,0.06*u,24),M(o.hat,own),0,1.32*u,0.1*u,c.neck,0)}
 // visage (décalque sur le devant de la tête)
 c.F=newFace();const fm=B(0xffffff,own,{map:c.F.t,tr:true,dw:false});const fg=new THREE.CylinderGeometry(0.625*u,0.625*u,1.2*u,40,1,true,-0.95,1.9);const fc=new THREE.Mesh(fg,fm);fc.position.copy(hd.position);fc.renderOrder=2;c.neck.add(fc);c.face=fc;
 const sh=new THREE.Mesh(new THREE.CircleGeometry(1.6*u,24),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.2,depthWrite:false}));sh.rotation.x=-PI/2;sh.position.y=0.004;g.add(sh);c.shadow=sh;
 return c}

// pose de base : idle (respiration), remet bras/jambes
function idle(c,T,frozen=false){const k=frozen?0:1;c.corps.position.y=c.legL+Math.sin(T*1.7+(c.o.ph||0))*0.004*k;c.corps.rotation.set(0,0,0);c.neck.rotation.set(0,0,Math.sin(T*1.1+(c.o.ph||0))*0.02*k);
 for(const a of[-1,1]){c.arm[a].rotation.set(0,0,c.rb?0:a*0.12);c.leg[a].rotation.set(0,0,0)}c.g.position.y=0;c.shadow.visible=true}
function arms(c,lx,lz,rx,rz,ly=0,ry=0){c.arm[-1].rotation.set(lx,ly,-(lz));c.arm[1].rotation.set(rx,ry,rz)}
function walk(c,T,sp=1,amp=0.55){const w=T*7*sp;for(const a of[-1,1]){c.leg[a].rotation.x=Math.sin(w+(a>0?0:PI))*amp;c.arm[a].rotation.x=Math.sin(w+(a>0?PI:0))*amp*0.8}c.corps.position.y=c.legL+Math.abs(Math.sin(w))*0.02}
function look(c,ry,rx=0,rz=0){c.neck.rotation.set(rx,ry,rz)}
function put(c,par,x,z,ry=0,y=0){c.g.visible=true;if(c.g.parent!==par)par.add(c.g);c.g.position.set(x,y,z);c.g.rotation.set(0,ry,0)}
const talk=(T,on=1,sp=15)=>on?0.25+0.55*Math.abs(Math.sin(T*sp)):0;
export {THREE,R,S,cam,L,H,PI,cl,lerp,ease,sm,rnd,FZ,freeze,M,B,ink,mesh,SPH,CAP,CYL,rbox,box,plane,tex,TX,glow,GLOW,rperso as perso,perso as tperso,face,idle,arms,walk,look,put,talk,EMO,INK};
