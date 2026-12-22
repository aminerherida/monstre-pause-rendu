// MONSIEUR PAUSE — avatars « Roblox humanisés » : corps en blocs articulés (coudes, genoux, taille), visage quasi humain dessiné
import {THREE,S,PI,cl,lerp,sm,M,B,mesh,SPH,CYL,rbox,tex} from './base.js';
const ENV=await (await fetch('/projet/film/env.json')).json();
const LIPS=await (await fetch('/projet/film/lips.json')).json();
const VIS={A:{open:0,vw:0.95,press:1},B:{open:0.3,vw:1.08,teeth:1},C:{open:0.58,vw:1.12},D:{open:0.98,vw:1.15},E:{open:0.6,vw:1,round:0.5},F:{open:0.4,vw:1,round:1},G:{open:0.2,vw:1.05,bite:1},H:{open:0.55,vw:1.05,tongueUp:1},X:{open:0,vw:1}};
function visAt(T){let lo=0,hi=LIPS.length-1;if(T<LIPS[0][0])return VIS.X;while(lo<hi){const m=(lo+hi+1)>>1;if(LIPS[m][0]<=T)lo=m;else hi=m-1}const cur=VIS[LIPS[lo][1]],prev=lo>0?VIS[LIPS[lo-1][1]]:VIS.X;const k=cl((T-LIPS[lo][0])/0.07,0,1);const o={};for(const key of['open','vw','round'])o[key]=lerp(prev[key]||(key==='vw'?1:0),cur[key]||(key==='vw'?1:0),k);o.teeth=cur.teeth;o.bite=cur.bite;o.tongueUp=cur.tongueUp;o.press=cur.press;return o}
const envAt=T=>{const i=T*50,a=Math.floor(i);if(a<0||a+1>=ENV.length)return 0;return lerp(ENV[a],ENV[a+1],i-a)};
const hex=c=>'#'+new THREE.Color(c).getHexString();
const FW=1024,FH=900;
function newFace(){const c=document.createElement('canvas');c.width=FW;c.height=FH;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return{c,g:c.getContext('2d'),t}}
// ---------- expressions ----------
const EMO={
 neutre:{eye:0.92,brow:0,bang:0,mouth:0.15,smile:0.25,open:0,blush:0.5},
 content:{eye:0.8,brow:0.2,bang:-0.1,smile:0.85,open:0.12,blush:0.8,cheekUp:0.5},
 rit:{eye:0.35,brow:0.35,bang:-0.2,smile:1,open:0.65,blush:1,cheekUp:1},
 crie:{eye:1.1,brow:-0.35,bang:0.9,smile:-0.1,open:1,blush:0.6,wide:0.4},
 colere:{eye:0.75,brow:-0.45,bang:1,smile:-0.6,open:0,blush:0.4},
 surpris:{eye:1.2,brow:0.95,bang:-0.3,smile:0,open:0.55,round:1,blush:0.5,iris:0.85},
 peur:{eye:1.2,brow:0.7,bang:-0.95,smile:-0.4,open:0.3,blush:0.2,iris:0.75,wob:1},
 effort:{eye:0.18,brow:-0.35,bang:0.9,smile:-0.3,open:0.45,teeth:1,blush:1.3,red:0.8},
 blase:{eye:0.55,brow:0.05,bang:-0.1,smile:-0.15,open:0,blush:0.3,lx:0.4,ly:-0.85},
 malin:{eye:0.68,brow:0.25,bang:0.3,smile:0.7,asym:1,open:0,blush:0.7,lx:0.5},
 triste:{eye:0.8,brow:0.35,bang:-1,smile:-0.55,open:0,blush:0.7,wet:0.5,ly:0.35},
 doux:{eye:0.72,brow:0.25,bang:-0.7,smile:0.45,open:0,blush:1,wet:1},
 dort:{eye:0.02,brow:0,bang:0,smile:0.3,open:0,blush:0.7}};
