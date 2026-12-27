// LE VOLEUR — lieux, objets, distribution
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,cap,lathe,rb,M,lum,halo,fige,graine,tex} from './base.js';
import {perso} from './persos.js';
import {LIEU,PARESSE} from './decors.js';
import {piece,table,chaise,fauteuil,cadre,commode,etagere,tapis,horloge,manteau,lit,calendrier,objet,lieu,SCN,txt,V,plan,maison,pot} from './kit.js';
export const K=300,DO=600,VI=700;
export const MT=0xa8382c,EC=0xe8b13c,BRUN=0x4e2f22;
const P=(n,o)=>{const c=perso(o);c.nom=n;return c};
const mere={style:'femme',hair:0x8a4a2c,fem:1,sourcil:'#4a2e20',lb:1.15,h:.97},pere={style:'homme',hair:BRUN,robe:false,sourcil:'#2e1c16',lb:1.14,h:1.05},coat={top:MT,echarpe:EC,boutons:0x2a1d1c,robe:true};
export const moip=P('moip',{kid:1,style:'gosse',hair:BRUN,top:0x4f86c0,robe:false,col:0xf6ecd8,pant:0x4f86c0,shoe:0xe9dcc4,lb:1.25,h:.90,tete:.95,boutons:0xf6ecd8,ph:1.7}),
 maman=P('maman',{...mere,top:0x7a68b0,col:0xf6e6d0,ph:3.7}),
 mamanC=P('mamanC',{...mere,...coat,ph:3.7}),
 ombre=P('ombre',{...pere,...coat,ph:5.2}),
 papa=P('papa',{...pere,top:0x8f98a4,col:0xb9c0c8,pant:0x3a3a44,moust:'#4e2f22',cernes:1,ph:6.4}),
 papaM=P('papaM',{...pere,...coat,moust:'#4e2f22',cernes:1,ph:6.4});
const chapeau=c=>{const R=c.Rr,g=G(0,0,0,c.tete),k=0x33262c;A(cyl(R*1.62,R*1.62,R*.1,36),k,0,R*.60,0,g,.014,[-.1,0,0]);A(lathe([[.001,R*1.12],[R*.7,R*1.12],[R*1.0,R*1.0],[R*1.09,.02],[.001,0]],32),k,0,R*.6,0,g,.014,[-.1,0,0]);A(cyl(R*1.10,R*1.11,R*.18,32),EC,0,R*.76,-.01,g,0,[-.1,0,0]);return g};
export const chM=chapeau(mamanC),chO=chapeau(ombre);
// le voleur est emmitouflé : écharpe remontée jusqu'aux yeux, chapeau enfoncé
export const cache=(()=>{const R=ombre.Rr,g=G(0,0,0,ombre.tete),q=new THREE.SphereGeometry(R*1.13,40,22,0,PI*2,1.62,PI-1.62);q.scale(1.13,1.0,1.04);A(q,EC,0,R*.10,0,g,.014,null,{side:THREE.DoubleSide});const q2=new THREE.TorusGeometry(R*1.15,R*.10,12,44);q2.scale(1.10,1.02,1);A(q2,EC,0,R*.06,0,g,.012,[PI/2,0,0]);const q3=new THREE.TorusGeometry(R*1.10,R*.09,12,44);q3.scale(1.10,1.02,1);A(q3,0xd29a2c,0,-R*.30,0,g,.010,[PI/2,.08,.05]);return g})();
// maman devient blanche : k 0..1
{const sk=maman.tete.children[0].material;const a=new THREE.Color(0xf0cdb4),b=new THREE.Color(0xf6f3f2);maman.blanc=k=>sk.color.copy(a).lerp(b,k)}
const CIEL=(a,b2,et)=>tex(1024,512,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(1,b2);c.fillStyle=q;c.fillRect(0,0,w,h);const r=graine(17);if(et)for(let i=0;i<160;i++){c.fillStyle='rgba(255,255,255,'+(.25+r()*.6)+')';c.beginPath();c.arc(r()*w,r()*h*.6,.6+r(),0,7);c.fill()}
 for(let i=-1;i<10;i++){const x=i*112+8,b=90+(i*53%50+50)%50,y=h*.86-b*.6;c.lineWidth=4;c.strokeStyle='#150d16';c.fillStyle=(et?['#2c3558','#343a5e','#28304e']:['#d8c0a0','#c8b0a0','#e0ceb0'])[(i+3)%3];c.fillRect(x,y,100,300);c.strokeRect(x,y,100,300);c.fillStyle=et?'#c4d0ea':'#f4f8ff';c.beginPath();c.moveTo(x-10,y);c.lineTo(x+50,y-52);c.lineTo(x+110,y);c.closePath();c.fill();c.stroke();c.fillStyle=et?'#ffcf7a':'#6a8aa8';for(const [a2,e] of[[20,24],[62,24],[20,70]])if((i*7+a2)%5)c.fillRect(x+a2,y+e,18,24)}});
