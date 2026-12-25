// LES CHEVEUX BLANCS — lieux, objets, distribution
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,cap,lathe,rb,M,lum,halo,fige,graine,tex} from './base.js';
import {perso} from './persos.js';
import {LIEU,PARESSE} from './decors.js';
import {piece,table,chaise,fauteuil,cadre,commode,etagere,tapis,horloge,manteau,lit,calendrier,objet,lieu,SCN,txt,V,plan,maison,pot} from './kit.js';
export const K=300,CB=360,VI=420,EC=480;
export const BRUN=0x7a4a2c,BLANC=0xf3f1f6;
const P=(n,o)=>{const c=perso(o);c.nom=n;return c};
export const moip=P('moip',{kid:1,style:'gosse',hair:BRUN,top:0x2f8a74,robe:false,col:0xf6ecd8,pant:0x35496a,shoe:0xe9dcc4,lb:1.25,h:.90,tete:.95,ph:1.7}),
 moi=P('moi',{style:'gosse',hair:BRUN,top:0x2f6a5c,robe:false,col:0xe9e2d2,pant:0x3a3a44,shoe:0x5a3a28,h:1.0,lb:1.15,ph:2.9}),
 maman=P('maman',{style:'femme',hair:BRUN,top:0xb8485a,col:0xf6e6d0,fem:1,sourcil:'#4a2e20',lb:1.15,h:.97,ph:3.7}),
 vieille=P('vieille',{style:'femme',hair:BLANC,top:0xb8485a,col:0xf6e6d0,fem:1,age:1,sourcil:'#a9a6b0',lb:1.15,h:.94,ph:4.9}),
 menteur=P('menteur',{style:'homme',hair:0x5a3422,top:0x3f6a9a,robe:false,col:0xe9e2d2,pant:0x3a3a44,lb:1.12,ph:6.6,h:1.02}),
 copine=P('copine',{style:'chignon',hair:0xb0703a,top:0xe3a032,col:0xf4eee0,fem:1,lb:1.12,h:.96,ph:7.1}),
 dame=P('dame',{style:'femme',hair:0xc98a42,top:0x5a8a7a,col:0xd9cfb8,fem:1,lb:1.12,ph:10.2}),
 maire=P('maire',{style:'homme',hair:BLANC,top:0x2f3a56,boutons:0xd6a640,veste:0x24304a,cravate:0xb8402f,moust:'#e9e6ee',sourcil:'#c9c6d0',gros:1.15,lb:1.12,ph:8.3,h:1.0});
export const vendeur=P('vendeur',{top:0x8a5a9a,robe:false,veste:0x6a4078,cravate:0xe3a032,pant:0x4a3054,moust:'#3a2420',lb:1.15,ph:9.4,h:1.04}),
 e1=P('e1',{kid:1,style:'couettes',hair:0xc98a42,top:0xe3785a,col:0xf6ecd8,elast:0x4f7494,fem:1,lb:1.2,h:.90,ph:5.3}),
 e2=P('e2',{kid:1,style:'gosse',hair:0x3a2624,top:0xe3b032,robe:false,col:0xf6ecd8,pant:0x5a4a3a,shoe:0xb8402f,lb:1.2,h:.93,ph:6.1}),
 e3=P('e3',{kid:1,style:'homme',hair:0xd89a4a,top:0x5a7ab8,robe:false,col:0xf6ecd8,pant:0x3a3a44,shoe:0xe9dcc4,taches:1,lb:1.2,h:.86,ph:7.7});
