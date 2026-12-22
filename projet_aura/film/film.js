// L'AURA — scène test (Huss + lapins). Chaque séquence : décor avec les persos -> la caméra avance -> l'action.
import {THREE,S,cam,L,H,PI,cl,lerp,ease,sm,M,B,mesh,SPH,tex,glow} from './base.js';
import {hum,lapin,reset,crouch,stance,idle,walk,face,put,bx,sitG,sitS} from './persos.js';
import {scooter,bagnole,pigeon} from './engins.js';
import {TL} from './timeline.js';
import {G,CZ,RZ} from './place.js';
import {render as post} from './post.js';
S.fog=new THREE.Fog(0xc4e6ff,45,210);
const HE=new THREE.HemisphereLight(0xdcefff,0xd8b890,1.55);S.add(HE);const SUN=new THREE.DirectionalLight(0xfff0d0,3.0);SUN.castShadow=true;SUN.shadow.mapSize.set(2048,2048);SUN.shadow.bias=-0.0005;SUN.shadow.normalBias=0.03;S.add(SUN,SUN.target);const FI=new THREE.DirectionalLight(0xa8c8ff,0.55);FI.position.set(10,6,14);S.add(FI);
function sun(x,z,r){SUN.position.set(x-13,24,z+16);SUN.target.position.set(x,0,z);const c=SUN.shadow.camera;c.left=c.bottom=-r;c.right=c.top=r;c.near=2;c.far=70;c.updateProjectionMatrix()}
// ---------- temps (secondes) ----------
const TT={h:TL.h,cd:TL.cd,pat:TL.pat,mus:TL.mus,fin:TL.finpat};const HD=[0.012,0.222,0.417,0.759,0.969,1.164];let HIT=HD.map(t=>TT.h+t+0.03);
const setT=(h,pat,mus,fin)=>{TT.h=h;TT.pat=pat;TT.mus=mus;TT.fin=fin;HIT=HD.map(t=>h+t+0.03)};const T0=()=>setT(TL.h,TL.pat,TL.mus,TL.finpat);
const beat=T=>(T-TT.mus-0.19)/0.51;const W=(l,i=0)=>TL.lines[l].w[i],E=l=>TL.lines[l].e;
// ---------- compteurs d'aura ----------
function label(){const c=document.createElement('canvas');c.width=320;c.height=112;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false}));s.renderOrder=5;S.add(s);
 return{s,set(n,neg){const co=neg==='z'?'#aab0bd':neg?'#ff5a5a':'#ffcf3a';const k=n+(neg?'n'+neg:'');if(this.k===k)return;this.k=k;const g=c.getContext('2d');g.clearRect(0,0,320,112);g.fillStyle='rgba(20,14,48,.9)';g.beginPath();g.roundRect(6,10,308,92,46);g.fill();g.strokeStyle=co;g.lineWidth=7;g.stroke();G.bolt(g,58,56,0.72,co);g.fillStyle='#fff';g.font='900 56px Arial Black';g.textAlign='center';g.textBaseline='middle';g.fillText(typeof n==='number'?n.toLocaleString('fr-FR').replace(/\s/g,' '):n,194,60,216);t.needsUpdate=true}}}
// ---------- flammes d'aura ----------
const FL=[0,1,2,3].map(q=>tex(256,384,(g,w,h)=>{const cx=w/2;for(let k=0;k<13;k++){const a=(k/12-0.5)*2,x=cx+a*w*0.37,hh=h*(0.90-0.42*a*a)*(0.80+0.20*Math.sin(k*2.6+q*PI/2)),ww=w*0.115;const gr=g.createLinearGradient(0,h,0,h-hh);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.18,'rgba(255,255,255,.62)');gr.addColorStop(.7,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,.1)');g.fillStyle=gr;const lean=a*w*0.05+6*Math.sin(k*1.9+q*PI/2);g.beginPath();g.moveTo(x-ww,h);g.bezierCurveTo(x-ww*1.3,h-hh*0.45,x+lean-ww*0.5,h-hh*0.62,x+lean,h-hh);g.bezierCurveTo(x+lean+ww*0.4,h-hh*0.62,x+ww*1.3,h-hh*0.45,x+ww,h);g.fill()}}));
function flame(col){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:FL[0],color:col,transparent:true,depthWrite:false,opacity:0,fog:false}));s.center.set(0.5,0.04);S.add(s);return s}
const PARTS=[];for(let i=0;i<60;i++){const s=glow(S,0,0,0,0.3,0xffd84a,0);PARTS.push(s)}let pn=0;
// ---------- personnages ----------
const HB=0x1f3fd0;const HUSS=[0,1,2,3,4].map(i=>hum({h:[1.12,1.0,1.0,0.95,0.95][i],top:HB,shirt:'huss',pant:0x1a2f96,shoe:0xffffff,beanie:HB,cuff:0x18309e,skin:[0xf2c9a2,0xe0a878,0xf4d0ae,0xc98a5a,0xf0c49a][i],hair:0x3a2416,brow:0x2a1a12,ph:i*0.9}));
const HP0=[[0,9.3],[-1.75,8.2],[1.75,8.2],[-3.3,7.0],[3.3,7.0]];
const LAP=[0,1,2,3,4].map(i=>lapin({h:[1.36,1.08,1.08,1.0,1.0][i],fur:[0xa06f40,0x8b6a4c,0xb98a5a,0x7f6a5a,0xc49a6c][i],dark:[0x4a2c16,0x3f2c1e,0x6a4426,0x3a302a,0x7a5230][i],chain:i===0,shades:i===3,scarf:[0,0x2a9a6a,0x3f6fd0,0,0xd04a8a][i],ph:i*0.8}));
const LP0=[[0,RZ+1.7],[-1.95,RZ+0.5],[1.95,RZ+0.5],[-3.35,RZ-1.3],[3.35,RZ-1.3]];
const CC=[[0x7a6af0,'plaid','boy'],[0x3fb86a,'stripe','long'],[0xffc23a,'star','short'],[0xa05ad8,'plaid','bun'],[0x35b0d8,'hoodie','afro'],[0xf06a9a,'stripe','long'],[0x4a5a7a,'plaid','short'],[0xf08a2a,'star','boy']];
const CROWD=[...Array(26)].map((_,i)=>{const [t,s,st]=CC[(i*3+(i>>3))%8];return hum({h:0.86+((i*7)%5)*0.045,top:t,shirt:s,style:st,pant:[0x2f3d5c,0x4a3a2a,0x3a3a42,0x2a5a7a][i%4],shoe:[0xffffff,0xd8433a,0x2a2a30][i%3],hair:[0x3a2416,0xc98a3a,0x1c1614,0x8a4a24,0xe0c070][(i*2)%5],skin:[0xf2c9a2,0xc98a5a,0xf6d6b8,0x8a5a3a,0xe0a878][(i*3)%5],lashes:st==='long'||st==='bun',must:i%9===6?0x3a2416:0,shades:i%7===3,short:i%3===1,ph:i*0.61})});
const boul=hum({h:1.0,top:0xf3f0e8,shirt:'apron',pant:0x3a4a6a,style:'short',hair:0x5a3420,must:0x5a3420,toque:1,ph:0.4});
// ---------- nouveaux personnages ----------
const HERO=hum({h:0.98,top:0xe8372f,shirt:'hoodie',pant:0x2f3d5c,shoe:0xffffff,style:'boy',hair:0x6a4024,skin:0xf6d3b3,pack:0x2f6fd0,shades:1,ph:0.2});
const ROI=hum({h:1.08,top:0xffffff,sleeve:0xffffff,shirt:'suit',pant:0xffffff,shoe:0xffc21a,style:'boy',hair:0xe8b84a,skin:0xf2c9a2,shades:1,chain:1,ph:0.5});
const MAMIE=hum({h:0.92,top:0x1b1b24,sleeve:0x1b1b24,shirt:'leo',pant:0x7a2ad0,shoe:0xffc21a,style:'bun',hair:0xf3f1f7,brow:0xb8b4c4,skin:0xf4cfb4,shades:1,chain:2,boa:0xff5ab8,cigar:1,lashes:1,ph:0.3});
const GANG=hum({h:1.12,top:0x16161c,shirt:'',pant:0x23232c,shoe:0xf4f4f4,cap:0xb01a2a,hair:0x1c1614,skin:0xe6b88c,shades:1,chain:2,must:0x1c1614,ph:0.7});
const TK=[0,1,2,3,4].map(i=>hum({h:[1.08,1.0,1.0,0.96,0.96][i],top:[0xff2ea6,0x3affc8,0xffe21a,0x6a5aff,0xff7a1e][i],shirt:['star','stripe','star','plaid','stripe'][i],pant:[0x16161c,0xf4f4f8,0x16161c,0xf4f4f8,0x2a2a3a][i],shoe:[0x3affc8,0xff2ea6,0xff2ea6,0xffe21a,0x3affc8][i],short:1,style:'crete',hair:[0x1c1614,0xe0c070,0x3a2416,0x1c1614,0x8a4a24][i],hair2:[0xff4ad0,0x3affc8,0xffe21a,0x5aa0ff,0xff7a1e][i],skin:[0xf2c9a2,0xf6d6b8,0xc98a5a,0xf2c9a2,0xe0a878][i],shades:i%2===0,phones:i===3?0xff2ea6:0,ph:i*0.7}));
const MINI=hum({h:0.62,top:0xffc928,shirt:'star',pant:0x3a7ad0,shoe:0xe8372f,style:'short',hair:0x8a5a2e,skin:0xf6d6b8,ph:1.1});
const NEWP=[HERO,ROI,MAMIE,GANG,...TK,MINI];

