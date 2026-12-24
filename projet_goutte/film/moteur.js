// LES HABITANTS SONT TRISTES — un seul grand mouvement de caméra, calé sur voix/v.mp3
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,cap,lathe,rb,M,lum,peindre,halo,HALO,CLE,fige,graine,tex} from './base.js';
import {perso,pose,bras,index,vise,vit,TOUS,EM} from './persos.js';
import {collisions} from './collisions.js';
import {pluie,LIEU,PARESSE,lieu,maison,plan,pot,PAVE,reflet,arbre,reverbere,flaque,feuilles} from './decors.js';
import {objet,range,met,tient,telephone,combine,fil,neige,V,txt,OBJ} from './kit.js';
import {MOTS,T} from './temps.js';
const rnd=graine(2412),rr=(a,b)=>a+(b-a)*rnd(),pick=a=>a[Math.floor(rnd()*a.length)];
const FINF=T.fin;
// ---------- repères du lieu ----------
const Z0=-12.2,ZB=-25.2,ZC=-34.6,R0=10.4; // départ, arrivée du garçon, sapin (centre de la place), rayon des façades
Object.assign(CLE.shadow.camera,{left:-8,right:8,top:9,bottom:-9,near:.5,far:30});CLE.shadow.camera.updateProjectionMatrix();CLE.shadow.mapSize.set(2048,2048);
// ---------- décor : une rue, une place ronde ----------
const AMP=[],GUI={};
LIEU.ville=(()=>{const g=G();const f=G(0,0,0,g);
 const pv=PAVE.clone();pv.repeat.set(3,15);pv.needsUpdate=true;const L=44,zc=ZC+R0+L/2-3;plan(60,90,new THREE.MeshLambertMaterial({color:0x39435a}),0,-.03,-20,g,[-PI/2,0,0]);
 plan(4,L,new THREE.MeshLambertMaterial({map:pv}),0,0,zc,g,[-PI/2,0,0]).receiveShadow=true;
 // place : pavés en rond et grande étoile claire
 const PL=tex(1536,1536,(c,w)=>{const o=w/2;c.fillStyle='#1b2232';c.fillRect(0,0,w,w);const N=26,p=o/N;for(let j=0;j<N;j++){const r=(j+.5)*p,n=Math.max(6,Math.round(2*PI*r/(p*1.5)));for(let i=0;i<n;i++){const a=(i+(j%2)*.5)/n*2*PI,d=PI/n-.0022*N/(j+1),l=rr(-9,11),cl2=j%7===5?26:0;c.fillStyle=`rgb(${64+l+cl2},${75+l+cl2},${99+l+cl2})`;c.beginPath();c.arc(o,o,r+p*.42,a-d,a+d);c.arc(o,o,Math.max(1,r-p*.42),a+d,a-d,true);c.closePath();c.fill()}}});
 const m=new THREE.Mesh(new THREE.CircleGeometry(R0+.3,72),new THREE.MeshLambertMaterial({map:PL}));m.rotation.x=-PI/2;m.position.set(0,.012,ZC);m.receiveShadow=true;g.add(m);
 const C=[0xd8cbb0,0xb8a58c,0xc9b49a,0xa8a79f,0xcdb7a6,0xb7b8ac],VO=[0x3d6a60,0x7a3a36,0x3b5678,0x6a5a3a,0x4d6b45],D=[0x6b2f33,0x2f5148,0x2f4766,0x7a4a26,0x4a3352],TO=[0xe4ebf5,0xdde6f3,0xe9eff8];let i=0;const mk=(x,z,ry,h)=>{i++;maison({x,z,ry,p:f,h:h??4.2+(i*37%10)*.07,c:C[i%6],volet:VO[i%5],porte:D[i%5],n1:i%3==0,n2:i%4==1,n3:i%5==2,toit:TO[i%3]})};
 const ze=ZC+R0+3.2;for(let z=ze;z<14;z+=3.85)for(const s of[-1,1])mk(s*3.22,z+(s>0?.5:0),-s*PI/2);
 for(const s of[-1,1]){const l=14-ze+4,t=plan(1.3,l,new THREE.MeshLambertMaterial({color:0x8f96a8}),s*2.62,.1,ze-2+l/2,g,[-PI/2,0,0]);t.receiveShadow=true;bx(.14,.12,l,0xa9afbd,s*1.98,.05,ze-2+l/2,f,.010)}
 for(let k=0;k<11;k++){const a=.60+k*(2*PI-1.2)/10;mk(Math.sin(a)*R0,ZC+Math.cos(a)*R0,a+PI,4.1+(k*53%10)*.08)}
 // fond de rue derrière le départ : église dans la brume
 bx(9,6,1,0x5a6474,0,3,18,f,0);bx(2,11,2,0x525c6c,.6,5.5,17,f,.02);A(new THREE.ConeGeometry(1.6,4,4),0x444c5c,.6,13,17,f,.02,[0,PI/4,0]);
 for(const [x,z] of[[2.25,-7.2],[-2.2,-16.6],[2.25,-20.6],[-2.2,-5.4],[2.25,2],[-2.2,5]])reverbere(x,z,f);
 for(const a of[1.05,-1.05,1.9,-1.9,2.7,-2.7]){const r=R0-1.6;reverbere(Math.sin(a)*r,ZC+Math.cos(a)*r,f)}
 for(const [x,z,k] of[[2.35,-3.6,1],[-2.35,1.4,1.05],[2.35,7,1.1]])arbre(x,z,f,k);for(const [x,z] of[[-2.92,-9.3],[2.92,-14.3],[-2.92,-13.6],[2.92,-17.2],[-2.92,-2.6]])pot(x,z,f,1.05);
 for(const [x,z,a,b] of[[-1.3,-9.6,.7,.33],[1.35,-14.6,.75,.35],[.9,-3.2,.8,.36],[-1.2,1.0,.8,.36]])flaque(x,z,a,b,g);feuilles(40,-1.8,1.8,-22,4,g);
 // congères
 for(let z=6;z>-21;z-=1.1)for(const s of[-1,1])if(rnd()<.8)A(ell(rr(.18,.34),rr(.05,.09),rr(.3,.6),12),0xe6edf7,s*rr(2.05,2.3),.12,z,f,0);
 for(let k=0;k<34;k++){const a=.75+rnd()*(2*PI-1.5),r=R0-rr(.4,.9);A(ell(rr(.3,.6),rr(.06,.13),rr(.25,.45),12),0xe6edf7,Math.sin(a)*r,.02,ZC+Math.cos(a)*r,f,0)}
 // marches rondes autour du sapin
 A(cyl(5.62,5.62,.16,72),0x8f97aa,0,.08,ZC,f,.012);A(cyl(4.78,4.78,.16,72),0xa3abbc,0,.24,ZC,f,.012);
 // sapin géant
 const sp=G(0,.3,ZC-.3,f);A(cyl(.22,.3,.9,10),0x5a3c2c,0,.4,0,sp,.014);for(let k=0;k<5;k++){A(new THREE.ConeGeometry(1.95-k*.34,1.55,18),k%2?0x2f6350:0x2a5848,0,1.35+k*.92,0,sp,.018);A(new THREE.ConeGeometry(1.35-k*.25,.55,18),0xeaf1fa,0,1.90+k*.92,0,sp,0)}
 // poteaux + banderole BIENVENUE
 for(const s of[-1,1]){A(cyl(.05,.06,3.5,10),0x6a4a34,s*3.3,1.95,ZC+3.6,f,.011);A(ell(.09),0xd6a640,s*3.3,3.74,ZC+3.6,f,.009)}
 // panneau des visiteurs, à l'entrée de la place
 const pn=G(-1.28,0,T.zpan,f,.12);for(const s of[-1,1])bx(.07,1.5,.07,0x6a4a34,s*.36,.75,0,pn,.009);bx(1.0,.86,.07,0x7a5236,0,1.32,.02,pn,.012);bx(1.12,.08,.2,0xe6edf7,0,1.79,.02,pn,.007);
 fige(f);
 plan(.92,.78,txt(460,390,(c,w,h)=>{c.fillStyle='#f6efdc';c.fillRect(0,0,w,h);c.fillStyle='#2a1d1c';c.textAlign='center';c.font='bold 58px DejaVu Serif, Georgia';c.fillText('VISITEURS',w/2,72);c.font='bold 40px DejaVu Serif, Georgia';c.fillText("AUJOURD'HUI",w/2,124);c.fillStyle='#b8402f';c.font='bold 230px DejaVu Serif, Georgia';c.fillText('0',w/2,335)}),0,1.32,.062,(()=>{const q=G(-1.28,0,T.zpan,g,.12);return q})());
 // banderole (un coin qui pend)
 {const w=6.4,h=.70,ge=new THREE.PlaneGeometry(w,h,40,4),p=ge.attributes.position;for(let k=0;k<p.count;k++){const u=p.getX(k)/w+.5;p.setY(k,p.getY(k)-Math.sin(u*PI)*.26-Math.max(0,u-.78)**2*4);p.setZ(k,.06*Math.sin(u*14))}ge.computeVertexNormals();
  const bm=txt(1664,200,(c,W,H)=>{c.fillStyle='#b8402f';c.fillRect(0,0,W,H);c.strokeStyle='#f4e6c4';c.lineWidth=9;c.strokeRect(14,14,W-28,H-28);c.fillStyle='#fff6e0';c.textAlign='center';c.font='bold 142px DejaVu Serif, Georgia';c.fillText('B I E N V E N U E',W/2,150)});bm.side=THREE.DoubleSide;const b=new THREE.Mesh(ge,bm);b.position.set(0,3.42,ZC+3.64);g.add(b)}
 // guirlandes : positions des ampoules, allumées une à une
 const P=[],fils=[];const file=(a,b,n,sag,k)=>{const q=[];for(let j=0;j<=n;j++){const u=j/n,v=a.clone().lerp(b,u);v.y-=Math.sin(u*PI)*sag;q.push(v);if(j&&j<n)P.push([v.x,v.y-.08,v.z,k])}const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q),36,.011,5),M(0x15121a));g.add(m)};
 for(const [z,y] of[[6,3.8],[2.2,3.7],[-1.8,3.8],[-5.8,3.7]])file(V(-3.2,y,z),V(3.2,y,z),16,.5,-1);
 [[-14.6,3.8],[-17.6,3.9]].forEach(([z,y],k)=>file(V(-3.2,y,z),V(3.2,y,z),16,.5,k));
 const som=V(0,6.9,ZC-.3);[1.15,-1.15,1.6,-1.6,2.05,-2.05,2.55,-2.55,PI].forEach((a,k)=>file(som,V(Math.sin(a)*R0*.98,4.0,ZC+Math.cos(a)*R0*.98),15,.9,3+k*.5));
 for(let k=0;k<74;k++){const u=k/74,y=1.0+u*4.5,r=(1.95-Math.max(0,(y-1.0))*.36)*1.0,a=k*2.399;P.push([Math.sin(a)*r,y,ZC-.3+Math.cos(a)*r,5+u*3])}
 const N=P.length,im=new THREE.InstancedMesh(ell(.055,.07,.055,10),new THREE.MeshBasicMaterial({color:0xffffff}),N),O=new THREE.Object3D();im.setColorAt(0,new THREE.Color());P.forEach((p,k)=>{O.position.set(p[0],p[1],p[2]);O.updateMatrix();im.setMatrixAt(k,O.matrix)});im.frustumCulled=false;g.add(im);
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(P.flatMap(p=>[p[0],p[1],p[2]]),3));pg.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(N*3),3));const pt=new THREE.Points(pg,new THREE.PointsMaterial({map:HALO,size:.62,vertexColors:true,transparent:true,opacity:.42,depthWrite:false,blending:THREE.AdditiveBlending}));pt.frustumCulled=false;g.add(pt);
 const c=new THREE.Color();GUI.set=(k0,t)=>{for(let k=0;k<N;k++){const p=P[k],on=p[3]<0?1:sm(p[3],p[3]+.35,k0),tw=.9+.1*Math.sin(t*2.3+k*1.7);c.setRGB(lerp(.16,1.0,on)*tw,lerp(.16,.80,on)*tw,lerp(.22,.42,on)*tw);im.setColorAt(k,c);pg.attributes.color.setXYZ(k,on*tw,on*.62*tw,on*.25*tw)}im.instanceColor.needsUpdate=true;pg.attributes.color.needsUpdate=true};
 GUI.et=G(0,5.95+.3,ZC-.3,g);const es=new THREE.Shape();for(let k=0;k<10;k++){const r=k%2?.17:.42,a=k*PI/5+PI/2;k?es.lineTo(Math.cos(a)*r,Math.sin(a)*r):es.moveTo(Math.cos(a)*r,Math.sin(a)*r)}es.closePath();const eg=new THREE.ExtrudeGeometry(es,{depth:.08,bevelEnabled:false});GUI.em=new THREE.MeshBasicMaterial({color:0xffd860});A(eg,GUI.em,0,0,-.04,GUI.et,.012);GUI.eh=halo(0,0,.1,3,0xffc860,.5,GUI.et);
 return g})();