// ---------- cheveux : chaque mèche a sa propre couleur ----------
const c0=new THREE.Color(),c1=new THREE.Color();
export function meches(c){const h=c.o.hair;c.ch=c.tete.children.filter(m=>m.material?.color&&m.material.color.getHex()===h);c.ch.forEach(m=>{m.material=new THREE.MeshLambertMaterial({color:h,side:m.material.side})});c.teint=(...v)=>c.ch.forEach((m,i)=>m.material.color.copy(c0.set(h)).lerp(c1.set(BLANC),v[i]??v[v.length-1]??0))}
[maman,moi,moip,menteur].forEach(meches);
// une mèche dessinée (tube) ; .k(v) : 0 = brun, 1 = blanc ; .g : pivot
export function poil(c,pts,r=.05,brun=BRUN){const R=c.Rr,q=pts.map(p=>V(...p).multiplyScalar(R)),o=q[0].clone(),g=G(o.x,o.y,o.z,c.tete),cv=new THREE.CatmullRomCurve3(q.map(p=>p.clone().sub(o))),geo=new THREE.TubeGeometry(cv,30,r*R,10),n=11,p=geo.attributes.position,t=V(),ct=V();
 for(let i=0;i<=30;i++){cv.getPointAt(i/30,ct);const s=i<4?.75+i*.08:Math.max(.06,1-((i-4)/26)**2.6);for(let j=0;j<n;j++){const x=i*n+j;t.fromBufferAttribute(p,x).sub(ct).multiplyScalar(s).add(ct);p.setXYZ(x,t.x,t.y,t.z)}}geo.computeVertexNormals();
 const m=A(geo,new THREE.MeshLambertMaterial({color:brun}),0,0,0,g,.010);g.visible=false;g.k=v=>{m.material.color.copy(c0.set(brun)).lerp(c1.set(0xffffff),v);m.material.emissive.setScalar(.22*v)};g.m=m;g.bout=q[q.length-1];g.k(0);return g}
const EPI=[[.02,.90,.50],[.02,1.18,.60],[.10,1.42,.60],[.26,1.55,.56],[.42,1.50,.54]];
export const epi=poil(moi,EPI,.066),epiM=poil(menteur,EPI,.072,0x5a3422);
// le dernier cheveu brun de maman : une mèche qui tombe devant
export const der=poil(maman,[[-.10,1.02,.58],[.22,1.04,.80],[.62,.84,.88],[.93,.42,.80],[1.10,-.10,.62],[1.16,-.52,.50],[1.32,-.74,.46]],.072);
// le chapeau du maire (se soulève)
export const chap=(()=>{const R=maire.Rr,g=G(0,0,0,maire.tete),k=0x2a2a36;A(cyl(R*1.62,R*1.62,R*.1,36),k,0,R*.60,0,g,.014,[-.1,0,0]);A(lathe([[.001,R*1.25],[R*.88,R*1.25],[R*1.0,R*1.15],[R*1.05,.02],[.001,0]],32),k,0,R*.6,0,g,.014,[-.1,0,0]);A(cyl(R*1.06,R*1.07,R*.2,32),0xb8402f,0,R*.76,-.01,g,0,[-.1,0,0]);return g})();
{const g=maire.corps,z=maire.zf(maire.tl*.4)+.02;for(const [i,c] of[[-1,0x3a5fb0],[0,0xffffff],[1,0xd0403a]])A(cap(.017,.52,8),c,i*.027,maire.tl*.50+i*.022,z-.012,g,.005,[-.10,0,-.72])}
// cartable
export const cart=(c,k)=>{A(rb(.30,.32,.13,.04),k,0,c.tl*.52,-c.zf(c.tl*.5)-.07,c.corps,.011);A(rb(.31,.14,.14,.03),new THREE.Color(k).multiplyScalar(.8).getHex(),0,c.tl*.52+.09,-c.zf(c.tl*.5)-.075,c.corps,.007);for(const q of[-1,1])A(rb(.035,.27,.02,.008),k,q*.085,c.tl*.62,c.zf(c.tl*.6)+.002,c.corps,.005,[-.10,0,0])};
cart(e1,0x4f7494);cart(e2,0xb8402f);cart(e3,0x5a8a4a);
// ---------- ciels ----------
const ciel=(a,b,et,vil)=>tex(1024,512,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(1,b);c.fillStyle=q;c.fillRect(0,0,w,h);const r=graine(17);if(et)for(let i=0;i<200;i++){c.fillStyle='rgba(255,255,255,'+(.25+r()*.6)+')';c.beginPath();c.arc(r()*w,r()*h*.6,.6+r(),0,7);c.fill()}else for(let i=0;i<7;i++){const x=60+i*150,y=70+r()*150;c.fillStyle='rgba(255,255,255,.85)';for(const [d,e,s] of[[0,0,26],[28,-8,32],[60,0,24],[30,8,30]]){c.beginPath();c.arc(x+d,y+e,s*.8,0,7);c.fill()}}
 if(vil)for(let i=-1;i<10;i++){const x=i*112+8,b2=90+(i*53%50+50)%50,y=h*.86-b2*.6;c.lineWidth=4;c.strokeStyle='#150d16';c.fillStyle=(et?['#2c3558','#343a5e','#28304e']:['#d8c0a0','#c8b0a0','#e0ceb0'])[(i+3)%3];c.fillRect(x,y,100,300);c.strokeRect(x,y,100,300);c.fillStyle=et?'#4a4468':'#b8604a';c.beginPath();c.moveTo(x-10,y);c.lineTo(x+50,y-52);c.lineTo(x+110,y);c.closePath();c.fill();c.stroke();c.fillStyle=et?'#ffcf7a':'#6a8aa8';for(const [a2,e] of[[20,24],[62,24],[20,70]])if((i*7+a2)%5)c.fillRect(x+a2,y+e,18,24)}});