const ALL=[...HUSS,...LAP,...CROWD,boul,...NEWP];for(const c of ALL){c.lab=label();c.fl=flame(c.lapin?0xff9a2a:(HUSS.includes(c)?0x58b4ff:0xffd23a));c.n0=c.lapin?640:(HUSS.includes(c)?520:20+((ALL.indexOf(c)*37)%160))}
const POP=[0,1,2,3,4,5].map(()=>label());
HERO.n0=0;HERO.zero=1;ROI.n0=8200;MAMIE.n0=1200;GANG.n0=900;MINI.n0=35;TK.forEach((c,i)=>c.n0=320-i*30);boul.n0=640;
const SC=scooter(),CAR=bagnole(),PIG=pigeon();
const BAG=[-1,1].map(s=>{const g=new THREE.Group();boul.hand[s].add(g);const m=mesh(new THREE.CapsuleGeometry(0.075,0.95,6,14),M(0xd9923a),0,-0.08,0.42,g,0);m.rotation.x=PI/2;for(let i=0;i<5;i++){const q=mesh(bx(0.13,0.02,0.05,0.008),M(0xf6d49a),0,-0.005,0.05+i*0.19,g,0);q.rotation.y=0.5}g.visible=false;return g});
// cœurs, confettis, onde
const HRT=tex(128,128,(g)=>{g.fillStyle='#ff3a6a';g.strokeStyle='#fff';g.lineWidth=9;g.lineJoin='round';g.beginPath();g.moveTo(64,112);g.bezierCurveTo(10,72,8,20,40,18);g.bezierCurveTo(56,18,64,34,64,40);g.bezierCurveTo(64,34,72,18,88,18);g.bezierCurveTo(120,20,118,72,64,112);g.closePath();g.stroke();g.fill()});
const HEARTS=[...Array(26)].map(()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:HRT,transparent:true,depthWrite:false,fog:false}));s.visible=false;s.renderOrder=4;S.add(s);return s});
function hearts(T,t0,x,z,n=26){for(let i=0;i<n;i++){const s=HEARTS[i],q=(T-t0)*0.75-i*0.05;if(q<0)continue;const k=(q+i*0.31)%1;s.visible=true;const a=i*2.4;s.position.set(x+Math.cos(a)*(0.9+0.7*((i*7)%5)/5)*1.1,1.5+k*2.6,z+Math.sin(a)*0.9+0.4);s.scale.setScalar((0.24+0.1*(i%3))*Math.min(1,k*6));s.material.opacity=1-sm(0.7,1,k);s.material.rotation=0.25*Math.sin(T*3+i)}}
const NC=340,CF=new THREE.InstancedMesh(new THREE.PlaneGeometry(0.11,0.17),new THREE.MeshBasicMaterial({side:THREE.DoubleSide,fog:false}),NC);CF.frustumCulled=false;S.add(CF);const O3=new THREE.Object3D();const CFC=[0xffd52e,0xffb01e,0xfff0a0,0xff5a8a,0x5ac8ff,0x8a5aff].map(c=>new THREE.Color(c));
const H1=i=>{const v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v)};
// pluie de confettis autour de (x,z) ; or = tout doré
function pluie(T,t0,x,z,R0=5,or=0,gros=1){CF.visible=true;const d=T-t0;for(let i=0;i<NC;i++){const v=0.9+H1(i)*0.8,y0=5+H1(i+400)*7,y=y0-d*v*1.7;const a=H1(i+90)*PI*2,r=Math.sqrt(H1(i+200))*R0;O3.position.set(x+Math.cos(a)*r+0.25*Math.sin(d*2+i),y<0.05?-5:y,z+Math.sin(a)*r);O3.rotation.set(d*3*v+i,d*2+i*2,i);O3.scale.setScalar(gros);O3.updateMatrix();CF.setMatrixAt(i,O3.matrix);CF.setColorAt(i,CFC[or?i%3:i%6])}CF.instanceMatrix.needsUpdate=true;CF.instanceColor.needsUpdate=true}
// éclats : tout part du point (x,y,z) puis retombe en pluie d'or
function eclats(T,t0,x,y,z){CF.visible=true;const d=Math.max(0,T-t0);for(let i=0;i<NC;i++){const a=H1(i)*PI*2,e=(H1(i+50)-0.25)*1.5,v=2.5+H1(i+99)*8,k=(1-Math.exp(-d*2.6))/2.6;const px=x+Math.cos(a)*Math.cos(e)*v*k,pz=z+Math.sin(a)*Math.cos(e)*v*k*0.9,py=y+(Math.sin(e)*v+3.2)*k-0.55*d*d*0.8;O3.position.set(px+0.12*Math.sin(d*3+i),py<0.1?-5:py,pz);O3.rotation.set(d*5+i,d*3+i*2,i);O3.scale.setScalar(0.55+H1(i+7)*0.75);O3.updateMatrix();CF.setMatrixAt(i,O3.matrix);CF.setColorAt(i,CFC[i%3])}CF.instanceMatrix.needsUpdate=true;CF.instanceColor.needsUpdate=true}
const ONDE=[0,1,2].map(()=>{const m=new THREE.Mesh(new THREE.RingGeometry(0.86,1,72),new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,fog:false}));m.rotation.x=-PI/2;S.add(m);return m});
const HALO=glow(S,0,0,0,1,0xffe08a,0);const PL=new THREE.PointLight(0xffd070,0,26,1.4);S.add(PL);
function boom(T,t0,x,y,z){const d=T-t0;ONDE.forEach((m,i)=>{const q=(d-i*0.16)/1.5;m.visible=q>0&&q<1;m.position.set(x,G.SY+0.06+i*0.01,z);m.scale.setScalar(0.3+22*out(cl(q,0,1)));m.material.opacity=0.85*(1-cl(q,0,1))});HALO.visible=true;HALO.position.set(x,y,z);HALO.scale.setScalar(2+9*Math.exp(-d*1.6)*sm(0,0.12,d));HALO.material.opacity=d<0?0:0.95*Math.exp(-d*1.5);PL.position.set(x,2.6,z+1);PL.intensity=d<0?0:12+75*Math.exp(-d*1.3)}
const LSC=new THREE.PointLight(0xffe2b0,0,20,1.3);LSC.position.set(0.5,5.2,RZ+8.5);S.add(LSC);
// ---------- ambiance : jour / soir ----------
let soirK=-1;function ambiance(k){G.soir(k);S.fog.color.setHex(k?0xc86a8a:0xc4e6ff);HE.color.setHex(k?0xa08cf0:0xdcefff);HE.groundColor.setHex(k?0x8a5a6a:0xd8b890);HE.intensity=k?1.25:1.55;SUN.color.setHex(k?0xff9a62:0xfff0d0);SUN.intensity=k?1.25:3.0;FI.color.setHex(k?0xb06aff:0xa8c8ff);FI.intensity=k?0.8:0.55;LSC.intensity=k?34:0;LSC.position.set(0.5,5.2,RZ+8.5);FI.position.set(10,6,14)}
const revers=()=>{LSC.position.set(0.3,4.6,RZ+2.5);FI.position.set(3,6,-14);FI.intensity=1.5};
// ---------- gestes en plus ----------
const mix=(c,k)=>k;
function applaudit(c,T){const q=Math.abs(Math.sin(T*9+c.ph));for(const a of[-1,1]){c.arm[a].rotation.set(-1.15,0,-a*(0.10+0.34*q));c.elb[a].rotation.set(-0.65,0,-a*0.35)}crouch(c,0.12*c.u*q)}
function rigole(c,T){const q=Math.abs(Math.sin(T*8.5+c.ph*3));crouch(c,0.22*c.u*q);c.chest.rotation.x=-0.12+0.2*q;c.neck.rotation.x=-0.22+0.2*q;const pt=Math.floor(c.ph*3)%2;c.arm[1].rotation.set(pt?-1.45:-0.75,0,pt?0:-0.45);c.elb[1].rotation.set(pt?-0.1:-1.35,0,pt?0:-0.4);c.arm[-1].rotation.set(-0.7,0,0.42);c.elb[-1].rotation.set(-1.4,0,0.4);face(c,T,'rit')}
function fige(c,T,k='neutre'){idle(c,T,0.15);face(c,T,k)}
function bagu(T){BAG.forEach(b=>b.visible=true)}
function tenue(c,ax,az,ex,ez){for(const a of[-1,1]){c.arm[a].rotation.set(ax,0,a*az);c.elb[a].rotation.set(ex,0,a*ez)}}
function tck(c,i,T){const bt=T*2.13+0.0*i,u=c.u;reset(c);const dn=0.5+0.5*Math.cos(bt*2*PI),sw=Math.sin(bt*PI+i*0);crouch(c,(0.12+0.34*dn)*u,0.30*u*sw);stance(c,0.20);c.chest.rotation.set(0.05,0.35*sw,0.08*sw);c.neck.rotation.set(0.05*dn,-0.25*sw,-0.08*sw);const m=Math.floor(bt/4)%2;
 for(const a of[-1,1]){const f=bt*PI+(a>0?0:PI),s=Math.sin(f),co=Math.cos(f);if(m===0){c.arm[a].rotation.set(-0.25-0.2*s,0,a*(2.0+0.75*s));c.elb[a].rotation.set(-0.5-0.3*co,0,a*(1.35+0.55*co))}else{c.arm[a].rotation.set(-1.35+0.45*s,0,-a*0.12+0.35*co);c.elb[a].rotation.set(-1.0-0.6*co,0,-a*0.55)}}}
// mamie sur son scooter
function mamie(T,x,z,ry,dist,bass,o={}){SC.c=0;SC.y=o.y||0;SC.set(x,z,ry,dist,bass);const c=MAMIE,yy=SC.y;const off=-0.20;c.g.visible=true;c.y0=yy;c.g.position.set(x+Math.sin(ry)*off,yy,z+Math.cos(ry)*off);c.g.rotation.set(0,ry,0);sitS(c,0.80,1);const nod=o.nod??1;const q=0.5+0.5*Math.cos((T-(o.t0||0))*2*PI*1.5);c.chest.rotation.set(0.10+0.03*q*nod,0,0.05*nod*Math.sin((T-(o.t0||0))*PI*1.5));
 for(const a of[-1,1]){c.arm[a].rotation.set(-1.20,0,-a*0.24);c.elb[a].rotation.set(-0.12,0,0)}if(o.leve){const k=o.leve;c.arm[1].rotation.set(lerp(-1.2,-0.2,k),0,lerp(-0.24,2.5,k));c.elb[1].rotation.set(0,0,lerp(0,0.4,k))}
 c.neck.rotation.set(-0.08+0.16*q*nod+(o.nx||0),o.ny||0,0);const lu=o.lun||0;c.shd.position.y=c.headC+(0.1-0.30*lu)*c.u;c.shd.position.z=(0.64+0.05*lu)*c.u;face(c,T,o.f||'cool',o.lx||0);c.shadow.visible=false}
function dansH(c,T,k=1){const q=0.5+0.5*Math.sin(T*2*PI*1.5+c.ph*6);crouch(c,0.25*c.u*q*k);for(const a of[-1,1]){c.arm[a].rotation.set(-0.4,0,a*(2.3+0.3*q));c.elb[a].rotation.set(0,0,a*0.3)}}

// ---------- poses des habitants ----------
function flex(c,T,k=1){const q=0.5+0.5*Math.sin(T*5+c.ph);for(const a of[-1,1]){c.arm[a].rotation.set(0,0,a*1.45*k);c.elb[a].rotation.set(0,0,a*(1.45+0.35*q)*k)}c.chest.rotation.x=-0.08*k}
function cross(c){for(const a of[-1,1]){c.arm[a].rotation.set(a>0?-0.62:-0.95,0,-a*0.34);c.elb[a].rotation.set(0,0,-a*(a>0?1.12:1.42))}c.chest.rotation.x=-0.1;c.neck.rotation.x=-0.1}
function sky(c,T){c.arm[1].rotation.set(0,0,2.75);c.elb[1].rotation.set(0,0,0);c.arm[-1].rotation.set(0.1,0,-0.35);c.elb[-1].rotation.set(-1.2,0,0);c.corps.rotation.z=-0.08;c.neck.rotation.x=-0.25}
function squat(c,T){const q=0.5-0.5*Math.cos(T*4.2+c.ph);crouch(c,0.75*c.u*q);stance(c,0.22);for(const a of[-1,1]){c.arm[a].rotation.set(-1.45*(0.4+0.6*q),0,a*0.1);c.elb[a].rotation.set(-0.15,0,0)}}
function bras(c,T){const t=T*2.05+c.ph*0.0;const b=Math.abs(Math.sin(t*PI/2));crouch(c,0.28*c.u*(1-b),0.12*c.u*Math.sin(t*PI/2));for(const a of[-1,1]){c.arm[a].rotation.set(0,0,a*(2.45+0.25*Math.sin(t*PI)));c.elb[a].rotation.set(0,0,a*0.35)}}
const PO=[flex,cross,sky,squat];const EMOJ=['fier','cool','cool','effort'];
// habitants autour du terrain et de la scène, à des places fixes : [x,z,direction,pose]
const SPOT=[[-6.7,12.2,1.2,0],[6.7,11.6,-1.2,1],[-6.6,8.3,1.4,3],[6.6,8.9,-1.4,2],[-6.5,2.6,0.8,2],[6.5,2.4,-0.8,0],[-7.6,-7.2,0.9,1],[7.6,-7.0,-0.9,3],[-7.9,-10.6,1.4,0],[7.9,-10.8,-1.4,2],[-7.7,-14.2,1.6,3],[7.6,-15.6,-1.6,1],[-5.3,-0.6,0.4,0],[5.3,-0.8,-0.4,1],[-9.6,4.4,0.9,-1],[9.6,3.6,-0.9,-1]];
function crowd(T,mode=0,skip=[]){for(let i=0;i<SPOT.length;i++){if(skip.includes(i))continue;const c=CROWD[i],[x,z,r,p]=SPOT[i];put(c,x,z,r);idle(c,T);if(mode&&z<1&&p>=0){c.g.rotation.y=Math.atan2(-x,RZ-z);bras(c,T-TT.mus-0.19);face(c,T,'rit')}else if(p>=0){PO[p](c,T);face(c,T,EMOJ[p])}else face(c,T,'content');mark(c,T,1,p>=0?0.55:0)}
 // promeneurs, loin derrière le terrain
 for(let j=0;j<4;j++){if(skip.includes(20+j))continue;const c=CROWD[22+j],d=j%2?-1:1,v=1.0+0.15*j;const x=((((d*v*T+j*5.3)%19)+19)%19)-9.5;put(c,x,[-20.2,-21.6,-22.6,-19.4][j],d*PI/2);walk(c,T,v);face(c,T,'content');mark(c,T,1,0)}}