const NUIT=CIEL('#101a3a','#5a5a86',1),JOUR=CIEL('#8cc4ea','#eef6fb',0);
// ---------- la maison : porte à gauche, fenêtre à droite ----------
piece('mais',K,{w:5.8,mur:0xe2c08c,bas:0x5a7f8a,neige:1,plafonnier:0xc8503c,sol:[176,126,84],fen:{x:.95,w:1.25,y0:.86,y1:2.0,rideau:0xc8503c},porte:{x:-1.5,c:0x3f6f62}},(f,g)=>{
 tapis(g,.75,-.35,1.45,.85,0x4f6f94,0xe3c48a);A(rb(.86,.025,.46,.01),0x8a5a3a,-1.5,.016,-1.62,f,.007);for(const q of[-1,1])bx(.80,.006,.03,0xe3c48a,-1.5,.031,-1.62+q*.17,f,0);
 for(const x of[.30,1.20,2.05])chaise(f,x,-1.36,0);
 horloge(f,-.42,2.12);bx(.62,.07,.04,0x6c4630,-.42,1.62,-1.97,f,.007);for(const q of[-.2,0,.2])A(cyl(.014,.014,.1,8),0xd6a640,-.42+q,1.61,-1.91,f,.005,[PI/2,0,0]);
 cadre(f,2.20,1.60,.44,.50,DESSIN,0xc9a04a);commode(f,-2.42,-.55,PI/2,0x8a5a34,.8,.62);
 bx(26,.02,.02,0xe4ebf5,0,-.02,-2.6,f,0);
 g.n=plan(26,11,new THREE.MeshBasicMaterial({map:NUIT,fog:false}),0,3.4,-9.4,g);g.j=plan(26,11,new THREE.MeshBasicMaterial({map:JOUR,fog:false}),0,3.4,-9.41,g);for(const p of[g.n,g.j])p.renderOrder=-1;g.jour=k=>{g.n.visible=!k;g.j.visible=!!k;g.hal.visible=!k};
 g.fente=halo(-1.5,.03,-1.93,.9,0xbfd4ff,0,g);g.fente.scale.set(1.3,.22,1)});
const DESSIN=txt(300,350,(c,w,h)=>{c.fillStyle='#fdf8ea';c.fillRect(0,0,w,h);c.lineWidth=7;c.lineCap='round';const b=(x,y,r,hc,k,l)=>{c.strokeStyle=k;c.beginPath();c.moveTo(x,y+r);c.lineTo(x,y+r+l);c.lineTo(x-18,y+r+l+46);c.moveTo(x,y+r+l);c.lineTo(x+18,y+r+l+46);c.moveTo(x-34,y+r+36);c.lineTo(x+34,y+r+36);c.stroke();c.fillStyle='#f6d2b8';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle=hc;c.beginPath();c.arc(x,y,r+3,PI,0);c.stroke();c.strokeStyle='#2a1d1c';c.beginPath();c.arc(x,y+4,r*.45,.3,PI-.3);c.stroke()};b(62,120,34,'#8a4a2c','#7a68b0',86);b(150,190,26,'#4e2f22','#4f86c0',50);b(236,104,36,'#4e2f22','#a8382c',98)});
// ---------- devant la maison, la nuit, sous la neige ----------
PARESSE.seuil=()=>{const g=G(DO,0,0);LIEU.seuil=g;SCN.seuil=g;const f=G(0,0,0,g);bx(40,.1,22,0xe0e8f4,0,-.05,4,f,0);bx(40,.12,1.3,0xf0f4fb,0,.02,.75,f,.008);
 const ms=(x,c,v,p,o={})=>maison({x,z:0,p:f,c,volet:v,porte:p,toit:0xeaf0f8,h:4.2,...o});const H=ms(0,0xe2c08c,0x5a7f8a,0x3f6f62,{ouvert:1,px:-.55,fx:.95,n3:0});g.H=H;ms(-4.0,0xb8a9a0,0x3b5678,0x7a3a36,{n1:1,n2:1,n3:1,h:4.5});ms(4.0,0xc4b0a0,0x7a3a36,0x2f4766,{n1:1,n2:1,n3:1,h:4.4});ms(-8,0xb8b09a,0x7a3a36,0x7a4a26,{n1:1,n2:1,n3:1});ms(8,0xa8a9a8,0x3b5678,0x6b2f33,{n1:1,n2:1,n3:1});
 bx(1.25,.16,.62,0x9aa0b0,-.55,.14,.36,f,.01);bx(1.27,.03,.64,0xf4f8ff,-.55,.23,.36,f,0);
 for(const lx of[1.95,6.2]){const l=G(lx,0,.55,f);A(cyl(.09,.12,.25,12),0x1c1a22,0,.12,0,l,.01);A(cyl(.03,.042,2.7,10),0x1c1a22,0,1.5,0,l,.009);A(ell(.15,.17,.15,18),new THREE.MeshBasicMaterial({color:0xffe6a8}),0,2.98,0,l,.014);A(cyl(.03,.15,.09,12),0xf4f8ff,0,3.17,0,l,.008);halo(lx,2.98,.6,2.6,0xffb050,.55,g)}
 const rn=graine(31);for(let i=0;i<34;i++){const x=-8+i*.58;if(Math.abs(x+.55)<.95)continue;A(ell(.35+rn()*.4,.10+rn()*.10,.24+rn()*.2,14),0xf2f6fc,x,.06,.30+rn()*.10,f,0)}
 const p=plan(60,30,new THREE.MeshBasicMaterial({map:CIELN,fog:false}),0,12,-12,g);p.renderOrder=-1;fige(f);g.fente=halo(-.55,.36,.10,1.2,0xffb860,0,g);g.fente.scale.set(1.2,.24,1);return g};