// ---------- les autres univers : trois petites villes dans le ciel, et leurs visiteurs ----------
const UNI=[[-6.6,13.5,5.4,'#ff9ec4','#8a3f78'],[.4,18.5,6.2,'#8fd6ff','#2f5f9a'],[6.8,12.6,5.0,'#ffd27a','#a8622c']].map(([x,y,s,a,b],i)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({fog:false,transparent:true,depthWrite:false,map:tex(512,512,(c,w)=>{const o=w/2,q=c.createRadialGradient(o,o,90,o,o,o);q.addColorStop(0,a+'99');q.addColorStop(1,a+'00');c.fillStyle=q;c.fillRect(0,0,w,w);const r=graine(70+i*13);c.strokeStyle='#150d16';c.lineWidth=7;c.lineJoin='round';const H=[70,120,95,165,210,150,185,105,80];for(let k=0;k<9;k++){const l=36,X=o-162+k*36,h=H[(k+i*2)%9]*(.8+.35*r()),Y=o+62;c.fillStyle=k%2?b:a;c.fillRect(X,Y-h,l,h+10);c.strokeRect(X,Y-h,l,h+10);if(k%3===i){c.fillStyle='#fff4d8';c.beginPath();c.moveTo(X-3,Y-h);c.lineTo(X+18,Y-h-34);c.lineTo(X+39,Y-h);c.closePath();c.fill();c.stroke()}c.fillStyle='#fff0a0';for(let e=0;e<(h-24)/24;e++)for(const d of[8,21])if(r()<.85)c.fillRect(X+d,Y-h+14+e*24,8,12)}const p=c.createLinearGradient(0,o+60,0,o+170);p.addColorStop(0,'#eef4ff');p.addColorStop(.25,b);p.addColorStop(1,'#2a2440');c.fillStyle=p;c.beginPath();c.moveTo(o-186,o+66);c.quadraticCurveTo(o,o+44,o+186,o+66);c.quadraticCurveTo(o+120,o+130,o+44,o+176);c.quadraticCurveTo(o,o+200,o-50,o+170);c.quadraticCurveTo(o-130,o+126,o-186,o+66);c.fill();c.stroke()})}));m.position.set(x,y,-66);m.scale.set(s*1.5,s*1.5,1);m.renderOrder=-2;S.add(m);return m});
const VIS=[...Array(66)].map((_,i)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:HALO,fog:false,color:[0xffb0d0,0xa8e0ff,0xffe09a][i%3],transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));m.renderOrder=-1;m.userData=[rnd(),rnd(),rnd()];S.add(m);return m});
function univers(t){const k=1-.35*sm(T.pourtant,T.pourtant+3,t);UNI.forEach((m,i)=>{m.material.opacity=k;m.position.y=[13.5,18.5,12.6][i]+.35*Math.sin(t*.7+i*2)});VIS.forEach((m,i)=>{const [a,b,c]=m.userData,u=(a+t*(.10+.05*b))%1,p=UNI[i%3].position,s=i%2?1:-1,x0=p.x+s*(9+8*c),y0=p.y+(b-.3)*13;const e=u*u*(3-2*u);m.position.set(lerp(x0,p.x,e),lerp(y0,p.y+1,e)+Math.sin(u*PI)*2.4,-65);m.scale.setScalar(.95*(1-.4*u));m.material.opacity=.95*k*Math.sin(PI*Math.min(1,u*1.05))})}
// ---------- personnages ----------
const moi=perso({style:'gosse',hair:0xb5723a,top:0x3a5a8a,robe:false,col:0xe9dcc4,pant:0x3a3a44,shoe:0xe9e2d2,h:.97,lb:1.15,ph:2.9});moi.nom='moi';
const mort=perso({style:'homme',hair:0xb9b9c2,top:0x59606f,boutons:0xd9cfb8,veste:0x474d5a,cravate:0x7d3b3b,moust:'#b9b9c2',sourcil:'#8b8b94',age:1,lb:1.12,ph:11.4}),
 lou=perso({style:'femme',hair:0xc98a42,top:0x1f8f8c,echarpe:0xf4e6c4,boutons:0xf4e6c4,fem:1,taches:1,lb:1.12,h:.98,ph:3.3}),
 cri=perso({kid:1,style:'gosse',hair:0x3a2624,top:0xe0a030,robe:false,col:0xf4ecd8,pant:0x35496a,lb:1.15,ph:1.7}),
 bal=perso({style:'homme',hair:0x4a3a30,top:0x4f7a4a,robe:false,bretelles:0x7a4a26,pant:0x4a4038,casquette:0x5a6a4a,moust:'#4a3a30',lb:1.1,h:1.03,ph:6.2});