const pl=(g,w,h,m,y,z)=>{const p=plan(w,h,new THREE.MeshBasicMaterial({map:m,fog:false}),0,y,z,g);p.renderOrder=-1;return p};
const NUIT=ciel('#101a3a','#5a5a86',1,1),JOUR=ciel('#6ab8ee','#dff0fa',0,1);
const dehors=g=>{g.n=pl(g,13,7,NUIT,1.9,-6.4);g.j=pl(g,13,7,JOUR,1.9,-6.41);g.jour=k=>{g.n.visible=!k;g.j.visible=!!k;g.hal.visible=!k}};
// ---------- la cuisine ----------
piece('cuis',K,{w:5.6,mur:0xecc98e,bas:0x6a8f86,sansrue:1,plafonnier:0xc8503c,sol:[186,138,96],fen:{x:.42,w:1.3,y0:1.02,y1:2.02,rideau:0xe9e2cf},porte:{x:-1.75,c:0x5a7a9a}},(f,g)=>{
 bx(3.4,.80,.55,0x5f8a80,1.12,.42,-1.70,f,.012);bx(3.5,.06,.62,0xe4d9c4,1.12,.85,-1.68,f,.009);for(let i=0;i<5;i++){bx(.58,.56,.03,0x527a71,-.24+i*.68,.42,-1.41,f,.007);A(ell(.022),0xd6a640,-.02+i*.68,.60,-1.385,f,.005)}
 bx(.55,.03,.42,0x2a2a30,1.75,.895,-1.66,f,.006);A(cyl(.15,.14,.18,24),0xb8402f,1.75,1.0,-1.66,f,.010);A(ell(.15,.05,.15),0xc85040,1.75,1.10,-1.66,f,.008);A(ell(.028),0x1c1a20,1.75,1.16,-1.66,f,.005);
 for(let i=0;i<3;i++)A(cyl(.07,.065,.17+i*.03,14),[0xe9e2cf,0xd9a441,0x7fa0a8][i],1.18+i*.0-.0+i*.17-.1,.97+i*.015,-1.78,f,.008);
 bx(1.15,.05,.26,0x7a5034,1.86,1.62,-1.86,f,.008);for(let i=0;i<4;i++)A(cyl(.055,.045,.10,14),[0xc65a3c,0x3a6a8a,0xe3a032,0x5a8a4a][i],1.46+i*.26,1.70,-1.84,f,.007);for(let i=0;i<4;i++)A(cyl(.11,.11,.02,20),[0xf0e8d6,0x9dbac4,0xe9d2a8,0xf0e8d6][i],1.5+i*.24,1.99,-1.93,f,.007,[PI/2-.12,0,0]);bx(1.15,.04,.24,0x7a5034,1.86,1.88,-1.87,f,.007);
 horloge(f,-.72,2.05);cadre(f,-.72,1.48,.36,.42,DESSIN,0xc9a04a);
 tapis(g,.1,-.1,1.6,.95,0xa8513f,0xe3c48a);table(f,.10,-.20,1.7,.84,0xb07a4a,.6);chaise(f,-.42,-1.05,0);chaise(f,.62,-1.05,0);
 bx(1.6,2.7,.06,0xd9b080,-1.75,1.3,-3.3,f,0);for(const q of[-1,1])bx(.06,2.7,1.3,0xc09468,-1.75+q*.75,1.3,-2.72,f,0);bx(1.6,.06,1.3,0x8a5c3a,-1.75,-.03,-2.7,f,0);dehors(g)});
