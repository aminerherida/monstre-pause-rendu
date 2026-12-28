// LA PIERRE — la grande place (automne / neige), la chambre, objets, distribution
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,cap,lathe,rb,M,lum,halo,fige,graine,tex} from './base.js';
import {perso,pose,vise,vit,TOUS,EM} from './persos.js';
import {LIEU,PARESSE,fenetre,porte,lanterne,maison,plan,arbre,guirlande} from './decors.js';
import {piece,table,chaise,cadre,commode,etagere,tapis,horloge,lit,objet,SCN,txt,V,pot} from './kit.js';
export const P=300,K=600;
const N=(n,o)=>{const c=perso(o);c.nom=n;return c},SK=0xf3d3bb;
const lui={style:'homme',hair:0x4a2c1e,sourcil:'#2e1a12',skin:SK};
export const moi=N('moi',{...lui,robe:false,top:0x2f63a6,col:0xf0e4cc,echarpe:0xf0b040,pant:0x33384e,shoe:0x7a4426,lb:1.16,h:1.0,ph:1.7}),
 moiP=N('moiP',{...lui,robe:false,top:0x5a9aa8,col:0xf6ecd6,boutons:0xf6ecd6,pant:0x5a9aa8,shoe:SK,lb:1.24,h:1.0,ph:1.7}),
 lina=N('lina',{style:'femme',fem:1,hair:0x8c3f22,sourcil:'#5a2614',skin:SK,top:0xd9473c,echarpe:0xf6ead0,boutons:0xf6ead0,pant:0x4a3040,shoe:0x5a2c20,lb:1.16,h:.98,ph:3.7}),
 papy=N('papy',{style:'homme',hair:0xb8b4ac,sourcil:'#8a857c',top:0x6a5a48,chapeau:0x4a3a30,moust:'#d8d2c6',pant:0x3a3436,age:1,lb:1.12,ph:.7}),
 dame=N('dame',{style:'chignon',fem:1,hair:0x2c2024,top:0x3f8a78,echarpe:0xf0c890,lb:1.12,h:.96,ph:4.4}),
 gars=N('gars',{style:'homme',hair:0xc8904a,sourcil:'#8a5a26',robe:false,top:0x9a4a78,echarpe:0xf2e6cf,pant:0x4a5a78,lb:1.12,ph:5.1}),
 petite=N('petite',{style:'couettes',kid:1,fem:1,hair:0x6a3a22,top:0xf0b23c,pant:0x7a3a5a,lb:1.2,h:.86,ph:2.2});
// neige posée sur les cheveux de Lina
{const R=lina.Rr,g=lina.neige=G(0,0,0,lina.tete),r=graine(5);for(const [x,y,z,a,b,d] of[[.1,1.02,.12,.62,.14,.5],[-.42,.92,.2,.34,.12,.34],[.55,.86,.1,.3,.12,.34]])lina.AA(ell(a*R,b*R,d*R,18),0xf6faff,x*R,y*R,z*R,g,.008);for(const q of[-1,1])lina.AA(ell(.08,.03,.07,14),0xf6faff,q*.17,-lina.hy-.04,.0,g,.006);g.visible=false}
// orteils de pierre du pied droit (chambre)
{const G1=0x8b909c;for(const a of[-1,1]){const j=moiP.jambe[a],y=-moiP.jl+.055;for(let i=0;i<5;i++)moiP.AA(ell(i===(a>0?0:4)?.030:.022,.024,.030,14),a>0?G1:SK,-.058+i*.029,y+.004,.168-Math.abs(i-(a>0?1:3))*.007,j,.007);if(a>0){const q=new THREE.SphereGeometry(1,28,18,0,PI);q.scale(.0885,.0655,.1335);moiP.AA(q,G1,0,y,.045,j,.009)}}}
// ---------- statues ----------
const ST=[0x9298a4,0x868c98,0x9fa4ae],STAT=[];
function statue(par,x,z,ry,y,o,main,e){const [a,b,c]=ST,p=perso({...o,skin:a,hair:b,top:o.t2?c:b,pant:b,shoe:c,mains:a,sourcil:'#4a505c',joue:'rgba(0,0,0,0)',echarpe:o.echarpe&&a,col:o.col&&c,chapeau:o.chapeau&&b,moust:o.moust&&'#7a808c',boutons:o.boutons&&b,elast:c});TOUS.splice(TOUS.indexOf(p),1);pose(p,x,z,ry,'triste',y);p.em={...EM.triste,eye:.05,blush:0,mouth:e||'plat'};par.add(p.g);p.cou.rotation.x=.04;
 p.main_=main;STAT.push(p);return p}