const CIELN=tex(1024,512,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#0c1530');q.addColorStop(.6,'#1f2e58');q.addColorStop(1,'#4a5484');c.fillStyle=q;c.fillRect(0,0,w,h);const r=graine(17);for(let i=0;i<240;i++){c.fillStyle='rgba(255,255,255,'+(.25+r()*.6)+')';c.beginPath();c.arc(r()*w,r()*h*.8,.5+r()*.8,0,7);c.fill()}});
// ---------- souvenir : la rue, un jour de soleil ----------
PARESSE.avant=()=>{const g=G(VI,0,0);LIEU.avant=g;SCN.avant=g;const f=G(0,0,0,g);bx(44,.1,14,0xd8c8a4,0,-.05,6,f,0);bx(44,.10,1.5,0xe4dccb,0,.0,.65,f,.008);
 [[-4,0xd8b0a0,0x3b5678,0xa8513f],[0,0xe2c08c,0x5a7f8a,0x3f6f62],[4,0xc8d0b0,0x7a3a36,0x2f4766]].forEach(([x,c,v,p])=>maison({x,z:0,p:f,c,volet:v,porte:p,toit:0xb8604a,h:4.3,n1:1,n2:1,n3:1}));for(const x of[-1.9,1.9])pot(x,.85,f,1.05);fige(f);const c=plan(70,24,new THREE.MeshBasicMaterial({map:JOUR,fog:false}),0,8,-9,g);c.renderOrder=-1;return g};
// ---------- objets ----------
const rp=graine(1234),PAT=(()=>{const g=new THREE.TorusGeometry(.017,.0085,8,12,PI*1.15);return g})();
// assiette bleue : g.met(n) = nombre de coquillettes ; mode 'tas' (centre) ou 'bord' (la dernière bouchée)
export const NP=150;export const assiette=(c=0x5a9ad0)=>objet(g=>{A(lathe([[.001,.0],[.12,0],[.205,.032],[.20,.040],[.118,.012],[.001,.012]],40),c,0,0,0,g,.006);A(new THREE.TorusGeometry(.196,.006,8,40),0xf4f8ff,0,.038,0,g,0,[PI/2,0,0]);
 g.c=G(0,0,0,g);g.p=[...Array(NP)].map((_,i)=>{const jb=i%7===3,m=A(jb?new THREE.BoxGeometry(.028,.020,.028):PAT,jb?0xe88a90:[0xf6d46a,0xf2c850,0xfae08a][i%3],0,0,0,g.c,.0035);m.rotation.set(rp()*6,rp()*6,rp()*6);if(i<12&&!jb)for(const a of[0,PI*1.15])A(ell(.0085,.0085,.0085,8),[0xf6d46a,0xf2c850,0xfae08a][i%3],Math.cos(a)*.017,Math.sin(a)*.017,0,m,.0035);m.userData={a:i*2.399,q:rp(),r:[m.rotation.x,m.rotation.y,m.rotation.z]};return m});
 g.sert=(n,bord=0)=>{g.p.forEach((m,i)=>{m.visible=i<n;if(i>=n)return;const u=m.userData;if(bord){const L=[[0,0,0],[.040,.004,0],[-.040,.010,0],[.004,.036,0],[.006,-.036,0],[.022,.018,.009],[-.020,-.012,.009],[.040,-.032,0]][i%8];m.rotation.set(-PI/2+.12*Math.sin(i*2),.12*Math.cos(i*3),i*1.9);m.scale.setScalar(i%7===3?.7:1);m.position.set(bord[0]+L[0],.020+L[2],bord[1]+L[1]);return}m.scale.setScalar(1);m.rotation.set(...u.r);const R=.125*Math.min(1,.55+n/220),r=R*Math.sqrt((i%50+.5)/50)*(1-Math.floor(i/50)*.25),H=.07*(n/70)*(1-(r/R)**2);m.position.set(Math.cos(u.a)*r,.022+H*(.35+.65*u.q)+Math.floor(i/50)*.018,Math.sin(u.a)*r)})};g.sert(0)});
export const fourchette=()=>objet(g=>{const c=0xc9ced6;A(cap(.006,.13,8),c,0,0,0,g,.004);bx(.028,.028,.007,c,0,.082,0,g,.003);for(let i=0;i<4;i++)bx(.0045,.038,.006,c,-.0115+i*.0077,.112,0,g,.0018)});
export const verreO=()=>objet(g=>{A(lathe([[.001,0],[.04,0],[.045,.09],[.04,.09],[.036,.008],[.001,.008]],20),0xbcd8ea,0,0,0,g,.005)});

export const tableO=()=>objet(g=>{table(g,0,0,1.75,.82,0xa8683c,.6)});
const B10=txt(420,220,(c,w,h)=>{c.fillStyle='#f2a08e';c.fillRect(0,0,w,h);c.fillStyle='#f8c8b4';c.fillRect(120,18,180,h-36);c.strokeStyle='#b8402f';c.lineWidth=12;c.strokeRect(10,10,w-20,h-20);c.fillStyle='#a82e22';c.textAlign='center';c.font='bold 120px "DejaVu Sans", Arial';c.fillText('10',w/2,h/2+44);c.font='bold 56px "DejaVu Sans", Arial';c.fillText('€',66,82);c.fillText('€',w-66,h-34);for(let i=0;i<5;i++){c.beginPath();c.arc(66+18*Math.cos(i*1.26),156+18*Math.sin(i*1.26),5,0,7);c.fill()}});
export const billet=()=>objet(g=>{bx(.25,.132,.004,0xf2a08e,0,0,0,g,.006);plan(.25,.132,B10,0,0,.0035,g);plan(.25,.132,B10,0,0,-.0035,g,[0,PI,0])});
export const souliers=()=>objet(g=>{for(const q of[-1,1]){const s=G(q*.10,0,q*.015,g,q*.06);A(ell(.075,.058,.14,20),0x5a3524,0,.062,.05,s,.009);A(cyl(.056,.066,.12,18),0x5a3524,0,.12,-.05,s,.009);A(rb(.13,.026,.31,.012),0x241a1a,0,.014,.03,s,.007);A(new THREE.TorusGeometry(.052,.014,8,20),0x7a4a34,0,.18,-.05,s,.005,[PI/2,0,0]);for(let i=0;i<3;i++)A(cap(.006,.06,6),0xf0e2c4,0,.112-i*.006,.02+i*.03,s,.002,[0,0,PI/2]);for(const [a,b2,r] of[[.0,.11,.036],[.03,.09,.024],[-.03,.10,.022],[.01,.145,.024]])A(ell(r,.012,r),0xf4f8ff,q*a,.112-(b2-.09)*.35,b2,s,.0);}});
export const flaqueO=()=>objet(g=>{const m=A(cyl(1,1,.004,30),new THREE.MeshLambertMaterial({color:0x9ab4cc,transparent:true,opacity:.6}),0,0,0,g,0);m.scale.set(.25,1,.12)});
export const coatO=()=>objet(g=>{A(lathe([[.001,-.72],[.27,-.72],[.26,-.66],[.19,-.25],[.18,-.10],[.09,-.02],[.001,0]],26,.42),MT,0,0,0,g,.013);for(const q of[-1,1])A(cap(.055,.42,10),MT,q*.20,-.32,.0,g,.011,[0,0,q*.14]);A(new THREE.TorusGeometry(.10,.036,8,20),EC,0,-.035,.01,g,.008,[PI/2,0,0]);A(rb(.08,.24,.03,.015),EC,.06,-.17,.09,g,.007);for(let i=0;i<3;i++)A(ell(.018,.018,.01),0x2a1d1c,-.02,-.22-i*.16,.085+i*.012,g,.004)});