// dessin d'enfant au mur : maman et moi
const DESSIN=txt(300,350,(c,w,h)=>{c.fillStyle='#fdf8ea';c.fillRect(0,0,w,h);c.lineWidth=7;c.lineCap='round';const b=(x,y,r,hc,k,l)=>{c.strokeStyle=k;c.beginPath();c.moveTo(x,y+r);c.lineTo(x,y+r+l);c.moveTo(x,y+r+l);c.lineTo(x-20,y+r+l+50);c.moveTo(x,y+r+l);c.lineTo(x+20,y+r+l+50);c.moveTo(x-40,y+r+40);c.lineTo(x+40,y+r+40);c.stroke();c.fillStyle='#f6d2b8';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle=hc;c.beginPath();c.arc(x,y,r+3,PI,0);c.stroke();c.strokeStyle='#2a1d1c';c.beginPath();c.arc(x,y+4,r*.45,.3,PI-.3);c.stroke()};b(105,110,40,'#7a4a2c','#b8485a',90);b(215,170,30,'#7a4a2c','#2f8a74',60);c.fillStyle='#e0484e';c.beginPath();c.arc(150,60,13,0,7);c.arc(172,60,13,0,7);c.fill();c.beginPath();c.moveTo(138,66);c.lineTo(161,94);c.lineTo(184,66);c.fill()});
// ---------- la chambre ----------
piece('chamb',CB,{mur:0x8fa8c0,bas:0x5a6a8a,sansrue:1,plafonnier:0xe3a032,porte:{x:1.35,c:0xe9e2d2},fen:{x:-.35,w:.95,rideau:0x4f7494}},(f,g)=>{lit(f,-1.25,-.85,0,0x5a8ab0);tapis(g,.6,-.1,1.1,.75,0x4f7494,0xe3c48a);etagere(f,.55,-1.78,0,1.0,.6);
 for(const q of[-1,1])bx(.06,2.7,1.3,0xc09468,1.35+q*.75,1.3,-2.72,f,0);bx(1.6,2.7,.06,0xe9c890,1.35,1.3,-3.3,f,0);bx(1.6,.06,1.3,0x8a5c3a,1.35,-.03,-2.7,f,0);g.lu=halo(1.35,1.2,-2.4,2.6,0xffc060,.5,g);dehors(g)});