function couple(f,hv,x,z,ry,A1,B1,gap=.012,h=.24){const g=G(x,0,z,f,ry),d=.62;A(cyl(1.02,1.08,h*.45,36),0x9c9288,0,h*.225,0,g,.012);A(cyl(.90,.94,h*.6,36),0xaea498,0,h*.7,0,g,.012);const a=statue(g,-d,0,PI/2,h,A1,1,'plat'),b=statue(g,d,0,-PI/2,h,B1,-1,'moue');g.updateWorldMatrix(true,true);const hy=h+.70,w=(X)=>g.localToWorld(V(X,hy,.12));for(const [p,q,s] of[[a,-1,-1],[b,1,1]]){const m=w(s*(gap/2+.088));vise(p,q,m.x,m.y,m.z,.6);p.main[q].rotation.set(0,0,0)}
 vit(a,0);vit(b,0);g.a=a;g.b=b;const H=G(x,0,z,hv,ry);for(const [p,s] of[[a,-1],[b,1]]){const R=p.Rr,ty=h+p.jl+p.tl*.95+p.hy;A(ell(R*.80,R*.20,R*.74,20),0xf6faff,s*d,ty+R*(p.o.chapeau?1.52:.98),0,H,.009);for(const k of[-1,1])A(ell(.085,.03,.075,14),0xf6faff,s*d,h+p.jl+p.tl*.90,k*.17,H,.006)}A(cyl(.92,.96,.05,36),0xf4f8ff,0,h+.012,0,H,0);return g}
// ---------- ciels ----------
const CIEL=(st,nu,et)=>tex(2048,1024,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);st.forEach(([a,k])=>q.addColorStop(a,k));c.fillStyle=q;c.fillRect(0,0,w,h);const r=graine(23);if(et)for(let i=0;i<420;i++){c.fillStyle=`rgba(255,255,255,${.25+r()*.65})`;c.beginPath();c.arc(r()*w,r()*h*.8,.6+r()*1.3,0,7);c.fill()}
 for(let i=0;i<(nu?15:0);i++){const x=r()*w,y=h*(.16+r()*.52),s=.7+r()*1.2;for(const [k,dy] of[[nu[1],10],[nu[0],0]]){c.fillStyle=k;c.beginPath();for(let j=0;j<6;j++)c.ellipse(x+(j-2.5)*46*s,y+dy*s-Math.sin((j+.6)/6*PI)*34*s,48*s,27*s,0,0,7);c.fill()}}});
