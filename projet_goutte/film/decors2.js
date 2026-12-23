// décors de la suite : la boucherie clouée, la maison de Sacha (cuisine + toit + rue), la rivière
import {THREE,S,PI,cl,lerp,sm,A,bx,G,ell,cyl,cap,lathe,rb,M,tex,halo,fige,graine} from './base.js';
import {LIEU,PARESSE,plan,maison,verre,pot,PAVE,RUE} from './decors.js';
const rnd=graine(9191),rr=(a,b)=>a+(b-a)*rnd(),pick=a=>a[Math.floor(rnd()*a.length)];
const lam=(map,o={})=>new THREE.MeshLambertMaterial({map,...o});
const txt=(w,h,f)=>lam(tex(w,h,f));
// ---------- enseigne de la boucherie, dans la rue (maison à gauche) ----------
{const e=G(-3.22,0,-2.35,LIEU.rue,PI/2);bx(1.5,.36,.06,0x8c2a2e,-.74,2.72,.12,e,.010);plan(1.42,.3,txt(568,120,(g,w,h)=>{g.fillStyle='#8c2a2e';g.fillRect(0,0,w,h);g.fillStyle='#f6e6c4';g.font='bold 82px Georgia';g.textAlign='center';g.textBaseline='middle';g.fillText('BOUCHERIE',w/2,h/2+4)}),-.74,2.72,.155,e)}
// ---------- LA BOUCHERIE ----------
export const BX=180;
export let BOU=null;PARESSE.bouch=()=>{BOU=(()=>{const g=G(BX,0,0);LIEU.bouch=g;const f=G(0,0,0,g),z=-1.1;
 const CAR=tex(512,512,(c,w)=>{for(let j=0;j<4;j++)for(let i=0;i<4;i++){c.fillStyle=(i+j)%2?'#5a6470':'#cfd3d2';c.fillRect(i*128,j*128,128,128)}},[3,3]);const s=plan(5,5,lam(CAR),0,.001,.4,g,[-PI/2,0,0]);s.receiveShadow=true;
 for(const q of[-1,1])bx(2,2.9,.2,0xb9c4c0,q*1.5,1.45,z-.12,f,0);bx(1.1,.9,.2,0xb9c4c0,0,2.45,z-.12,f,0);for(const q of[-1,1])bx(.1,2.9,4.4,0xa9b6b2,q*2.45,1.45,.8,f,0);bx(5,.1,4.4,0xd8dcd6,0,2.9,.8,f,0);
 for(let i=0;i<18;i++)for(let j=0;j<5;j++){const x=-2.38+i*.28;if(Math.abs(x)<.62)continue;bx(.265,.25,.02,(i*7+j*3)%5?0xe6e8e2:0xd2d9d6,x,.14+j*.27,z-.01,f,.004)}
 for(const q of[-1,1])bx(.1,2.05,.14,0x5a3826,q*.56,1.02,z,f,.009);bx(1.22,.1,.14,0x5a3826,0,2.08,z,f,.009);
 bx(1.7,.05,.06,0x8b9096,-1.5,2.2,z+.35,f,.006);for(let i=0;i<4;i++){const x=-2.1+i*.36;A(cyl(.008,.008,.2,6),0x4a4e55,x,2.1,z+.35,f,.003);for(let k=0;k<4;k++)A(cap(.045,.1,10),k%2?0xb4533f:0xc4604a,x+(k%2?.018:-.018),1.95-k*.13,z+.35,f,.007,[0,0,k%2?.3:-.3])}
 bx(1.5,.8,.6,0xdfe3df,1.75,.4,-.55,f,.012);bx(1.6,.07,.7,0x9a6a44,1.75,.84,-.55,f,.010);A(cyl(.15,.17,.12,16),0x8b9096,1.5,.93,-.55,f,.008);A(cyl(.17,.17,.02,18),0xc9ced2,1.5,1.03,-.55,f,.006);bx(.3,.22,.02,0xc9ced2,2.0,1.0,-.45,f,.006,[0,0,.2]);
 const ho=G(1.35,1.95,z+.02,f);A(cyl(.2,.2,.05,26),0xe9e2cf,0,0,0,ho,.010,[PI/2,0,0]);bx(.014,.13,.01,0x150d16,0,.05,.032,ho,0);bx(.09,.014,.01,0x150d16,.04,0,.032,ho,0);
 A(cyl(.01,.01,.6,6),0x2a1d1c,0,2.62,.1,f,.003);A(cyl(.05,.24,.18,20),0x3b4a4a,0,2.3,.1,f,.010);A(ell(.07),new THREE.MeshBasicMaterial({color:0xffeebc}),0,2.2,.1,f,.006);fige(f);
 const P=g.P=G(0,0,z-.04,g);bx(1.0,2.02,.08,0x7a4a2e,0,1.02,0,P,.010);for(const [a,b,h] of[[-.23,.48,.62],[.23,.48,.62],[-.23,1.42,.8],[.23,1.42,.8]])bx(.32,h,.02,0x64391f,a,b,.045,P,.006);
 g.pl=[[.62,.06],[1.02,-.07],[1.42,.08],[1.8,-.05]].map(([y,r],i)=>{const q=G(0,y,z+.045,g);q.rotation.z=r;bx(1.36,.15,.045,[0xb98a56,0xa97a48][i%2],0,0,0,q,.009);for(const s of[-1,1])for(const d of[0,.05])A(cyl(.014,.014,.015,8),0x3a3e46,s*(.58-d),.03-d,.028,q,.003,[PI/2,0,0]);return q});return g})()};