// ---------- la rue, un jour d'été ----------
const pave=tex(512,512,(c,w)=>{c.fillStyle='#b8a48c';c.fillRect(0,0,w,w);const r=graine(7);for(let j=0;j<8;j++)for(let i=-1;i<8;i++){const l=(r()-.5)*16;c.fillStyle=`rgb(${212+l},${196+l},${170+l})`;c.beginPath();c.roundRect(i*64+(j%2)*32+3,j*64+3,58,58,12);c.fill()}},[14,5]);
export const PRIX=(s,w=360,h=170,k='#fdf8ea',ink='#b8302a',z=74)=>txt(w,h,(c)=>{c.fillStyle=k;c.fillRect(0,0,w,h);c.strokeStyle=ink;c.lineWidth=10;c.strokeRect(10,10,w-20,h-20);c.fillStyle=ink;c.textAlign='center';c.font='bold '+z+'px "DejaVu Sans", Arial';s.split('|').forEach((q,i,a)=>c.fillText(q,w/2,h/2+z*.36+(i-(a.length-1)/2)*z*1.08))});
const arbre=(f,x,z,s)=>{A(cyl(.09*s,.13*s,1.3*s,9),0x6a4630,x,.6*s,z,f,.012);for(const [a,b,r] of[[0,1.7,.8],[-.5,1.4,.55],[.55,1.45,.58]])A(ell(r*s),0x6aa850,x+a*s,b*s,z,f,.016)};
PARESSE.ville=()=>{const g=G(VI,0,0);LIEU.ville=g;SCN.ville=g;const f=G(0,0,0,g);plan(44,14,new THREE.MeshLambertMaterial({map:pave}),0,.0,6,g,[-PI/2,0,0]).receiveShadow=true;bx(44,.10,1.5,0xd9d2c4,0,.0,.65,f,.008);
 [[-12,0xe8c890,0x3d6a60,0xa8513f],[-8,0xd8b0a0,0x3b5678,0x2f5148],[-4,0xe9dcc0,0x7a3a36,0x2f4766],[0,0xc8d0b0,0x4f7494,0xb8402f],[8,0xe8c0a0,0x3d6a60,0x4a3352],[12,0xd8d0c0,0x7a3a36,0x7a4a26]].forEach(([x,c,v,p],i)=>maison({x,z:0,p:f,c,volet:v,porte:p,toit:0xb8604a,h:4.2+(i%3)*.15,n1:1,n2:1,n3:1}));
 // magasin de jouets
 {const s=G(4,0,0,f);bx(3.7,4.4,3,0xf0d8a8,0,2.2,-1.5,s,.014);bx(3.4,.62,.12,0xb8402f,0,2.55,.05,s,.010);plan(3.0,.5,PRIX('JOUETS',900,150,'#b8402f','#fdf0d0',120),4,2.55,.125,g);for(let i=0;i<8;i++)bx(.44,.05,.75,i%2?0xfdf6e6:0xc8402f,-1.54+i*.44,2.15,.40,s,.006,[.35,0,0]);bx(2.3,1.45,.10,0x4a2f22,-.40,1.12,.02,s,.010);bx(2.14,1.28,.06,0x9ac0d0,-.40,1.12,.06,s,0);bx(2.3,.32,.3,0x7a4a30,-.40,.26,.12,s,.010);bx(.80,1.95,.10,0x2f6a5c,1.32,1.02,.02,s,.010);bx(.56,1.0,.05,0x9ac0d0,1.32,1.35,.07,s,.006);A(ell(.035),0xd6a640,1.04,.95,.10,s,.005);
  bx(2.1,.05,.18,0xe4d9c4,-.40,.62,.14,s,.006);for(const [x,c,r] of[[-1.2,0xe0484e,.14],[.35,0x4f8ac0,.12]])A(ell(r),c,x,.65+r,.16,s,.009);for(let i=0;i<3;i++)bx(.16,.16,.14,[0xe3a032,0x5a8a4a,0x4f7494][i],-.62+(i%2)*.18+(i>1?.1:0),.73+(i>1?.17:0),.16,s,.007)}
 // le garage du vendeur
 {const v=G(-12,0,2.0,f),k=0xd84a3a;A(rb(2.7,.52,1.15,.16),k,0,.52,0,v,.016);A(rb(1.45,.50,1.0,.16),k,-.10,.98,0,v,.014);A(rb(1.28,.34,1.02,.10),0xbfe0ee,-.10,1.0,0,v,.006);bx(.07,.40,1.04,k,-.10,1.0,0,v,.004);for(const q of[-.82,.82]){A(cyl(.27,.27,.20,24),0x24242a,q,.28,.52,v,.012,[PI/2,0,0]);A(cyl(.13,.13,.22,18),0xd8dce4,q,.28,.53,v,.006,[PI/2,0,0])}A(ell(.10,.10,.05),0xfff0b0,1.32,.58,.38,v,.008);bx(.12,.10,1.2,0xc9ced6,1.36,.34,0,v,.008);bx(.12,.10,1.2,0xc9ced6,-1.40,.30,.1,v,.008,[0,0,.25]);
  for(const [x,y,a] of[[-.9,.62,.5],[.45,.50,-.4]])bx(.34,.10,.02,0xf4eee0,x,y,.59,v,.004,[0,0,a]);plan(1.0,.44,PRIX('COMME|NEUVE !',420,190,'#ffe08a','#b8302a',68),-12+.15,1.52,2.52,g);bx(1.06,.50,.03,0x5a3a26,.15,1.52,.49,v,.008)}
 arbre(f,-6,-.0+1.3,.0+.9);arbre(f,2.0,-3.6,1.6);for(const [x,z] of[[-1.75,.85],[1.75,.85],[6.0,.9],[-5.6,.8],[-9.8,.8]])pot(x,z,f,1.05);fige(f);pl(g,70,24,JOUR,8,-9);return g};