Object.entries({mort,lou,cri,bal}).forEach(([k,c])=>c.nom=k);
// 30 habitants, sur quatre arcs autour du sapin
const TEINT=[0xf0cdb4,0xf0cdb4,0xe8c0a0,0xf4d6c0,0xd9a47e,0xf0cdb4,0xc08a62],CH=[0x5a3826,0x3a2624,0x8a5a34,0xc98a42,0xb5723a,0x2c2024,0xd8b060],HB=[0x8a4a62,0x5a7a8f,0xc8503c,0x3f7a6a,0x7a5a9a,0xe0a030,0x4f7494,0xa8513f,0x5a6a4a,0xb86a8a,0x2e4a6e,0xd08a4a];
const HAB=[];{let n=0;[[7,6.95,.86,0],[7,6.16,.90,0],[8,5.25,.84,.16],[8,4.36,.80,.32]].forEach(([k,r,e,y],q)=>{for(let i=0;i<k;i++){n++;const a=(i-(k-1)/2)*e/r,o={skin:TEINT[(n*3)%7],hair:CH[(n*5+q)%7],top:HB[(n*7+q)%12],lb:1.1,ph:n*2.17,taches:n%6==0?1:0};
  if(q===0)Object.assign(o,n%2?{kid:1,style:'couettes',fem:1,col:0xf0e4d0,elast:HB[(n*5)%12]}:{kid:1,style:'gosse',robe:false,pant:0x3a4460,col:0xe9dcc4},n%3==0?{bonnet:HB[(n*11+2)%12]}:{});
  else{const s=(n*7+q)%8;Object.assign(o,{h:.95+.1*((n*13)%7)/7},[{style:'femme',fem:1,col:0xf0e4d0},{style:'homme',robe:false,pant:0x3a3a44,barbe:o.hair,moust:'#4a3426'},{style:'mamie',hair:0xe4e4ea,age:1,fem:1,sourcil:'#b9b9c2',tablier:0xf0e6d2},{style:'homme',chapeau:0x4a3a3a,col:0xe9dcc4},{style:'chignon',fem:1,echarpe:0xf4e6c4,boutons:0xf4e6c4},{style:'homme',robe:false,casquette:0x35496a,pant:0x33465e,bretelles:0xe0c040},{style:'femme',fem:1,bonnet:HB[(n*11)%12],echarpe:0xf0e6d2},{style:'homme',hair:0xb9b9c2,age:1,veste:0x474d5a,cravate:0x7d3b3b,moust:'#b9b9c2',sourcil:'#8b8b94'}][s])}
  const c=perso(o);c.nom='hab'+n;c.x=Math.sin(a)*r;c.z=ZC+Math.cos(a)*r;c.y=y;c.a=a;HAB.push(c)}})}