// ---------- LA MAISON DE SACHA : dedans z>-2 ; dehors z<-2.1 ----------
export const HX=120;
const photo=(sol,avec)=>txt(300,260,(g,w,h)=>{const f=g.createLinearGradient(0,0,0,h);if(sol){f.addColorStop(0,'#7cc4f0');f.addColorStop(1,'#d8ecf4')}else{f.addColorStop(0,'#46566f');f.addColorStop(1,'#7d8ca4')}g.fillStyle=f;g.fillRect(0,0,w,h);g.fillStyle=sol?'#7cb35a':'#48604f';g.fillRect(0,h*.74,w,h);if(sol){g.fillStyle='#ffd95a';g.beginPath();g.arc(248,42,24,0,7);g.fill()}
 const P=avec?[[62,98,34,'#4a3428','#6a5440'],[122,118,30,'#7a4a2c','#c8503c'],[182,136,26,'#7a4a2c','#4f8a5a'],[240,102,33,'#5c3322','#4f7494']]:[[62,98,34,'#4a3428','#6a5440'],[182,avec===0?118:112,31,'#7a4a2c','#4f8a5a'],[240,102,33,'#5c3322','#4f7494']];
 for(const [x,y,r,hc,c] of P){g.lineWidth=5;g.strokeStyle='#150d16';g.fillStyle=c;g.beginPath();g.moveTo(x-r*.55,y+r*.8);g.lineTo(x-r*.95,h+9);g.lineTo(x+r*.95,h+9);g.lineTo(x+r*.55,y+r*.8);g.fill();g.stroke();g.fillStyle='#f3d6c0';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.fillStyle=hc;g.beginPath();g.arc(x,y-2,r,PI*1.03,PI*1.97);g.quadraticCurveTo(x,y-r*.35,x-r,y-4);g.fill();g.stroke();g.fillStyle='#150d16';for(const s of[-1,1]){g.beginPath();g.arc(x+s*r*.38,y+5,4,0,7);g.fill()}g.lineWidth=3.5;g.beginPath();g.arc(x,y+r*.36,r*.3,.3,PI-.3);g.stroke()}
 if(!sol){g.strokeStyle='rgba(220,235,255,.75)';g.lineWidth=2.5;for(let i=0;i<60;i++){const x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x-4,y+20);g.stroke()}}});