// ---------- l'école ----------
PARESSE.ecole=()=>{const g=G(EC,0,0);LIEU.ecole=g;SCN.ecole=g;const f=G(0,0,0,g);plan(44,14,new THREE.MeshLambertMaterial({map:pave}),0,0,6.4,g,[-PI/2,0,0]).receiveShadow=true;bx(44,.1,20,0xd8c8a4,0,-.06,-9.6,f,0);bx(44,.10,1.2,0xd9d2c4,0,.0,.0,f,.008);
 maison({x:-5.2,z:.2,p:f,c:0xe8c890,volet:0x3d6a60,porte:0xa8513f,toit:0xb8604a,h:4.2,n1:1,n2:1,n3:1});
 for(const [a,b] of[[-1.9,-.95],[.95,6.5]]){bx(b-a,.62,.24,0xc08a6a,(a+b)/2,.31,-.55,f,.011);bx(b-a+.06,.08,.32,0xe4d9c4,(a+b)/2,.65,-.55,f,.008);for(let x=a+.12;x<b;x+=.20)A(cyl(.017,.017,.72,7),0x3a5a6a,x,1.02,-.55,f,.005);bx(b-a,.04,.04,0x3a5a6a,(a+b)/2,1.32,-.55,f,.005)}
 for(const q of[-1,1]){bx(.34,2.05,.34,0xc08a6a,q*1.05,1.02,-.55,f,.012);bx(.44,.10,.44,0xe4d9c4,q*1.05,2.08,-.55,f,.009);const v=G(q*.88,0,-.55,f,q*1.9);for(let i=0;i<5;i++)A(cyl(.017,.017,1.4,7),0x3a5a6a,-q*(.06+i*.18),.82,0,v,.005);for(const y of[.2,1.45])bx(.82,.045,.045,0x3a5a6a,-q*.42,y,0,v,.005)}
 bx(2.3,.46,.10,0x4f7494,0,2.40,-.52,f,.011);plan(2.1,.36,PRIX('ÉCOLE',700,120,'#4f7494','#fdf6e6',96),0,2.40,-.465,g);
 {const b=G(1.0,0,-6.5,f);bx(9,3.6,2,0xf0d0a0,0,1.8,-1,b,.016);bx(9.3,.18,2.4,0xb8604a,0,3.68,-.9,b,.012);for(let i=0;i<6;i++){if(i===2)continue;bx(.95,1.1,.08,0xfdf6e6,-3.7+i*1.45,1.9,.03,b,.008);bx(.80,.95,.08,0x8ab0c8,-3.7+i*1.45,1.9,.05,b,0);bx(.04,.95,.1,0xfdf6e6,-3.7+i*1.45,1.9,.06,b,0)}bx(1.1,1.9,.1,0xb8402f,-.80,.95,.04,b,.010);A(cyl(.36,.36,.1,28),0xfdf6e6,-.80,2.75,.05,b,.010,[PI/2,0,0]);bx(.03,.24,.02,0x150d16,-.80,2.85,.12,b,0);bx(.18,.03,.02,0x150d16,-.72,2.75,.12,b,0)}
 arbre(f,-3.4,-4.4,1.5);arbre(f,4.6,-3.4,1.3);arbre(f,2.6,-4.0,.9);
 {const s=G(-3.05,0,.55,f);A(cyl(.03,.03,2.1,10),0x5a6270,0,1.05,0,s,.007);bx(.62,.26,.04,0x2f4f9a,.0,2.0,.02,s,.008)}pot(-3.5,.5,f,1.0);pot(1.9,.05,f,1.0);fige(f);pl(g,70,24,JOUR,8,-13);return g};