// ---------- accessoires ----------
const TEL=telephone(),COM=combine(),COR=fil(0x7a2522,.008);
const BORNE=objet(g=>{bx(.36,.74,.36,0x7a4e30,0,.37,0,g,.011);bx(.44,.05,.44,0x9a6a44,0,.76,0,g,.008)});
const NUA=objet(g=>{for(const [x,y,z,r] of[[0,0,0,.34],[-.32,-.04,.02,.25],[.33,-.05,.0,.26],[.12,.13,-.05,.25],[-.14,.10,.05,.23]])A(ell(r,r*.8,r*.9,18),0x8b9bb8,x,y,z,g,.013)});
const BUL=objet(g=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false,map:tex(256,220,(c,w,h)=>{c.fillStyle='#fffdf6';c.strokeStyle='#150d16';c.lineWidth=9;c.beginPath();c.roundRect(12,12,232,140,54);c.fill();c.stroke();c.beginPath();c.moveTo(86,148);c.lineTo(70,206);c.lineTo(138,150);c.fill();c.stroke();c.fillRect(82,138,60,11);c.fillStyle='#8a90a0';for(const x of[76,128,180]){c.beginPath();c.arc(x,84,14,0,7);c.fill()}})}));m.scale.set(.62,.533,1);m.renderOrder=7;g.add(m)});
const BALAI=objet(g=>{A(cyl(.015,.015,1.15,8),0x9a6a40,0,.70,0,g,.006);A(lathe([[.001,0],[.13,0],[.11,.1],[.03,.22],[.001,.22]],14,.5),0xd9b060,0,0,0,g,.008);A(cyl(.032,.032,.04,10),0xb8402f,0,.2,0,g,.004)});
// ---------- outils ----------
const em=(c,e,o={})=>{c.em={...EM[e],...o}};
// interpolation douce sans à-coups (monotone par morceaux)
function courbe(K){const n=K.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]));for(let i=0;i<n;i++){if(!i||i===n-1){m.push(0);continue}const a=d[i-1],b=d[i];if(a*b<=0)m.push(0);else{const h0=K[i][0]-K[i-1][0],h1=K[i+1][0]-K[i][0],w1=2*h1+h0,w2=h1+2*h0;m.push((w1+w2)/(w1/a+w2/b))}}
 return t=>{if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];let i=0;while(t>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],u=(t-K[i][0])/h,u2=u*u,u3=u2*u;return (2*u3-3*u2+1)*K[i][1]+(u3-2*u2+u)*h*m[i]+(-2*u3+3*u2)*K[i+1][1]+(u3-u2)*h*m[i+1]}}