export let CHEZ=null;PARESSE.chez=()=>{CHEZ=(()=>{const g=G(HX,0,0);LIEU.chez=g;const f=G(0,0,0,g),W=1.7,y0=.85,y1=1.95,z=-2,HT=2.5;g.y0=y0;g.y1=y1;
 const SO=tex(512,512,(c,w)=>{for(let j=0;j<8;j++){for(let i=-1;i<2;i++){const l=rr(-8,8);c.fillStyle=`rgb(${168+l},${112+l},${70+l})`;c.fillRect(i*256+(j%2)*128+2,j*64+2,252,60)}}},[3,3]);const s=plan(5,4.6,lam(SO),0,.001,.2,g,[-PI/2,0,0]);s.receiveShadow=true;
 const mur=(c,zz,e,ho)=>{for(const q of[-1,1])bx(2.5-W/2,ho,e,c,q*(W/2+(2.5-W/2)/2),ho/2,zz,f,0);bx(W,y0,e,c,0,y0/2,zz,f,0);bx(W,ho-y1,e,c,0,(ho+y1)/2,zz,f,0)};mur(0xe3bf86,z,.16,HT);mur(0xe8dcc4,z-.11,.06,HT);
 for(const q of[-1,1])bx(.1,HT,4.6,0xd8b27a,q*2.5,HT/2,.2,f,0);bx(5,.08,4.6,0xf0e2c4,0,HT+.04,.2,f,0);bx(4.98,.62,.04,0x4f7494,0,.31,z+.10,f,.006);for(let i=0;i<17;i++)bx(.02,.58,.02,0x3f6080,-2.4+i*.3,.31,z+.125,f,0);bx(5,.05,.07,0xf0e6d0,0,.64,z+.115,f,.006);
 for(const [x,y,w,h] of[[0,y1,W+.14,.09],[0,y0,W+.14,.09],[-W/2,(y0+y1)/2,.09,y1-y0],[W/2,(y0+y1)/2,.09,y1-y0],[0,(y0+y1)/2,.045,y1-y0]])bx(w,h,.3,0xf4ecda,x,y,z-.04,f,.008);bx(W+.3,.05,.2,0xf4ecda,0,y0-.05,z+.16,f,.007);bx(W+.36,.07,.26,0xf4ecda,0,y0-.07,z-.26,f,.008);
 for(const q of[-1,1])for(let i=0;i<3;i++)A(cap(.05,1.0,8),0xc8503c,q*(W/2+.05+i*.075),(y0+y1)/2+.05,z+.2+(i%2)*.03,f,.008);A(cyl(.018,.018,W+.7,8),0x5a3826,0,y1+.14,z+.2,f,.006,[0,0,PI/2]);
 // fanions de fête
 for(let i=0;i<13;i++){const u=i/12,x=-2.2+u*4.4,y=2.42-Math.sin(u*PI)*.2;const t=new THREE.Shape();t.moveTo(-.07,0);t.lineTo(.07,0);t.lineTo(0,-.15);t.closePath();A(new THREE.ExtrudeGeometry(t,{depth:.008,bevelEnabled:false}),[0xc8503c,0xe3a032,0x4f8a5a,0x4f7494][i%4],x,y,z+.42,f,.006)}
 // table, tabourets
 const ta=G(.62,0,.62,f);bx(1.7,.06,.86,0xb07a4a,0,.60,0,ta,.011);for(const q of[-1,1])for(const r of[-1,1])bx(.08,.58,.08,0x8a5a34,q*.75,.29,r*.33,ta,.008);bx(.9,.012,.87,0xe9e2d2,0,.636,0,ta,0);for(let i=0;i<5;i++)bx(.9,.013,.04,0xc8503c,0,.637,-.36+i*.18,ta,0);
 A(cyl(.05,.07,.02,16),0xc9ced2,.42,.65,-.16,ta,.004);A(lathe([[.001,0],[.075,0],[.08,.05],[.055,.15],[.06,.18],[.001,.18]],18),0xc65a3c,.62,.635,-.18,ta,.008);A(cyl(.045,.04,.09,14),0xe9e2cf,-.62,.68,.2,ta,.007);
 for(const [x,zz] of[[.62,-.12]]){A(cyl(.21,.21,.05,20),0x8a5a34,x,.235,zz,f,.009);for(let i=0;i<3;i++){const a=i*2.09;A(cyl(.022,.022,.22,8),0x6c4630,x+Math.cos(a)*.13,.11,zz+Math.sin(a)*.13,f,.005)}}
 // fourneau à crêpes
 const fo=G(-1.35,0,.42,f);bx(1.05,.62,.62,0xe9e2d2,0,.31,0,fo,.012);bx(1.13,.05,.7,0x3a3e46,0,.645,0,fo,.009);bx(.62,.34,.03,0x5a6470,0,.28,.32,fo,.008);bx(.5,.025,.04,0xc9ced2,0,.5,.34,fo,.005);for(let i=0;i<4;i++)A(cyl(.025,.025,.03,10),0xc8503c,-.36+i*.24,.575,.33,fo,.005,[PI/2,0,0]);A(cyl(.2,.2,.012,22),0x1c1a20,-.02,.677,.05,fo,.0);
 A(lathe([[.001,0],[.09,0],[.15,.12],[.14,.12],[.08,.02],[.001,.02]],20),0x7fa0a8,.40,.67,-.1,fo,.009);A(ell(.125,.02,.125,16),0xf6e6b8,.40,.775,-.1,fo,0);
 // étagère, placards
 bx(1.15,.04,.24,0x8a5a34,-1.62,1.62,z+.2,f,.007);for(let i=0;i<6;i++)A(cyl(.065,.06,.16+(i%2)*.05,12),pick([0xe9e2cf,0xd9a441,0xb65a3c,0x7fa0a8]),-2.06+i*.18,1.73+(i%2)*.025,z+.2,f,.007);
 bx(1.0,.7,.42,0x4f7494,-1.75,.36,z+.36,f,.010);bx(1.08,.05,.5,0xf0e2c4,-1.75,.74,z+.38,f,.008);
 const sc=G(2.2,1.45,z+.16,f);bx(.3,.34,.13,0x4f8a5a,0,-.22,0,sc,.010);bx(.22,.12,.05,0x3f7048,0,-.3,.08,sc,.006);bx(.04,.03,.12,0x5a3826,0,0,0,sc,.005);
 // planche des tailles : traits à la vraie hauteur des personnages
 const TA=(hc)=>(1.86-hc)/1.5*1500;bx(.74,1.56,.03,0xc99a62,1.62,1.11,z+.105,f,.009);g.tailles=TA;
 plan(.68,1.5,txt(680,1500,(c,w,h)=>{c.fillStyle='#d6aa72';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,75,40,.25)';c.lineWidth=3;for(let i=0;i<26;i++){c.beginPath();const x=i*27;c.moveTo(x,0);c.bezierCurveTo(x+12,h*.3,x-12,h*.6,x+4,h);c.stroke()}c.textAlign='center';c.fillStyle='#3a2418';c.font='bold 74px Segoe Print, Comic Sans MS, cursive';c.fillText('Nino',180,1150);c.fillText('Sacha',500,1150);c.strokeStyle='#3a2418';c.lineCap='round';
  const tr=(x,hc,s,col)=>{const y=TA(hc);c.strokeStyle=col;c.lineWidth=11;c.beginPath();c.moveTo(x-130,y+3);c.quadraticCurveTo(x,y-5,x+130,y+2);c.stroke();c.fillStyle=col;c.font='bold 56px Segoe Print, Comic Sans MS, cursive';c.fillText(s,x,y-16)};
  [[.82,'11 ans'],[.97,'12 ans'],[1.12,'13 ans'],[1.29,'14 ans'],[1.45,'15 ans'],[1.60,'16 ans'],[1.73,'17 ans']].forEach(([a,b])=>tr(180,a,b,'#2f6a42'));[[1.02,'12 ans'],[1.17,'13 ans'],[1.33,'14 ans'],[1.49,'15 ans']].forEach(([a,b])=>tr(500,a,b,'#b03a2c'))}),1.62,1.11,z+.124,f);
 // photos : au soleil il en manque toujours un
 g.ph=[[-1.98,2.18,1,0],[-1.52,2.16,0,1],[-1.98,1.98-.0,1,0]].slice(0,2);for(const [x,y,so,av] of[[-2.12,1.27,1,0],[-1.70,1.24,0,1],[-1.28,1.27,1,0]]){bx(.38,.34,.03,0x8a5a34,x,y,z+.10,f,.007);plan(.32,.277,photo(so,av),x,y,z+.119,f)}
 A(cyl(.01,.01,.35,6),0x2a1d1c,-.1,2.35,.3,f,.003);A(cyl(.05,.27,.19,22),0xe3a032,-.1,2.12,.3,f,.011);A(ell(.08),new THREE.MeshBasicMaterial({color:0xffe6a8}),-.1,2.02,.3,f,.007);g.hal=halo(-.1,2,.35,1.5,0xffb050,.4,g);
 // dehors : toit, gouttière, façade, rue, voisins
 const a=Math.atan2(1.25,2.6),pente=G(0,2.55,-2.6,f);pente.rotation.x=-a;bx(5.4,.08,3.0,0x9a4a38,0,0,1.42,pente,.012);for(let j=0;j<8;j++)for(let i=0;i<18;i++)bx(.28,.03,.36,[0xb0563f,0xa24c38,0xbc6448][(i*5+j*3)%3],-2.55+i*.3+(j%2)*.0,.05,.14+j*.36,pente,.006,[.06,0,0]);
 A(cyl(.055,.055,5.4,12),0x6a7284,0,2.47,-2.68,f,.009,[0,0,PI/2]);A(cyl(.04,.04,2.4,10),0x6a7284,-2.4,1.25,-2.3,f,.007);bx(.45,.9,.45,0xa86a52,1.6,3.75,-.9,f,.012);bx(.55,.08,.55,0x6c4630,1.6,4.2,-.9,f,.009);
 bx(5,.42,.05,0x7d8290,0,.21,z-.15,f,.007);for(const q of[-1,1]){bx(.10,2.45,.05,0x6a4630,q*2.44,1.22,z-.16,f,.007);const v=G(q*(W/2+.28),(y0+y1)/2,z-.17,f);bx(.42,y1-y0+.06,.04,0x4f8a5a,0,0,0,v,.009);for(let i=0;i<7;i++)bx(.32,.025,.012,0x3a6a45,0,-.45+i*.15,-.026,v,0)}
 const J=G(0,y0-.24,z-.3,f);bx(W,.15,.18,0x6b3f2a,0,0,0,J,.009);for(let i=0;i<40;i++){A(ell(rr(.04,.07),rr(.04,.06),.045,8),pick([0x3f7a42,0x4f8d48,0x35693c]),rr(-W/2,W/2),.09+rr(-.03,.04),rr(-.08,.06),J,.006);if(i<22)A(ell(.032),pick([0xe0484e,0xf08aa0,0xfff0dc,0xf0b83a]),rr(-W/2,W/2),.13+rr(-.02,.04),rr(-.1,.02),J,.005)}
 const pv=PAVE.clone();pv.needsUpdate=true;const so=plan(4.6,34,lam(pv),0,-.01,-5.6,g,[-PI/2,0,PI/2]);so.receiveShadow=true;bx(34,.1,1.2,0x9a9da8,0,.0,-2.75,f,0);bx(34,.12,.12,0xb0b3bc,0,.01,-3.36,f,.008);bx(34,.1,1.4,0x9a9da8,0,.0,-8.4,f,0);
 for(const [x,c,v] of[[-4.55,0xd8cbb0,0x3b5678],[4.55,0xb8a58c,0x7a3a36],[-8.5,0xcdb7a6,0x4d6b45],[8.5,0xb7b8ac,0x6a5a3a]])maison({x,z:-2.1,ry:PI,p:f,c,volet:v,h:4.2});for(let i=0;i<5;i++)maison({x:-7.8+i*3.9,z:-9.1,p:f,c:[0xd8cbb0,0xb9a890,0xcdb7a6][i%3],volet:[0x3d6a60,0x7a3a36,0x3b5678][i%3],n1:i%2,n3:i%3==1,h:4.2+i%2*.2});
 fige(f);g.vitre=verre(g,0,(y0+y1)/2,z-.02,W,y1-y0,.07);
 // le beau temps : ciel, nuages rares, arc-en-ciel dans l'eau du tuyau
 const j=g.jour=G(0,0,0,g);for(const [x,y,s] of[[-6,8.5,1],[5,9.5,1.3]])for(let i=0;i<4;i++){const m=new THREE.Mesh(ell(.9*s,.5*s,.4,14),new THREE.MeshBasicMaterial({color:0xffffff,fog:false}));m.position.set(x+i*.8*s-1.2,y+(i%2)*.3,6);j.add(m)}
 const AR=tex(256,128,(c,w,h)=>{['255,90,80','255,170,70','255,235,100','110,210,120','90,160,240','150,110,220'].forEach((q,i)=>{c.strokeStyle=`rgba(${q},.55)`;c.lineWidth=6;c.beginPath();c.arc(w/2,h,118-i*6,PI,2*PI);c.stroke()})});const ac=g.arc=plan(2.3,1.15,new THREE.MeshBasicMaterial({map:AR,transparent:true,opacity:.42,depthWrite:false,side:THREE.DoubleSide}),0,1.75,-2.95,g);ac.renderOrder=7;
 // tuyau d'arrosage
 const c=new THREE.CatmullRomCurve3([[.12,3.44,-2.42],[.05,3.30,-2.28],[-.25,3.05,-2.0],[-.7,3.08,-1.7],[-.9,3.42,-1.1],[-.7,3.72,-.5],[-.6,4.0,.0]].map(p=>new THREE.Vector3(...p)));g.tuyau=G(0,0,0,g);A(new THREE.TubeGeometry(c,60,.026,8),0x3f9a5a,0,0,0,g.tuyau,.007);A(cyl(.03,.045,.14,10),0xe3a032,.13,3.45,-2.47,g.tuyau,.007,[-1.1,0,0]);
 g.fond=G(0,0,0,g);bx(5,2.5,.06,0xd8a870,0,1.25,2.45,g.fond,0);bx(1.0,1.9,.05,0x7a4a30,.9,.95,2.40,g.fond,.01);for(const o of[ac,j,g.tuyau,g.fond])o.visible=false;
 return g})()};