// spectateurs de dos, devant la scène
const FRONT=[[-1.25,-4.0],[1.3,-3.9],[-2.5,-4.3],[2.6,-4.2],[-3.7,-3.7],[3.8,-3.8]];
function front(T,dance){FRONT.forEach(([x,z],i)=>{const c=CROWD[16+i];put(c,x,z,PI+Math.atan2(x,z-RZ)*1.0);idle(c,T);if(dance)bras(c,T-TT.mus-0.19);face(c,T,'rit');mark(c,T,0,0)})}
function mark(c,T,on=1,fl=0,n=null,col=1){c.useLab=on;c.useFl=fl;c.n=n}
// ---------- Huss : tranchant de la main, droite 1-2-3, gauche 1-2-3 ----------
function chop(c,T,off){idle(c,T,0.3);const t=T-off;let arm=0,k=0,pr=1;const side=i=>i<3?-1:1;
 // k = 0 main levée, 1 main frappée ; la main monte avant, claque pile sur le son, repart
 let act=t<HIT[2]+0.17?-1:1;const hs=act<0?HIT.slice(0,3):HIT.slice(3);for(const h of hs){const d=t-h;if(d>-0.085&&d<=0)k=Math.max(k,Math.pow((d+0.085)/0.085,2));else if(d>0&&d<0.11)k=Math.max(k,1-ease(d/0.11))}
 const raise=act<0?sm(HIT[0]-0.42,HIT[0]-0.12,t):sm(HIT[2]+0.17,HIT[3]-0.09,t);const down=act>0?sm(HIT[5]+0.10,HIT[5]+0.33,t):0;const low=act>0?0:sm(HIT[2]+0.08,HIT[2]+0.17,t);if(t>HIT[5]||(act<0&&t>HIT[2]))k=1;
 const up=raise*(1-down)*(1-low);const a=act,o=-a;crouch(c,(0.10+0.26*k)*c.u*Math.max(up,0.3));stance(c,0.13);
 c.arm[a].rotation.set(lerp(-0.1,lerp(-2.75,-1.2,k),up),0,lerp(a*0.08,-a*0.22,up));c.elb[a].rotation.set(lerp(-0.2,lerp(-0.95,-0.12,k),up),0,0);
 c.arm[o].rotation.set(lerp(-0.1,-0.35,up),0,o*lerp(0.08,0.3,up));c.elb[o].rotation.set(lerp(-0.2,-1.35,up),0,0);
 c.chest.rotation.set(0.05+0.2*k*up,-a*(-0.22+0.5*k)*up,0);c.neck.rotation.set(-0.05-0.1*k,a*(-0.2+0.4*k)*up*0.8,0);
 if(down>0){for(const s of[-1,1]){const A=c.arm[s].rotation,E=c.elb[s].rotation;A.set(lerp(A.x,s>0?-0.62:-0.95,down),0,lerp(A.z,-s*0.34,down));E.set(lerp(E.x,0,down),0,lerp(E.z,-s*(s>0?1.12:1.42),down))}c.chest.rotation.x=lerp(c.chest.rotation.x,-0.1,down);c.neck.rotation.x=lerp(c.neck.rotation.x,-0.14,down)}
 const near=HIT.some(h=>t>h-0.02&&t<h+0.13);face(c,T,near?'huss':(t>HIT[5]+0.14?'cool':'fier'))}
function band(T){HUSS.forEach((c,i)=>{const [x,z]=HP0[i];put(c,x,z,-x*0.07,0.085);if(T<HIT[0]-0.45){idle(c,T);const b=0.5-0.5*Math.cos(T*2*PI*1.9);crouch(c,0.12*c.u*b);stance(c,0.13);for(const a of[-1,1]){c.arm[a].rotation.set(-0.1,0,a*0.12);c.elb[a].rotation.set(-0.35-0.2*b,0,0)}c.neck.rotation.x=0.12*b;face(c,T,'fier')}else chop(c,T,[0,0.012,0.02,0.03,0.022][i]);
  const g=sm(HIT[0],HIT[5],T);mark(c,T,1,0.35+0.65*g,Math.round(c.n0+[0,60,30,90,40][i]+HIT.filter(h=>T>h+0.03).length*(i?50:100)))})}
// ---------- lapins ----------
function dance(c,i,T){const bt=beat(T),m=Math.floor(cl(bt,0,99)),u=c.u;reset(c);const dn=0.5+0.5*Math.cos(bt*2*PI);let sw=Math.sin(bt*PI),end=sm(7.35,7.6,bt);const mv=m<2?0:m<4?1:m<6?2:0;
 crouch(c,(0.08+0.30*dn)*u*(1-end*0.7),0.24*u*sw*(1-end));stance(c,0.1);c.corps.rotation.z=-0.10*sw*(1-end);c.chest.rotation.set(0.05*dn,0.18*sw*(1-end),0.05*sw);c.neck.rotation.set(0.1*dn-0.05,-0.1*sw,-0.10*sw);
 for(const a of[-1,1]){let ax,az,ex,ez;if(mv===0){const q=0.5+0.5*Math.sin(bt*PI+(a>0?0:PI));ax=-0.5-2.0*q;az=a*0.35;ex=-0.9+0.5*q;ez=0}else if(mv===1){ax=-0.15;az=a*(2.35+0.3*Math.sin(bt*PI*1.0)*a);ex=0;ez=a*(0.25+0.25*dn)}else{const q=Math.sin(bt*PI);ax=-1.25;az=a*0.15+0.65*q;ex=-0.55-0.3*dn;ez=0}
  c.arm[a].rotation.set(ax,0,az);c.elb[a].rotation.set(ex,0,ez);if(end>0){c.arm[a].rotation.set(lerp(ax,-1.0,end),0,lerp(az,-a*0.1,end));c.elb[a].rotation.set(lerp(ex,-0.45,end),0,lerp(ez,-a*1.35,end))}
  const lag=Math.cos((bt-0.22)*2*PI),ls=Math.sin((bt-0.2)*PI);c.ear[a].rotation.set(-0.08+0.16*lag,0,-a*0.14+0.16*ls);c.earT[a].rotation.set(0.12+0.42*Math.cos((bt-0.36)*2*PI),0,0.26*Math.sin((bt-0.35)*PI))}
 c.jawK=mv===1?1.2:0.5+0.5*dn;face(c,T,end>0.5?'cool':mv===1?'rit':'fier')}
function rabbits(T){LAP.forEach((c,i)=>{const [x,z]=LP0[i];const y=G.SY+0.035;let ry=-x*0.05;if(T<TT.mus+0.05){const tn=[0.0,0.14,0.18,0.28,0.32][i];const k=ease(cl((T-TT.pat-0.02-tn*0.7)/0.42,0,1));ry=lerp(PI,-x*0.05,k);put(c,x,z,ry,y);idle(c,T,0.6);const mid=Math.sin(k*PI);crouch(c,(0.05+0.2*mid)*c.u);for(const a of[-1,1]){c.arm[a].rotation.set(-0.95*k,0,lerp(a*0.25,-a*0.1,k));c.elb[a].rotation.set(-0.45*k,0,-a*1.35*k);c.ear[a].rotation.set(-0.08,0,-a*0.14-0.5*mid);c.earT[a].rotation.set(0.1,0,-0.75*Math.sin(cl(k*1.0,0,1)*PI*1.0)+0.35*Math.sin(cl((T-TT.pat-0.45-tn*0.7)/0.3,0,1)*PI))}
   c.neck.rotation.y=0.35*mid;c.jawK=T>TT.pat+0.05&&T<TT.pat+0.8&&i===0?1.5:0.4;face(c,T,k>0.7?'cool':'content')}else{put(c,x,z,ry,y);dance(c,i,T)}
  const g=sm(TT.mus,TT.fin-1,T);mark(c,T,1,T<TT.pat+0.3?0.15:0.5+0.5*g,Math.round(c.n0+i*40+g*2400/(i+1)+(T>TT.pat+0.4?100:0)))})}
// ---------- caméra ----------
const V=new THREE.Vector3();function CAM(p,A,Bp,la,lb,fa,fb,e=ease){const k=e(cl(p,0,1));cam.position.set(lerp(A[0],Bp[0],k),lerp(A[1],Bp[1],k),lerp(A[2],Bp[2],k));cam.lookAt(lerp(la[0],lb[0],k),lerp(la[1],lb[1],k),lerp(la[2],lb[2],k));cam.fov=lerp(fa,fb??fa,k)}
const out=u=>1-Math.pow(1-u,3);
const SH=[];const P=(t,f,s)=>SH.push([t,f,s||0]);
let popOn=0;
// 1 — la ville entière : la Tour de l'Aura, la place, tout le monde brille ; la grue descend vers eux
P(0,(p,T)=>{sun(0,2,26);crowd(T);band(T);rabbits(T);CAM(p,[4.5,15.5,33],[2.6,6.2,25.5],[0,9.5,-18],[0,7.4,-14],52,56)});
// 2 — trois habitants qui farment, la tour au-dessus d'eux
const TRIO=[[0,-1.5,13.7,0.25,0],[1,0.05,15.0,0.05,1],[2,1.5,13.6,-0.25,2]];
const trio=T=>{TRIO.forEach(([i,x,z,r,p])=>{const c=CROWD[i];put(c,x,z,r,0.0);idle(c,T);PO[p](c,T);face(c,T,EMOJ[p]);const g=sm(1.6,2.9,T);mark(c,T,1,0.3+0.7*g,Math.round(c.n0+g*(180+i*60)))})};
P(1.62,(p,T)=>{sun(0,12,14);crowd(T,0,[0,1,2]);band(T);rabbits(T);trio(T);CAM(p,[1.2,1.9,22.8],[0.6,1.6,21.0],[0.05,3.2,12],[0.0,2.5,13],54,52)});
// 3 — « tout le monde s'entraîne » : une rangée en cadence devant les boutiques, le boulanger compris
// ===== L02 — ce que donne l'aura =====
const HAIE=[[-2.0,18.9,0],[2.0,18.4,1],[-2.1,17.1,2],[2.1,16.7,3],[-2.2,15.4,4],[2.2,15.2,5],[-3.4,18.0,6],[3.4,17.5,7]];
function haie(T,xr,zr){HAIE.forEach(([x,z,i])=>{const c=CROWD[i];put(c,x,z,Math.atan2(xr-x,zr-z));idle(c,T);if(i%3===0){dansH(c,T,0.8);face(c,T,'rit')}else{applaudit(c,T);face(c,T,i%3===1?'wow':'rit')}mark(c,T,1,0)})}
const HS=[0,1,2,3,4,5,6,7];
// 2a — il descend la place entre deux rangées de fans, la tour derrière lui
P(TL.l02,(p,T)=>{sun(0,14,18);crowd(T,0,HS);band(T);const z=15.2+(T-TL.l02)*1.25;haie(T,0,z);put(ROI,0,z,0);walk(ROI,T,1.25,0.62);ROI.neck.rotation.x=-0.06;face(ROI,T,'cool');ROI.ls=1.35;mark(ROI,T,1,1,8200+Math.floor((T-TL.l02)*9)*50);CAM(p,[1.4,1.5,25.6],[0.7,1.25,22.6],[0,3.1,12],[0,2.35,17],52,50)});
// 2b — possibilités, opportunités : les portes s'ouvrent devant lui, on lui tend tout
P(W('L02',7)-0.12,(p,T)=>{sun(9,20,13);crowd(T,0,[...HS]);const t=T-(W('L02',7)-0.12),x=5.6+Math.min(t*1.35,4.5);put(ROI,x,20,PI/2);walk(ROI,T,1.35,0.62);face(ROI,T,'cool');ROI.ls=1.2;mark(ROI,T,1,1,8650+Math.floor(t*9)*50);G.porte(sm(0.35,0.95,t));
 [[boul,9.9,21.75,PI],[CROWD[1],9.9,18.3,0],[CROWD[5],8.2,22.6,2.6]].forEach(([c,cx,cz,r],i)=>{put(c,cx,cz,r+(i===0?0.4:-0.0));idle(c,T);if(i<2){const k=sm(0.2,0.8,t);c.corps.rotation.x=0.42*k;c.neck.rotation.x=-0.3*k;c.arm[i?-1:-1].rotation.set(-0.9*k,0,-0.5);c.arm[1].rotation.set(0.1,0,0.9*k);face(c,T,'rit')}else{applaudit(c,T);face(c,T,'wow')}mark(c,T,0,0)});
 CAM(p,[2.6,2.0,18.9],[4.6,1.75,19.0],[10.4,2.5,20.1],[10.8,2.05,20.15],56,54)});