const cv=(...L)=>courbe(L);
// regarder la caméra, yeux et tête
const REG=(c,k=1,lim=1.05)=>{c.g.updateMatrixWorld(true);const p=c.g.position,hy=p.y+c.jl+c.tl+.3;let a=Math.atan2(cam.position.x-p.x,cam.position.z-p.z)-c.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));const d=Math.hypot(cam.position.x-p.x,cam.position.z-p.z),b=Math.atan2(cam.position.y-hy,d);c.cou.rotation.set(-cl(b*.72,-.2,.62)*k,cl(a,-lim,lim)*k,0);return [a,b]};
const parle=t=>{for(const [w,a,b] of MOTS)if(t>=a-.03&&t<=b+.02)return .35+.65*Math.abs(Math.sin(t*15)*Math.cos(t*6.1+1));return 0};
// ---------- marche et trajectoire ----------
const VM=(ZB-Z0)/(T.arrive-T.part);const avance=t=>{const d=T.arrive-T.part,u=cl((t-T.part)/d);const r=.03;let s=u<r?u*u/(2*r):u>1-r?1-r-(1-u)*(1-u)/(2*r):u-r/2;return lerp(Z0,ZB,s/(1-r))};
const VIT=t=>Math.abs(avance(t+.05)-avance(t-.05))/.1;
const TOUR=cv([T.arrive-.2,0],[T.arrive+1.5,1]); // demi-tour devant les habitants
const EPA=cv([T.nous-.1,0],[T.nous+.7,1],[T.nous+2.2,1],[T.nous+3.0,0],[T.mal-.7,0],[T.mal+.1,1],[T.aiment+2.0,1],[T.aiment+2.9,0]); // regard par-dessus l'épaule
function garcon(t){const z=avance(t),tr=TOUR(t),v=VIT(t),k=cl(v/.25);pose(moi,0,z,PI-tr*PI,'triste');
 // pas traînants : petits pas, pieds qui raclent, épaules tombées
 const w=(z-Z0)/.50*PI*2,d=(1-tr);for(const a of[-1,1]){const s=Math.sin(-w+(a>0?PI:0));moi.jambe[a].rotation.x=s*.34*k;moi.jambe[a].rotation.z=a*.03;moi.bras[a].rotation.set(-.10-s*.10*k,0,a*.05);moi.coude[a].rotation.set(-.10,0,0)}
 if(tr>.01&&tr<.99){const s=Math.sin(tr*PI*4);for(const a of[-1,1])moi.jambe[a].rotation.x=s*a*.2}
 moi.corps.position.y=moi.jl-.012+Math.abs(Math.cos(w))*.012*k;moi.corps.rotation.set(.16*d+.05,0,Math.sin(w)*.055*k);moi.g.rotation.y+=Math.sin(w)*.05*k;
 const p=parle(t),deb=1-sm(T.part-.1,T.part+.7,t),f=sm(T.arrive+.6,T.arrive+1.6,t),e=EPA(t);
 const bat=t<T.part?0:0;em(moi,'triste',{eye:1.10,pup:1.12,brow:.55,bang:1.0,lid:0,blush:.8,wet:.7,mouth:p>0?'ouvert':'moue',open:p*.62,lx:0,ly:.0});
 let tx=.30,ty=0;if(deb>0){tx=lerp(.26,.04,deb)}moi.cou.rotation.set(tx,ty,0);
 if(deb>0||f>0){const q=Math.max(deb,f);const o=moi.cou.rotation.clone();REG(moi,1,.7);moi.cou.rotation.set(lerp(o.x,moi.cou.rotation.x+(deb>0?.05:0),q),lerp(o.y,moi.cou.rotation.y,q),lerp(0,.05,q))}
 if(e>0&&f<=0){const q=moi.g.rotation.y;let a=Math.atan2(cam.position.x-0,cam.position.z-z)-q;a=Math.atan2(Math.sin(a),Math.cos(a));const s=a<0?-1:1;moi.corps.rotation.y=s*.62*e;moi.cou.rotation.set(lerp(.30,-.02,e),s*Math.min(1.35,Math.max(0,Math.abs(a)-.62*e))*e,0);moi.em.lx=s*.25*e;moi.em.ly=-.1*e;moi.em.tear=t>T.mal?cl((t-T.mal)/3.2)*.8:0;moi.em.wet=lerp(.55,1,e)}
 else if(t>T.mal&&t<T.arrive+30)moi.em.tear=.8*(1-sm(T.pose,T.pose+3,t));
 if(t>T.ecris-.2){const h=sm(T.ecris-.2,T.ecris+.8,t);em(moi,'emu',{wet:.8,bang:.8,brow:.6,pup:1.2,mouth:p>0?'ouvert':'sourire',open:p*.6})
  // petite main tendue vers toi
  for(const a of[1]){moi.bras[a].rotation.set(lerp(-.1,-1.0,h),0,a*lerp(.05,.22,h));moi.coude[a].rotation.set(lerp(-.1,-.55,h),0,0)}}
 return z}