const SOIRT=CIEL([[0,'#5b8fc8'],[.42,'#f3c79a'],[.72,'#ffdca0'],[1,'#ffe9c4']],['rgba(255,244,226,.95)','rgba(240,170,130,.85)']),JOURT=CIEL([[0,'#5ea9e2'],[.7,'#bfe2f4'],[1,'#eef8fc']],['rgba(255,255,255,.96)','rgba(196,218,238,.9)']),NUITT=CIEL([[0,'#0b1433'],[.55,'#22356a'],[1,'#5a6aa0']],0,1),AUBET=CIEL([[0,'#6f86c6'],[.45,'#e6b4c0'],[.8,'#ffd9ae'],[1,'#fff0d4']],['rgba(255,236,232,.95)','rgba(226,160,176,.8)']);
// ---------- sols ----------
const pav=(b,cl2,sc=1)=>tex(1024,1024,(g,w)=>{const r=graine(9);g.fillStyle=b;g.fillRect(0,0,w,w);const n=12,c=w/n,h=c*.62;for(let j=0;j<w/h;j++)for(let i=-1;i<n;i++){const x=i*c+(j%2)*c/2,l=(r()-.5)*24;g.fillStyle=`rgb(${cl2[0]+l},${cl2[1]+l},${cl2[2]+l})`;for(const dx of i<0?[0,w]:[0]){g.beginPath();g.roundRect(x+4+dx,j*h+4,c-8,h-7,12);g.fill()}g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=3;g.beginPath();g.moveTo(x+18,j*h+9);g.lineTo(x+c-20,j*h+9);g.stroke()}});
const ROS=tex(1024,1024,(g,w)=>{const m=w/2,K2=['#c99a6c','#e2c394','#a8705a'];for(let k=7;k>0;k--){const R=m*k/7-4,n=10+k*7,R0=m*(k-1)/7;for(let i=0;i<n;i++){g.beginPath();g.arc(m,m,R,(i+.06)/n*2*PI,(i+.94)/n*2*PI);g.arc(m,m,R0+4,(i+.94)/n*2*PI,(i+.06)/n*2*PI,true);g.closePath();g.fillStyle=K2[(i+k)%(k%2?2:3)];g.fill()}}});
const NEI=tex(1024,1024,(g,w)=>{const r=graine(3);g.fillStyle='#e6edf9';g.fillRect(0,0,w,w);for(let i=0;i<260;i++){const x=r()*w,y=r()*w,s=20+r()*70;const q=g.createRadialGradient(x,y,0,x,y,s),b=r()>.5;q.addColorStop(0,b?'rgba(255,255,255,.75)':'rgba(186,204,232,.5)');q.addColorStop(1,b?'rgba(255,255,255,0)':'rgba(186,204,232,0)');g.fillStyle=q;g.fillRect(x-s,y-s,2*s,2*s)}});
// ---------- éléments de la place ----------
const rn=graine(71),rr=(a,b)=>a+(b-a)*rn(),pk=a=>a[Math.floor(rn()*a.length)];
const ORA=[0xe8842e,0xf0a83a,0xd8602c,0xf4c24a,0xc84e2a];
function arbreP(f,au,hv,x,z,s=1){arbre(x,z,f,s);for(let i=0;i<20;i++){const a=i*2.4,r=.95*Math.sqrt(i/20)*s,y=(2.15+rr(0,1.15)*(1-r*.45/s))*s;A(ell(rr(.34,.50)*s,rr(.27,.38)*s,rr(.32,.46)*s,14),ORA[i%5],x+Math.cos(a)*r,y,z+Math.sin(a)*r,au,.012)}for(let i=0;i<10;i++){const a=i*2.4,r=.75*Math.sqrt(i/10)*s;A(ell(rr(.20,.36)*s,.11*s,rr(.18,.3)*s,12),0xf6faff,x+Math.cos(a)*r,rr(2.0,3.0)*s,z+Math.sin(a)*r,hv,.009)}for(let i=0;i<14;i++)A(ell(.05,.012,.032,6),ORA[i%5],x+rr(-1.2,1.2),.018,z+rr(-1,1),au,0);A(cyl(.62*s,.66*s,.16,26),0x8f8378,x,.08,z,f,.010);A(cyl(.55*s,.55*s,.04,26),0x5a3c2c,x,.165,z,f,0);A(cyl(.60*s,.64*s,.05,26),0xf6faff,x,.18,z,hv,0)}
function lampe(f,hv,g,x,z){const l=G(x,0,z,f),k=0x24303a;A(cyl(.11,.16,.30,12),k,0,.15,0,l,.010);A(cyl(.032,.045,2.5,10),k,0,1.5,0,l,.009);A(new THREE.TorusGeometry(.13,.018,8,20),k,0,2.42,0,l,.006);A(cyl(.12,.075,.26,6),new THREE.MeshBasicMaterial({color:0xffe6a8}),0,2.90,0,l,.012);A(cyl(.015,.17,.13,6),k,0,3.09,0,l,.009);A(ell(.03),k,0,3.18,0,l,.005);A(cyl(.05,.16,.05,12),0xf6faff,x,3.15,z,hv,.006);const h=halo(x,2.9,z+.05,2.3,0xffb050,.5,g);g.hals.push(h)}
const rayures=(f,x,y,z,w,d,c1,c2,n=8)=>{for(let i=0;i<n;i++){bx(w/n,.035,d,i%2?c2:c1,x-w/2+(i+.5)*w/n,y,z,f,.005,[.34,0,0]);A(ell(w/n/2,.07,.02,12),i%2?c2:c1,x-w/2+(i+.5)*w/n,y-d*.5*Math.sin(.34)-.02,z+d*.5*Math.cos(.34),f,.005)}};
const parasol=(f,hv,x,z,c)=>{A(cyl(.02,.02,2.0,8),0x7a5034,x,1.0,z,f,.006);for(let i=0;i<8;i++){const q=new THREE.ConeGeometry(.85,.36,4,1,true,i*PI/4,PI/4);A(q,i%2?0xfaf0dc:c,x,2.0,z,f,.007,null,{side:THREE.DoubleSide})}A(new THREE.ConeGeometry(.70,.30,24),0xf6faff,x,2.09,z,hv,.007);A(cyl(.34,.34,.04,22),0xe8dcc4,x,.55,z,f,.008);A(cyl(.025,.025,.55,8),0x3a3440,x,.275,z,f,.005);A(cyl(.055,.045,.09,12),0xffffff,x+.12,.615,z+.1,f,.006);A(cyl(.055,.045,.09,12),0xd8603c,x-.12,.615,z+.02,f,.006)};
const banc=(p,x,z,ry=0)=>{const g=G(x,0,z,p,ry),w=0xa8602f,k=0x24303a;for(let i=0;i<3;i++)bx(1.75,.035,.125,w,0,.242,-.14+i*.14,g,.007);for(let i=0;i<3;i++)bx(1.75,.115,.032,w,0,.42+i*.15,-.265-i*.025,g,.007);for(const q of[-1,1]){bx(.05,.24,.40,k,q*.74,.12,0,g,.007);bx(.05,.62,.05,k,q*.74,.50,-.275,g,.007,[-.12,0,0]);A(new THREE.TorusGeometry(.10,.018,8,16,PI*1.3),k,q*.80,.40,.08,g,.006,[0,PI/2,0])}return g};
// ---------- LA GRANDE PLACE ----------
PARESSE.place=()=>{const g=G(P,0,0);LIEU.place=g;SCN.place=g;g.hals=[];const f=G(0,0,0,g),au=G(0,0,0,g),hv=G(0,0,0,g);
 const pt=pav('#8a7460',[196,164,128]);pt.wrapS=pt.wrapT=THREE.RepeatWrapping;pt.repeat.set(11,8);const s1=plan(52,38,new THREE.MeshLambertMaterial({map:pt}),0,0,-3,g,[-PI/2,0,0]);s1.receiveShadow=true;
 const s2=plan(8.4,8.4,new THREE.MeshLambertMaterial({map:ROS,transparent:true}),0,.006,-4.8,g,[-PI/2,0,0]);s2.receiveShadow=true;NEI.wrapS=NEI.wrapT=THREE.RepeatWrapping;NEI.repeat.set(9,7);const s3=plan(52,38,new THREE.MeshLambertMaterial({map:NEI}),0,.014,-3,hv,[-PI/2,0,0]);s3.receiveShadow=true;
 // maisons tout autour
 const C=[0xe8b48a,0xf0d49a,0xc8d0a8,0xe8a898,0xb8cad4,0xf2e2c0,0xd8b8c8],Vt=[0x3f7a6a,0x8c3a36,0x3b5a88,0x7a5a2e,0x5a7a48],D=[0x8b2f33,0x2f6a58,0x2f4f86,0x9a5a26,0x5a3a72],T=[0xb0533a,0x8a4434,0xa8603c,0x6a4a5a];let i=0;
 const mz=(x,z,ry,h)=>{i++;maison({x,z,ry,p:f,h,w:3.75,c:C[i%7],volet:Vt[i%5],porte:D[i%5],toit:T[i%4],n1:i%3==0,n2:i%4==1,n3:i%5==2,fl:[0xe0484e,0xf4b0c0,0xf6e2b0]});const q=G(x,0,z,hv,ry),W=3.75/2+.25,l=Math.hypot(W,1.7),a=Math.atan2(1.7,W);for(const s of[-1,1])bx(l+.06,.10,3.5,0xf4f8ff,s*W/2,h+.90,-1.35,q,.010,[0,0,-s*a]);bx(1.4,.05,.62,0xf6faff,-3.75*.2,2.47,.33,q,.006,[.18,0,0]);bx(3.7,.10,.5,0xf6faff,0,.02,.25,q,0)};
 for(const [x,h] of[[-13.2,4.9],[-9.3,5.5],[-5.4,4.6],[5.4,5.2],[9.3,4.7],[13.2,5.4]])mz(x,-11.4,0,h);
 [-8.4,-4.5,-.6,3.3].forEach((z,j)=>{mz(-14.6,z,PI/2,4.7+j%2*.6);mz(14.6,z,-PI/2,5.2-j%2*.6)});
 // beffroi
 const b=G(0,0,-12.2,f),bc=0xe6d2ac,bk=0xc4a57a;bx(3.6,8.2,3.2,bc,0,4.1,0,b,.018);bx(4.0,.6,3.6,bk,0,.3,0,b,.014);for(const y of[3.2,5.6,8.2])bx(3.95,.24,3.55,bk,0,y,0,b,.012);for(const q of[-1,1])for(let k=0;k<13;k++)bx(.34+(k%2)*.14,.3,.1,bk,q*1.66,1.0+k*.56,1.6,b,.005);
 for(const q of[-1,1])bx(.5,2.3,.5,bk,q*1.35,9.4,1.05,b,.011);for(const q of[-1,1])bx(.5,2.3,.5,bk,q*1.35,9.4,-1.05,b,.011);bx(3.9,.3,3.5,bk,0,10.6,0,b,.012);A(lathe([[.001,.7],[.30,.6],[.42,.2],[.62,0],[.001,0]],24),0xd6a640,0,8.9,.3,b,.012);A(new THREE.ConeGeometry(2.75,3.4,4),0x5a6a86,0,12.4,0,b,.018,[0,PI/4,0]);A(ell(.16),0xd6a640,0,14.2,0,b,.010);A(new THREE.ConeGeometry(2.45,2.6,4),0xf4f8ff,0,13.0,-12.2,hv,.010,[0,PI/4,0]);
 plan(2.3,2.3,txt(512,512,(c,w)=>{c.fillStyle='#c4a57a';c.fillRect(0,0,w,w);c.fillStyle='#fbf4e2';c.strokeStyle='#2a1d1c';c.lineWidth=16;c.beginPath();c.arc(256,256,232,0,7);c.fill();c.stroke();c.fillStyle='#2a1d1c';for(let k=0;k<12;k++){c.save();c.translate(256,256);c.rotate(k*PI/6);c.fillRect(-8,-212,16,k%3?30:54);c.restore()}c.lineCap='round';c.lineWidth=20;c.beginPath();c.moveTo(256,256);c.lineTo(160,180);c.stroke();c.lineWidth=13;c.beginPath();c.moveTo(256,256);c.lineTo(256,84);c.stroke()}),0,6.9,1.72,b);
 A(new THREE.ExtrudeGeometry((()=>{const s=new THREE.Shape();s.moveTo(-.7,0);s.lineTo(.7,0);s.lineTo(.7,1.7);s.absarc(0,1.7,.7,0,PI);s.closePath();return s})(),{depth:.12,bevelEnabled:false}),0x6a3a26,0,.0,1.6,b,.014);for(let k=0;k<5;k++)bx(.02,2.1,.02,0x3f2318,-.44+k*.22,1.05,1.73,b,0);bx(1.0,1.2,.06,0x7a4a5a,0,4.4,1.62,b,.008);bx(.8,1.0,.08,0xffd890,0,4.4,1.63,b,0);bx(.04,1.0,.1,bk,0,4.4,1.64,b,0);bx(.8,.04,.1,bk,0,4.4,1.64,b,0);
 // arcades de part et d'autre du beffroi
 for(const q of[-1,1])for(let k=0;k<1;k++){bx(1.75,3.0,.6,0xe0c69c,q*2.7,1.5,-11.5,f,.012);bx(1.9,.2,.8,bk,q*2.7,3.05,-11.5,f,.010);bx(.9,2.0,.1,0x4a3040,q*2.7,1.0,-11.18,f,.010);A(cyl(.45,.45,.1,24,false),0x4a3040,q*2.7,2.0,-11.18,f,.010,[PI/2,0,0]);bx(1.9,.08,.8,0xf6faff,q*2.7,3.18,-11.5,hv,.008)}
 // fontaine
 const fo=G(0,0,-4.8,f),pi=0xc9bca6;A(lathe([[.001,.0],[1.75,0],[1.82,.10],[1.70,.16],[1.72,.42],[1.84,.48],[1.80,.56],[1.62,.56],[1.58,.30],[.001,.28]],44),pi,0,0,0,fo,.014);A(lathe([[.001,.2],[.34,.2],[.22,.5],[.17,.9],[.24,1.12],[.86,1.28],[.92,1.38],[.84,1.40],[.2,1.30],[.001,1.3]],36),pi,0,0,0,fo,.013);A(lathe([[.001,1.2],[.14,1.2],[.10,1.6],[.13,1.8],[.44,1.90],[.47,1.98],[.40,1.99],[.09,1.92],[.001,1.92]],30),pi,0,0,0,fo,.012);A(lathe([[.001,1.9],[.07,1.9],[.05,2.1],[.12,2.22],[.05,2.38],[.001,2.42]],18),pi,0,0,0,fo,.010);
 g.eau=G(0,0,-4.8,g);for(const [R,y] of[[1.62,.46],[.84,1.37],[.40,1.965]]){const m=new THREE.Mesh(new THREE.CircleGeometry(R,40),new THREE.MeshLambertMaterial({color:0x5fb4d8,emissive:0x16384a}));m.rotation.x=-PI/2;m.position.y=y;g.eau.add(m)}for(const [R,y] of[[1.66,.47],[.86,1.375],[.42,1.97]])A(cyl(R,R,.06,40),0xf2f8ff,0,y,-4.8,hv,0);for(let k=0;k<22;k++){const a=k/22*2*PI;A(new THREE.ConeGeometry(.035,rr(.18,.42),8),0xcfe6f8,Math.cos(a)*.88,1.16,-4.8+Math.sin(a)*.88,hv,.004,[PI,0,0])}A(ell(.16,.10,.16),0xf6faff,0,2.42,-4.8,hv,.006);
 // couples de pierre
 g.c1=couple(f,hv,-2.35,-1.9,.16,{style:'homme',robe:false,t2:1,echarpe:1},{style:'femme',fem:1,h:.97});
 couple(f,hv,2.75,-2.9,-.22,{style:'chignon',fem:1,col:1,h:.96},{style:'homme',chapeau:1,moust:1});
 couple(f,hv,-3.5,-6.9,.4,{style:'femme',fem:1,h:.98,echarpe:1},{style:'homme',robe:false,t2:1});
 couple(f,hv,3.6,-7.3,-.3,{style:'homme',robe:false},{style:'chignon',fem:1,h:.95});
 couple(f,hv,-6.6,-3.3,.7,{style:'homme',chapeau:1},{style:'mamie',fem:1,h:.94});
 couple(f,hv,6.9,-4.6,-.7,{style:'femme',fem:1,h:.96},{style:'homme',robe:false,echarpe:1});
 // banc, arbres, lampadaires, pots
 banc(f,1.25,-.05,-.28);bx(1.0,.05,.40,0xf6faff,1.62,.285,-.14,hv,.005,[0,-.28,0]);
 for(const [x,z,s] of[[3.15,-.75,1.05],[-3.75,-.2,1.1],[-5.4,-8.4,1.15],[5.7,-8.9,1.1],[-9.5,-1.5,1.2],[9.7,-1.0,1.2]])arbreP(f,au,hv,x,z,s);
 for(const [x,z] of[[2.30,-.62],[-1.95,-3.9],[1.95,-8.2],[-1.95,-8.2],[-7.6,-6.2],[7.8,-6.4]])lampe(f,hv,g,x,z);
 for(const [x,z] of[[-1.3,-10.3],[1.3,-10.3],[-3.6,-10.6],[3.6,-10.6]])pot(x,z,f,1.25);
 for(const [y,z,a,b2] of[[4.3,-8.2,-8,-1.95],[4.3,-8.2,1.95,8],[4.6,-3.4,-8.5,-.2],[4.6,-3.4,.2,8.5]])guirlande(a,b2,y,z,f,15);
 // café
 rayures(f,-5.4,2.62,-10.75,3.5,1.2,0xc83c36,0xfaf0dc,10);bx(2.3,.42,.07,0x7a2a26,-5.4,3.08,-11.28,f,.010);plan(2.2,.34,txt(700,108,(c,w,h)=>{c.fillStyle='#7a2a26';c.fillRect(0,0,w,h);c.fillStyle='#ffe9b8';c.textAlign='center';c.font='bold 84px "DejaVu Serif", Georgia';c.fillText('LE CAFÉ',w/2,86)}),-5.4,3.08,-11.23,g);for(const [x,z,c] of[[-7.1,-9.0,0xc83c36],[-4.2,-9.5,0xe8a83c],[-8.4,-7.6,0x3f7a6a]]){parasol(f,hv,x,z,c);chaise(f,x-.62,z,PI/2,0x3f7a6a);chaise(f,x+.62,z,-PI/2,0x3f7a6a)}
 // fleuriste
 {const e=G(5.0,0,-9.4,f);bx(2.6,.7,.8,0x3f7a6a,0,.35,0,e,.011);bx(2.7,.06,.9,0xe8dcc4,0,.73,0,e,.008);for(const q of[-1,1])bx(.06,2.3,.06,0x7a5034,q*1.28,1.15,.38,e,.007);for(let k=0;k<6;k++){A(cyl(.15,.11,.26,14),0x9aa4b0,-1.05+k*.42,.89,.12,e,.007);for(let j=0;j<8;j++)A(ell(.065),[0xe0484e,0xf4b23c,0xf08ab0,0xffffff,0x9a6ad0,0xf0703c][k],-1.05+k*.42+rr(-.13,.13),1.10+rr(0,.16),.12+rr(-.1,.13),e,.006)}rayures(e,0,2.36,.1,2.9,1.25,0x3f8a6a,0xfaf0dc,9);bx(2.9,.05,1.2,0xf6faff,5.0,2.43,-9.3,hv,.006,[.34,0,0])}
 // feuilles au sol, fleurs au pied du beffroi
 for(let k=0;k<150;k++)A(ell(rr(.035,.06),.010,rr(.022,.036),6),pk(ORA),rr(-8,8),.016,rr(-9,3.6),au,0);
 for(let k=0;k<46;k++){const x=rr(-11,11),z=rr(-10.6,-9.9);A(ell(rr(.4,.9),rr(.10,.24),rr(.25,.5),12),0xf4f8ff,x,.02,z,hv,0)}
 // figer
 fige(f);fige(au);fige(hv);
 const ci=(m,z)=>{const p=plan(150,70,new THREE.MeshBasicMaterial({map:m,fog:false}),0,20,z,g);p.renderOrder=-2;return p};g.ci={soir:ci(SOIRT,-34),jour:ci(JOURT,-34.1),nuit:ci(NUITT,-34.2),aube:ci(AUBET,-34.3)};
 for(const [k,x] of[['soir',5],['nuit',-5]]){}
 g.mode=(ciel,hiver,lampes)=>{for(const k in g.ci)g.ci[k].visible=k===ciel;au.visible=!hiver;hv.visible=!!hiver;g.eau.visible=!hiver;g.hals.forEach(h=>h.visible=!!lampes)};return g};