// 2c — et on va pas se mentir : il baisse ses lunettes
P(W('L02',14)-0.1,(p,T)=>{sun(0,17,10);crowd(T,0,HS);band(T);const t=T-(W('L02',14)-0.1);haie(T,0,18);put(ROI,0,18.2,0);idle(ROI,T);tenue(ROI,-0.5,0.15,-1.7,-0.35);const k=sm(0.35,0.7,t);ROI.shd.position.y=ROI.headC+(0.1-0.32*k)*ROI.u;ROI.shd.position.z=(0.64+0.06*k)*ROI.u;ROI.neck.rotation.x=0.10*k;ROI.neck.rotation.y=0;face(ROI,T,'fier');ROI.ls=1.0;mark(ROI,T,1,0.9,9300);CAM(p,[0.75,1.95,21.4],[0.45,1.95,20.7],[0,2.1,18],[0,2.0,18],46,42)});
// 2d — tout le monde te kiffe : la foule l'entoure, les cœurs montent
const KIF=W('L02',20)-0.1;
P(KIF,(p,T)=>{sun(0,16,16);crowd(T,0,HS);band(T);put(ROI,0,17.6,0);idle(ROI,T);sky(ROI,T);ROI.shd.position.set(0,ROI.headC+0.1*ROI.u,0.64*ROI.u);face(ROI,T,'cool');ROI.ls=1.3;mark(ROI,T,1,1,9300+Math.floor((T-KIF)*10)*100);[0,1,2,3,4,5,6,7].forEach(i=>{const a=PI*(1.02+i/7*0.96),r=i%2?2.35:1.75,c=CROWD[i];const x=Math.cos(a)*r*1.0,z=17.6+Math.sin(a)*r*0.85+0.35;put(c,x,z,Math.atan2(-x,17.6-z)*0.55);if(i%2){dansH(c,T)}else{idle(c,T);applaudit(c,T)}face(c,T,'rit');mark(c,T,0,0)});hearts(T,KIF-0.6,0,17.6);CAM(p,[-0.6,1.5,22.0],[-1.0,2.7,23.8],[0,2.1,17.6],[0,2.7,16.6],52,56)});

P(TL.l3,(p,T)=>{sun(-4,8,16);crowd(T,0,[0,2,3,4,14]);band(T);rabbits(T);const Z=[12.7,10.9,9.1,7.3];Z.forEach((z,i)=>{const c=i===1?boul:CROWD[[0,0,3,4][i]];put(c,-7.4,z,PI/2-0.55);idle(c,T);c.ph0=c.ph;const ph=c.ph;c.ph=0;squat(c,T*1.45);c.ph=ph;face(c,T,'effort');mark(c,T,1,0.6)});
 CAM(p,[-2.9,2.2,19.4],[-3.5,1.9,17.6],[-7.3,2.4,9.0],[-7.4,1.95,9.4],54,52)});
// 4 — « La bande à… » : le terrain, le panier, la tour, puis on avance vers eux
P(TL.l3b,(p,T)=>{sun(0,8,15);crowd(T);band(T);rabbits(T);CAM(p,[3.4,3.0,21.8],[2.0,1.9,17.0],[0.2,3.7,4],[0,2.35,7.6],56,54)});
// 5 — main droite : 1, 2, 3
P(TL.h-0.06,(p,T)=>{popOn=-1;sun(0,8,12);crowd(T);band(T);rabbits(T);const k=kick(T);CAM(p,[-1.9,1.25+k*0.05,14.5],[-1.6,1.25+k*0.05,14.0],[0.05,1.95-k*0.04,8.7],[0.05,1.85-k*0.04,8.9],50,48)});
// 6 — main gauche : 1, 2, 3, puis la pose
P(HIT[2]+0.15,(p,T)=>{popOn=1;sun(0,8,12);crowd(T);band(T);rabbits(T);const k=kick(T);CAM(p,[1.75,1.5+k*0.05,13.1],[1.3,1.55+k*0.05,12.4],[0,1.85-k*0.04,9.1],[0,1.75-k*0.04,9.3],46,43)});
// 7 — « Celle de… » : la scène, les lapins de dos, la foule ; la caméra fonce vers eux
P(TT.cd-0.05,(p,T)=>{sun(0,-9,15);crowd(T);rabbits(T);front(T,0);CAM(p,[1.5,3.5,0.5],[0.8,2.9,-2.0],[0,3.9,RZ],[0,2.8,RZ],60,56)});
// 8 — « Patrick ! » : ils se retournent
P(TT.pat-0.02,(p,T)=>{sun(0,-9,13);crowd(T);rabbits(T);CAM(p,[-1.5,1.75,-3.0],[-1.1,1.95,-3.9],[0,2.55,RZ+1],[0,2.75,RZ+1.5],52,48,out)});
// 9 — la danse, en grand
P(TT.mus-0.02,(p,T)=>{sun(0,-9,16);crowd(T,1);rabbits(T);front(T,1);CAM(p,[-0.5,3.1,0.5],[-0.3,3.0,-0.9],[0,3.7,RZ],[0,3.3,RZ],62,60)});
// 10 — en contre-plongée : trois lapins, les oreilles volent
P(TT.mus+0.19+1.02,(p,T)=>{sun(0,-9,13);crowd(T,1);rabbits(T);CAM(p,[2.6,0.95,-3.7],[2.0,1.0,-4.3],[-0.2,2.7,RZ+0.8],[-0.2,2.8,RZ+0.8],56,54)});
// 11 — le chef
P(TT.mus+0.19+2.04,(p,T)=>{sun(0,-9,13);crowd(T,1);rabbits(T);CAM(p,[-1.8,2.3,-3.4],[-1.3,2.45,-4.4],[0,2.75,RZ+1.5],[0,2.85,RZ+1.6],50,46)});
// 12 — toute la place danse, l'aura monte, pose finale
P(TT.mus+0.19+3.06,(p,T)=>{sun(0,-6,20);crowd(T,1);rabbits(T);front(T,1);CAM(p,[0.5,3.0,-0.6],[1.2,6.6,0.7],[0,3.2,RZ],[0,3.6,RZ-2],60,66)});
function kick(T){let k=0;for(const h of HIT){const d=T-h;if(d>=0&&d<0.14)k=Math.max(k,Math.sin(d/0.14*PI))}return k}
// ===== Le boulanger =====
P(TL.finpat,(p,T)=>{sun(-7,20,12);crowd(T,0,[0,1,2,14]);const t=T-TL.finpat;put(boul,-7.3,19.9,PI/2-0.55);idle(boul,T);bagu();const k=sm(0.1,0.32,t),f=Math.sin(cl((t-0.35)/0.5,0,1)*PI*2);stance(boul,0.18);crouch(boul,0.18*boul.u);stance(boul,0.18);for(const a of[-1,1]){boul.arm[a].rotation.set(lerp(-0.4,-1.35,k),0,-a*0.32*k);boul.elb[a].rotation.set(lerp(-0.6,-1.05,k),0,-a*(0.35*k+0.2*f));BAG[a>0?1:0].rotation.set(0.1,-a*0.45*k,0)}boul.chest.rotation.y=0.25*f;face(boul,T,t>0.3?'cool':'fier');boul.ls=1.25;mark(boul,T,1,1,640+Math.round(sm(0.4,1.1,t)*250));CAM(p,[-2.6,2.0,23.2],[-3.6,1.75,22.4],[-7.9,2.1,19.4],[-7.6,1.85,19.7],52,47)});
// ===== Mamie =====
const GX=0.9,GZ=18.5;const bs=T=>{const q=((T-TL.rap)/0.6667);if(q<0)return 0;const f=q-Math.floor(q);return Math.max(0,1-f*3.2)};
function gang(T,nx=0,f='cool',lun=0){const h=0.10*bs(T);CAR.set(2.7,17.3,-0.55,h,0.03*Math.sin((T-TL.rap)*PI*1.5)*(T>TL.rap?1:0));put(GANG,GX,GZ,0.05);idle(GANG,T);cross(GANG);GANG.neck.rotation.set(-0.06,nx,0);GANG.shd.position.y=GANG.headC+(0.1-0.30*lun)*GANG.u;GANG.shd.position.z=(0.64+0.05*lun)*GANG.u;face(GANG,T,f,nx*1.1);mark(GANG,T,1,0.6,900)}
// 14 — la voiture, le gangster ; mamie entre par la gauche
P(TL.mam,(p,T)=>{sun(0,17,14);crowd(T,0,[0,1]);band(T);gang(T);mamie(T,-4.6+(T-TL.mam)*1.75,20.9,PI/2,(T-TL.mam)*1.75,0,{t0:TL.rap});mark(MAMIE,T,1,0.4,1200);CAM(p,[-0.8,2.1,26.2],[-0.9,1.55,24.6],[0.9,2.5,16],[0.1,1.8,18],52,50)});
// 15 — le rap démarre : elle roule vers nous
const X15=T=>-2.4+(T-TL.rap)*1.15;
P(TL.rap-0.02,(p,T)=>{const x=X15(T);sun(x,20,11);crowd(T,0,[0,1,2,3,4,14]);const b=bs(T);mamie(T,x,20.6,PI/2,x,b,{t0:TL.rap});MAMIE.ls=1.15;mark(MAMIE,T,1,0.95,1200+Math.floor((T-TL.rap)*8)*90);CAM(p,[x+3.7,1.05,22.9],[x+2.75,1.75,22.4],[x+0.1,1.25,20.55],[x+0.1,1.5,20.55],50,46)});
// 16 — le gangster n'en revient pas
P(TL.rap+1.35,(p,T)=>{sun(0,18,11);crowd(T,0,[0,1]);band(T);const t=T-TL.rap-1.35,k=sm(0.15,0.45,t);gang(T,-0.65*k,t>0.42?'wow':'cool',sm(0.4,0.65,t));mark(GANG,T,1,0.5*(1-k),900);CAM(p,[-0.9,1.95,21.6],[-0.35,2.0,20.9],[GX+0.15,2.0,18.4],[GX+0.05,2.05,18.4],46,42)});
// 17 — elle passe devant lui ; son compteur à lui descend
P(TL.rap+2.68,(p,T)=>{sun(0,18,13);crowd(T,0,[0,1]);band(T);const t=T-TL.rap-2.68,x=-1.5+t*1.0;const g=sm(0.5,1.7,t);gang(T,-0.65+1.0*sm(0.2,1.7,t),'wow',1);mark(GANG,T,1,0.5*(1-g),Math.round(900-760*g));mamie(T,x,20.7,PI/2,x,bs(T),{t0:TL.rap,ny:0.55*sm(0.2,0.6,t)*(1-sm(1.5,1.9,t)),lx:0.6});MAMIE.ls=1.15;mark(MAMIE,T,1,1,Math.round(2300+2700*g));CAM(p,[0.2,1.75,26.6],[0.55,1.55,25.4],[0.3,2.0,18],[0.5,1.8,18.6],50,48)});
// 18 — mamie, en grand : elle baisse ses lunettes
P(TL.rap+4.68,(p,T)=>{const t=T-TL.rap-4.68,x=-4+t*0.55;sun(x,20,10);crowd(T,0,[0,1,2,3,4,14]);mamie(T,x,20.6,PI/2-0.45,x,bs(T),{t0:TL.rap,lun:sm(0.35,0.6,t)*(1-sm(1.25,1.45,t)),f:'fier',ny:0.05});mark(MAMIE,T,0,0.95);CAM(p,[x+1.95,2.0,22.75],[x+1.6,2.05,22.45],[x-0.05,1.62,20.55],[x-0.05,1.7,20.55],46,42)});
// ===== Passé de mode =====
const passe=(T,k=0)=>{[[20,-3.6,-22.4,1.3],[21,-4.6,-23.6,1.2],[22,3.7,-22.6,-1.3],[23,4.7,-23.8,-1.2],[24,3.0,-21.3,-2.2]].forEach(([i,x,z,r])=>{const c=CROWD[i];put(c,x,z,r);idle(c,T);if(k){rigole(c,T)}else face(c,T,'neutre');mark(c,T,0,0)})};
const A5=TL.finrap;
P(A5,(p,T)=>{sun(-2,-20,14);const t=T-A5;[[20,-5.2,-19.6,-2.6],[21,-1.4,-19.4,2.7]].forEach(([i,x,z,r])=>{const c=CROWD[i];put(c,x,z,r);idle(c,T);c.neck.rotation.x=-0.3;if(i===20){c.arm[1].rotation.set(-0.3,0,-0.3);c.elb[1].rotation.set(-2.1,0,-0.3)}face(c,T,'wow');mark(c,T,0,0)});G.pt.visible=true;const M4=['SPINNER','DAB','FLOSS','TECKTONIK'],d=0.5,i=Math.min(3,Math.floor(t/d)),f=(t-i*d)/d;const fl=i<3?(f<0.14?f/0.14:f>0.86?(1-f)/0.14:1):Math.min(1,f/0.14);G.mode(M4[i],i<3?f>0.42:t>3*d+0.36,fl);
 CAM(p,[-1.2,2.0,-14.7],[-1.9,2.1,-15.5],[-3.2,3.5,-21.2],[-3.5,3.0,-21.2],56,54)});