// ---------- visage quasi humain ----------
function drawFace(F,p,o){const g=F.g;g.clearRect(0,0,FW,FH);g.lineCap='round';g.lineJoin='round';
 const cx=512,ey=400,ex=158,K='#1f150f',skin=o.skinHex,hairC=hex(new THREE.Color(o.brow||o.hair||0x5a3a25).multiplyScalar(0.55));const ZS=1.38;g.setTransform(ZS,0,0,ZS,cx*(1-ZS),470*(1-ZS));
 // ombrage doux du visage (volume)
 const vg=g.createRadialGradient(cx,ey+120,120,cx,ey+120,520);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(120,60,40,.10)');g.fillStyle=vg;g.fillRect(0,0,FW,FH);
 // joues + taches de rousseur
 for(const s of[-1,1]){const x=cx+s*255,y=ey+175-(p.cheekUp||0)*18;const gr=g.createRadialGradient(x,y,4,x,y,80);gr.addColorStop(0,`rgba(240,110,110,${0.5*cl(p.blush,0,1.5)})`);gr.addColorStop(1,'rgba(240,110,110,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,90,60,0,0,7);g.fill();
  if(o.freckles){g.fillStyle='rgba(150,80,50,.45)';for(let k=0;k<9;k++){g.beginPath();g.arc(x-45+((k*37)%90),y-25+((k*23)%45),5+(k%3),0,7);g.fill()}}}
 // yeux
 const op=cl(p.eye,0,1.25),wide=1+(p.wide||0)*0.1;
 if(p.redeye)for(const s of[-1,1]){const gx=cx+s*ex;const gr=g.createRadialGradient(gx,ey+30,30,gx,ey+30,150);gr.addColorStop(0,`rgba(225,70,80,${0.55*p.redeye})`);gr.addColorStop(1,'rgba(225,70,80,0)');g.fillStyle=gr;g.beginPath();g.ellipse(gx,ey+30,150,115,0,0,7);g.fill()}
 for(const s of[-1,1]){const x=cx+s*ex,rx=88*wide,ry=70*wide*(p.round?1.15:1);const oy=ry*op;const asym=(p.wink&&s>0)?0.02:((p.asym&&s>0)?0.55:1);const oyy=oy*asym;
  // pli de paupière
  g.strokeStyle='rgba(120,70,50,.35)';g.lineWidth=6;g.beginPath();g.ellipse(x,ey-8,rx*1.05,ry*1.1,0,PI*1.15,PI*1.85);g.stroke();
  if(oyy<6){g.strokeStyle=K;g.lineWidth=12;g.beginPath();g.moveTo(x-rx,ey+4);g.quadraticCurveTo(x,ey+(p.smile>0.6?-18:22),x+rx,ey+4);g.stroke();if(o.lashes){for(let k=0;k<4;k++){g.beginPath();const a=x+s*(rx*0.4+k*16);g.moveTo(a,ey+10);g.lineTo(a+s*12,ey+26);g.stroke()}}continue}
  g.save();g.beginPath();// forme en amande : haut bombé, bas plus plat
  g.moveTo(x-rx,ey);g.bezierCurveTo(x-rx*0.6,ey-oyy*1.25,x+rx*0.6,ey-oyy*1.25,x+rx,ey);g.bezierCurveTo(x+rx*0.6,ey+oyy*0.85,x-rx*0.6,ey+oyy*0.85,x-rx,ey);g.closePath();
  g.fillStyle='#fbf8f2';g.fill();g.clip();
  // iris
  const ir=50*(p.iris||1),lx=x+(p.lx||0)*34,ly=ey+(p.ly||0)*22+4;const ic=hex(o.iris||0x6b4423);
  const gi=g.createRadialGradient(lx,ly-ir*0.3,4,lx,ly,ir);gi.addColorStop(0,'#ffffff');gi.addColorStop(0.18,ic);gi.addColorStop(0.8,ic);gi.addColorStop(1,'#1c120c');g.fillStyle=gi;g.beginPath();g.arc(lx,ly,ir,0,7);g.fill();
  g.fillStyle='#0d0907';g.beginPath();g.arc(lx,ly,ir*0.42,0,7);g.fill();
  g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.ellipse(lx-ir*0.35,ly-ir*0.38,ir*0.24,ir*0.18,-0.5,0,7);g.fill();g.beginPath();g.arc(lx+ir*0.32,ly+ir*0.3,ir*0.1,0,7);g.fill();
  // ombre de la paupière sur l'œil
  const sh=g.createLinearGradient(0,ey-oyy,0,ey-oyy*0.2);sh.addColorStop(0,'rgba(80,40,30,.35)');sh.addColorStop(1,'rgba(80,40,30,0)');g.fillStyle=sh;g.fillRect(x-rx,ey-oyy*1.3,rx*2,oyy*1.1);
  if(p.wet>0){g.fillStyle=`rgba(170,215,255,${0.55*p.wet})`;g.fillRect(x-rx,ey+oyy*0.35,rx*2,oyy*0.6);g.strokeStyle=`rgba(255,255,255,${0.8*p.wet})`;g.lineWidth=5;g.beginPath();g.moveTo(x-rx*0.6,ey+oyy*0.55);g.quadraticCurveTo(x,ey+oyy*0.75,x+rx*0.6,ey+oyy*0.55);g.stroke()}
  g.restore();
  // trait de paupière haute (épais) + cils
  g.strokeStyle=K;g.lineWidth=o.lashes?18:15;g.beginPath();g.moveTo(x-rx-4,ey+2);g.bezierCurveTo(x-rx*0.6,ey-oyy*1.27,x+rx*0.6,ey-oyy*1.27,x+rx+4,ey+2);g.stroke();
  if(o.lashes){g.lineWidth=8;for(let k=0;k<3;k++){const a=x+s*(rx*0.55+k*18),b=ey-oyy*(0.95-k*0.25);g.beginPath();g.moveTo(a,b);g.lineTo(a+s*20,b-16);g.stroke()}}
  g.strokeStyle='rgba(60,35,25,.55)';g.lineWidth=5;g.beginPath();g.moveTo(x-rx*0.8,ey+oyy*0.55);g.quadraticCurveTo(x,ey+oyy*0.95,x+rx*0.8,ey+oyy*0.55);g.stroke();
  if(p.cheekUp>0.4){g.strokeStyle='rgba(120,70,50,.4)';g.lineWidth=5;g.beginPath();g.arc(x,ey+oyy+30,40,PI*0.15,PI*0.85);g.stroke()}}
 if(o.glasses){g.strokeStyle='#2a1d14';g.lineWidth=13;for(const s of[-1,1]){g.beginPath();g.roundRect(cx+s*ex-112,ey-86,224,170,50);g.stroke()}g.beginPath();g.moveTo(cx-46,ey-14);g.quadraticCurveTo(cx,ey-34,cx+46,ey-14);g.stroke()}
 // sourcils (épais, effilés)
 for(const s of[-1,1]){const x=cx+s*ex,by=ey-130-(p.brow||0)*40;const b=(p.bang||0)*30;const xi=x-s*85,xo=x+s*100;
  g.fillStyle=hairC;g.beginPath();g.moveTo(xi,by+b+12);g.quadraticCurveTo(x,by-46-b*0.3,xo,by-b*0.6+12);g.quadraticCurveTo(x,by+10-b*0.3,xi,by+b-24);g.closePath();g.fill()}
 // nez
 g.strokeStyle='rgba(150,90,70,.55)';g.lineWidth=8;g.beginPath();g.moveTo(cx+8,ey+40);g.quadraticCurveTo(cx+24,ey+110,cx+4,ey+128);g.stroke();
 g.fillStyle='rgba(130,70,55,.45)';for(const s of[-1,1]){g.beginPath();g.ellipse(cx+s*20,ey+132,9,6,0,0,7);g.fill()}
 // moustache
 const my=ey+235;if(o.must){g.fillStyle=hex(o.must);g.beginPath();g.moveTo(cx,my-34);for(const s of[-1,1]){g.quadraticCurveTo(cx+s*70,my-60,cx+s*120,my-14);g.quadraticCurveTo(cx+s*60,my-28,cx,my-34)}g.fill()}
 // bouche : lèvres dessinées (formes de syllabes A..H, X)
 {const sm_=p.smile||0,opn=cl(p.open||0,0,1.3),rd=cl(p.round||0,0,1);const W=(p.mw||90)*(1+Math.max(0,sm_)*0.22)*(1-rd*0.38)*(p.vw||1);
  const cY=my-sm_*20,oh=opn*125*(1+rd*0.15);const lipU=o.lipstick?'#b8404e':'#b9605a',lipL=o.lipstick?'#c84a5a':'#c9726a',inside='#3e1416';
  if(opn>0.04){
   g.save();g.beginPath();
   if(rd>0.3){g.ellipse(cx,my+oh*0.35,W*1.02,Math.max(26,oh*0.62),0,0,7)}
   else{g.moveTo(cx-W,cY);g.bezierCurveTo(cx-W*0.5,my-8-oh*0.12,cx+W*0.5,my-8-oh*0.12,cx+W,cY);g.bezierCurveTo(cx+W*0.55,my+oh,cx-W*0.55,my+oh,cx-W,cY)}
   g.closePath();g.fillStyle=inside;g.fill();g.clip();
   // dents du haut (toujours un peu visibles quand ça s'ouvre), dents du bas si grand ouvert
   g.fillStyle='#fbf7f0';g.fillRect(cx-W*0.8,my-30,W*1.6,p.bite?40:(18+Math.min(oh*0.25,16)));
   if(p.teeth||opn>0.7){g.fillRect(cx-W*0.7,my+oh-(p.teeth?26:14),W*1.4,30)}
   g.strokeStyle='rgba(0,0,0,.12)';g.lineWidth=3;for(let k=-3;k<=3;k++){g.beginPath();g.moveTo(cx+k*W*0.22,my-30);g.lineTo(cx+k*W*0.22,my-8);g.stroke()}
   // langue
   g.fillStyle='#d4646c';g.beginPath();g.ellipse(cx,my+oh*(p.tongueUp?0.25:0.85),W*0.55,oh*(p.tongueUp?0.35:0.3),0,0,7);g.fill();g.restore();
   // lèvre du haut / du bas
   g.strokeStyle=lipU;g.lineWidth=11;g.beginPath();
   if(rd>0.3){g.ellipse(cx,my+oh*0.35,W*1.04,Math.max(26,oh*0.62)+4,0,PI,2*PI)}else{g.moveTo(cx-W,cY);g.bezierCurveTo(cx-W*0.5,my-8-oh*0.12,cx+W*0.5,my-8-oh*0.12,cx+W,cY)}g.stroke();
   g.strokeStyle=lipL;g.lineWidth=p.bite?18:15;g.beginPath();
   if(rd>0.3){g.ellipse(cx,my+oh*0.35,W*1.04,Math.max(26,oh*0.62)+6,0,0,PI)}else{g.moveTo(cx-W*0.96,cY+2);g.bezierCurveTo(cx-W*0.55,my+oh+4,cx+W*0.55,my+oh+4,cx+W*0.96,cY+2)}g.stroke();
   g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(cx,my+oh+6,W*0.25,4,0,0,7);g.fill()}
  else{// bouche fermée : deux lèvres qui se touchent, coins qui montent/descendent
   const mY=my+sm_*12;g.fillStyle=lipL;g.beginPath();g.moveTo(cx-W*0.85,cY+2);g.quadraticCurveTo(cx,mY+26+(p.press?-6:0),cx+W*0.85,cY+2);g.quadraticCurveTo(cx,mY+8,cx-W*0.85,cY+2);g.fill();
   g.fillStyle=lipU;g.beginPath();g.moveTo(cx-W*0.85,cY);g.quadraticCurveTo(cx-W*0.3,mY-14,cx,mY-6);g.quadraticCurveTo(cx+W*0.3,mY-14,cx+W*0.85,cY);g.quadraticCurveTo(cx,mY+6,cx-W*0.85,cY);g.fill();
   g.strokeStyle='#4a1e1c';g.lineWidth=7;g.beginPath();g.moveTo(cx-W*(p.press?0.95:0.9),cY+(p.asym?8:0));g.quadraticCurveTo(cx,mY+6,cx+W*0.9,cY-(p.asym?14:0));g.stroke();
   g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.ellipse(cx,mY+16,W*0.22,3,0,0,7);g.fill()}
  // creux sous la lèvre / fossettes
  g.strokeStyle='rgba(140,80,60,.3)';g.lineWidth=5;g.beginPath();g.moveTo(cx-24,my+oh+40);g.quadraticCurveTo(cx,my+oh+48,cx+24,my+oh+40);g.stroke();
  if(sm_>0.5){for(const s2 of[-1,1]){g.beginPath();g.arc(cx+s2*(W+14),cY-6,14,s2>0?PI*0.6:PI*-0.6,s2>0?PI*1.4:PI*0.6,s2<0);g.stroke()}}}
 // feutre (gag)
 if(p.felt){g.strokeStyle='#0d0d10';g.lineWidth=16;for(const s of[-1,1]){g.beginPath();g.moveTo(cx,my-40);g.bezierCurveTo(cx+s*60,my-80,cx+s*120,my-20,cx+s*150,my-70);g.bezierCurveTo(cx+s*170,my-100,cx+s*130,my-110,cx+s*120,my-80);g.stroke()}}
 if(p.redeye)for(const s of[-1,1]){const gx=cx+s*ex;g.strokeStyle=`rgba(215,55,65,${0.75*p.redeye})`;g.lineWidth=13;g.beginPath();g.ellipse(gx,ey+8,96,74,0,0.15*PI,0.85*PI);g.stroke();g.strokeStyle=`rgba(215,55,65,${0.35*p.redeye})`;g.lineWidth=22;g.beginPath();g.ellipse(gx,ey+18,104,86,0,0.2*PI,0.8*PI);g.stroke()}
 if(p.tear>0)for(const s of[-1,1]){const x0=cx+s*(ex+30),y0=ey+60,len=p.tear*230;g.fillStyle='rgba(170,215,255,.9)';g.beginPath();g.moveTo(x0-12,y0);g.lineTo(x0-8,y0+len-14);g.quadraticCurveTo(x0,y0+len+30,x0+8,y0+len-14);g.lineTo(x0+12,y0);g.closePath();g.fill()}
 if(p.red>0){const gr=g.createRadialGradient(cx,ey+120,50,cx,ey+120,500);gr.addColorStop(0,`rgba(230,60,50,${0.3*p.red})`);gr.addColorStop(1,'rgba(230,60,50,0)');g.fillStyle=gr;g.fillRect(0,0,FW,FH)}
 g.setTransform(1,0,0,1,0,0);F.t.needsUpdate=true}
// ---------- textures vêtements ----------
function shirtTex(o){return tex(256,256,(g,w,h)=>{const c=hex(o.top);g.fillStyle=c;g.fillRect(0,0,w,h);
 for(let i=0;i<900;i++){g.fillStyle=`rgba(${Math.random()<.5?0:255},${Math.random()<.5?0:255},${Math.random()<.5?0:255},.035)`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}
 const sh=g.createLinearGradient(0,0,0,h);sh.addColorStop(0,'rgba(255,255,255,.08)');sh.addColorStop(1,'rgba(0,0,0,.15)');g.fillStyle=sh;g.fillRect(0,0,w,h);
 g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=2;g.setLineDash([5,4]);g.strokeRect(6,6,w-12,h-12);g.setLineDash([]);
 if(o.shirt==='plaid'){g.fillStyle='rgba(0,0,0,.16)';for(let i=0;i<w;i+=48){g.fillRect(i,0,14,h);g.fillRect(0,i,w,14)}g.fillStyle='rgba(255,255,255,.12)';for(let i=24;i<w;i+=48){g.fillRect(i,0,4,h);g.fillRect(0,i,w,4)}}
 if(o.shirt==='hoodie'){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(w*0.26,h*0.6,w*0.48,h*0.24);g.strokeStyle='rgba(0,0,0,.25)';g.strokeRect(w*0.26,h*0.6,w*0.48,h*0.24);g.fillStyle='#f4f0e6';g.fillRect(w*0.42,0,6,h*0.36);g.fillRect(w*0.56,0,6,h*0.32);g.beginPath();g.arc(w*0.43,h*0.37,6,0,7);g.arc(w*0.57,h*0.33,6,0,7);g.fill();
  g.fillStyle='rgba(255,255,255,.85)';g.font='bold 30px Arial Black';g.textAlign='center';g.fillText(o.logo||'★',w/2,h*0.5)}
 if(o.shirt==='jacket'){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(w/2-3,0,6,h);g.fillStyle=hex(o.top2||0xffffff);g.beginPath();g.moveTo(w*0.34,0);g.lineTo(w/2,h*0.36);g.lineTo(w*0.66,0);g.fill();g.fillStyle='#7a2a2a';g.beginPath();g.moveTo(w/2-10,h*0.05);g.lineTo(w/2+10,h*0.05);g.lineTo(w/2+8,h*0.34);g.lineTo(w/2,h*0.4);g.lineTo(w/2-8,h*0.34);g.fill();
  g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.moveTo(w*0.34,0);g.lineTo(w*0.46,h*0.42);g.lineTo(w*0.3,h*0.16);g.fill();g.beginPath();g.moveTo(w*0.66,0);g.lineTo(w*0.54,h*0.42);g.lineTo(w*0.7,h*0.16);g.fill();for(let i=0;i<2;i++){g.fillStyle='#1f1712';g.beginPath();g.arc(w*0.56,h*(0.55+i*0.18),6,0,7);g.fill()}g.fillStyle='rgba(0,0,0,.22)';g.fillRect(w*0.1,h*0.7,w*0.24,5);g.fillRect(w*0.66,h*0.7,w*0.24,5);g.fillStyle='#e9e2d0';g.fillRect(w*0.14,h*0.24,w*0.12,4)}
 if(o.shirt==='apron'){g.fillStyle='#f4efe4';g.fillRect(w*0.16,h*0.24,w*0.68,h*0.76);g.fillRect(w*0.3,0,10,h*0.28);g.fillRect(w*0.64,0,10,h*0.28);g.fillStyle='rgba(200,150,90,.4)';for(let i=0;i<12;i++){g.beginPath();g.arc(w*0.2+Math.random()*w*0.6,h*0.3+Math.random()*h*0.6,3+Math.random()*4,0,7);g.fill()}g.strokeStyle='rgba(0,0,0,.15)';g.strokeRect(w*0.3,h*0.55,w*0.4,h*0.2)}
 if(o.shirt==='cardigan'){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(w/2-5,0,10,h);g.fillStyle='#f3efe6';g.beginPath();g.moveTo(w*0.38,0);g.lineTo(w/2,h*0.3);g.lineTo(w*0.62,0);g.fill();for(let i=0;i<5;i++){g.fillStyle='#e8dcc0';g.beginPath();g.arc(w/2+16,h*(0.36+i*0.13),6,0,7);g.fill()}for(let y=0;y<h;y+=8){g.fillStyle='rgba(0,0,0,.05)';g.fillRect(0,y,w,3)}}
 if(o.shirt==='dress'){g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.ellipse(w/2,0,w*0.22,h*0.14,0,0,PI);g.fill();g.fillStyle='rgba(255,255,255,.4)';for(let y=20;y<h;y+=36)for(let x=(y/36%2)*18;x<w;x+=36){g.beginPath();g.arc(x,y,6,0,7);g.fill()}}
 if(o.shirt==='tshirt'){g.fillStyle='rgba(0,0,0,.15)';g.beginPath();g.ellipse(w/2,0,w*0.18,h*0.1,0,0,PI);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.font='bold 34px Arial Black';g.textAlign='center';g.fillText(o.logo||'',w/2,h*0.5)}
 g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,h-12,w,12)})}
