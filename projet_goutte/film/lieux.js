// LA PORTE CLAQUÉE — lieux, objets, distribution
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,cap,lathe,rb,M,lum,halo,fige,graine,tex} from './base.js';
import {perso} from './persos.js';
import {LIEU,PARESSE,fenetre,porte,lanterne} from './decors.js';
import {piece,table,chaise,cadre,commode,etagere,tapis,horloge,manteau,objet,lieu,SCN,txt,V,plan,maison,pot} from './kit.js';
export const K=300,DO=600,BO=700,BU=800,WX=.95;
const P=(n,o)=>{const c=perso(o);c.nom=n;return c},BR=0x6a4026;
const fils={style:'gosse',hair:BR,sourcil:'#3d2416',robe:false};
export const moi=P('moi',{...fils,kid:1,top:0xd96a3e,col:0xf8ecd2,pant:0xd96a3e,shoe:0xf0cdb4,lb:1.25,h:.92,tete:.95,boutons:0xf8ecd2,ph:1.7}),
 moiM=P('moiM',{...fils,style:'nu',kid:1,top:0x2f6f8f,robe:true,echarpe:0xf0c04a,bonnet:0xf0c04a,pant:0x3a3a44,shoe:0x5a3524,lb:1.25,h:.92,tete:.95,ph:1.7}),
 moi7=P('moi7',{...fils,kid:1,top:0x7fb0d8,col:0xf8ecd2,pant:0x7fb0d8,shoe:0xe9dcc4,lb:1.25,h:.78,tete:.88,ph:2.7}),
 frere=P('frere',{style:'homme',hair:BR,sourcil:'#3d2416',robe:false,top:0x2f6a52,col:0xc9b48a,echarpe:0xb8493c,pant:0x39506e,shoe:0x3a2620,lb:1.14,h:1.02,ph:6.4}),
 maman=P('maman',{style:'femme',hair:0x5a3220,fem:1,sourcil:'#3a2016',top:0xb04a68,col:0xf2e2c8,lb:1.15,h:.97,ph:3.7}),
 mamanF=P('mamanF',{style:'femme',hair:0x5a3220,fem:1,sourcil:'#3a2016',top:0xb04a68,echarpe:0xe9d9b8,lb:1.15,h:.97,ph:3.7}),
 boul=P('boul',{style:'homme',hair:0x3a2a26,moust:'#3a2a26',sourcil:'#2a1c18',top:0xf4eee2,tablier:0xffffff,gros:1.12,robe:false,pant:0x5a6a80,lb:1.12,ph:.7}),
 cliente=P('cliente',{style:'femme',hair:0xd2a050,fem:1,sourcil:'#8a6430',top:0x4a6fa8,echarpe:0xf2e6cf,lb:1.14,h:.96,ph:4.4});
{const R=moiM.Rr,q=new THREE.SphereGeometry(R*1.05,40,20,0,PI*2,0,1.55);q.scale(1.07,1,1);q.rotateX(-.42);A(q,BR,0,0,0,moiM.tete,.014,null,{side:THREE.DoubleSide})}
{const R=boul.Rr,g=G(0,0,0,boul.tete);A(cyl(R*1.02,R*.98,R*.42,28),0xffffff,0,R*.98,-.02,g,.013,[-.1,0,0]);A(ell(R*1.18,R*.42,R*1.12,26),0xffffff,0,R*1.36,-.05,g,.014)}
const CIEL=(a,b2,et)=>tex(1024,512,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(1,b2);c.fillStyle=q;c.fillRect(0,0,w,h);const r=graine(17);if(et)for(let i=0;i<160;i++){c.fillStyle='rgba(255,255,255,'+(.25+r()*.6)+')';c.beginPath();c.arc(r()*w,r()*h*.6,.6+r(),0,7);c.fill()}
 for(let i=-1;i<10;i++){const x=i*112+8,b=90+(i*53%50+50)%50,y=h*.86-b*.6;c.lineWidth=4;c.strokeStyle='#150d16';c.fillStyle=(et?['#2c3558','#343a5e','#28304e']:['#d8c0a0','#c8b0a0','#e0ceb0'])[(i+3)%3];c.fillRect(x,y,100,300);c.strokeRect(x,y,100,300);c.fillStyle=et?'#c4d0ea':'#f4f8ff';c.beginPath();c.moveTo(x-10,y);c.lineTo(x+50,y-52);c.lineTo(x+110,y);c.closePath();c.fill();c.stroke();c.fillStyle=et?'#ffcf7a':'#6a8aa8';for(const [a2,e] of[[20,24],[62,24],[20,70]])if((i*7+a2)%5)c.fillRect(x+a2,y+e,18,24)}});