export const SOL_TOIT=z=>2.55+(z+2.6)*1.25/2.6+.085;
// ---------- LA RIVIÈRE : surface y=0, berge à gauche ----------
export const RX=240;
export let RIV=null;PARESSE.riv=()=>{RIV=(()=>{const g=G(RX,0,0);LIEU.riv=g;const f=G(0,0,0,g);
 bx(3.4,3.6,9,0x5f8a4c,-3.1,-1.42,-1,f,0);bx(3.5,.12,9.05,0x74a35a,-3.08,.36,-1,f,.010);bx(14,.3,9,0x6a5f4c,3,-3.3,-1,f,0);for(let i=0;i<34;i++){A(ell(rr(.12,.35),rr(.08,.2),rr(.12,.3),10),pick([0x6d7482,0x5a6270,0x7c7f86]),rr(-1.2,5),-3.12,rr(-4,2.4),f,.010)}
 for(let i=0;i<9;i++)A(ell(rr(.1,.2),rr(.1,.16),.16,10),pick([0x8a8f9a,0x757a86]),-1.36,rr(-.2,.3),-4+i*.75,f,.009);
 for(let i=0;i<26;i++)A(new THREE.ConeGeometry(.03,rr(.18,.34),5),pick([0x4f8a42,0x6aa052]),rr(-3.6,-1.5),.52,rr(-4.6,2.6),f,.004);
 for(const [x,z] of[[-3.6,-3.6],[-2.6,-4.8],[-4.3,-1.6]]){A(cyl(.11,.16,1.7,10),0x5a3c2c,x,1.2,z,f,.010);for(const [a,b,c,r] of[[0,2.4,0,.75],[-.5,2.0,.2,.5],[.5,2.05,-.1,.55]])A(ell(r,r*.85,r,16),0x4f8248,x+a,b,z+c,f,.014)}
 for(let i=0;i<8;i++)bx(.2,.06,.95,[0xa9784a,0x9a6c42][i%2],-1.45+i*.215,.47,-.4,f,.008);for(const q of[-1,1])A(cyl(.055,.06,3.6,10),0x6c4630,-.05,-1.25,-.4+q*.4,f,.008);
 for(let i=0;i<14;i++){const x=rr(-.8,4.5),z=rr(-3.6,-1.6),h=rr(.7,1.6);A(cap(.03,h,6),pick([0x2f6a50,0x3f7a52]),x,-3.1+h/2,z,f,.006,[rr(-.15,.15),0,rr(-.2,.2)])}
 for(let i=0;i<9;i++)A(ell(rr(1.2,2),rr(1,1.6),.6,12),pick([0x4a7a50,0x3f6c4a]),-4+i*1.7,.7,-6.6,f,0);fige(f);
 const on=tex(512,512,(c,w,h)=>{c.fillStyle='#4f8fae';c.fillRect(0,0,w,h);c.strokeStyle='rgba(215,240,250,.55)';c.lineCap='round';for(let i=0;i<46;i++){const x=rnd()*w,y=rnd()*h,l=rr(18,70);c.lineWidth=rr(2,5);for(const d of[0,-w,w]){c.beginPath();c.moveTo(x+d,y);c.quadraticCurveTo(x+l/2+d,y-9,x+l+d,y);c.stroke()}}},[3,2]);g.on=on;
 const e=g.eau=plan(14,9,new THREE.MeshLambertMaterial({map:on,transparent:true,opacity:.86,side:THREE.DoubleSide}),5.6,0,-1,g,[-PI/2,0,0]);e.renderOrder=2;
 const RAY=tex(64,256,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(255,255,255,.8)');q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.beginPath();c.moveTo(22,0);c.lineTo(42,0);c.lineTo(64,h);c.lineTo(0,h);c.fill()});g.ray=[...Array(6)].map((_,i)=>{const m=plan(.8,3.2,new THREE.MeshBasicMaterial({map:RAY,transparent:true,opacity:.2,depthWrite:false,blending:THREE.AdditiveBlending,color:0x9fdcf0,fog:false}),-.6+i*.62,-1.6,-1.6+(i%3)*.3,g,[0,0,.18]);m.renderOrder=5;return m});return g})()};