function pantTex(o){return tex(128,128,(g,w,h)=>{g.fillStyle=hex(o.pant||0x34405a);g.fillRect(0,0,w,h);for(let i=0;i<300;i++){g.fillStyle='rgba(255,255,255,.05)';g.fillRect(Math.random()*w,Math.random()*h,1,3)}g.strokeStyle='rgba(255,220,150,.35)';g.setLineDash([3,3]);g.lineWidth=2;g.beginPath();g.moveTo(w*0.15,0);g.lineTo(w*0.15,h);g.moveTo(w*0.85,0);g.lineTo(w*0.85,h);g.stroke();g.setLineDash([])})}
// ---------- avatar ----------
// o: own kid h skin hair style top shirt top2 logo pant shoe iris freckles lashes glasses must hat backpack watch skirt
function perso(o){const g=new THREE.Group();S.add(g);const c={g,o,arm:{},elb:{},leg:{},knee:{},hand:{}};const own=o.own||'';
 const kid=o.kid!==false,h=o.h||1;const u=(kid?0.235:0.3)*h;c.u=u;const skin=o.skin||0xf0c6a4;o.skinHex=hex(skin);
 const SK=M(skin,own),TOP=M(0xffffff,own,{map:shirtTex(o),nocache:true}),SLV=M(o.sleeve??o.top,own),PAN=M(0xffffff,own,{map:pantTex(o),nocache:true}),PANc=M(o.pant||0x34405a,own),SHO=M(o.shoe||0x2a2220,own),SOLE=M(0xf2efe8,own),HA=M(o.hair||0x5a3a25,own);
 const hipY=2.0*u;c.hipY=hipY;
 for(const a of[-1,1]){const l=new THREE.Group();l.position.set(a*0.5*u,hipY,0);g.add(l);mesh(rbox(0.96*u,1.05*u,0.96*u,0.1*u),PAN,0,-0.5*u,0,l,0);
  const kn=new THREE.Group();kn.position.y=-1.0*u;l.add(kn);mesh(rbox(0.9*u,0.85*u,0.9*u,0.1*u),PANc,0,-0.42*u,0,kn,0);
  const ft=new THREE.Group();ft.position.y=-0.82*u;kn.add(ft);mesh(rbox(0.98*u,0.26*u,1.25*u,0.12*u),SHO,0,-0.04*u,0.14*u,ft,0);mesh(rbox(1.0*u,0.07*u,1.28*u,0.03*u),SOLE,0,-0.17*u,0.14*u,ft,0);mesh(rbox(0.5*u,0.03*u,0.3*u,0.01*u),SOLE,0,0.1*u,0.45*u,ft,0);
  c.leg[a]=l;c.knee[a]=kn}
 c.corps=new THREE.Group();c.corps.position.y=hipY;g.add(c.corps);
 mesh(rbox(2.0*u,0.5*u,1.0*u,0.12*u),PANc,0,0.22*u,0,c.corps,0);mesh(rbox(2.04*u,0.14*u,1.04*u,0.05*u),M(o.belt||0x3a2a1e,own),0,0.45*u,0,c.corps,0);mesh(rbox(0.26*u,0.16*u,0.06*u,0.02*u),M(0xd9b45a,own),0,0.45*u,0.52*u,c.corps,0);
 c.chest=new THREE.Group();c.chest.position.y=0.5*u;c.corps.add(c.chest);
 const body=mesh(rbox(2.0*u,1.5*u,1.0*u,0.16*u,6),[SLV,SLV,SLV,SLV,TOP,SLV],0,0.75*u,0,c.chest,0);c.body=body;
 if(o.shirt==='hoodie'){const hood=mesh(rbox(1.5*u,0.6*u,0.7*u,0.25*u),SLV,0,1.45*u,-0.45*u,c.chest,0);hood.rotation.x=0.4}
 if(o.shirt==='jacket'||o.shirt==='cardigan'){for(const s of[-1,1]){const lp=mesh(rbox(0.45*u,0.9*u,0.08*u,0.04*u),SLV,s*0.4*u,1.05*u,0.52*u,c.chest,0);lp.rotation.z=s*0.35}}
 if(o.backpack){const bp=mesh(rbox(1.5*u,1.3*u,0.55*u,0.2*u),M(o.backpack,own),0,0.75*u,-0.75*u,c.chest,0);mesh(rbox(1.1*u,0.5*u,0.2*u,0.1*u),M(o.backpack,own),0,0.45*u,-1.05*u,c.chest,0);for(const s of[-1,1])mesh(rbox(0.2*u,1.4*u,0.08*u,0.03*u),M(0x2a2a2a,own),s*0.55*u,0.8*u,0.52*u,c.chest,0)}
 if(o.skirt)mesh(CYL(1.08*u,1.45*u,0.9*u,24),M(o.skirt,own),0,0.0*u,0,c.corps,0);
 for(const a of[-1,1]){const A=new THREE.Group();A.position.set(a*1.5*u,1.3*u,0);c.chest.add(A);mesh(rbox(0.96*u,1.0*u,0.96*u,0.14*u),SLV,0,-0.32*u,0,A,0);
  const E=new THREE.Group();E.position.y=-0.8*u;A.add(E);mesh(rbox(0.9*u,0.85*u,0.9*u,0.12*u),o.shortsleeve?SK:SLV,0,-0.38*u,0,E,0);
  const hd=new THREE.Group();hd.position.y=-0.85*u;E.add(hd);mesh(rbox(0.78*u,0.55*u,0.62*u,0.2*u),SK,0,-0.22*u,0,hd,0);const th=mesh(rbox(0.22*u,0.35*u,0.22*u,0.1*u),SK,0,-0.15*u,0.36*u,hd,0);th.rotation.x=0.5;
  if(o.watch&&a<0)mesh(rbox(0.94*u,0.16*u,0.94*u,0.06*u),M(0x2a2a2a,own),0,-0.05*u,0,hd,0);
  c.arm[a]=A;c.elb[a]=E;c.hand[a]=hd}
 c.neck=new THREE.Group();c.neck.position.set(0,1.5*u,0);c.chest.add(c.neck);mesh(CYL(0.35*u,0.4*u,0.25*u,20),SK,0,0.05*u,0,c.neck,0);
 // tête Roblox (cylindre arrondi)
 const HR=0.66*u,HH=1.25*u;const hd=mesh(CYL(HR,HR,HH*0.7,48),SK,0,0.15*u+HH*0.5,0,c.neck,0);c.hd=hd;
 for(const sg of[1,-1]){const cap=mesh(SPH(HR,48,24),SK,0,0.15*u+HH*0.5+sg*HH*0.35,0,c.neck,0);cap.scale.y=0.42}
 const hc=0.15*u+HH*0.5;c.headC=hc;
 // cheveux en mèches
 if(o.style!=='bald'){const add=(x,y,z,w,hh,d,rx=0,ry=0,rz=0,r=0.12)=>{const b=mesh(rbox(w*u,hh*u,d*u,r*u),HA,x*u,hc+y*u,z*u,c.neck,0);b.rotation.set(rx,ry,rz);return b};
  add(0,0.74,-0.05,1.45,0.4,1.45,0,0,0,0.2);
  if(o.style==='boy'||!o.style){add(-0.42,0.6,0.6,0.55,0.38,0.26,0.25,0,0.35);add(0.08,0.64,0.64,0.6,0.38,0.26,0.3,0,-0.12);add(0.5,0.58,0.6,0.45,0.36,0.26,0.25,0,-0.4);add(-0.68,0.18,0.05,0.22,0.75,1.25,0,0,0.04);add(0.68,0.18,0.05,0.22,0.75,1.25,0,0,-0.04);add(0,0.12,-0.62,1.42,1.0,0.25);add(0.2,0.88,0.15,0.7,0.3,0.7,0.2,0.3,0.5);add(-0.3,0.86,-0.3,0.6,0.28,0.6,-0.3,0.2,-0.4)}
  if(o.style==='short'){add(0,0.6,0.58,1.42,0.3,0.26,0.15);for(const s of[-1,1])add(s*0.66,0.2,0,0.2,0.6,1.2);add(0,0.15,-0.6,1.4,0.8,0.25)}
  if(o.style==='pig'){add(0,0.6,0.6,1.45,0.32,0.25,0.15);for(const s of[-1,1]){add(s*0.68,0.05,0,0.24,1.0,1.3);const pt=mesh(SPH(0.32*u,16,12),HA,s*0.98*u,hc+0.15*u,-0.25*u,c.neck,0);pt.scale.set(0.8,1.5,0.8);mesh(SPH(0.11*u,10,8),M(0xe05a80,own),s*0.86*u,hc+0.55*u,-0.2*u,c.neck,0)}add(0,0.0,-0.6,1.42,1.2,0.25)}
  if(o.style==='bun'){add(0,0.62,0.58,1.45,0.28,0.26,0.1);for(const s of[-1,1])add(s*0.66,0.2,0,0.2,0.7,1.2);add(0,0.15,-0.6,1.4,0.9,0.25);mesh(SPH(0.4*u,18,14),HA,0,hc+1.05*u,-0.25*u,c.neck,0)}
  if(o.style==='long'){add(0,0.6,0.58,1.45,0.3,0.26,0.1);add(0,-0.3,-0.6,1.55,1.7,0.35);for(const s of[-1,1])add(s*0.7,-0.2,0,0.24,1.5,1.15)}}
 else{for(const s of[-1,1])mesh(rbox(0.18*u,0.4*u,0.8*u,0.08*u),HA,s*0.66*u,hc+0.05*u,-0.2*u,c.neck,0)}
 if(o.hat){mesh(CYL(0.74*u,0.74*u,0.45*u,24),M(o.hat,own),0,hc+0.85*u,0,c.neck,0);mesh(rbox(1.5*u,0.08*u,0.9*u,0.04*u),M(o.hat,own),0,hc+0.64*u,0.5*u,c.neck,0)}
 // visage
 c.F=newFace();const fm=B(0xffffff,own,{map:c.F.t,tr:true,dw:false});const fg=new THREE.CylinderGeometry(HR*1.005,HR*1.005,HH*0.9,48,1,true,-0.82,1.64);const fc=new THREE.Mesh(fg,fm);fc.position.set(0,hc,0);fc.renderOrder=2;c.neck.add(fc);c.face=fc;
 const shd=new THREE.Mesh(new THREE.CircleGeometry(1.7*u,24),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.22,depthWrite:false}));shd.rotation.x=-PI/2;shd.position.y=0.005;g.add(shd);c.shadow=shd;
 c.lookT=[0,0];return c}