const TP=[[0,-23.2],[-1.45,-24.2],[1.45,-24.2],[-2.7,-25.6],[2.7,-25.6]];
const teck=(T,g=0)=>TK.forEach((c,i)=>{const[x,z]=TP[i];put(c,x,z,-x*0.05);tck(c,i,T);face(c,T,['cool','fier','cool','rit','fier'][i]);mark(c,T,1,0.75*(1-g),Math.round(c.n0-g*(380+i*20)))});
// 20 — ils se croient encore cool
P(W('L05',9)-0.12,(p,T)=>{sun(0,-23,13);passe(T);teck(T);CAM(p,[1.3,2.9,-15.2],[0.7,1.9,-16.9],[0,4.2,-26],[0,2.4,-24],58,54)});
P(W('L05',11)-0.05,(p,T)=>{sun(0,-23,11);passe(T);teck(T);TK[0].ls=1.1;CAM(p,[-1.6,0.95,-18.3],[-1.0,1.0,-19.1],[0.15,1.75,-23.4],[0.05,1.7,-23.4],54,52)});
// 21 — alors qu'ils le sont plus : les compteurs dégringolent, les passants rigolent
P(W('L05',16)-0.1,(p,T)=>{sun(0,-23,13);const t=T-W('L05',16)+0.1,g=sm(0.15,1.25,t);passe(T,1);teck(T,g);if(t>1.35)TK.forEach((c,i)=>{face(c,T,i%2?'honte':'wow')});TK[0].ls=1.2;CAM(p,[0.6,1.9,-17.2],[0.3,2.0,-18.2],[0,2.3,-24],[0,2.5,-24],58,56)});
// ===== Le héros : zéro =====
const seul=(T,x,z,ry,o={})=>{put(HERO,x,z,ry);idle(HERO,T);HERO.shd.visible=!!o.sh;face(HERO,T,o.f||'neutre',o.lx||0);HERO.ls=o.ls||1.2;mark(HERO,T,1,0,o.n??0)};
const AUT=[[0,-2.7,15.9,0.5],[1,2.6,15.6,-0.5],[2,-1.9,14.9,0.2],[3,3.6,16.9,-0.8],[4,-3.9,17.2,0.9],[5,1.7,14.8,-0.15],[6,-5.2,16.0,0.7],[7,4.9,15.7,-0.7]];
const autour=T=>AUT.forEach(([i,x,z,r])=>{const c=CROWD[i];put(c,x,z,r);idle(c,T);PO[i%4](c,T);face(c,T,EMOJ[i%4]);mark(c,T,1,0.8)});
P(TL.hero,(p,T)=>{sun(0,16,15);crowd(T,0,HS);band(T);autour(T);seul(T,0,18.6,0,{f:'neutre'});CAM(p,[1.6,3.3,27.2],[0.5,1.9,23.4],[0,3.0,14],[0,2.0,18],54,50)});
P(W('L06',4)-0.12,(p,T)=>{sun(0,17,9);crowd(T,0,HS);autour(T);seul(T,0,18.6,0,{f:'triste',ls:0.95});HERO.neck.rotation.set(0.05,-0.06,0.06);CAM(p,[-0.55,1.95,21.3],[-0.35,1.98,20.75],[0,2.12,18.6],[0,2.12,18.6],46,43)});
// portes automatiques : elles s'ouvrent pour l'autre, pas pour lui
const PO0=W('L06',5)-0.15,COL=0.55;
P(PO0,(p,T)=>{sun(9,20,12);const t=T-PO0;crowd(T,0,[0,1]);const c=CROWD[3];const xc=9.6+t*1.7;if(xc<13.4){put(c,xc,20.0,PI/2);walk(c,T,1.7,0.6);face(c,T,'cool');mark(c,T,xc<11?1:0,xc<11.2?0.7:0,410)}G.porte(1-sm(0.85,1.18,t));
 const x=Math.min(7.9+t*1.55,10.72);const arr=(10.72-7.9)/1.55;put(HERO,x,20.45,PI/2);HERO.shd.visible=false;if(t<arr)walk(HERO,T,1.55,0.55*(1-0.4*sm(arr-0.25,arr,t)));else{idle(HERO,T,0.4);const q=sm(arr,arr+0.07,t)*(1-sm(arr+0.1,arr+0.42,t));HERO.corps.rotation.x=0.12*q;HERO.neck.rotation.x=-0.35*q;if(t>arr+0.6){const w=Math.sin((t-arr)*13);HERO.arm[1].rotation.set(-0.35,0,2.75+0.32*w);HERO.arm[-1].rotation.set(-0.35,0,-2.75+0.32*w);HERO.neck.rotation.x=-0.35;const j=Math.abs(Math.sin((t-arr)*6.5));HERO.g.position.y=0.10*j}}face(HERO,T,t<arr?'neutre':t<arr+0.55?'wow':'effort');HERO.ls=1.0;mark(HERO,T,1,0,0);
 CAM(p,[5.2,1.9,24.4],[6.2,1.75,23.6],[10.0,2.0,20],[10.3,1.85,20],50,47)});
P(PO0+1.7,(p,T)=>{sun(9,20,12);const t=T-PO0,arr=(10.72-7.9)/1.55;crowd(T,0,[0,1]);put(HERO,10.98,20.45,PI/2);HERO.shd.visible=false;const x=10.98-Math.max(0,arr-t)*1.55;HERO.g.position.x=x;if(t<arr)walk(HERO,T,1.55,0.3);else{idle(HERO,T,0.4);const q=sm(arr,arr+0.06,t)*(1-sm(arr+0.14,arr+0.45,t));HERO.neck.rotation.x=-0.30*q;const w0=sm(arr+0.5,arr+0.75,t);const w=Math.sin((t-arr)*13);if(w0>0){HERO.arm[1].rotation.set(-0.5*w0,0,(2.75+0.32*w)*w0);HERO.arm[-1].rotation.set(-0.5*w0,0,(-2.75+0.32*w)*w0);HERO.neck.rotation.x=-0.25*w0;HERO.g.position.y=0.10*Math.abs(Math.sin((t-arr)*6.5))*w0}HERO.g.position.x=x-0.25*sm(arr+0.2,arr+0.6,t)}face(HERO,T,t<arr?'neutre':t<arr+0.6?'wow':'effort');HERO.ls=0.9;mark(HERO,T,1,0,0);G.porte(0);PL.position.set(12.2,2.6,20);PL.intensity=5;CAM(p,[14.4,1.75,20.75],[13.9,1.8,20.65],[11,1.9,20.4],[11,1.95,20.42],52,49)});
// ===== J'ai tout essayé =====
P(TL.l7-0.1,(p,T)=>{sun(0,17,11);crowd(T,0,HS);band(T);seul(T,0,18.6,0,{f:'effort'});const q=Math.sin(T*14);HERO.arm[1].rotation.set(-0.95+0.08*q,0,-0.42);HERO.arm[-1].rotation.set(-0.95-0.08*q,0,0.42);for(const a of[-1,1])HERO.elb[a].rotation.set(-0.55,0,-a*0.3);crouch(HERO,0.1*HERO.u);CAM(p,[1.8,1.5,23.4],[1.2,1.5,22.4],[0,2.0,18.4],[0,1.9,18.5],50,48)});
P(TL.lun-0.12,(p,T)=>{sun(0,17,10);crowd(T,0,HS);band(T);const t=T-TL.lun+0.12;seul(T,0,18.6,0,{f:t>0.45&&t<0.90?'cool':t>=0.90?'honte':'fier',sh:1,ls:0.95});const k=sm(0.02,0.36,t),d=sm(0.90,1.04,t);HERO.shd.position.y=HERO.headC+lerp(0.72,0.1,k)*HERO.u-0.34*d*HERO.u;HERO.shd.rotation.z=0.42*d;const up=1-sm(0.4,0.6,t);HERO.arm[1].rotation.set(-0.5*up,0,lerp(0.06,2.1,up));HERO.elb[1].rotation.set(0,0,1.7*up);CAM(p,[-0.8,1.85,21.6],[-0.5,1.92,21.0],[0,2.1,18.6],[0,2.08,18.6],46,44)});
// la démarche : il roule des épaules… et trébuche
P(TL.dem-0.12,(p,T)=>{const t=T-TL.dem+0.12,v=1.35,x=-3.2+t*v;sun(x,18,12);crowd(T,0,HS);band(T);autour(T);put(HERO,x,19.6,PI/2-0.25);HERO.shd.visible=false;walk(HERO,T*0.85,v,0.85);const w=T*0.85*v*PI/(HERO.u*2.1)+HERO.ph;HERO.corps.rotation.z=0.16*Math.sin(w);HERO.chest.rotation.x=-0.16;for(const a of[-1,1]){HERO.arm[a].rotation.z=a*(0.4+0.1*Math.sin(w));}const tr=sm(0.85,1.02,t)*(1-sm(1.25,1.6,t));HERO.g.rotation.order='YXZ';HERO.g.rotation.x=0.42*tr;if(tr>0.05)for(const a of[-1,1])HERO.arm[a].rotation.set(-1.9*tr+HERO.arm[a].rotation.x*(1-tr),0,a*(0.4+1.0*tr));face(HERO,T,tr>0.15?'wow':t>1.25?'honte':'cool');HERO.ls=1.0;mark(HERO,T,1,0,0);CAM(p,[x+0.9,1.5,24.2],[x+0.7,1.45,23.7],[x+0.15,1.85,19.4],[x+0.15,1.75,19.4],50,48)});
// le regard au loin : un pigeon se pose sur sa tête
const pig=(T,t0)=>{const k=ease(cl((T-t0)/0.55,0,1)),hy=HERO.g.position.y+(2.0+0.2+1.82+0.64+0.82)*HERO.u;PIG.set(lerp(2.6,0,k)+HERO.g.position.x,hy+1.5*(1-k)*(1-k),HERO.g.position.z-0.02,lerp(-1.4,-0.3,k),k<0.97,T)};
P(TL.loin-0.12,(p,T)=>{sun(0,17,10);crowd(T,0,HS);band(T);autour(T);const t=T-TL.loin+0.12;seul(T,0,18.6,-0.62,{f:'cool',ls:0.9});HERO.neck.rotation.set(-0.16,-0.12,0);HERO.arm[1].rotation.set(0,0,0.42);HERO.elb[1].rotation.set(-0.6,0,-1.6);HERO.useLab=0;pig(T,TL.loin+0.5);CAM(p,[-1.1,1.25,21.9],[-0.7,1.4,21.3],[0,2.15,18.6],[0,2.15,18.6],48,46)});
// moins deux cents
P(TL.moins-0.1,(p,T)=>{sun(0,17,12);crowd(T,0,HS);band(T);AUT.forEach(([i,x,z,r])=>{const c=CROWD[i];put(c,x,z,Math.atan2(-x,18.6-z));idle(c,T);rigole(c,T);mark(c,T,0,0)});const t=T-TL.moins+0.1;const g=sm(0.05,0.5,t);seul(T,0,18.6,0.15,{f:'honte',ls:1.5+0.25*Math.sin(cl(t/0.35,0,1)*PI),n:Math.round(-200*g)});HERO.neck.rotation.set(0.12,0,0);PIG.set(0,2.0+HERO.u*5.05-1.98+0.0,18.6,-0.3,0,T);CAM(p,[0.5,1.7,23.2],[0.3,1.75,22.5],[0,2.3,18.4],[0,2.35,18.4],50,48)});
// ===== LE GRAND CONCOURS (soir) =====
const nuit=1;const YS=(x,z)=>{const r=Math.hypot(x,z-RZ);return 0.25*sm(6.55,6.3,r)*0+(r<5.6?0.535:r<6.3?0.25:0)};
const ys=(x,z)=>{const r=Math.hypot(x,z-RZ);return r>6.62?0:r>5.95?0.25*sm(6.62,6.3,r):0.25+0.285*sm(5.95,5.62,r)};
// public : rangées devant la scène, allée au milieu
const PUB=[];for(let r=0;r<5;r++)for(let j=0;j<6;j++){const s=j<3?-1:1,k=j%3;PUB.push([s*(1.15+k*1.22+(r%2)*0.45),-3.7+r*1.25])}
const NP=25;// 25 habitants assis dans PUB (0..24)
function public_(T,mode,o={}){for(let i=0;i<NP;i++){const c=CROWD[i],[x,z]=PUB[i];if(o.skip&&o.skip.includes(i))continue;if(x>5.0&&z>0.4)continue;const ry=Math.atan2(-x*0.85,RZ-z);put(c,x,z,ry);idle(c,T);c.useFl=0;if(mode==='fete'){if(i%3===0){dansH(c,T)}else applaudit(c,T);face(c,T,'rit')}else if(mode==='rire')rigole(c,T);else if(mode==='fige')fige(c,T,i%4===0?'honte':'neutre');else if(mode==='wow'){idle(c,T,0.5);const k=i%2;c.arm[1].rotation.set(-0.5,0,k?-0.35:0.1);c.elb[1].rotation.set(k?-2.0:-0.2,0,k?-0.3:0);face(c,T,'wow')}else if(mode==='doux'){if(i%2)applaudit(c,T*0.75);face(c,T,'doux')}else face(c,T,'content');mark(c,T,0,0)}}
const PH=[[0,RZ+2.1],[-1.75,RZ+1.0],[1.75,RZ+1.0],[-3.2,RZ-0.6],[3.2,RZ-0.6]];
const hussS=T=>HUSS.forEach((c,i)=>{const[x,z]=PH[i];put(c,x,z,-x*0.05,0.535);chop(c,T,[0,0.012,0.02,0.03,0.022][i]);mark(c,T,0,0.9)});
const cote=(T,f,o={})=>{// Huss, Patrick et mamie sur les côtés de la scène
 [[0,-3.55,RZ+0.9,0.75],[1,-4.35,RZ-0.6,0.8],[2,-3.2,RZ-0.9,0.6]].forEach(([i,x,z,r])=>{const c=HUSS[i];put(c,x,z,r,0.535);if(f==='rit')rigole(c,T);else{idle(c,T,0.3);face(c,T,f)}mark(c,T,0,0)});
 [[0,3.55,RZ-0.9,-0.6],[1,4.45,RZ-0.3,-0.8]].forEach(([i,x,z,r])=>{const c=LAP[i];put(c,x,z,r,0.535);idle(c,T,0.4);if(f==='rit'){const q=Math.abs(Math.sin(T*8+i));crouch(c,0.2*c.u*q);c.jawK=1.3*q+0.3}else c.jawK=0.3;face(c,T,f==='rit'?'rit':f==='wow'?'wow':'content');mark(c,T,0,0)})};