function habitants(t){for(const c of HAB){pose(c,c.x,c.z,c.a*.8,'triste',c.y);em(c,'triste',{eye:1.16,pup:1.24,brow:.55,bang:1.05,lid:.05,mouth:'moue',wet:.6,blush:.8});REG(c,1,.9);c.cou.rotation.z=.07*Math.sin(c.ph*3)+.02*Math.sin(t*.6+c.ph);for(const a of[-1,1]){const k=(c.ph*10|0)%3;if(k===0)vise(c,a,c.x+a*.05+Math.sin(c.a)*.0,c.y+c.jl+c.tl*.35,c.z+c.zf(c.tl*.35)+.10);else bras(c,a,-.08+.02*Math.sin(t*.9+c.ph),.06,-.12)}}}
// ---------- les trois petites scènes de la rue ----------
function scenes(t){const z=avance(t);
 // 1. la pluie ramène quelqu'un
 {const x=-1.12,Z=T.z1,on=t>T.pourtant+.2&&t<T.mal,ap=sm(T.pourtant+.2,T.pourtant+2.6,t);if(on){met(NUA,x,2.55,Z,0,0,0,Math.max(.01,ap));pose(mort,x,Z,.25,'triste');REG(mort,1);em(mort,'doux',{brow:.45,bang:.8,wet:.6,mouth:'sourire'});mort.D.u.value=lerp(1,.24,sm(T.pourtant+1.4,T.pourtant+4.2,t));mort.mouille=1;bras(mort,1,-.1,.1,-.2);const h=sm(T.pluie-1.2,T.pluie-.4,t);mort.bras[-1].rotation.set(lerp(-.1,-.3,h),0,-lerp(.1,2.35,h)+Math.sin(t*5)*.18*h);mort.coude[-1].rotation.set(-.35*h,0,0);pluie(t,{x:x-.14,z:Z,w:.95,d:.8,n:.13*ap,h:2.45,impacts:[[x,1.62,Z,.3]]})}else pluie(0,null)}
 // 2. un seul appel
 {if(t<T.mal){const x=1.12,Z=T.z2,fi=sm(T.cries+1.2,T.chaque+1.0,t);met(BORNE,x+.55,0,Z-.05);met(TEL,x+.55,.785,Z-.05,-.35,0,0,.95);pose(lou,x,Z,-.25,'triste');REG(lou,.8);em(lou,'triste',{wet:.8,bang:1,mouth:'moue',brow:.5});lou.D.u.value=lerp(.09,1,fi);lou.g.updateMatrixWorld(true);const R=lou.Rr,a=1,p=lou.tete.localToWorld(V(a*(R*1.07+.045),-.07,.06)),o=lou.tete.localToWorld(V(a*(R*1.07+.10),-.13,.08));vise(lou,a,o.x,o.y,o.z,1.6);COM.visible=true;COM.position.copy(p);lou.tete.getWorldQuaternion(COM.quaternion);COM.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(.12,-1.57,0)));bras(lou,-1,-.1,.1,-.3);COR.trace([[p.x,p.y-.13,p.z],[p.x+.10,.98,p.z+.14],[x+.42,.70,Z+.22],[x+.55,.86,Z+.06]]);if(fi>.45){COR.visible=false;met(COM,x+.55,1.01,Z-.05,-.35,0,PI/2)}if(fi>.97)lou.g.visible=false}}
 // 3. il crie, aucun son
 {if(t<T.mal){const x=-1.12,Z=T.z3;pose(cri,x,Z,.3,'triste');REG(cri,1);const k=sm(T.cries-.7,T.cries-.3,t)*(1-sm(T.chaque-.2,T.chaque+.6,t)),h=Math.sin(t*22)*.02*k;em(cri,k>.5?'peur':'triste',{mouth:k>.3?'rire':'moue',open:.4+.6*k,brow:.5,bang:.9,eye:k>.5?1.0:1.12,pup:1,happy:k>.5&&t<T.cries+1.4?1:0});cri.cou.rotation.x-=.18*k;cri.cou.rotation.z=h;for(const a of[-1,1]){bras(cri,a,lerp(-.1,-.45,k),lerp(.1,.5,k),-.3-.2*k)}if(k>.3){BUL.visible=true;BUL.position.set(x+.36,1.92,Z+.1);BUL.scale.setScalar(sm(.3,1,k))}}}
 // le balayeur, à l'entrée de la place
 {const ap=t>T.mal+1.3,x=ap?-2.95:1.28,Z=ap?-26.9:T.z4;pose(bal,x,Z,ap?.2:-.4,'triste');const s=Math.sin(t*3.1),k=1-sm(T.attend-.4,T.attend+.5,t);bal.corps.rotation.set(.10*k,s*.16*k,0);REG(bal,lerp(1,.45,k));em(bal,'triste',{wet:.4,bang:1,eye:1.1,pup:1.15,brow:.45});const bx0=x-.30+s*.13*k,bz=Z+.34;met(BALAI,bx0,.03,bz,0,.0,-s*.10*k-.06);BALAI.updateMatrixWorld(true);const q1=BALAI.localToWorld(V(0,.99,0)),q2=BALAI.localToWorld(V(0,.74,0));vise(bal,-1,q1.x-.02,q1.y,q1.z-.01);vise(bal,1,q2.x+.02,q2.y,q2.z-.01)}}