// ---------- LA CHAMBRE ----------
piece('chambre',K,{w:5.0,mur:0xf0c890,motif:0xe8b878,bas:0x3f7a8a,plafonnier:0xe05a3c,sol:[186,132,88],fen:{x:.95,w:1.25,y0:.9,y1:2.0,rideau:0x4f9aa0}},(f,g)=>{
 tapis(g,.35,.15,1.35,.85,0x3f7a8a,0xf4dca8);lit(f,-1.05,-1.38,PI/2,0xd8603c);
 cadre(f,-1.75,1.72,.52,.66,txt(320,400,(c,w,h)=>{c.fillStyle='#22335a';c.fillRect(0,0,w,h);c.fillStyle='#f4c24a';c.beginPath();c.arc(210,120,54,0,7);c.fill();c.fillStyle='#e8603c';c.beginPath();c.moveTo(0,h);c.lineTo(110,210);c.lineTo(190,310);c.lineTo(250,240);c.lineTo(w,330);c.lineTo(w,h);c.fill()}),0xf6ecd6);
 cadre(f,-1.05,1.86,.40,.40,txt(300,300,(c,w,h)=>{c.fillStyle='#f6ecd6';c.fillRect(0,0,w,h);c.fillStyle='#1d1a20';c.beginPath();c.arc(150,150,118,0,7);c.fill();c.fillStyle='#d8483a';c.beginPath();c.arc(150,150,42,0,7);c.fill();c.strokeStyle='#4a4652';c.lineWidth=3;for(const r of[60,78,96]){c.beginPath();c.arc(150,150,r,0,7);c.stroke()}}),0x7a5034);
 bx(.95,.045,.24,0x7a5034,-.05,1.62,-1.88,f,.007);let q=-.45;for(const [l,e,c] of[[.07,.28,0xc8503c],[.09,.33,0x3f78a0],[.06,.25,0xe3a032],[.08,.30,0x5a8a4a],[.07,.34,0x8a4a7a]]){bx(l,e,.17,c,q,1.645+e/2,-1.88,f,.005);q+=l+.012}A(cyl(.08,.06,.12,14),0xd8603c,.22,1.70,-1.86,f,.007);for(let k=0;k<7;k++)A(ell(.045,.08,.04,8),0x4f8d58,.22+Math.cos(k*2.4)*.06,1.82+rr(0,.10),-1.86+Math.sin(k*2.4)*.05,f,.006);
 commode(f,2.0,-1.62,0,0x8a5a34,.8,.62);A(cyl(.09,.12,.03,18),0x6c4630,1.85,.71,-1.62,f,.006);A(cyl(.015,.015,.2,8),0x6c4630,1.85,.82,-1.62,f,.004);A(cyl(.07,.14,.16,20),new THREE.MeshBasicMaterial({color:0xffdc98}),1.85,.98,-1.62,g,.010);
 // guitare contre le mur
 {const e=G(2.18,0,-.55,f,-1.2);e.rotation.z=.10;A(ell(.20,.23,.06),0xd8843c,0,.26,0,e,.011);A(ell(.155,.17,.06),0xd8843c,0,.55,0,e,.011);A(cyl(.055,.055,.01,18),0x2a1810,0,.42,.062,e,0,[PI/2,0,0]);bx(.05,.62,.03,0x5a3220,0,.98,.02,e,.007);bx(.08,.15,.035,0x3a2018,0,1.35,.02,e,.007)}
 // chaussures, ballon, skate
 for(const x of[.55,.75])A(ell(.075,.06,.14,16),0x7a4426,x,.06,-1.35,f,.009);A(ell(.15),0xf6f0e0,-2.15,.15,.35,f,.010);for(let k=0;k<5;k++)A(ell(.045,.045,.045,8),0x2a1d1c,-2.15+Math.cos(k*1.26)*.11,.17+Math.sin(k*1.26)*.09,.35+.055,f,0);
});
// ---------- objets ----------
export const plaid=()=>objet(g=>{const c=0x3f7fa8,c2=0xf4e4c0,q=new THREE.SphereGeometry(1,30,16,0,PI*2,0,PI*.55);q.scale(.40,.19,.50);A(q,c,0,0,.05,g,.012,null,{side:THREE.DoubleSide});for(const x of[-.22,0,.22]){const r=new THREE.TorusGeometry(1,.022,6,34,PI);const m=A(r,c2,x,-.0,.05,g,0,[0,PI/2,0]);const k=Math.sqrt(1-(x/.40)**2);m.scale.set(.505*k,.195*k,.6)}bx(.74,.30,.035,c,0,-.15,.50,g,.010,[-.10,0,0]);for(const x of[-.22,0,.22])bx(.045,.30,.04,c2,x,-.15,.502,g,0,[-.10,0,0]);for(let i=0;i<13;i++)A(cap(.011,.04,6),c2,-.35+i*.058,-.33,.52,g,.003)});
export const chaussette=()=>objet(g=>{A(cap(.042,.13,12),0xf4b23c,0,0,0,g,.009);A(cap(.040,.09,12),0xf4b23c,0,-.09,.05,g,.009,[1.2,0,0]);for(const y of[.02,.06])A(new THREE.TorusGeometry(.043,.010,6,18),0xd8483a,0,y,0,g,0,[PI/2,0,0])});
export const pigeon=()=>objet(g=>{const c=0x8a94aa;A(ell(.085,.075,.13,16),c,0,.115,0,g,.009);g.t=G(0,.20,.09,g);A(ell(.048,.052,.052,14),0x5a7a8a,0,.02,0,g.t,.008);A(new THREE.ConeGeometry(.013,.04,8),0xf0b040,0,.015,.062,g.t,.004,[PI/2,0,0]);for(const q of[-1,1]){A(ell(.009),0x150d16,q*.040,.03,.028,g.t,0);A(ell(.028,.055,.10,12),0x6a7488,q*.076,.125,-.02,g,.006);A(cyl(.007,.007,.06,6),0xe08a5a,q*.03,.03,.01,g,.003)}bx(.07,.012,.10,0x5a6478,0,.115,-.15,g,.006,[.2,0,0])});
// éclats de pierre qui tombent
const NE=90,EC=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),new THREE.MeshLambertMaterial({color:0x9aa0ac,flatShading:true}),NE),re=graine(41),ED=[...Array(NE)].map(()=>[re(),re(),re(),re(),re()]),O=new THREE.Object3D();EC.frustumCulled=false;EC.castShadow=true;EC.visible=false;S.add(EC);
export function eclats(t,L){EC.visible=!!L;if(!L)return;for(let i=0;i<NE;i++){const [x,z,y0,h,t0]=L[i%L.length],[a,b,c,d,e]=ED[i],u=t-t0-b*.22,ang=a*2*PI;let y=y0+b*h+(.5+c*1.1)*u-4.9*u*u,r=.20+(.35+d*.75)*Math.min(u,.75);const s=(.022+.045*e)*(u>0?1:0)*(1-sm(1.6,2.4,u));if(y<.03)y=.03;O.position.set(x+Math.cos(ang)*r,y,z+Math.sin(ang)*r);O.rotation.set(u*7*c*(y>.031?1:.3),u*5*d,a*6);O.scale.set(s*1.2,s,s*.9);O.updateMatrix();EC.setMatrixAt(i,O.matrix)}EC.instanceMatrix.needsUpdate=true}
// jets de la fontaine
const NJ=150,JE=new THREE.InstancedMesh(ell(1,1,1,6),new THREE.MeshBasicMaterial({color:0xe4f4ff}),NJ);JE.frustumCulled=false;JE.visible=false;S.add(JE);
export function jets(t,on){JE.visible=!!on;if(!on)return;for(let i=0;i<NJ;i++){const [a,b,c]=ED[i%NE],et=i%3,k=(t*1.05+b+i*.137)%1,ang=(i%16)/16*2*PI+(et?0:.2),R0=[.0,.40,.84][et],Y0=[2.36,1.93,1.33][et],R1=[.30,.72,1.40][et],Y1=[1.97,1.38,.47][et],r=lerp(R0,R1,k),y=lerp(Y0,Y1,k*k)+(et?0:.35)*Math.sin(PI*k);O.position.set(P+Math.cos(ang)*r,y,-4.8+Math.sin(ang)*r);O.rotation.set(0,0,0);O.scale.set(.014,.026,.014);O.updateMatrix();JE.setMatrixAt(i,O.matrix)}JE.instanceMatrix.needsUpdate=true}
export {STAT};