const MX=2.75,MZ=RZ+2.15,MR=-0.55;const mscene=(T,o={})=>{mamie(T,MX,MZ,MR,0,0,{y:0.535,nod:0,...o});mark(MAMIE,T,0,0)};
// 1 — grue au-dessus de la foule vers la scène
P(TL.conc-0.05,(p,T)=>{sun(0,-6,18);G.score('AURA');public_(T,'fete');HUSS.forEach((c,i)=>{const[x,z]=PH[i];put(c,x,z,-x*0.05,0.535);idle(c,T);flex(c,T,0.9);face(c,T,'fier');mark(c,T,0,0.5)});CAM(p,[3.0,8.0,9.5],[0.8,4.0,2.6],[0,5.4,-13],[0,4.4,-12],58,56)},nuit);
// 2 — toute la ville était là : les visages, vus de la scène
P(W('L08',8)-0.12,(p,T)=>{revers();sun(0,-2,16);public_(T,'fete',{skip:[0,3]});put(HERO,-0.95,-3.55,PI);HERO.g.rotation.y=PI;idle(HERO,T);HERO.shd.visible=false;HERO.g.rotation.y=PI+0.0;face(HERO,T,'content');mark(HERO,T,1,0,0);HERO.ls=0.9;put(MINI,0.75,-3.75,PI);idle(MINI,T);applaudit(MINI,T);face(MINI,T,'rit');mark(MINI,T,1,0,35);MINI.ls=0.8;CAM(p,[-1.6,2.6,-9.6],[-0.8,2.15,-7.9],[0,1.7,-2],[0,1.55,-2.4],56,52)},nuit);
// 3 — les Huss
P(TL.h2-0.12,(p,T)=>{setT(TL.h2,TL.pat2,TL.mus2,TL.mus2+3);popOn=T<HIT[2]+0.15?-1:1;sun(0,-9,12);public_(T,'fete');hussS(T);G.score(T>TL.h2+1.5?'+3 000':'HUSS','#5ac8ff');const k=kick(T);CAM(p,[-1.5,1.75+k*0.05,-4.3],[-0.7,2.0+k*0.05,-4.7],[0,2.75,RZ+1],[0,2.7,RZ+1],56,54)},nuit);
P(TL.h2+1.38,(p,T)=>{setT(TL.h2,TL.pat2,TL.mus2,TL.mus2+3);sun(0,-9,14);public_(T,'fete');hussS(T);G.score('+3 000','#5ac8ff');CAM(p,[0.6,4.3,0.9],[0.3,4.4,-1.2],[0,3.7,RZ],[0,3.7,RZ],62,58)},nuit);
// 4 — les Patrick
const LPS=T=>{const s=[];LAP.forEach((c,i)=>{const[x,z]=LP0[i];put(c,x,z,-x*0.05,0.535);dance(c,i,T);if(T<TL.mus2){c.jawK=i===0?1.5:0.6}mark(c,T,0,0.95)})};
P(TL.pat2-0.03,(p,T)=>{setT(TL.h2,TL.pat2,TL.mus2,TL.mus2+3);sun(0,-9,13);public_(T,'fete');LPS(T);G.score('PATRICK','#ff9a3a');CAM(p,[1.7,1.3,-3.6],[1.1,1.35,-4.4],[0,2.75,RZ+1],[0,2.75,RZ+1],54,51,out)},nuit);
P(TL.mus2+1.05,(p,T)=>{setT(TL.h2,TL.pat2,TL.mus2,TL.mus2+3);sun(0,-9,14);public_(T,'fete');LPS(T);G.score('+4 000','#ff9a3a');CAM(p,[-0.8,4.3,0.7],[-0.4,4.4,-1.2],[0,3.7,RZ],[0,3.7,RZ],62,58)},nuit);
// 5 — mamie
const RZT=T=>TL.rap2;
P(TL.rap2-0.03,(p,T)=>{sun(0,-9,13);const t=T-TL.rap2;public_(T,'fete');const z=RZ-1.2+Math.min(3.0,t*1.9);mamie(T,0,z,0,z,Math.max(0,1-((t/0.6667)%1)*3.2),{t0:TL.rap2,y:0.535});MAMIE.ls=1;mark(MAMIE,T,0,1);G.score('MAMIE','#ff5ab8');[1,2].forEach(i=>{const c=HUSS[i];put(c,i===1?-2.6:2.6,RZ-1.2,i===1?0.5:-0.5,0.535);idle(c,T);applaudit(c,T);face(c,T,'wow');mark(c,T,0,0)});CAM(p,[1.5,1.9,-3.9],[0.95,2.25,-5.0],[0,2.5,RZ+1],[0,2.1,RZ+1.7],54,48)},nuit);
P(W('L09',6)-0.15,(p,T)=>{sun(0,-9,14);const t=T-W('L09',6)+0.15;public_(T,'fete');mamie(T,0,RZ+1.8,0,3,Math.max(0,1-(((T-TL.rap2)/0.6667)%1)*3.2),{t0:TL.rap2,y:0.535,leve:sm(0.1,0.5,t),f:'rit'});mark(MAMIE,T,0,1);[1,2].forEach(i=>{const c=HUSS[i];put(c,i===1?-2.6:2.6,RZ-1.2,i===1?0.5:-0.5,0.535);idle(c,T);applaudit(c,T);face(c,T,'wow');mark(c,T,0,0)});G.score(T>W('L09',7)-0.05?'+9 000':'MAMIE','#ff5ab8');pluie(T,TL.rap2-2.2,0,RZ+3,6);CAM(p,[-0.9,3.4,-2.6],[-0.5,4.0,-1.6],[0,3.1,RZ+1],[0,3.35,RZ+1],60,62)},nuit);
// ===== Le petit =====
P(TL.petit-0.1,(p,T)=>{sun(0,-8,14);G.score('35','#fff');const t=T-TL.petit+0.1;public_(T,'calme');cote(T,'content');mscene(T,{f:'cool'});const v=0.95,z=-4.0-t*v;const zz=Math.max(z,RZ+2.6);put(MINI,0,zz,PI,ys(0,zz));walk(MINI,T,v,z>RZ+2.6?0.6:0);face(MINI,T,'content');mark(MINI,T,1,0,35);MINI.ls=0.85;CAM(p,[0.9,2.4,0.2],[0.5,1.9,-1.6],[0,2.6,RZ],[0,1.8,RZ+1.5],56,52)},nuit);
// il tente une pose… et glisse
const PX=-0.55,PZ=RZ+2.7;
P(TL.glisse-0.25,(p,T)=>{sun(0,-8,11);const t=T-TL.glisse+0.25;public_(T,'calme');cote(T,'content');mscene(T,{f:'cool'});const k=sm(0.38,0.74,t),lt=sm(0.70,0.76,t);put(MINI,PX,PZ,0.0,0.535);MINI.g.rotation.order='YXZ';if(t<0.38){idle(MINI,T);const a=sm(0,0.25,t);MINI.arm[1].rotation.set(0,0,2.6*a);MINI.arm[-1].rotation.set(-0.3,0,-0.6*a);MINI.leg[1].rotation.x=-0.7*a;MINI.knee[1].rotation.x=0.9*a}else{reset(MINI);MINI.leg[1].rotation.x=-1.0+0.5*lt;MINI.leg[-1].rotation.x=-0.6+0.4*lt;MINI.knee[1].rotation.x=0.4;for(const a of[-1,1])MINI.arm[a].rotation.set(0,0,a*(2.3-0.9*lt+0.25*Math.sin(t*26)*(1-lt)))}
 MINI.g.rotation.x=-1.45*k;MINI.g.position.y=0.535+0.55*Math.sin(k*PI)*0.7+0.52*MINI.u*k;MINI.g.position.z=PZ+0.35*k;face(MINI,T,t<0.38?'fier':'wow');mark(MINI,T,1,0,35);MINI.ls=0.8;CAM(p,[1.3,1.7,-4.2],[1.5,2.3,-4.7],[PX,1.35,PZ],[PX,0.95,PZ],52,48)},nuit);