const NUIT=CIEL('#101a3a','#5a5a86',1),JOUR=CIEL('#8cc4ea','#eef6fb',0);
const CIELN=tex(1024,512,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#0c1530');q.addColorStop(.6,'#1f2e58');q.addColorStop(1,'#4a5484');c.fillStyle=q;c.fillRect(0,0,w,h);const r=graine(17);for(let i=0;i<240;i++){c.fillStyle='rgba(255,255,255,'+(.25+r()*.6)+')';c.beginPath();c.arc(r()*w,r()*h*.8,.5+r()*.8,0,7);c.fill()}});
const PHOTO=txt(320,380,(c,w,h)=>{c.fillStyle='#cfe3ea';c.fillRect(0,0,w,h);c.fillStyle='#9cc08a';c.fillRect(0,h*.72,w,h);const t=(x,y,r,hc,k,s)=>{c.strokeStyle='#2a1d1c';c.lineWidth=5;c.fillStyle=k;c.beginPath();c.roundRect(x-r*.75,y+r*.7,r*1.5,r*2.6*s,16);c.fill();c.stroke();c.fillStyle=hc;c.beginPath();c.arc(x,y-4,r*1.1,0,7);c.fill();c.stroke();c.fillStyle='#f3d3bb';c.beginPath();c.arc(x,y+r*.18,r*.86,0,7);c.fill();c.fillStyle='#2a1d1c';for(const q of[-1,1]){c.beginPath();c.arc(x+q*r*.32,y+r*.12,4.5,0,7);c.fill()}c.beginPath();c.arc(x,y+r*.36,r*.3,.2,PI-.2);c.stroke()};t(88,150,44,'#5a3220','#b04a68',1);t(232,128,44,'#6a4026','#2f6a52',1.1);t(160,232,36,'#6a4026','#7fb0d8',.9)});
// ---------- la maison ----------
piece('mais',K,{w:5.8,mur:0xb9cdb4,bas:0x8c5a48,neige:1,plafonnier:0xe3a032,sol:[178,130,90],fen:{x:WX,w:1.25,y0:.86,y1:2.0,rideau:0xe8a83c},porte:{x:-1.5,c:0x2f5f8c}},(f,g)=>{
 tapis(g,.55,-.25,1.35,.85,0xa8503f,0xf0d9a8);A(rb(.86,.025,.46,.01),0x7a6a4a,-1.5,.016,-1.62,f,.007);
 horloge(f,-.42,2.16);cadre(f,-.42,1.42,.40,.48,PHOTO,0xc9a04a);cadre(f,2.32,1.62,.42,.34,txt(320,260,(c,w,h)=>{c.fillStyle='#f4d9a0';c.fillRect(0,0,w,h);c.fillStyle='#e0884a';c.beginPath();c.arc(220,96,40,0,7);c.fill();c.fillStyle='#5a8a7a';c.beginPath();c.moveTo(0,h);c.lineTo(0,170);c.quadraticCurveTo(90,90,190,190);c.quadraticCurveTo(260,140,w,180);c.lineTo(w,h);c.fill()}),0x8a5a34);
 commode(f,-2.46,-.45,PI/2,0x7a4e30,.8,.62);
 A(cyl(.09,.12,.03,18),0x6c4630,-2.46,.71,-.66,f,.006);A(cyl(.015,.015,.22,8),0x6c4630,-2.46,.83,-.66,f,.004);A(cyl(.07,.14,.16,20),new THREE.MeshBasicMaterial({color:0xffdc98}),-2.46,1.0,-.66,g,.010);g.lampe=halo(-2.46,1.0,-.6,1.5,0xffa648,.4,g);
 g.n=plan(26,11,new THREE.MeshBasicMaterial({map:NUIT,fog:false}),0,3.4,-9.4,g);g.j=plan(26,11,new THREE.MeshBasicMaterial({map:JOUR,fog:false}),0,3.4,-9.41,g);for(const p of[g.n,g.j])p.renderOrder=-1;g.jour=k=>{g.n.visible=!k;g.j.visible=!!k}});
// ---------- façade avec une vraie fenêtre ouvrante ----------
function facade(g,o={}){const f=G(0,0,0,g),c=o.c,w=3.9,h=4.3,x0=WX-.625,x1=WX+.625,y0=.86,y1=2.0,t=0x3a2a26,W=(a,b,d,e)=>bx(b-a,e-d,.16,c,(a+b)/2,(d+e)/2,-.08,f,0);
 W(-w/2,x0,0,h);W(x1,w/2,0,h);W(x0,x1,0,y0);W(x0,x1,y1,h);const T=(a,b,x,y,r=0)=>bx(a,b,.05,t,x,y,.03,f,.007,[0,0,r]);T(w,.12,0,2.42);T(w,.12,0,h-.08);for(const q of[-1,1]){T(.12,h,q*(w/2-.06),h/2);T(.09,h-2.45,q*.62,(h+2.45)/2)}
 for(const q of[-1,1])bx(.1,h,3,c,q*(w/2-.05),h/2,-1.6,f,.0);
 const rf=new THREE.Shape();rf.moveTo(-w/2-.25,0);rf.lineTo(w/2+.25,0);rf.lineTo(0,1.7);rf.closePath();A(new THREE.ExtrudeGeometry(rf,{depth:3.3,bevelEnabled:false}),0xeaf0f8,0,h,-3.05,f,.014);const pf=new THREE.Shape();pf.moveTo(-w/2+.05,0);pf.lineTo(w/2-.05,0);pf.lineTo(0,1.45);pf.closePath();A(new THREE.ExtrudeGeometry(pf,{depth:.04,bevelEnabled:false}),c,0,h,.26,f,0);
 fenetre(f,-1.28,3.25,.02,.62,.95,{nuit:o.n1,volet:o.volet,fleurs:[0xf4f8ff]});fenetre(f,1.28,3.25,.02,.62,.95,{nuit:o.n2,volet:o.volet,fleurs:[0xf4f8ff]});
 // intérieur vu par la fenêtre
 const I=(a,b,d,k,x,y,z)=>bx(a,b,d,k,x,y,z,f,0);I(3.5,2.7,.05,o.mur||0xd8b98a,0,1.35,-2.4);I(3.5,.05,2.3,0xb08058,0,.0,-1.3);I(3.5,.05,2.3,0xe8d8b8,0,2.6,-1.3);
 for(const [a,b,ww,hh] of[[0,y1,1.40,.09],[0,y0,1.40,.09],[-.625,1.43,.09,1.14],[.625,1.43,.09,1.14]])bx(ww,hh,.2,0xf4ecda,WX+a,b,-.02,f,.008);bx(1.52,.05,.22,0xf4ecda,WX,y0-.05,.10,f,.007);bx(1.50,.03,.18,0xf6faff,WX,y0-.012,.11,f,0);
 for(const q of[-1,1]){bx(.34,1.2,.05,o.volet,WX+q*.90,1.43,.04,f,.009);for(let i=0;i<6;i++)bx(.24,.02,.012,new THREE.Color(o.volet).multiplyScalar(.6).getHex(),WX+q*.90,.98+i*.18,.07,f,0)}
 g.P=porte(g,-.95,.03,o.porte||0x2f5f8c);lanterne(f,-.95+.68,1.98,.03);bx(1.4,.06,.62,0xeaf0f8,-.95,2.42,.33,f,.009,[.18,0,0]);
 bx(1.52,.03,.62,0xf4f8ff,-.95,.165,.36,f,0);
 // battants : pivotent vers l'extérieur
 g.bat=[-1,1].map(q=>{const v=G(WX+q*.605,1.43,.06,g);for(const [a,b,ww,hh] of[[.30,.54,.60,.06],[.30,-.54,.60,.06],[.03,0,.06,1.12],[.575,0,.05,1.12],[.30,.12,.60,.035]])bx(ww,hh,.04,0xf4ecda,-q*a,b,0,v,.006);const m=plan(.54,1.04,new THREE.MeshBasicMaterial({color:0xbcd0f0,transparent:true,opacity:.14,depthWrite:false,side:THREE.DoubleSide}),-q*.30,0,0,v);m.renderOrder=4;return v});g.ouvre=k=>g.bat.forEach((v,i)=>v.rotation.y=(i?1:-1)*1.95*k*(1));
 return f}
const rn=graine(31);
const sol=(f)=>{bx(44,.1,24,0xe4ebf6,0,-.05,5,f,0)};
const tas=(f,x0,x1,skip)=>{for(let x=x0;x<x1;x+=.55){if(skip(x))continue;A(ell(.32+rn()*.3,.10+rn()*.10,.20+rn()*.12,14),0xf4f8fe,x,.03,.20+rn()*.08,f,0)}};
const voisins=(f,X)=>X.forEach(([x,c,v,p],i)=>maison({x,z:0,p:f,c,volet:v,porte:p,toit:0xeaf0f8,h:4.3+(i%2)*.2,n1:i%2,n2:1-i%2,n3:i%3==0,fl:[0xf4f8ff]}));
const reverb=(f,g,x,z)=>{const l=G(x,0,z,f);A(cyl(.09,.12,.25,12),0x1c1a22,0,.12,0,l,.01);A(cyl(.03,.042,2.7,10),0x1c1a22,0,1.5,0,l,.009);A(ell(.15,.17,.15,18),new THREE.MeshBasicMaterial({color:0xffe6a8}),0,2.98,0,l,.014);A(cyl(.03,.15,.09,12),0xf4f8ff,0,3.17,0,l,.008);const q=halo(x,2.98,z+.05,2.4,0xffb050,.5,g);(g.hals=g.hals||[]).push(q)};
const cielx=g=>{g.cn=plan(80,34,new THREE.MeshBasicMaterial({map:CIELN,fog:false}),0,12,-12,g);g.cj=plan(70,30,new THREE.MeshBasicMaterial({map:JOUR,fog:false}),0,9,-12.1,g);g.cn.renderOrder=g.cj.renderOrder=-1;g.jour=k=>{g.cn.visible=!k;g.cj.visible=!!k;(g.hals||[]).forEach(h=>h.visible=!k)}};
PARESSE.seuil=()=>{const g=G(DO,0,0);LIEU.seuil=g;SCN.seuil=g;const f=G(0,0,0,g);sol(f);const q=facade(g,{c:0xe0c79a,volet:0x8c5a48,porte:0x2f5f8c,mur:0xb9cdb4});tas(f,-9,9,x=>(x>-1.9&&x<2.0));voisins(f,[[-4.2,0xb8a9a0,0x3b5678,0x7a3a36],[4.2,0xc4b0a0,0x7a3a36,0x2f4766],[-8.2,0xb8b09a,0x7a3a36,0x7a4a26],[8.2,0xa8a9a8,0x3b5678,0x6b2f33]]);reverb(f,g,-2.25,.75);reverb(f,g,6.3,.75);
 // thermomètre
 const th=G(2.05-.12,1.55,.10,g);
 fige(q);fige(f);cielx(g);g.lum=halo(WX,1.5,-1.0,2.6,0xffb860,.35,g);return g};
export const thermo=()=>objet(g=>{bx(.26,.62,.04,0xf6f0e0,0,0,0,g,.010);plan(.24,.60,txt(240,600,(c,w,h)=>{c.fillStyle='#fbf6ea';c.fillRect(0,0,w,h);c.strokeStyle='#2a1d1c';c.lineWidth=6;c.fillStyle='#fff';c.beginPath();c.roundRect(98,40,44,350,22);c.fill();c.stroke();c.fillStyle='#3f78c8';c.beginPath();c.arc(120,400,40,0,7);c.fill();c.stroke();c.fillRect(110,300,20,90);for(let i=0;i<9;i++)c.fillRect(154,70+i*36,i%2?16:28,5);c.fillStyle='#2f62b0';c.textAlign='center';c.font='bold 118px "DejaVu Sans", Arial';c.fillText('-10°',w/2+4,556)}),0,0,.022,g)});
// ---------- la boulangerie ----------
PARESSE.boul=()=>{const g=G(BO,0,0);LIEU.boul=g;SCN.boul=g;const f=G(0,0,0,g);sol(f);const q=facade(g,{c:0xe8c0a0,volet:0x3f7a5a,porte:0xa8452f,mur:0xf0d6a0,n1:1});tas(f,-9,9,x=>(x>-1.9&&x<2.0));voisins(f,[[-4.2,0xb9c4a8,0x7a3a36,0x2f4766],[4.2,0xb8a9c0,0x3b5678,0x7a3a36],[-8.2,0xb8b09a,0x7a3a36,0x7a4a26],[8.2,0xa8a9a8,0x3b5678,0x6b2f33]]);
 bx(2.0,.34,.07,0x7a3a26,.76,2.36,.36,q,.010);plan(1.94,.275,txt(1200,170,(c,w,h)=>{c.fillStyle='#7a3a26';c.fillRect(0,0,w,h);c.fillStyle='#ffe9b8';c.textAlign='center';c.font='bold 122px "DejaVu Serif", Georgia';c.fillText('BOULANGERIE',w/2,128)}),.76,2.36,.402,g);
 // étagères de pains au fond
 for(const y of[1.25,1.72]){bx(1.5,.04,.24,0x8a5a34,WX,y,-1.9,q,.006);for(let i=0;i<5;i++)A(ell(.12,.075,.09,14),0xd8944a,WX-.56+i*.28,y+.09,-1.86,q,.008)}
 // planches clouées sur la porte
 for(const [y,r] of[[.95,.16],[1.55,-.14]]){bx(1.25,.17,.05,0xb07a4a,-.95,y,.17,q,.009,[0,0,r]);for(const e of[-1,1])A(ell(.02),0x3a3440,-.95+e*.5,y+e*.5*r,.20,q,0)}
 reverb(f,g,-2.25,.75);fige(q);fige(f);cielx(g);return g};
// ---------- l'arrêt de bus ----------
PARESSE.bus=()=>{const g=G(BU,0,0);LIEU.bus=g;SCN.bus=g;const f=G(0,0,0,g);sol(f);voisins(f,[[-6.4,0xb9c4a8,0x7a3a36,0x2f4766],[-2.4,0xd8b0a0,0x3b5678,0xa8513f],[1.6,0xc8c0b0,0x3f7a5a,0x7a3a36],[5.6,0xc4b0a0,0x7a3a36,0x2f4766],[9.6,0xb8a9c0,0x3b5678,0x7a3a36]].map(a=>a));f.children.slice(1).forEach(m=>m.position.z-=1.6);tas(f,-10,10,x=>false);f.children.forEach(m=>{});
 // abri
 const a=G(0,0,.55,f);for(const x of[-1.15,1.15])for(const z of[-.45,.55])bx(.07,2.1,.07,0x3a4a5a,x,1.05,z,a,.007);bx(2.6,.09,1.35,0x3a4a5a,0,2.14,.05,a,.010);bx(2.62,.10,1.37,0xf4f8ff,0,2.23,.05,a,.0);bx(2.3,.05,.05,0x3a4a5a,0,.35,-.45,a,.006);bx(1.7,.06,.36,0xa8683c,-.15,.235,-.16,a,.009);for(const x of[-.85,.55])bx(.07,.22,.3,0x3a4a5a,x,.11,-.16,a,.006);
 const m=plan(2.25,1.6,new THREE.MeshBasicMaterial({color:0xbcd0e8,transparent:true,opacity:.22,depthWrite:false}),0,1.2,.09,g);m.renderOrder=4;
 bx(.62,.86,.04,0xf6f0e0,.72,1.38,-.42,a,.009);plan(.58,.82,txt(290,410,(c,w,h)=>{c.fillStyle='#fbf6ea';c.fillRect(0,0,w,h);c.fillStyle='#2f5f8c';c.fillRect(0,0,w,90);c.fillStyle='#fff';c.textAlign='center';c.font='bold 54px "DejaVu Sans", Arial';c.fillText('HORAIRES',w/2,66,w-24);c.fillStyle='#8a94a4';for(let i=0;i<8;i++){c.fillRect(24,122+i*34,70,14);c.fillRect(120,122+i*34,140,14)}}),.72,1.38,.156,g);
 const p=G(1.75,0,1.0,f);A(cyl(.035,.035,2.4,10),0x3a4a5a,0,1.2,0,p,.007);A(cyl(.13,.16,.06,14),0x3a4a5a,0,.03,0,p,.006);bx(.62,.42,.05,0x2f5f8c,0,2.2,.03,p,.010);plan(.58,.38,txt(464,304,(c,w,h)=>{c.fillStyle='#2f5f8c';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.textAlign='center';c.font='bold 170px "DejaVu Sans", Arial';c.fillText('BUS',w/2,212,w-40)}),1.75,2.2,1.062,g);
 reverb(f,g,-2.3,1.0);fige(f);cielx(g);return g};
// ---------- objets ----------
const rp=graine(1234),PAT=(()=>{const g=new THREE.TorusGeometry(.017,.0085,8,12,PI*1.15);return g})();
// assiette bleue : g.met(n) = nombre de coquillettes ; mode 'tas' (centre) ou 'bord' (la dernière bouchée)
export const NP=150;export const assiette=(c=0x5a9ad0)=>objet(g=>{A(lathe([[.001,.0],[.12,0],[.205,.032],[.20,.040],[.118,.012],[.001,.012]],40),c,0,0,0,g,.006);A(new THREE.TorusGeometry(.196,.006,8,40),0xf4f8ff,0,.038,0,g,0,[PI/2,0,0]);
 g.c=G(0,0,0,g);g.p=[...Array(NP)].map((_,i)=>{const jb=i%7===3,m=A(jb?new THREE.BoxGeometry(.028,.020,.028):PAT,jb?0xe88a90:[0xf6d46a,0xf2c850,0xfae08a][i%3],0,0,0,g.c,.0035);m.rotation.set(rp()*6,rp()*6,rp()*6);if(i<12&&!jb)for(const a of[0,PI*1.15])A(ell(.0085,.0085,.0085,8),[0xf6d46a,0xf2c850,0xfae08a][i%3],Math.cos(a)*.017,Math.sin(a)*.017,0,m,.0035);m.userData={a:i*2.399,q:rp(),r:[m.rotation.x,m.rotation.y,m.rotation.z]};return m});
 g.sert=(n,bord=0)=>{g.p.forEach((m,i)=>{m.visible=i<n;if(i>=n)return;const u=m.userData;if(bord){const L=[[0,0,0],[.040,.004,0],[-.040,.010,0],[.004,.036,0],[.006,-.036,0],[.022,.018,.009],[-.020,-.012,.009],[.040,-.032,0]][i%8];m.rotation.set(-PI/2+.12*Math.sin(i*2),.12*Math.cos(i*3),i*1.9);m.scale.setScalar(i%7===3?.7:1);m.position.set(bord[0]+L[0],.020+L[2],bord[1]+L[1]);return}m.scale.setScalar(1);m.rotation.set(...u.r);const R=.125*Math.min(1,.55+n/220),r=R*Math.sqrt((i%50+.5)/50)*(1-Math.floor(i/50)*.25),H=.07*(n/70)*(1-(r/R)**2);m.position.set(Math.cos(u.a)*r,.022+H*(.35+.65*u.q)+Math.floor(i/50)*.018,Math.sin(u.a)*r)})};g.sert(0)});
export const fourchette=()=>objet(g=>{const c=0xc9ced6;A(cap(.006,.13,8),c,0,0,0,g,.004);bx(.028,.028,.007,c,0,.082,0,g,.003);for(let i=0;i<4;i++)bx(.0045,.038,.006,c,-.0115+i*.0077,.112,0,g,.0018)});
export const verreO=()=>objet(g=>{A(lathe([[.001,0],[.04,0],[.045,.09],[.04,.09],[.036,.008],[.001,.008]],20),0xbcd8ea,0,0,0,g,.005)});


export const tableO=()=>objet(g=>{table(g,0,0,1.75,.82,0xa8683c,.6)});
export const chaiseO=()=>objet(g=>{chaise(g,0,0,0,0x8a5a34)});
export const tabouret=()=>objet(g=>{A(cyl(.19,.19,.05,22),0x8a5a34,0,.275,0,g,.009);for(let i=0;i<4;i++){const a=i*PI/2+.7;A(cyl(.02,.024,.27,8),0x6c4630,Math.cos(a)*.13,.135,Math.sin(a)*.13,g,.006)}});
export const sacO=()=>objet(g=>{A(rb(.46,.27,.24,.08),0x3a5a86,0,.145,0,g,.012);for(const q of[-1,1])bx(.045,.275,.255,0xe8c070,q*.12,.145,0,g,.004);bx(.40,.012,.012,0x1c2230,0,.285,.0,g,0);const t=new THREE.TorusGeometry(.11,.014,8,20,PI);A(t,0xe8c070,0,.27,0,g,.005)});
export const painO=()=>objet(g=>{A(cap(.042,.46,12),0xd8944a,0,0,0,g,.010);for(let i=0;i<5;i++)A(cap(.008,.05,6),0xf4d49a,0,-.17+i*.085,.040,g,0,[0,0,.9])});
export const plaid=()=>objet(g=>{const q=new THREE.SphereGeometry(1,26,14,0,PI*2,0,PI*.55);q.scale(.30,.17,.30);A(q,0x5a86a8,0,0,0,g,.011,null,{side:THREE.DoubleSide});for(const z of[-.5,0,.5]){const r=new THREE.TorusGeometry(.30*Math.cos(z)*.99,.010,6,30,PI);A(r,0xf0e2c0,0,0,z*.28,g,0,null).scale.set(1,.56,1)}});
export const plantes=()=>objet(g=>{bx(.86,.05,.30,0x8a5a34,0,.42,0,g,.009);for(const q of[-1,1])bx(.05,.42,.26,0x6c4630,q*.36,.21,0,g,.007);for(const [x,c,s] of[[-.26,0xc8503c,1],[.03,0x3f78a0,.8],[.29,0xe3a032,.95]]){A(cyl(.09*s,.065*s,.14*s,16),c,x,.445+.07*s,0,g,.008);const r=graine(Math.round(x*100)+90);for(let i=0;i<10;i++){const a=r()*7,e=r()*.08;A(ell(.045*s,.075*s,.045*s,8),[0x3f6a42,0x4f7d48,0x5f8f4a][i%3],x+Math.cos(a)*e,.46+.14*s+r()*.16,Math.sin(a)*e,g,.006)}}const w=G(0,0,.0,g);});
// traces de pas dans la neige : chemin de points
export const traces=(n=60)=>{const g=G(),L=[...Array(n)].map(()=>{const p=G(0,0,0,g);const m=(a,b,z,c)=>{const e=new THREE.Mesh(ell(a,.004,b,16),new THREE.MeshBasicMaterial({color:c}));e.position.set(0,.004,z);p.add(e)};m(.060,.085,.045,0x8ea2c6);m(.048,.050,-.075,0x8ea2c6);return p});g.visible=false;g.trace=(pts,nb=n,pas=.24)=>{g.visible=true;const k=new THREE.CatmullRomCurve3(pts.map(p=>V(p[0],0,p[1]))),len=k.getLength(),N=Math.min(n,Math.floor(len/pas),nb);L.forEach((p,i)=>{p.visible=i<N;if(i>=N)return;const u=(i+.5)*pas/len,a=k.getPointAt(Math.min(1,u)),t=k.getTangentAt(Math.min(1,u)),q=i%2?1:-1;p.position.set(a.x+t.z*q*.085,0,a.z-t.x*q*.085);p.rotation.y=Math.atan2(t.x,t.z)})};objetL.push(g);return g};
export const objetL=[];