// ---------- animation ----------
function face(c,T,emo,ex={}){const p=Object.assign({},EMO[emo]||EMO.neutre,ex);
 // clignements naturels + micro-saccades du regard
 const ph=(T+(c.o.ph||0)*1.7);if(!ex.noblink&&p.eye>0.15){const b=(ph*0.43)%3.1;if(b<0.12)p.eye*=Math.abs(b-0.06)/0.06*0.9}
 if(!ex.fix){p.lx=(p.lx||0)+Math.sin(ph*0.9)*0.06+(Math.floor(ph*0.7)%3-1)*0.05;p.ly=(p.ly||0)+Math.sin(ph*1.3)*0.04}
 if(ex.speak){const v=visAt(T),e=cl(envAt(T)*1.4,0,1);p.open=v.open*ex.speak*(0.75+0.3*e);p.vw=v.vw;p.round=v.round;p.teeth=v.teeth;p.bite=v.bite;p.tongueUp=v.tongueUp;p.press=v.press;p.smile=(p.smile||0)*0.6}
 drawFace(c.F,p,c.o)}
function reset(c){c.corps.position.y=c.hipY;c.corps.rotation.set(0,0,0);c.chest.rotation.set(0,0,0);c.chest.scale.set(1,1,1);c.neck.rotation.set(0,0,0);
 for(const a of[-1,1]){c.arm[a].rotation.set(0,0,0);c.elb[a].rotation.set(0,0,0);c.hand[a].rotation.set(0,0,0);c.leg[a].rotation.set(0,0,0);c.knee[a].rotation.set(0,0,0)}c.shadow.visible=true}