// tout le monde rigole
P(TL.rire-0.1,(p,T)=>{revers();sun(0,-2,15);public_(T,'rire');CAM(p,[0.6,2.3,-8.0],[1.1,2.1,-7.0],[1.6,1.6,-2.6],[2.1,1.6,-2.6],56,52)},nuit);
const miniAssis=(T,k,f,o={})=>{put(MINI,PX,PZ,o.r??0.1,0.535);sitG(MINI,k);const u=MINI.u;MINI.chest.rotation.x=0.30*k;MINI.neck.rotation.set(o.nx??0.42*k,o.ny||0,0);for(const a of[-1,1]){MINI.arm[a].rotation.set(-1.05*k-0.15,0,-a*0.30*k+(1-k)*a*0.2);MINI.elb[a].rotation.set(-0.35*k,0,-a*0.75*k)}face(MINI,T,f,o.lx||0)};
// son compteur tombe
P(TL.zero-0.12,(p,T)=>{sun(0,-8,11);const t=T-TL.zero+0.12;public_(T,'rire');cote(T,'rit');mscene(T,{f:'neutre'});miniAssis(T,1,'honte');MINI.ls=1.0;mark(MINI,T,1,0,Math.round(35*(1-sm(0.5,1.3,t))));MINI.zero=t>1.25;CAM(p,[0.35,1.35,-3.9],[0.1,1.25,-5.0],[PX,1.55,PZ],[PX,1.4,PZ],50,45)},nuit);
// ===== Personne a bougé =====
P(TL.l11-0.45,(p,T)=>{sun(0,-6,16);public_(T,'fige');cote(T,'neutre');mscene(T,{f:'neutre'});miniAssis(T,1,'honte');MINI.zero=1;mark(MINI,T,1,0,0);MINI.ls=1.0;G.score('0','#8a90a8');CAM(p,[0.5,5.6,2.6],[0.4,5.0,1.4],[0,1.6,-9],[0,1.6,-9],56,54)},nuit);
// le boulanger fait un pas… son compteur s'effondre… il recule
P(TL.aide-0.1,(p,T)=>{revers();sun(0,-3,13);const t=T-TL.aide+0.1,f=W('L11',12)-TL.aide+0.1;public_(T,'fige',{skip:[0,1,3]});const a=sm(0.25,0.95,t),r=sm(f+0.15,f+0.65,t);const z=-3.7-0.95*a+1.15*r;put(boul,-0.75,z,PI-0.1);const mv=(a>0&&a<1)||(r>0&&r<1);if(mv)walk(boul,T,r>0?-1.6:1.2,0.45);else idle(boul,T,0.4);const g=sm(f-0.75,f+0.25,t);if(!mv&&r===0){boul.arm[-1].rotation.set(-0.9,0,0);boul.elb[-1].rotation.set(-0.3,0,0)}face(boul,T,g>0.25?'wow':'triste');boul.ls=1.35;boul.n0=640;mark(boul,T,1,0.5*(1-g),Math.round(640*(1-g)));boul.zero=g>=1;CAM(p,[-1.9,1.85,-8.1],[-1.6,1.9,-7.5],[-0.65,1.95,-3.6],[-0.65,2.0,-3.8],50,48)},nuit);
P(W('L11',5)-0.05,(p,T)=>{sun(0,-8,10);public_(T,'fige');cote(T,'neutre');mscene(T,{f:'neutre'});miniAssis(T,1,'honte',{nx:0.42-0.35*sm(0.25,0.5,p)*(1-sm(0.75,0.95,p)),ny:-0.5*sm(0.3,0.5,p)*(1-sm(0.75,0.95,p))});MINI.zero=1;MINI.ls=0.8;mark(MINI,T,1,0,0);G.score('0','#8a90a8');CAM(p,[0.9,2.5,-3.4],[0.35,1.55,-5.3],[PX,1.7,PZ],[PX,1.35,PZ],50,45)},nuit);
P(W('L11',11)-0.1,(p,T)=>{revers();sun(0,-3,13);const t=T-TL.aide+0.1,f=W('L11',12)-TL.aide+0.1;public_(T,'fige',{skip:[0,1,3]});const a=sm(0.25,0.95,t),r=sm(f+0.15,f+0.65,t);const z=-3.7-0.95*a+1.15*r;put(boul,-0.75,z,PI-0.1);const mv=(a>0&&a<1)||(r>0&&r<1);if(mv)walk(boul,T,r>0?-1.6:1.2,0.45);else idle(boul,T,0.4);const g=sm(f-0.75,f+0.25,t);if(!mv&&r===0){boul.arm[-1].rotation.set(-0.9,0,0);boul.elb[-1].rotation.set(-0.3,0,0)}face(boul,T,g>0.25?'wow':'triste');boul.ls=1.35;boul.n0=640;mark(boul,T,1,0.5*(1-g),Math.round(640*(1-g)));boul.zero=g>=1;CAM(p,[-1.0,1.8,-7.6],[-0.85,1.95,-7.0],[-0.65,1.95,-3.6],[-0.65,2.0,-3.8],50,48)},nuit);
// ===== Moi, j'avais rien à perdre =====
P(TL.l12-0.35,(p,T)=>{revers();sun(0,-1,11);public_(T,'fige',{skip:[3]});put(HERO,0,-2.6,PI);idle(HERO,T,0.5);HERO.shd.visible=false;const k=sm(0.5,0.9,T-TL.l12+0.35);HERO.neck.rotation.set(0.12*(1-k)-0.03,0,0);face(HERO,T,k>0.5?'neutre':'triste');HERO.ls=0.95;mark(HERO,T,1,0,0);CAM(p,[0.45,2.0,-6.6],[0.2,1.95,-5.35],[0,1.95,-2.6],[0,1.95,-2.6],48,44)},nuit);
P(TL.monte-0.15,(p,T)=>{sun(0,-6,13);const t=T-TL.monte+0.15,v=1.55;public_(T,'fige');cote(T,'neutre');mscene(T,{f:'neutre'});miniAssis(T,1,'honte');MINI.zero=1;mark(MINI,T,0,0);const z=Math.max(-3.2-t*v,PZ+0.55);put(HERO,0.32,z,PI,ys(0.32,z));if(z>PZ+0.56)walk(HERO,T,v,0.55);else idle(HERO,T);HERO.shd.visible=false;HERO.ls=1.1;mark(HERO,T,1,0,0);CAM(p,[0.9,1.9,0.4],[0.7,1.8,-1.4],[0,1.9,-7],[0,1.75,-8.3],52,49)},nuit);
const HX=0.42,HZ=PZ+0.02;
const heroAssis=(T,o={})=>{put(HERO,HX,HZ,o.r??-0.1,0.535);sitG(HERO,o.k??0.75);HERO.shd.visible=false;for(const a of[-1,1]){HERO.arm[a].rotation.set(-0.8,0,-a*0.22);HERO.elb[a].rotation.set(-0.55,0,-a*0.45)}HERO.chest.rotation.x=0.14;HERO.neck.rotation.set(o.nx||0,o.ny||0,0);face(HERO,T,o.f||'doux',o.lx||0)};
// il s'assoit
P(TL.assis-0.12,(p,T)=>{sun(0,-8,11);const t=T-TL.assis+0.12,k=ease(cl((t-0.35)/0.75,0,1));public_(T,'fige');cote(T,'neutre');mscene(T,{f:'neutre'});miniAssis(T,1,t>1.5?'triste':'honte',{nx:0.42-0.35*sm(1.5,1.9,t),ny:0.55*sm(1.5,1.9,t)});MINI.zero=1;mark(MINI,T,1,0,0);MINI.ls=0.85;
 heroAssis(T,{ny:-0.35*sm(1.3,1.7,t)});const hy=HERO.corps.position.y,full=HERO.hipY;if(k<1){const y=lerp(full,hy,k);HERO.corps.position.y=y;for(const a of[-1,1]){HERO.leg[a].position.y=y;const T1=HERO.leg[a].rotation.x,K1=HERO.knee[a].rotation.x;const d=(1-k);/* genoux qui plient en gardant les pieds au sol */const L1=0.95*HERO.u,L2=1.05*HERO.u;const D=cl(y-0.02,0.2*HERO.u,(L1+L2)*0.999);const fz=0.62*HERO.u*sm(0,1,k)*1.0,R=Math.min(Math.hypot(D,fz),(L1+L2)*0.999);const A=Math.acos(cl((L1*L1+R*R-L2*L2)/(2*L1*R),-1,1)),Bq=Math.acos(cl((L1*L1+L2*L2-R*R)/(2*L1*L2),-1,1)),g=Math.atan2(fz,D);HERO.leg[a].rotation.x=-(A+g);HERO.knee[a].rotation.x=PI-Bq;HERO.foot[a].rotation.x=(A+g)-(PI-Bq);HERO.arm[a].rotation.x*=k;HERO.elb[a].rotation.x*=k}}HERO.ls=0.9;mark(HERO,T,1,0,0);CAM(p,[0.25,1.7,-3.2],[0.05,1.45,-4.3],[0,1.6,PZ],[-0.02,1.45,PZ],50,46)},nuit);