// ---------- caméra : un seul mouvement ----------
const D=T.part; // la caméra démarre avec « les habitants »
const AZ=cv([0,-PI],[D-.15,-PI],[D+2.0,-.12],[T.nous-.7,-.10],[T.nous+.7,-.62],[T.nous+1.9,-.62],[T.pourtant+1.8,.08],[T.pluie-1.2,.22],[T.appel-1.6,-.05],[T.appel,-.26],[T.cries-.4,.20],[T.chaque+.6,.02],[T.peu-.4,.16],[T.mal-1.6,.10],[T.mal+.5,-1.02],[T.aiment+1.7,-1.08],[T.arrive+.1,0]),
 RA=cv([0,2.75],[D-.15,2.62],[D+.95,2.72],[D+2.0,3.7],[T.pourtant,4.1],[T.pluie-1.4,3.6],[T.chaque,3.7],[T.chaque+2.4,4.2],[T.mal-.6,3.1],[T.mal+1,2.75],[T.aiment+1.8,2.75],[T.arrive-.6,4.4],[T.pose,5.4],[T.dapres,6.2],[T.ecris+.2,8.4],[T.fin-1.1,11.2]),
 CY=cv([0,1.12],[D-.15,1.12],[D+1.95,2.45],[T.pourtant,2.6],[T.pluie-1.4,2.15],[T.chaque,2.2],[T.chaque+2.4,2.6],[T.mal-.6,1.75],[T.aiment+1.8,1.75],[T.arrive-.6,2.4],[T.pose,2.3],[T.dapres,3.0],[T.ecris+.2,6.2],[T.fin-1.1,9.6]),
 LZ=cv([0,0],[D+1.15,0],[D+2.5,-2.4],[T.nous-.8,-2.6],[T.nous+.5,-1.5],[T.pourtant+1.4,-2.9],[T.pluie-1.3,-2.6],[T.chaque+2.4,-4.4],[T.mal-1.4,-1.8],[T.mal+.4,-.15],[T.aiment+1.5,-.15],[T.arrive-.6,-1.6],[T.pose,-1.0],[T.ecris,-1.9],[T.fin-1.1,-3.3]),
 LX=cv([0,0],[T.pluie-2.0,0],[T.pluie-.5,-.55],[T.appel-1.5,-.35],[T.appel-.3,.55],[T.cries-1.6,.35],[T.cries-.3,-.55],[T.chaque+.3,-.1],[T.balaie-.5,.3],[T.quelquun,.1],[T.peu-.5,-.2],[T.peu+.9,-.45],[T.peu+2.6,-.3],[T.mal-.5,0]),
 LY=cv([0,.98],[D,.98],[D+1.95,1.5],[T.nous-.9,1.9],[T.nous+.4,1.35],[T.pluie-1.3,1.25],[T.chaque,1.35],[T.chaque+1.6,1.95],[T.peu-.6,1.35],[T.mal-.6,1.18],[T.aiment+1.8,1.18],[T.arrive-.6,1.2],[T.pose,1.2],[T.fin-1.1,.9]),
 FO=cv([0,46],[D+1.95,48],[T.fin,46]);