// respiration, transfert de poids, tête vivante ; frozen=true : tout figé
function idle(c,T,frozen=false,k=1){reset(c);if(frozen)return;const ph=T+(c.o.ph||0)*2.3;
 const br=Math.sin(ph*1.6);c.chest.scale.set(1+br*0.008,1+br*0.012,1+br*0.01);c.chest.rotation.x=br*0.012;
 const ws=Math.sin(ph*0.5)*k;c.corps.rotation.z=ws*0.025;c.corps.position.x=ws*0.01;c.leg[-1].rotation.z=-ws*0.025;c.leg[1].rotation.z=-ws*0.025;c.knee[ws>0?1:-1].rotation.x=Math.abs(ws)*0.08;
 c.neck.rotation.set(Math.sin(ph*0.8)*0.025,Math.sin(ph*0.6)*0.05,Math.sin(ph*0.9)*0.025);
 for(const a of[-1,1]){c.arm[a].rotation.set(Math.sin(ph*1.6+a)*0.02,0,a*0.05+br*0.01*a);c.elb[a].rotation.x=-0.12}}
// bras : épaule (x avant/arrière, z écarté), coude (plié vers l'avant) ; L = gauche du perso
function arms(c,lx,lz,rx,rz,ly=0,ry=0,le=0.15,re=0.15){c.arm[-1].rotation.set(lx,ly,-lz);c.arm[1].rotation.set(rx,ry,rz);c.elb[-1].rotation.x=-le;c.elb[1].rotation.x=-re}
function walk(c,T,sp=1,amp=0.5){const w=T*6.5*sp;for(const a of[-1,1]){const s=Math.sin(w+(a>0?0:PI));c.leg[a].rotation.x=s*amp;c.knee[a].rotation.x=Math.max(0,-Math.cos(w+(a>0?0:PI)))*amp*1.3;c.arm[a].rotation.x=-s*amp*0.7;c.elb[a].rotation.x=-0.3-Math.max(0,s)*0.3}
 c.corps.position.y=c.hipY+Math.abs(Math.cos(w))*0.03*c.u/0.235;c.chest.rotation.x=0.05;c.corps.rotation.y=Math.sin(w)*0.06}
function look(c,ry,rx=0,rz=0){c.neck.rotation.set(rx,ry,rz)}
// geste de parole (main qui accompagne)
function gest(c,T,a=1,amt=1){const ph=T*2.2+(c.o.ph||0);c.arm[a].rotation.x=-0.7-0.25*Math.sin(ph)*amt;c.arm[a].rotation.z=a*(0.15+0.1*Math.sin(ph*1.3));c.elb[a].rotation.x=-1.1-0.3*Math.sin(ph*1.7)*amt;c.hand[a].rotation.z=0.3*Math.sin(ph*1.1)}
function put(c,par,x,z,ry=0,y=0){c.g.visible=true;if(c.g.parent!==par)par.add(c.g);c.g.position.set(x,y,z);c.g.rotation.set(0,ry,0)}
export {visAt,perso,face,idle,arms,walk,look,gest,put,envAt,EMO,reset};