// ---------- objets ----------
const rp=graine(1234),PAT=(()=>{const g=new THREE.TorusGeometry(.017,.0085,8,12,PI*1.15);return g})();
// assiette bleue : g.met(n) = nombre de coquillettes ; mode 'tas' (centre) ou 'bord' (la dernière bouchée)
export const NP=150;export const assiette=(c=0x5a9ad0)=>objet(g=>{A(lathe([[.001,.0],[.12,0],[.205,.032],[.20,.040],[.118,.012],[.001,.012]],40),c,0,0,0,g,.006);A(new THREE.TorusGeometry(.196,.006,8,40),0xf4f8ff,0,.038,0,g,0,[PI/2,0,0]);
 g.c=G(0,0,0,g);g.p=[...Array(NP)].map((_,i)=>{const jb=i%7===3,m=A(jb?new THREE.BoxGeometry(.028,.020,.028):PAT,jb?0xe88a90:[0xf6d46a,0xf2c850,0xfae08a][i%3],0,0,0,g.c,.0035);m.rotation.set(rp()*6,rp()*6,rp()*6);if(i<12&&!jb)for(const a of[0,PI*1.15])A(ell(.0085,.0085,.0085,8),[0xf6d46a,0xf2c850,0xfae08a][i%3],Math.cos(a)*.017,Math.sin(a)*.017,0,m,.0035);m.userData={a:i*2.399,q:rp(),r:[m.rotation.x,m.rotation.y,m.rotation.z]};return m});
 g.sert=(n,bord=0)=>{g.p.forEach((m,i)=>{m.visible=i<n;if(i>=n)return;const u=m.userData;if(bord){const L=[[0,0,0],[.040,.004,0],[-.040,.010,0],[.004,.036,0],[.006,-.036,0],[.022,.018,.009],[-.020,-.012,.009],[.040,-.032,0]][i%8];m.rotation.set(-PI/2+.12*Math.sin(i*2),.12*Math.cos(i*3),i*1.9);m.scale.setScalar(i%7===3?.7:1);m.position.set(bord[0]+L[0],.020+L[2],bord[1]+L[1]);return}m.scale.setScalar(1);m.rotation.set(...u.r);const R=.125*Math.min(1,.55+n/220),r=R*Math.sqrt((i%50+.5)/50)*(1-Math.floor(i/50)*.25),H=.07*(n/70)*(1-(r/R)**2);m.position.set(Math.cos(u.a)*r,.022+H*(.35+.65*u.q)+Math.floor(i/50)*.018,Math.sin(u.a)*r)})};g.sert(0)});
export const fourchette=()=>objet(g=>{const c=0xc9ced6;A(cap(.006,.13,8),c,0,0,0,g,.004);bx(.028,.028,.007,c,0,.082,0,g,.003);for(let i=0;i<4;i++)bx(.0045,.038,.006,c,-.0115+i*.0077,.112,0,g,.0018)});
export const verreO=()=>objet(g=>{A(lathe([[.001,0],[.04,0],[.045,.09],[.04,.09],[.036,.008],[.001,.008]],20),0xbcd8ea,0,0,0,g,.005)});