// silence : les deux, tout petits, devant toute la ville
P(TL.sil+0.25,(p,T)=>{G.beams.forEach(b=>b[0].visible=false);LSC.position.set(1.5,5.5,RZ-1.5);FI.position.set(3,5,-12);FI.intensity=1.7;sun(0,-6,16);public_(T,'fige');const t=T-TL.sil-0.25;miniAssis(T,1,'triste',{nx:0.05,ny:0.5});heroAssis(T,{ny:-0.35});HERO.arm[-1].rotation.set(-0.35,0,-1.05);HERO.elb[-1].rotation.set(-0.3,0,-0.2);mark(MINI,T,0,0);mark(HERO,T,0,0);CAM(p,[-0.2,2.15,-13.3],[-0.1,1.95,-12.4],[0,1.45,-5],[0,1.35,-5],50,48)},nuit);
// ===== Mon compteur a tremblé… =====
const bras2=()=>{HERO.arm[-1].rotation.set(-0.35,0,-1.05);HERO.elb[-1].rotation.set(-0.3,0,-0.2)};
P(TL.l13-0.15,(p,T)=>{sun(0,-8,9);const t=T-TL.l13+0.15;public_(T,'fige');cote(T,'neutre');mscene(T,{f:'neutre'});miniAssis(T,1,'triste',{nx:0.0,ny:0.4});const k=sm(0.5,0.9,t);heroAssis(T,{f:k>0.4?'wow':'doux',nx:-0.42*k,ny:-0.3*(1-k)});bras2();HERO.ls=1.35;const d=T-TL.boum0;const n=d<0?(Math.sin(T*41)>0.2&&t>0.5?1:0):Math.floor(Math.pow(10,cl((T-TL.boum0)/(TL.boum-TL.boum0),0,1)*6));HERO.zero=n<2;mark(HERO,T,1,d>0?0.7*cl(d*2,0,1):0,n);HERO.shake=(t>0.25?1:0)*(1+1.6*cl(d*2,0,1));CAM(p,[0.7,1.75,-4.6],[0.55,1.7,-5.6],[0.15,1.85,PZ],[0.42,1.95,PZ],47,44)},nuit);
// … et il a explosé
const BO=()=>[HX,0.535+3.35*HERO.u+0.75,HZ];
P(TL.boum+0.06,(p,T)=>{sun(0,-8,15);const t0=TL.boum+0.06;public_(T,'wow');cote(T,'wow');mscene(T,{f:'wow',lun:1});miniAssis(T,1,'wow',{nx:-0.35});heroAssis(T,{f:'wow',nx:-0.3});bras2();mark(HERO,T,0,1);mark(MINI,T,0,0.9*sm(0.3,0.9,T-t0));G.err=1;G.score('∞');const b=BO();eclats(T,t0,b[0],b[1],b[2]);boom(T,t0,b[0],b[1],b[2]);CAM(p,[0.2,1.75,-3.0],[0.1,2.7,-0.6],[0.05,1.9,PZ],[0,2.6,PZ],50,58,out)},nuit);
// toute la ville sous la pluie d'or, la tour s'affole
P(TL.boum+1.75,(p,T)=>{sun(0,-6,22);public_(T,'wow');cote(T,'wow');mscene(T,{f:'wow',lun:1});miniAssis(T,0.6,'rit',{nx:-0.2});heroAssis(T,{f:'rit',nx:-0.2});bras2();mark(HERO,T,0,1);mark(MINI,T,0,0.9);G.err=1;G.score('∞');const t0=TL.boum+0.06;pluie(T,TL.boum+0.2,0,-3,9,1,1.5);boom(T,t0,HX,1.8,HZ);CAM(p,[1.2,4.2,2.6],[2.2,8.0,8.0],[0,4.4,-14],[0,8.2,-20],58,64)},nuit);
// ===== Mamie coupe la musique =====
P(TL.l14-0.15,(p,T)=>{sun(0,-8,11);const t=T-TL.l14+0.15;public_(T,'wow');mscene(T,{f:'doux',lun:1});miniAssis(T,0.6,'content',{nx:-0.1,ny:0.3});heroAssis(T,{f:'content',ny:0.45});bras2();G.err=1;G.score('∞');const k=sm(0.25,0.6,t)*(1-sm(1.0,1.4,t));MAMIE.arm[1].rotation.set(-1.2-0.12*k,0,-0.24-0.2*k);MAMIE.neck.rotation.x=0.22*k;pluie(T,TL.boum-1.5,0,-4,9,1);CAM(p,[0.9,2.3,-4.2],[1.3,2.35,-4.8],[2.6,2.0,MZ],[2.65,1.95,MZ],50,46)},nuit);
P(TL.dit-0.1,(p,T)=>{sun(1,-8,10);const t=T-TL.dit+0.1;public_(T,'wow');mscene(T,{f:((T>W('L14',8)-0.05&&T<TL.lines.L14.e)&&Math.sin(T*21)>0)?'parle':'doux',lun:1,ny:-0.25,nx:0.04});miniAssis(T,0.6,'content',{nx:-0.1,ny:0.5});heroAssis(T,{f:'content',ny:0.55});bras2();G.err=1;G.score('∞');pluie(T,TL.boum-1.5,0,-4,9,1);CAM(p,[0.95,2.4,-5.9],[1.2,2.42,-6.3],[2.72,2.12,MZ],[2.72,2.14,MZ],46,41)},nuit);
P(W('L14',11)-0.12,(p,T)=>{sun(0,-8,11);public_(T,'doux');cote(T,'doux');mscene(T,{f:'doux',lun:1});miniAssis(T,0.5,'rit',{nx:-0.05,ny:0.35});heroAssis(T,{f:'rit',ny:-0.28});bras2();G.err=1;G.score('∞');mark(HERO,T,0,0.55);mark(MINI,T,0,0.5);pluie(T,TL.boum-1.0,0,-4,9,1);CAM(p,[-0.3,1.75,-4.5],[-0.15,2.3,-2.6],[0,1.5,PZ],[0,2.1,PZ],46,52)},nuit);
// ===== Le lendemain =====
P(TL.l15-0.15,(p,T)=>{sun(8,20,13);const t=T-TL.l15+0.15,v=1.15,x=4.4+t*v;crowd(T,0,[0,1]);put(HERO,x,19.75,PI/2);walk(HERO,T,v,0.55);HERO.shd.visible=false;HERO.neck.rotation.y=0;face(HERO,T,'neutre');mark(HERO,T,0,0);put(MINI,x-0.05,20.75,PI/2);walk(MINI,T,v,0.6);face(MINI,T,'content');mark(MINI,T,0,0);G.porte(0);CAM(p,[x-4.7,2.7,22.4],[x-4.0,2.35,21.4],[10.5,1.9,20.1],[10.8,1.55,20.15],54,52)});
// la porte s'est ouverte
P(TL.porte-0.3,(p,T)=>{sun(8,20,13);const t=T-TL.porte+0.3;crowd(T,0,[0,1]);const xh=9.35;const k=sm(0.32,1.0,t);G.porte(k);put(HERO,xh,19.62,PI/2-0.1);idle(HERO,T,0.6);HERO.shd.visible=false;const tu=sm(1.7,2.15,t);HERO.g.rotation.y=PI/2-0.1-0.9*tu*0.6;HERO.neck.rotation.set(0,-0.75*tu,0);face(HERO,T,t<0.45?'neutre':t<1.35?'wow':'rit');mark(HERO,T,0,0);put(MINI,xh+0.05,20.72,PI/2);idle(MINI,T,0.6);if(t>0.9){const q=Math.abs(Math.sin((t-0.9)*7));MINI.arm[1].rotation.set(0,0,2.7);MINI.arm[-1].rotation.set(0,0,-2.7);MINI.g.position.y=0.14*q;crouch(MINI,0.1*MINI.u*(1-q))}face(MINI,T,t>0.5?'rit':'content');mark(MINI,T,0,0);
 HALO.visible=true;HALO.position.set(12.6,1.7,20);HALO.scale.setScalar(5.5);HALO.material.opacity=0.55*k;PL.position.set(11.9,2.0,20);PL.intensity=20*k;CAM(p,[5.6,1.9,22.9],[6.4,1.75,22.0],[10.2,2.1,19.9],[10.1,1.8,20.0],52,47)});
// dernière image : vus du magasin, ils entrent dans la lumière, la ville derrière eux
P(TL.porte+1.15,(p,T)=>{sun(8,20,13);const t=T-TL.porte-1.15,v=0.85;crowd(T,0,[0,1]);G.porte(1);const xs=Math.min(9.6+t*v,11.05),go=xs<11.05;put(HERO,xs,19.66,PI/2);if(go)walk(HERO,T,v,0.5);else idle(HERO,T,0.6);HERO.shd.visible=false;face(HERO,T,'rit');mark(HERO,T,0,0);put(MINI,xs+0.1,20.62,PI/2);if(go)walk(MINI,T,v,0.55);else idle(MINI,T,0.6);face(MINI,T,'rit');mark(MINI,T,0,0);PL.position.set(13.2,2.7,20);PL.intensity=11;CAM(p,[14.9,1.75,20.3],[14.6,1.7,20.2],[10.5,1.75,20.12],[10.5,1.6,20.08],54,51)});

// ---------- sous-titres ----------
const SUBS=TL.subs;
const SUB=document.createElement('div');SUB.style.cssText=`position:absolute;left:0;right:0;top:73%;text-align:center;font:900 ${Math.round(H*0.043)}px/1.15 "Arial Black",Arial,sans-serif;color:#fff;-webkit-text-stroke:${Math.round(H*0.0085)}px #111;paint-order:stroke fill;padding:0 7%`;document.body.appendChild(SUB);const st=document.createElement('style');st.textContent='b{color:#ffd21f;font-weight:900}';document.head.appendChild(st);
// ---------- une image ----------
function frame(T){for(const c of ALL){c.g.visible=false;c.lab.s.visible=false;c.fl.visible=false;c.useLab=0;c.useFl=0;c.ls=1;c.g.rotation.order='XYZ';c.shake=0;c.shadow.visible=true}HERO.zero=1;MINI.zero=0;boul.zero=0;popOn=0;SC.g.visible=CAR.g.visible=PIG.g.visible=false;BAG.forEach(b=>b.visible=false);HEARTS.forEach(s=>s.visible=false);CF.visible=false;ONDE.forEach(m=>m.visible=false);HALO.visible=false;HALO.material.opacity=0;PL.intensity=0;G.pt.visible=false;G.err=0;G.beams.forEach(b=>b[0].visible=true);G.porte(0);T0();for(const c of[HERO,ROI,GANG]){c.shd.position.set(0,c.headC+0.1*c.u,0.64*c.u);c.shd.rotation.z=0;c.shd.visible=true}PARTS.forEach(s=>s.material.opacity=0);POP.forEach(l=>l.s.visible=false);
 let k=0;for(let i=0;i<SH.length;i++)if(T>=SH[i][0]-1e-6)k=i;const t0=SH[k][0],t1=k+1<SH.length?SH[k+1][0]:TL.fin;ambiance(SH[k][2]);SH[k][1](cl((T-t0)/(t1-t0),0,1),T);window.plan=k+1;window.soir=SH[k][2];
 G.anim(T);G.dance(beat(T)<0||SH[k][2]?T*1.5:beat(T),SH[k][2]?1:T>TT.pat);cam.updateMatrixWorld(true);if(CF.visible){const E=CF.instanceMatrix.array;for(let i=0;i<NC;i++){const o=i*16;if(Math.hypot(E[o+12]-cam.position.x,E[o+13]-cam.position.y,E[o+14]-cam.position.z)<3)E[o+13]=-9}}let pi=0;
 for(const c of ALL){if(!c.g.visible)continue;c.g.updateMatrixWorld(true);c.hd.getWorldPosition(V);const d=V.distanceTo(cam.position);
  if(c.useLab){const s=c.lab.s;s.visible=true;const w=cl(0.62+d*0.022,0.72,1.35)*(c.lapin?1.25:1)*c.ls;s.scale.set(w,w*0.35,1);const up=(c.lapin?3.15:(c.o.beanie||c.o.toque?1.35:1.05))*c.u;s.position.set(V.x+(c.shake?0.05*c.shake*Math.sin(T*63):0),V.y+up+w*0.2+0.02*Math.sin(T*3+c.ph)+(c.shake?0.04*c.shake*Math.cos(T*79):0),V.z);s.material.rotation=c.shake?0.10*c.shake*Math.sin(T*51):0;{const v=c.n??Math.round(c.n0+(c.useFl?T*9:0));c.lab.set(v,v<0?1:(c.zero||v===0)?'z':0)}}
  if(c.useFl>0){const f=c.fl;f.visible=true;f.material.map=FL[Math.floor(T*9+c.ph*3)%4];f.material.opacity=(c.lapin?0.5:0.42)*c.useFl;const dx=V.x-cam.position.x,dz=V.z-cam.position.z,q=Math.hypot(dx,dz);f.position.set(c.g.position.x+dx/q*0.75*c.u*2,c.g.position.y+0.02,c.g.position.z+dz/q*0.75*c.u*2);const w=(c.lapin?6.0:6.8)*c.u*(0.9+0.12*Math.sin(T*7+c.ph));f.scale.set(w,(c.lapin?9.4:8.8)*c.u*(0.85+0.2*c.useFl)*(1+0.05*Math.sin(T*9+c.ph)),1);
   if(d<16&&c.useFl>0.4)for(let i=0;i<5&&pi<PARTS.length;i++){const z=((T*0.8+i*0.37+c.ph)%1),a=i*2.4+c.ph;const s=PARTS[pi++];s.material.color.setHex(c.lapin?0xffb84a:(c.o.beanie?0x8fd0ff:0xffe07a));s.position.set(c.g.position.x+Math.cos(a)*2.0*c.u,c.g.position.y+z*5.5*c.u,c.g.position.z+Math.sin(a)*1.4*c.u);s.scale.setScalar(0.22*c.u/0.36*(1-z*0.6));s.material.opacity=0.95*Math.sin(z*PI)*c.useFl}}}
 // « +100 » à chaque coup de Huss
 if(popOn)HIT.forEach((h,i)=>{const d=T-h;if(d<0||d>0.42||(i<3)!==(popOn<0))return;const c=HUSS[0],s=POP[i].s;c.hd.getWorldPosition(V);s.visible=true;POP[i].set('+100');const e=cl(d/0.08,0,1);s.scale.set(0.62*e,0.217*e,1);const sd=i<3?-1:1;s.position.set(V.x+sd*(0.95+0.1*(i%3)),V.y-0.15+0.28*(i%3)+d*0.7,V.z+0.45);s.material.opacity=1-sm(0.28,0.42,d)});
 let h='';for(const s of SUBS)if(T>=s[0]&&T<s[1])h=s[2];SUB.innerHTML=h}
if(new URLSearchParams(location.search).get('subs')==='0')SUB.style.display='none';
window.FILM={SH,TT,HIT,ALL,cam,frame};
window.rendreImage=T=>{frame(T);cam.aspect=L/H;cam.updateProjectionMatrix();post(S,cam,T,{bloom:window.soir?0.42:0.28,sat:1.16});return{T,plan:window.plan}};
window.pret=true;