function camera(t){const z=avance(t),a=AZ(t),r=RA(t);cam.position.set(Math.sin(a)*r,CY(t),z+Math.cos(a)*r);cam.fov=FO(t);cam.updateProjectionMatrix();cam.up.set(0,1,0);cam.lookAt(LX(t),LY(t),z+LZ(t))}
// ---------- image ----------
function MINI(t){const z=ZB+1.0;cam.position.set(.12,1.62,z+4.0);cam.fov=46;cam.updateProjectionMatrix();cam.lookAt(.02,1.62,z);
 pose(moi,.36,z,-.06,'triste');REG(moi,1,.7);em(moi,'triste',{eye:1.16,pup:1.2,brow:.6,bang:1.05,wet:1,tear:.9,mouth:'moue',blush:1});for(const a of[-1,1])bras(moi,a,-.06,.04,-.1);moi.corps.rotation.x=.05;
 for(const c of HAB)c.clin=0;moi.clin=0;habitants(3);for(const c of HAB)c.clin=0;univers(3);GUI.set(99,3);neige(3,{x:0,y:0,z:z,w:8,h:6,d:9,s:1.1});lumiere(T.arrive);lum({hem:1.75,hc:0x9db0e0,hs:0x4a4458,cle:.9,cc:0xb8c8f0,dir:[-1.4,3.6,2.6],fog:[0x2c3a5a,20,58],sat:1.05,vig:.45,bl:.4,exp:1.2,cible:[0,0,z-2],pts:[[-3.2,2.9,z+.4,12,0xffb868,11],[3.2,2.9,z+.4,12,0xffb868,11],[.3,1.7,z+2.4,2.2,0xffd2a0,6],[0,4.6,ZC+7.6,13,0xffd090,14]]});for(const c of TOUS)if(c.g.visible)vit(c,3);return 0}
window.SHT=[0,FINF];
function lumiere(t){const z=avance(t),p=sm(-20,ZB,z),f=sm(T.arrive,T.fin-2,t),c=cam.position,fr=1-sm(T.part,T.part+1.6,t);const lx=lerp(-1.7,-3.2,p),lz=lerp(z-3.2,ZC+9.4,p);
 lum({hem:1.72,hc:0x9db0e0,hs:0x4a4458,cle:.9,cc:0xb8c8f0,dir:[-1.4,3.6,2.6],fog:[0x2c3a5a,lerp(13,20,p),lerp(46,58,p)],sat:1.02,vig:.55,bl:.38,exp:1.12+.05*f,cible:[0,0,lerp(z-1.5,ZC+5,p)],pts:[[lx,2.9,lz,8+4*p,0xffb868,lerp(8,11,p)],[-lx,2.9,lz+lerp(-3.4,0,p),8+4*p,0xffb868,lerp(8,11,p)],[.5*c.x,1.7,lerp(z-1.2,c.z-.2,.6),1.5+.9*fr,0xffd2a0,6],[0,4.6,ZC+7.6,lerp(4,13,sm(T.chaque,T.chaque+4,t)),0xffd090,14]],noir:sm(T.fin-.55,T.fin,t)})}
function poser(t){range();for(const c of TOUS)c.g.visible=false;lieu('ville');pluie(0,null);
 if(t>900){return MINI(t)||0}
 camera(t);garcon(t);habitants(t);scenes(t);univers(t);GUI.set((t-T.chaque)*2.6,t);const e=sm(T.chaque+2.6,T.chaque+3.4,t);GUI.em.color.setRGB(lerp(.35,1,e),lerp(.32,.72,e),lerp(.25,.16,e));GUI.eh.material.opacity=.55*e;
 const zc=cam.position.z-5;neige(t,{x:0,y:0,z:zc,w:10,h:7.5,d:13,v:.5,s:1.15,vz:t>.05?-(zc+17)/t:0});lumiere(t);
 for(const c of TOUS)if(c.g.visible)vit(c,t);return 1}
window.rendreImage=t=>{const i=poser(t);peindre(t);return i};
window.verif=(a,b,p=.1)=>{window.VERIF=1;const D={};for(let t=a;t<b;t+=p){const n=poser(t);for(const [x,k,y,l,e] of collisions()){const q=[n,x,k,y,l].join(' '),o=D[q]=D[q]||{n:0,max:0,t:0};o.n++;if(e>o.max){o.max=e;o.t=+t.toFixed(2)}}}return Object.entries(D).sort((a,b)=>b[1].max-a[1].max).map(([k,v])=>k+' | '+v.max+' @'+v.t+' x'+v.n)};
window.pret=true;