export const part=()=>objet(g=>{const s=new THREE.Shape();s.moveTo(0,-.085);s.lineTo(.075,.075);s.quadraticCurveTo(0,.105,-.075,.075);s.closePath();const e=(h,k,y,q=1)=>{const m=A(new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false}),k,0,y,0,g.p,.005,[PI/2,0,0]);m.scale.set(q,q,1)};A(lathe([[.001,.0],[.10,0],[.165,.024],[.16,.032],[.098,.012],[.001,.012]],40),0xf6f2e8,0,0,0,g,.006);A(new THREE.TorusGeometry(.150,.005,8,40),0x4f7494,0,.028,0,g,0,[PI/2,0,0]);g.p=G(0,.012,0,g);e(.035,0xd89a50,.035);e(.028,0xb83a34,.063,.97);for(const [x,z] of[[0,.055],[-.03,.03],[.03,.03],[0,-.01]])A(ell(.018,.014,.018),0xd8443c,x,.068,z,g.p,.004)});
export const ours=()=>objet(g=>{const k=0xc98a50,b=0xf0dcb8;A(ell(.085,.095,.075),k,0,.09,0,g,.008);A(ell(.052,.058,.03),b,0,.085,.055,g,0);A(ell(.075,.07,.068),k,0,.225,0,g,.008);for(const q of[-1,1]){A(ell(.026),k,q*.055,.285,0,g,.006);A(ell(.032,.05,.032),k,q*.085,.115,.02,g,.006,[0,0,q*.6]);A(ell(.036,.032,.05),k,q*.05,.02,.045,g,.006);A(ell(.009),0x150d16,q*.026,.235,.064,g,0)}A(ell(.032,.024,.02),b,0,.208,.06,g,0);A(ell(.011),0x150d16,0,.216,.080,g,0);A(rb(.07,.03,.02,.008),0xc8322f,0,.165,.06,g,.004)});
export const bourse=()=>objet(g=>{A(rb(.17,.11,.03,.012),0x8a4a30,0,0,0,g,.006);A(rb(.17,.11,.012,.005),0xa85a3a,0,.075,-.035,g,.006,[-.5,0,0]);bx(.13,.006,.02,0x3a2018,0,.056,0,g,0)});
export const oignon=()=>objet(g=>{bx(.34,.02,.22,0xd9b080,0,.01,0,g,.006);A(lathe([[.001,0],[.045,.008],[.062,.045],[.045,.085],[.012,.105],[.007,.13],[.001,.13]],22),0xd8944a,.05,.02,0,g,.006);bx(.15,.035,.006,0xd0d6de,-.09,.03,.03,g,.004,[-PI/2,0,.4]);bx(.08,.024,.018,0x3a2a26,-.19,.032,.074,g,.004,[0,-.4,0])});
export const facture=()=>objet(g=>{bx(.26,.008,.34,0xfbf6ea,0,0,0,g,.005);plan(.25,.33,txt(260,340,(c,w,h)=>{c.fillStyle='#fbf6ea';c.fillRect(0,0,w,h);c.fillStyle='#b8302a';c.font='bold 40px "DejaVu Sans",Arial';c.textAlign='center';c.fillText('FACTURE',w/2,62);c.fillStyle='#b9ad98';for(let i=0;i<5;i++)c.fillRect(28,100+i*28,204-(i%2)*50,10);c.strokeStyle='#d0302a';c.lineWidth=7;c.strokeRect(34,258,192,56);c.fillStyle='#d0302a';c.font='bold 34px "DejaVu Sans",Arial';c.fillText('À PAYER',w/2,298)}),0,.006,0,g,[-PI/2,0,0])});
export const couture=()=>objet(g=>{A(rb(.42,.05,.26,.02),0x35496a,0,.03,0,g,.007);A(rb(.13,.012,.11,.004),0xc8503c,.05,.062,.02,g,.004,[0,.2,0]);A(cyl(.028,.028,.06,14),0xe9e2cf,.32,.03,.08,g,.005);A(cyl(.022,.022,.04,14),0xb8402f,.32,.03,.08,g,0)});
