// LE ÇA VA — plans du film
import {THREE,R,S,cam,L,H,PI,cl,lerp,ease,sm,freeze,M,B,mesh,SPH,CYL,box,glow,rbox,tex} from './base.js';
import {perso,face,idle,arms,walk,look,gest,put,EMO} from './avatar.js';
import {G} from './sets.js';
import './details.js';
import './decor2.js';
import './vu_decor.js';
import './ca_decor.js';
import {render as postRender} from './post.js';
const TL=await (await fetch('/projet/film/timeline.json')).json();
{const out=[];for(const c of TL.chunks){const t=c.h.replace(/<[^>]+>/g,'');if(out.length&&/^[\s«»!?.,:;…]*$/.test(t)){out[out.length-1].e=c.e;out[out.length-1].h+=c.h}else out.push(Object.assign({},c))}TL.chunks=out}
// barreaux de l'escalier qui dépassaient sur le palier
{const st=G.STA;for(const o of st.children.slice()){if(o.geometry&&o.geometry.type==='CylinderGeometry'&&Math.abs(o.position.x+4.78)<0.01&&o.position.z<-0.85)st.remove(o)}}
if(G.tally)G.tally(0);
// ---------- lumières / ambiances ----------
const HEMI=new THREE.HemisphereLight(0xd2e8ff,0x9aa070,1.7);S.add(HEMI);
const SUN=new THREE.DirectionalLight(0xffc890,2.4);SUN.castShadow=true;SUN.shadow.mapSize.set(2048,2048);SUN.shadow.bias=-0.0004;S.add(SUN,SUN.target);
const FILL=new THREE.DirectionalLight(0x9fb4ff,0.5);S.add(FILL);
const PT=new THREE.PointLight(0xffc070,0,9,1.6);S.add(PT);
function sunAt(x,z,dx=-8,dy=7,dz=6,sz=7){SUN.position.set(x+dx,dy,z+dz);SUN.target.position.set(x,0,z);const c=SUN.shadow.camera;c.left=-sz;c.right=sz;c.top=sz;c.bottom=-sz;c.near=0.5;c.far=40;c.updateProjectionMatrix();FILL.position.set(x+6,4,z+8)}
const SETS={rue:G.RUE,mai:G.MAI,cla:G.CLA,bou:G.BOU,cha:G.CHA};
const MOOD={day:{h:1.2,hc:0xf2e2cc,s:1.6,sc:0xffe0b0,pt:6,sky:0xffffff,fs:0x9fd0f0,lamp:0.6},
 eve:{h:0.85,hc:0xe8c8c8,s:0.7,sc:0xffa870,pt:10,sky:0xff9a70,fs:0xe08a6a,lamp:0.9},
 night:{h:0.78,hc:0x9aa4c8,s:0.2,sc:0x8aa0ff,pt:13,sky:0x18224a,fs:0x16224e,lamp:1.0},
 morn:{h:1.45,hc:0xfff0d8,s:2.6,sc:0xffd8a0,pt:3,sky:0xffffff,fs:0xcfeaff,lamp:0.2}};
let OX=0;function scene(w,mood='day'){for(const k in SETS)SETS[k].visible=k===w;OX=SETS[w].position.x;
 if(w==='rue'){S.fog=new THREE.Fog(0xcfe6f6,30,110);HEMI.intensity=1.7;HEMI.color.set(0xd2e8ff);HEMI.groundColor.set(0x9aa070);SUN.intensity=3.3;SUN.color.set(mood==='morn'?0xffe2b0:0xfff0d8);PT.intensity=0}
 else{const m=MOOD[mood];S.fog=null;HEMI.intensity=m.h;HEMI.color.set(m.hc);HEMI.groundColor.set(0x9a8a70);SUN.intensity=m.s;SUN.color.set(m.sc);PT.intensity=m.pt;
  if(w==='mai'){G.winGlass.material.color.set({day:0x9fc8e8,eve:0xe0a07a,night:0x1e2a52,morn:0xcfeaff}[mood]);G.maiSky.material.color.set(m.sky);G.frontSky.material.color.set(m.fs);G.lampGlow.material.opacity=m.lamp}
  if(w==='cha'){G.chaSky.material.color.set(m.fs);G.chaStars.visible=mood==='night';G.chaLamp.material.opacity=m.lamp;G.fairy.forEach(f=>f.material.opacity=mood==='night'?0.55:0.2)}}}
// ---------- personnages ----------
const tom=perso({own:'tom',h:1.12,top:0x3a6ab0,shirt:'hoodie',pant:0x2f3a4a,shoe:0xf2f2f2,hair:0x6a4228,style:'boy',iris:0x5a8a3a,freckles:1,ph:0.3});
const maman=perso({own:'mam',kid:false,h:0.95,top:0x5a8ab0,shirt:'cardigan',pant:0x3a3a52,hair:0x5a3424,style:'long',lashes:1,lipstick:1,iris:0x4a6a3a,ph:1.3});
const lina=perso({own:'lin',h:1.3,top:0xf0b93a,shirt:'hoodie',logo:'☺',pant:0x4a6a9a,shoe:0xe85a6a,hair:0x6a4228,style:'long',lashes:1,iris:0x5a8a3a,freckles:1,ph:0.9});
const maire=perso({own:'mair',kid:false,h:1.02,top:0x2a3050,shirt:'jacket',top2:0xf2f2f2,pant:0x2a3050,hair:0x9a9a9a,style:'short',must:0x8a8a8a,ph:1.1});
const clown=perso({own:'clo',kid:false,h:1.0,top:0xe85a3a,shirt:'tshirt',logo:'HA!',sleeve:0xf0c040,pant:0x3a8ad9,shoe:0xe83a3a,hair:0xf08a2a,style:'boy',iris:0x3a6a9a,ph:0.5});
const prof=perso({own:'prof',kid:false,h:1.0,top:0x8a6a4a,pant:0x3a3f4a,hair:0x8a8a8a,style:'short',shirt:'cardigan',glasses:1,ph:2});
const boul=perso({own:'boul',kid:false,h:0.95,top:0xb86a6a,pant:0x3a3a42,hair:0x6a3a2a,style:'bun',shirt:'apron',lashes:1,lipstick:1,iris:0x3a6a9a,ph:0.7});
const client=perso({own:'cli',kid:false,h:1.05,top:0x5a7a6a,pant:0x2f2f36,hair:0x3a2a22,style:'short',shirt:'plaid',ph:1.7});
const pote1=perso({own:'p1',h:1.1,top:0x3a8a5a,shirt:'hoodie',logo:'10',pant:0x2a2a32,hair:0x2a2020,style:'boy',iris:0x4a3a2a,ph:1.9});
const pote2=perso({own:'p2',h:1.08,top:0xd9a040,shirt:'tshirt',logo:'★',pant:0x3a4a6a,hair:0x6a3a22,style:'long',lashes:1,iris:0x5a8a3a,ph:2.6});
const gw=perso({own:'gw',kid:false,h:0.95,top:0xc85a7a,shirt:'jacket',top2:0xf2e8d8,pant:0x3a3a52,hair:0x3a2a20,style:'long',lashes:1,lipstick:1,iris:0x3a5a7a,ph:0.9});
const gm=perso({own:'gm',kid:false,h:1.02,top:0x6a6a8a,shirt:'plaid',pant:0x3a3a42,hair:0x8a6a4a,style:'short',must:0x7a5a3a,iris:0x4a3a2a,ph:1.4});
const kids=[0x6f8fb0,0xb06f6f,0x7fa07a,0xc09a5a,0x9a7ab0,0x6aa0a0].map((c,i)=>perso({own:'k'+i,h:1.1,top:c,pant:0x3a4252,hair:[0x3a2a20,0xb88a4a,0x6a4228,0x2a2020][i%4],style:i%2?'long':'boy',shirt:['hoodie','plaid','tshirt','jacket'][i%4],ph:i*0.7}));
const crowd=[...Array(10)].map((_,i)=>perso({own:'f'+i,kid:false,h:0.9+(i%3)*0.06,top:[0x8a5a4a,0x4a6a8a,0x7a8a4a,0xb08a5a,0x6a4a7a][i%5],shirt:['jacket','plaid','tshirt','cardigan','hoodie'][i%5],pant:[0x2f2f36,0x3a4a6a,0x4a3a2a][i%3],hair:[0x2a2020,0x6a4228,0xb88a4a,0x8a8a8a,0x3a2a20][i%5],style:['short','long','boy','bun','short'][i%5],must:i%5===0?0x3a2a20:0,lashes:i%5===1||i%5===3,glasses:i===3,ph:i*0.53}));
const ALL=[tom,maman,lina,maire,clown,prof,boul,client,pote1,pote2,gw,gm,...kids,...crowd];
// sacs de pierres sur tout le monde
G.sack(gm,1.6,0xa8804e);G.sack(gw,0.85,0x9a6a8a);G.sack(client,0.8);G.sack(maire,0.1);G.sack(clown,2.3,0xa8743e);G.sack(pote1,0.75,0x3f6a9a);G.sack(pote2,0.85,0x5a8a5a);G.sack(tom,0.7,0x8a5a3a);G.sack(lina,0.55,0xd94a5a,false);
crowd.forEach((c,i)=>G.sack(c,[0.7,1.1,0.55,1.3,0.8,0.95,0.6,1.2,0.75,1.0][i],[0xb98d58,0x8a6a4a,0x6a7a8a,0xa8743e,0x7a8a5a][i%5]));
kids.forEach((c,i)=>G.sack(c,0.55+(i%3)*0.12,[0xd94a5a,0x3f6a9a,0x5a8a5a][i%3]));G.sackVis(maire,false);
// écharpe du maire, nez rouge du clown, casserole de Lina
{const u=maire.u,sg=new THREE.Group();maire.chest.add(sg);sg.position.set(0,0.75*u,0.53*u);sg.rotation.z=0.72;[0x2a4ab0,0xf6f6f6,0xd9303a].forEach((c,i)=>box(sg,0.17*u,2.0*u,0.05*u,c,(i-1)*0.17*u,0,0,{r:0.004}))}
mesh(SPH(0.2*clown.u,14,10),M(0xe8202a),0,clown.headC-0.08*clown.u,0.72*clown.u,clown.neck,0);
const PAN=new THREE.Group();lina.neck.add(PAN);{const u=lina.u;mesh(CYL(0.85*u,0.78*u,0.6*u,24),M(0x9aa2ae),0,lina.headC+0.95*u,0,PAN,0);const h=mesh(CYL(0.09*u,0.09*u,1.3*u,10),M(0x2a2a2e),1.4*u,lina.headC+1.0*u,0,PAN,0);h.rotation.z=PI/2}
const SPOON=[-1,1].map(s=>{const g2=new THREE.Group();lina.hand[s].add(g2);const u=lina.u;mesh(CYL(0.06*u,0.06*u,1.3*u,8),M(0xb98a5a),0,-0.4*u,0.5*u,g2,0).rotation.x=PI/2;const b=mesh(SPH(0.2*u,12,8),M(0xb98a5a),0,-0.4*u,1.2*u,g2,0);b.scale.z=1.4;return g2});
// sac vide à la main
const EMPT=new THREE.Group();S.add(EMPT);{const m=M(0xd94a5a,'',{side:THREE.DoubleSide});const b=mesh(CYL(0.2,0.27,0.5,20,1,true),m,0,0,0,EMPT,0);b.scale.z=0.55;const t=mesh(new THREE.TorusGeometry(0.27,0.03,8,20),M(0xa83a48),0,-0.25,0,EMPT,0);t.rotation.x=PI/2;t.scale.y=0.55;const f=mesh(new THREE.CircleGeometry(0.2,20),m,0,0.25,0,EMPT,0);f.rotation.x=PI/2;f.scale.y=0.55}
const VAL=G.valise();G.CLA.add(VAL);const BRO=G.brouette();G.RUE.add(BRO);const CAMI=G.camion();G.RUE.add(CAMI);
// balles du clown, petit tas de sable
const JB=[0xe83a3a,0xf0c040,0x3a8ad9].map(c=>mesh(SPH(0.11,14,10),M(c),0,0,0,S,0));const SMALL=mesh(SPH(1,20,12),M(0xe8c98c),0,0,0,S,0);
// ---------- outils ----------
const V=new THREE.Vector3(),V2=new THREE.Vector3();
function CAM(p,A,Bp,la,lb,fa,fb){const e=ease(cl(p,0,1));cam.position.set(OX+lerp(A[0],Bp[0],e),lerp(A[1],Bp[1],e),lerp(A[2],Bp[2],e));cam.lookAt(OX+lerp(la[0],lb[0],e),lerp(la[1],lb[1],e),lerp(la[2],lb[2],e));cam.fov=lerp(fa,fb??fa,e)}
const CF=(A,la,f)=>CAM(0,A,A,la,la,f,f);
const HP=(c,dy=0)=>{c.g.updateMatrixWorld(true);c.hd.getWorldPosition(V);return[V.x-OX,V.y+dy,V.z]};
const FR=(c,d,dy=0,lat=0)=>{const h=HP(c);const r=c.g.rotation.y;return[h[0]+Math.sin(r)*d+Math.cos(r)*lat,h[1]+dy,h[2]+Math.cos(r)*d-Math.sin(r)*lat]};
function sit(c,seatY){for(const a of[-1,1]){c.leg[a].rotation.x=-PI/2;c.knee[a].rotation.x=PI/2}c.g.position.y=seatY-c.hipY}
const wrap=(v,m)=>((v%m)+m)%m;
// assis par terre ; mode 1 = genoux repliés
function sitG(c,y,m=0){for(const a of[-1,1]){c.leg[a].rotation.x=m?-2.15:-1.5;c.leg[a].rotation.z=m?0:a*0.22;c.knee[a].rotation.x=m?2.0:0.25}c.g.position.y=y-c.hipY+0.42*c.u;c.shadow.visible=false}
function aim(c,a,x,y,z,el=0){const u=c.u;const d=new THREE.Vector3(x*u-a*1.5*u,y*u-1.3*u,z*u).normalize();c.arm[a].quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0),d);c.elb[a].rotation.set(-el,0,0)}
const CAR2=G.car(0x3a7ab0);G.RUE.add(CAR2);const CAR3=G.car(0xd9b23a);G.RUE.add(CAR3);
G.PAN.children[2].material=M(0xffffff,'',{nocache:1,map:tex(256,256,g=>{g.fillStyle='#fff';g.beginPath();g.arc(128,128,124,0,7);g.fill();g.strokeStyle='#d0322a';g.lineWidth=26;g.beginPath();g.arc(128,128,110,0,7);g.stroke();g.fillStyle='#15100c';g.font='900 50px Arial Black';g.textAlign='center';g.textBaseline='middle';g.fillText('ÇA VA',128,132);g.lineWidth=20;g.beginPath();g.moveTo(52,52);g.lineTo(204,204);g.stroke()})});
const LANES=[[-5.0,1],[4.6,-1],[5.6,1],[-5.2,-1],[4.6,1]];
function lean(c,a){c.chest.rotation.x=a;c.neck.rotation.x-=a*0.75}
function life(T,skip=[],sp0=1){crowd.forEach((c,i)=>{if(skip.includes(i))return;const ln=LANES[i%5];const sp=(0.75+0.12*(i%3))*sp0;
  const x=wrap(-14+i*3.1+ln[1]*sp*T+20,40)-20;put(c,G.RUE,x,ln[0],ln[1]>0?PI/2:-PI/2,0.12);idle(c,T);walk(c,T+i*0.37,sp,0.4);lean(c,0.12+0.22*c.sk.userData.r/c.u);face(c,T,['content','content','neutre','content','blase'][i%5])});
 CAR2.visible=true;CAR2.position.set(wrap(59.8-4*T+30,60)-30,0,1.7);CAR2.rotation.y=PI;CAR3.visible=true;CAR3.position.set(wrap(10+3.4*T+30,70)-30,0,-1.0)}
// pierres qui tombent
const FS=[];for(let i=0;i<40;i++)FS.push(G.stone(S,0,-50,0,0.14,i));let fn=0;
function fall(T,t0,x,y1,z,h=1.7,s=0.15,stay=1e9){if(fn>=FS.length)return;const D=0.42;if(T<t0-D||T>t0+stay)return;const m=FS[fn++];const k=cl((T-t0+D)/D,0,1);let y=y1+h*(1-k*k);const a=T-t0;if(a>0)y=y1+0.12*Math.abs(Math.sin(a*11))*Math.exp(-a*7);m.visible=true;m.position.set(OX+x,y,z);m.scale.setScalar(s*Math.min(1,k*6));m.rotation.set((a<0?a*6:0)+t0,t0*2,a<0?a*4:0)}
function fallIn(T,t0,c,h=1.3){c.g.updateMatrixWorld(true);V.set(0,c.sk.userData.top*1.15,0);c.sk.localToWorld(V);fall(T,t0,V.x-OX,V.y,V.z,h,c.sk.userData.r*0.4,0.5);const a=T-t0;if(a>0&&a<0.4){const q=Math.sin(a/0.4*PI)*0.09;c.g.position.y-=q*0.35;c.chest.rotation.x+=q}}
// sable / poussière
const DOT=tex(64,64,g=>{const q=g.createRadialGradient(32,32,2,32,32,30);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(0.5,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)});
const SPK=[];for(let i=0;i<40;i++){const s=glow(S,0,0,0,0.12,0xe6cd9a,0);s.material.blending=THREE.NormalBlending;s.material.map=DOT;SPK.push(s)}
function dust(T,t0,dur,x,y,z,w=0.3,up=0.6,n=40){SPK.forEach((s,i)=>{if(i>=n)return;const t=(T-t0)/dur-(i%9)*0.04;if(t<0||t>1){s.material.opacity=0;return}const a=i*2.4,r=w*(0.3+t*0.9)*(0.4+(i%5)*0.2);s.position.set(OX+x+Math.cos(a)*r,y+up*t*(0.4+(i%7)*0.13)*(1-t*0.5),z+Math.sin(a)*r);s.scale.setScalar(0.05+0.05*(i%4)+t*0.08);s.material.opacity=0.75*Math.sin(Math.sqrt(t)*PI)})}
function RESET(){SPK.forEach(s=>s.material.opacity=0);FS.forEach(m=>m.visible=false);fn=0;JB.forEach(b=>b.visible=false);SMALL.visible=false;CAR2.visible=CAR3.visible=false;VAL.visible=BRO.visible=CAMI.visible=false;PAN.visible=false;SPOON.forEach(s=>s.visible=false);EMPT.visible=false;
 for(const c of ALL)if(c.sk&&c!==maire)G.sackVis(c,true);G.sackVis(lina,false);G.sackVis(tom,false);
 G.fphotos.forEach(w=>w.material.opacity=0);G.wphotos.forEach(w=>w.material.opacity=0);G.sframeW.material.opacity=0;G.steamAt(0,false);G.crack.material.opacity=0;G.bulge.scale.y=0.01;
 G.pile(0);G.sandK(0);G.spill.visible=G.gap.visible=G.onze.visible=false;G.cdoor.rotation.y=0;G.roomSkin(0);
 G.clkH[0].rotation.z=-0.6;G.clkH[1].rotation.z=2.1;G.backFull.visible=false;G.backWin.visible=true;G.backBroken.visible=false;G.ombre.material.opacity=0;G.flaques.forEach(f=>f.visible=false);G.dust.forEach(d=>d.visible=false);if(G.examSheets)G.examSheets.forEach(s=>s.visible=false)}
const lay=(c,par,x,y,z,rz)=>{put(c,par,x,z,0,y);c.g.rotation.set(-PI/2,0,rz)};
const D=G.DIN.position;
// ---------- plans ----------
const SH=[];const P=(t,f)=>SH.push([t,f]);
const RUEM=(x,z,m)=>{scene('rue',m);sunAt(x,z)};
// 1 — un homme plié sous un sac énorme, qui sourit ; une passante lui fait signe
const hook=(T)=>{RUEM(0,-4);life(T,[0,3,5]);const x=-2.4+T*0.55;put(gm,G.RUE,x,-4.55,PI/2-0.42,0.12);idle(gm,T);walk(gm,T,0.6,0.3);lean(gm,0.38);face(gm,T,T<2.6?'content':'triste',T<2.6?{speak:1,smile:1,brow:0.4}:{smile:0.35,wet:0.7});if(T<2.6)gest(gm,T,1,0.7);
 put(gw,G.RUE,1.5-T*0.75,-5.35,-PI/2+0.7,0.12);idle(gw,T);walk(gw,T,0.8,0.36);lean(gw,0.18);face(gw,T,'content');if(T<1.6)gest(gw,T,-1,1);return x};
P(0,(p,T)=>{hook(T);CAM(p,[0.1,1.65,-0.9],[0.3,1.6,-1.2],[-1.9,1.1,-4.7],[-1.3,1.1,-4.7],56,50)});
P(2.45,(p,T)=>{hook(T);const h=HP(gm);CAM(p,[h[0]+1.6,h[1]+0.1,h[2]+2.2],[h[0]+1.45,h[1]+0.08,h[2]+1.95],[h[0]-0.4,h[1]-0.15,h[2]],[h[0]-0.4,h[1]-0.12,h[2]],48,46)});
P(4.05,(p,T)=>{hook(T);const h=HP(gm);fallIn(T,4.75,gm,1.6);CAM(p,[h[0]-1.9,h[1]+0.75,h[2]+2.3],[h[0]-1.75,h[1]+0.65,h[2]+2.05],[h[0]-0.55,h[1]-0.1,h[2]],[h[0]-0.55,h[1]-0.15,h[2]],50,48)});
// 4 — « un mensonge, une pierre » : deux enfants devant le café
P(5.5,(p,T)=>{RUEM(3,-4);life(T,[0,3,5,8]);put(pote2,G.RUE,3.5,-4.7,0.7,0.12);idle(pote2,T);face(pote2,T,'content',{lx:-0.3});gest(pote2,T,1,0.6);lean(pote2,0.12);fallIn(T,6.95,pote2,1.5);put(pote1,G.RUE,4.75,-4.9,-0.7,0.12);idle(pote1,T);face(pote1,T,'content',{lx:-0.2});lean(pote1,0.1);
 CAM(p,[4.9,1.7,-1.2],[4.6,1.6,-1.6],[4.05,1.05,-4.8],[4.0,1.1,-4.8],50,46)});
// 5 — toute la rue porte ses pierres
P(7.5,(p,T)=>{RUEM(-15,0);life(T);put(gm,G.RUE,-19.3+T*0.4,-4.4,PI/2*0.65,0.12);idle(gm,T);walk(gm,T,0.6,0.3);lean(gm,0.38);face(gm,T,'effort');put(gw,G.RUE,-13.4-(T-7.5)*0.7,-4.5,-PI/2*0.65,0.12);idle(gw,T);walk(gw,T,0.8,0.36);lean(gw,0.2);face(gw,T,'neutre');
 put(pote1,G.RUE,-16.6-(T-7.5)*0.6,-5.3,-PI/2*0.65,0.12);idle(pote1,T);walk(pote1,T,0.7,0.36);lean(pote1,0.2);face(pote1,T,'neutre');put(client,G.RUE,-17.6+(T-7.5)*0.6,-5.2,PI/2*0.65,0.12);idle(client,T);walk(client,T,0.7,0.36);lean(client,0.2);face(client,T,'content');CAM(p,[-11.6,2.6,0.6],[-11.4,3.6,1.8],[-15.3,0.9,-4.7],[-15.4,1.1,-4.7],50,54)});
// 6 — le prof et sa valise
P(9.3,(p,T)=>{scene('cla');sunAt(400,-1,-4,6,6,6);PT.position.set(400,3,0.5);G.board('ÇA VA ?',1);const x=lerp(1.9,-0.2,cl((T-9.3)/2.4,0,1));put(prof,G.CLA,x,-2.35,-0.8);idle(prof,T);walk(prof,T,0.7,0.35);lean(prof,0.25);G.sackVis(prof,false);aim(prof,-1,-0.6,-0.4,-1.2,0.2);face(prof,T,'effort',{blush:1});
 VAL.visible=true;VAL.position.set(x+1.15,0,-2.45);VAL.rotation.z=0.05*Math.sin(T*14);kids.forEach((k,i)=>{if(i===2)return;const d=G.desks[i];put(k,G.CLA,d.position.x,d.position.z+0.55,PI);idle(k,T);sit(k,0.49);G.sackVis(k,false);face(k,T,'neutre')});
 CAM(p,[0.3,2.35,1.9],[0.1,2.25,1.5],[1.9,1.35,-2.6],[0.45,1.35,-2.6],58,56)});
// 7 — la boulangère et sa brouette
P(11.75,(p,T)=>{const X=-22.8;RUEM(X,-4);life(T,[1,2]);const x=X-0.8+(T-11.75)*0.65;put(boul,G.RUE,x-1.35,-4.5,PI/2,0.12);idle(boul,T);walk(boul,T,0.7,0.35);boul.arm[-1].rotation.x=boul.arm[1].rotation.x=-0.75;boul.elb[-1].rotation.x=boul.elb[1].rotation.x=-0.15;lean(boul,0.2);G.sackVis(boul,false);face(boul,T,'content',{blush:1.2});
 BRO.visible=true;BRO.position.set(x,0.12+0.012*Math.abs(Math.sin(T*18)),-4.5);CAM(p,[X+2.2,1.75,-0.8],[X+2.4,1.65,-1.0],[X-1.1,1.1,-4.7],[X-0.4,1.1,-4.7],52,50)});
// 8 — le maire et son camion
P(13.75,(p,T)=>{RUEM(0,0);life(T,[1,2,4,6,7,9]);CAR2.visible=CAR3.visible=false;const k=cl((T-13.75)/1.85,0,1);CAMI.visible=true;CAMI.position.set(lerp(-3.4,-1.9,ease(k)),0.02*Math.sin(T*30),0.2);
 put(maire,G.RUE,1.9,1.5,0.6);idle(maire,T);gest(maire,T,1,1.2);maire.arm[1].rotation.x=-2.4;maire.elb[1].rotation.x=-0.4;maire.hand[1].rotation.z=0.4*Math.sin(T*9);face(maire,T,'content',{smile:1,teeth:0.6});
 CAM(p,[3.6,1.4,5.6],[4.0,1.55,6.0],[-0.1,1.35,0.6],[-0.3,1.4,0.6],62,66)});
// 9 — le matin : on dirait qu'il grêle
P(15.5,(p,T)=>{RUEM(-15,-3,'morn');life(T);for(const [c,x,z,d] of[[gm,-16.6,-4.5,1],[gw,-14.6,-4.7,-1],[client,-13.4,-4.4,-1],[pote1,-17.6,-5.3,1],[pote2,-15.2,-5.4,-1]]){put(c,G.RUE,x+d*(T-15.5)*0.5,z,d*0.95,0.12);idle(c,T);walk(c,T,0.6,0.32);lean(c,0.2);face(c,T,'content');if(T<17)gest(c,T,d,0.8)}
 for(let i=0;i<30;i++){const t0=15.7+i*0.085;fall(T,t0,-18.4+((i*37)%70)/10,0.2,-5.4+((i*23)%16)/10,3.2,0.13,1.2)}
 CAM(p,[-14.2,3.2,1.6],[-14.2,2.4,0.6],[-15.3,1.0,-4.7],[-15.3,1.1,-4.7],56,54)});
// 10 — « Ça va ? » « Ça va. » Toc.
P(17.75,(p,T)=>{RUEM(3,-4,'morn');life(T,[0,3,6]);put(gw,G.RUE,3.1,-4.75,PI/2-0.85,0.12);idle(gw,T);lean(gw,0.12);face(gw,T,'content',{speak:T<18.7?1:0,lx:0.4});gest(gw,T,1,0.5);put(client,G.RUE,4.5,-4.75,-PI/2+0.85,0.12);idle(client,T);lean(client,0.12);face(client,T,'content',{speak:T>18.75?1:0,lx:-0.4});fallIn(T,19.62,client,1.5);
 CAM(p,[3.85,1.75,-0.7],[3.82,1.7,-1.0],[3.8,1.2,-4.8],[3.8,1.2,-4.8],54,52)});
// 11 — « Ça va ? » « Ça va, et toi ? » Toc. Toc.
P(19.95,(p,T)=>{RUEM(-15,-4,'morn');life(T,[1,4,8]);put(pote1,G.RUE,-15.6,-4.75,PI/2-0.85,0.12);idle(pote1,T);face(pote1,T,'content',{speak:T<20.85?1:0,lx:0.4});gest(pote1,T,1,0.5);lean(pote1,0.1);put(pote2,G.RUE,-14.35,-4.75,-PI/2+0.85,0.12);idle(pote2,T);lean(pote2,0.1);face(pote2,T,'content',{speak:T>20.85?1:0,lx:-0.4});gest(pote2,T,-1,0.5);fallIn(T,22.15,pote2,1.5);fallIn(T,22.5,pote1,1.5);
 CAM(p,[-14.9,1.6,-1.0],[-14.95,1.55,-1.3],[-14.98,1.0,-4.8],[-14.98,1.0,-4.8],54,52)});
// 12 — personne attend la réponse : elle est déjà partie, il a la bouche ouverte
P(23.0,(p,T)=>{RUEM(-1,-4);life(T,[0,3,5]);put(gm,G.RUE,-1.7,-4.6,PI/2-0.35,0.12);idle(gm,T);lean(gm,0.3);face(gm,T,T<24.6?'surpris':'triste',{lx:0.5,open:T<24.6?0.35:0});if(T<24.6)gest(gm,T,1,0.6);const k=T-23.0;put(gw,G.RUE,-0.6+k*0.75,-4.4,PI/2,0.12);idle(gw,T);walk(gw,T,1.0,0.42);lean(gw,0.15);face(gw,T,'content');
 CAM(p,[2.9,1.7,-1.1],[2.6,1.65,-1.4],[-0.6,1.15,-4.6],[-0.7,1.15,-4.6],54,52)});
// 13 — seul, au milieu des gens qui passent vite
P(25.6,(p,T)=>{RUEM(-1,-3);life(T,[],2.4);put(gm,G.RUE,-0.6,-4.55,0.15,0.12);idle(gm,T);lean(gm,0.34);face(gm,T,'triste',{ly:0.4,wet:0.8});[[client,-2.8,2.0,-5.25],[pote1,1.6,-2.0,-5.3],[pote2,-3.6,1.7,-3.9],[gw,2.4,-1.8,-3.95]].forEach(([c,x,v,z])=>{put(c,G.RUE,x+v*(T-25.6),z,v>0?PI/2:-PI/2,0.12);idle(c,T);walk(c,T,1.7,0.5);face(c,T,'content')});CAM(p,[-0.2,2.0,0.4],[-0.1,3.0,1.8],[-0.6,1.1,-4.6],[-0.5,0.9,-4.6],48,54)});
// chambre de Tom : ses onze pierres
const tomRoom=(T,mood)=>{scene('cha',mood);G.roomSkin(1);sunAt(800,0,-4,6,6,6);PT.position.set(800.6,2.7,1.6)};
P(27.85,(p,T)=>{tomRoom(T,'day');G.onze.visible=true;put(tom,G.CHA,0.15,0.45,0.0);idle(tom,T);sitG(tom,0.0);face(tom,T,'doux',{speak:1,ly:T>28.8?0.6:0,smile:0.1});look(tom,0,T>28.8?0.25:0);aim(tom,1,0.7,-0.3,1.8,0.3);aim(tom,-1,-0.7,-0.3,1.8,0.3);
 CAM(p,[1.3,1.9,4.3],[0.95,1.7,3.8],[0.0,0.6,0.3],[0.0,0.6,0.4],50,46)});
P(29.8,(p,T)=>{tomRoom(T,'day');G.onze.visible=true;put(tom,G.CHA,0.15,0.45,0);idle(tom,T);sitG(tom,0);face(tom,T,'triste',{ly:0.5});CAM(p,[-0.75,0.62,2.6],[-0.85,0.55,2.35],[-1.15,0.2,1.15],[-1.17,0.2,1.15],40,36)});
P(31.05,(p,T)=>{tomRoom(T,'day');G.onze.visible=true;put(tom,G.CHA,0.15,0.45,0);idle(tom,T);sitG(tom,0);face(tom,T,'blase',{ly:0.5});CAM(p,[-0.5,0.75,2.75],[0.7,0.8,2.75],[-0.3,0.25,1.2],[0.5,0.3,1.2],44,46)});
// 17 — Lina, dans le salon, au soleil
P(32.3,(p,T)=>{scene('mai');sunAt(200,-1,-4,6,6,6);PT.position.set(200.5,2.8,0.8);const a=ease(cl((T-32.4)/1.3,0,1))*PI*2;put(lina,G.MAI,0.9,0.7,0.1+a);idle(lina,T);lina.arm[-1].rotation.z=-1.1;lina.arm[1].rotation.z=1.1;face(lina,T,'rit');lina.g.position.y=0.06*Math.abs(Math.sin(T*7));put(tom,G.MAI,0.0,-1.72,0.1);idle(tom,T);sit(tom,0.56);face(tom,T,'content');
 CAM(p,[2.3,1.6,4.3],[2.0,1.55,3.9],[0.6,1.05,-0.3],[0.65,1.05,-0.2],52,48)});
// 18 — son sac est vide
P(34.3,(p,T)=>{scene('mai');sunAt(200,-1,-4,6,6,6);PT.position.set(200.8,2.6,1.6);put(lina,G.MAI,0.9,0.7,0.1);idle(lina,T);for(const s of[-1,1])aim(lina,s,s*0.95,1.15,1.9,0.1);face(lina,T,'content',{smile:1,wink:T>35.4&&T<35.9?1:0});look(lina,0.12);bag(T,0.14,0.1,0);
 CAM(p,[1.75,1.5,3.7],[1.6,1.45,3.35],[0.95,1.05,0.8],[0.95,1.05,0.8],46,42)});
function bag(T,dy,rx,ry){lina.g.updateMatrixWorld(true);V.set(0,-0.3*lina.u,0);lina.hand[-1].localToWorld(V);V2.set(0,-0.3*lina.u,0);lina.hand[1].localToWorld(V2);V.add(V2).multiplyScalar(0.5);EMPT.visible=true;EMPT.position.copy(V);EMPT.position.y-=dy;EMPT.rotation.set(rx,ry,0.05*Math.sin(T*9))}
// 19 — la plus drôle : casserole sur la tête, cuillères
P(36.5,(p,T)=>{scene('mai','eve');sunAt(200,0,-4,6,6,6);PT.position.set(200.4,2.8,1.2);PAN.visible=true;SPOON.forEach(s=>s.visible=true);put(lina,G.MAI,0.9,0.35,-0.5+0.25*Math.sin(T*6));idle(lina,T);lina.g.position.y=0.1*Math.abs(Math.sin(T*8));lina.arm[-1].rotation.x=-1.9+0.7*Math.sin(T*16);lina.arm[1].rotation.x=-1.9-0.7*Math.sin(T*16);lina.neck.rotation.z=0.2*Math.sin(T*8);face(lina,T,'rit');
 put(tom,G.MAI,-0.55,-1.72,0.4);idle(tom,T);sit(tom,0.56);face(tom,T,'rit');tom.chest.rotation.x=0.12*Math.sin(T*13);put(maman,G.MAI,0.35,-1.72,0.2);idle(maman,T);sit(maman,0.56);face(maman,T,'rit');maman.chest.rotation.x=0.1*Math.sin(T*12+1);
 CAM(p,[-1.3,1.7,3.9],[-1.0,1.6,3.5],[0.5,1.0,-0.6],[0.5,1.0,-0.6],58,54)});
// 20 — quand maman pleure, elle la fait rire
P(38.55,(p,T)=>{scene('mai','eve');sunAt(203,1.5,-4,6,6,6);PT.position.set(203.4,2.5,2.4);const j=T>39.9;put(maman,G.MAI,D.x-0.35,D.z-0.8,0.15);idle(maman,T);sit(maman,0.49);if(!j){for(const s of[-1,1])aim(maman,s,s*0.35,0.4,1.9,0.5);face(maman,T,'triste',{ly:0.5,wet:1,tear:sm(38.6,39.8,T)});look(maman,0,0.2)}else{face(maman,T,'rit',{wet:1});look(maman,0.45);maman.chest.rotation.x=0.08*Math.sin(T*13)}
 SPOON.forEach(s=>s.visible=true);put(lina,G.MAI,D.x+0.75,D.z-0.75,-0.55);idle(lina,T);const up=sm(39.3,39.8,T);for(const s of[-1,1])aim(lina,s,s*(0.9-0.1*up),lerp(0.2,2.3,up),1.5,0.9*up);lina.neck.rotation.z=0.25*up*Math.sin(T*9);face(lina,T,up>0.5?'rit':'doux',{lx:-0.4});if(up>0.5)lina.g.position.y=0.05*Math.abs(Math.sin(T*9));
 CAM(p,[D.x+0.7,1.95,4.55],[D.x+0.5,1.75,4.2],[D.x+0.15,1.05,D.z-0.8],[D.x+0.15,1.1,D.z-0.8],50,46)});
// 21 — quand j'ai peur, c'est elle qui vient
P(40.85,(p,T)=>{tomRoom(T,'night');PT.position.set(798.6,2.2,-0.9);put(tom,G.CHA,-3.35,-2.55,PI/2-0.25);idle(tom,T);sit(tom,0.62);for(const s of[-1,1])tom.knee[s].rotation.x=0;const k=sm(41.2,42.0,T);for(const s of[-1,1])aim(tom,s,s*0.3,0.3,1.7,0.6);face(tom,T,k>0.7?'doux':'peur',{lx:0.5,wet:0.5});look(tom,-0.3);
 if(T<41.95){const q=cl((T-40.9)/1.05,0,1);put(lina,G.CHA,lerp(0.9,-1.35,q),lerp(-0.6,-1.35,q),-PI/2-0.5);idle(lina,T);walk(lina,T,1,0.4);face(lina,T,'doux')}else{put(lina,G.CHA,-1.75,-2.0,-PI/2+0.55);idle(lina,T);sit(lina,0.62);aim(lina,1,0.3,0.5,1.9,0.2);face(lina,T,'doux',{smile:0.7})}
 CAM(p,[-0.9,2.1,1.7],[-1.3,2.0,1.1],[-2.4,1.05,-2.2],[-2.6,1.0,-2.2],56,50)});
// ---------- couloir ----------
const hall=(mood,px=805.6,pz=2.2)=>{scene('cha',mood);G.roomSkin(0);sunAt(804,1,3,7,5,6);PT.position.set(px,2.5,pz);PT.intensity=Math.max(PT.intensity,9)};
P(42.8,(p,T)=>{hall('morn');G.sackVis(tom,true);const k=(T-42.8)/2.4;put(tom,G.CHA,5.55,lerp(-2.6,3.0,k),0);idle(tom,T);walk(tom,T,1.5,0.6);face(tom,T,'content',{speak:T>44.1?1:0});look(tom,T>44&&T<44.9?-0.8:0);put(lina,G.CHA,4.4,0.95,PI/2-0.4);idle(lina,T);face(lina,T,'content',{lx:0.2});look(lina,0.3);
 CAM(p,[5.75,1.75,5.9],[5.75,1.7,5.6],[5.05,1.1,0.6],[5.05,1.1,0.9],50,48)});
// 23 — « Ça va ! » (elle tire la porte derrière elle)
P(45.15,(p,T)=>{hall('morn',805.6,1.8);G.cdoor.rotation.y=-0.35*(1-sm(45.2,46.0,T));put(lina,G.CHA,4.55,0.95,PI/2-0.25);idle(lina,T);aim(lina,1,0.5,2.7,0.8,0.5);aim(lina,-1,-1.2,0.0,-0.9,0.1);lina.hand[1].rotation.z=0.4*Math.sin(T*12);face(lina,T,'content',{speak:T>45.75?1:0,smile:1,lx:0.3});
 CAM(p,[6.45,1.6,2.9],[6.35,1.55,2.7],[4.5,1.3,0.95],[4.5,1.3,0.95],46,42)});
// 24 — il est déjà dans l'escalier
P(46.5,(p,T)=>{scene('mai','morn');sunAt(197,1,-6,7,8,7);PT.position.set(198,2.8,2.0);G.sackVis(tom,true);const q=lerp(9.5,0.5,cl((T-46.5)/1.7,0,1));put(tom,G.MAI,-5.4,2.0-q*0.36,0,0.22*(q+0.6)+0.02);idle(tom,T);walk(tom,T,1.6,0.6);lean(tom,0.1);face(tom,T,'content');
 CAM(p,[-3.2,1.9,4.2],[-3.2,1.7,4.0],[-5.0,1.8,0.0],[-5.0,1.05,1.4],58,54)});
// 25 — seule : son sourire tombe
P(48.05,(p,T)=>{hall('morn',805.6,1.8);put(lina,G.CHA,4.55,0.95,PI/2-0.25);idle(lina,T,false,0.3);face(lina,T,T<48.3?'content':'triste',{smile:lerp(0.8,-0.3,sm(48.1,48.5,T)),ly:0.5*sm(48.2,48.6,T),wet:0.8});look(lina,0,0.22*sm(48.2,48.6,T));const h=HP(lina);CAM(p,[h[0]+1.75,h[1]+0.02,h[2]+0.75],[h[0]+1.6,h[1],h[2]+0.68],[h[0],h[1]-0.12,h[2]],[h[0],h[1]-0.12,h[2]],42,40)});
// 26 — un soir, dans le salon
const salon=(T)=>{scene('mai','night');sunAt(200,-1,-4,6,6,6);PT.position.set(200.3,2.3,1.0);put(tom,G.MAI,-0.35,-1.72,0.1);idle(tom,T);sit(tom,0.56);put(maman,G.MAI,0.6,-1.72,-0.05);idle(maman,T);sit(maman,0.56);const cr=sm(50.9,52.4,T);G.crack.material.opacity=cr>0?1:0;G.crack.scale.setScalar(0.25+0.75*cr);G.bulge.scale.y=0.01+0.13*cr;return cr};
P(48.85,(p,T)=>{salon(T);const up=sm(50.0,50.6,T);face(tom,T,up>0.5?'surpris':'neutre',{ly:up>0.5?-0.6:0.3});look(tom,0,-0.45*up);face(maman,T,up>0.5?'surpris':'neutre',{ly:up>0.5?-0.6:0.3});look(maman,0,-0.4*up);dust(T,50.0,2.2,0.2,3.6,-0.5,0.5,-3.0,24);
 CAM(p,[2.6,1.5,4.4],[2.1,1.3,3.9],[0.1,1.3,-1.4],[0.15,1.75,-1.2],56,58)});
P(50.95,(p,T)=>{salon(T);face(tom,T,'peur',{ly:-0.7});look(tom,0,-0.5);face(maman,T,'peur',{ly:-0.7});look(maman,0,-0.45);dust(T,51.0,2.0,0.2,3.7,-0.5,0.8,-2.6);CAM(p,[1.0,1.1,2.7],[0.8,1.05,2.4],[0.1,3.3,-0.9],[0.1,3.4,-0.8],58,54)});
P(52.35,(p,T)=>{salon(T);face(tom,T,'peur',{ly:-0.7,speak:1});look(tom,0,-0.4);face(maman,T,'peur',{ly:-0.6});look(maman,0,-0.4);dust(T,52.0,2.4,-0.1,3.0,-1.0,0.7,-2.4,26);const h=HP(tom);PT.position.set(200.3,2.0,0.2);CAM(p,[h[0]+0.75,h[1]+0.2,h[2]+2.1],[h[0]+0.65,h[1]+0.15,h[2]+1.8],[h[0]+0.4,h[1]-0.05,h[2]],[h[0]+0.38,h[1]-0.05,h[2]],54,50)});
// 28 — je suis monté
P(53.55,(p,T)=>{scene('mai','night');sunAt(197,1,-4,6,8,7);PT.position.set(197.4,2.8,1.8);const q=lerp(0,7,cl((T-53.55)/1.4,0,1));put(tom,G.MAI,-5.4,2.0-q*0.36,PI,0.22*(q+0.8));idle(tom,T);walk(tom,T,1.6,0.6);lean(tom,0.15);face(tom,T,'peur');CAM(p,[-3.0,1.5,4.2],[-3.1,1.9,3.9],[-5.0,1.2,1.4],[-5.0,2.2,-0.4],58,56)});
// 29 — la porte bloquée
P(54.95,(p,T)=>{hall('night',805.7,2.4);G.pile(1);G.gap.visible=true;const push=0.32*sm(55.4,55.8,T)+0.03*Math.sin(T*16)*(T>55.8?1:0);G.cdoor.rotation.y=-push;G.spill.visible=T>56.6;put(tom,G.CHA,4.75,1.1,-PI/2-0.05);idle(tom,T);for(const s of[-1,1])aim(tom,s,s*0.7,1.2,2.2,0.15);lean(tom,0.28);tom.leg[-1].rotation.x=-0.4;tom.leg[1].rotation.x=0.45;face(tom,T,'effort');fall(T,56.55,4.3,0.12,1.62,0.9,0.15);fall(T,56.95,4.42,0.12,1.35,0.9,0.13);fall(T,57.3,4.3,0.3,1.55,0.9,0.12);
 CAM(p,[6.3,1.75,4.1],[6.1,1.6,3.7],[4.5,1.05,1.2],[4.4,1.0,1.25],52,48)});
// ---------- la chambre pleine ----------
const LX=-0.25,LZ=0.05;
const room=(T,mood='night',k=1)=>{scene('cha',mood);G.roomSkin(0);sunAt(800,0,-3,7,6,6);PT.position.set(800.6,2.7,2.2);G.pile(k);G.cdoor.rotation.y=-0.75};
const linaSit=(T,y=0.02,ry=0.55)=>{put(lina,G.CHA,LX,LZ,ry);idle(lina,T,false,0.4);sitG(lina,y,1);for(const s of[-1,1])aim(lina,s,s*0.35,0.35,2.0,0.55)};
const tomSit=(T,y=0.02,ry=-0.75)=>{put(tom,G.CHA,1.15,0.45,ry);idle(tom,T,false,0.5);sitG(tom,y)};
P(57.75,(p,T)=>{room(T);put(tom,G.CHA,3.25,0.95,-PI/2+0.35,0.1);idle(tom,T);face(tom,T,'surpris',{open:0.5});look(tom,0.35*Math.sin((T-57.7)*1.3),-0.15);linaSit(T);face(lina,T,'triste',{ly:0.6});look(lina,0,0.35);
 CAM(p,[0.6,1.75,4.3],[-0.3,2.5,5.7],[2.7,1.15,0.7],[0.4,1.2,-0.9],48,62)});
P(60.95,(p,T)=>{room(T);put(tom,G.CHA,2.4,0.8,-PI/2+0.4,0.06);idle(tom,T);face(tom,T,'surpris');look(tom,0.4,-0.5);linaSit(T);face(lina,T,'triste',{ly:0.6});CAM(p,[1.9,1.0,2.9],[1.6,1.1,2.7],[-1.8,1.0,-1.6],[-2.6,2.8,-2.0],54,54)});
// 32 — toutes les nuits, elle vidait son sac ici
P(62.3,(p,T)=>{room(T,'night',0.5+0.02*Math.floor((T-62.3)*2));G.cdoor.rotation.y=0;put(lina,G.CHA,0.0,0.35,0.35);idle(lina,T);for(const s of[-1,1])aim(lina,s,s*0.85,0.8,2.0,0.1);lean(lina,0.15);face(lina,T,'triste',{ly:0.6,wet:0.6});bag(T,0.1,0.2,0.35);const ex=V.x-OX,ez=V.z,ey=V.y-0.35;
 for(let i=0;i<9;i++)fall(T,63.1+i*0.32,ex-0.12+(i%3)*0.1,0.16,ez-0.1+(i%4)*0.09,ey-0.16,0.13);CAM(p,[2.4,2.2,4.3],[1.9,1.95,3.7],[-0.2,0.85,-0.1],[-0.1,0.8,0.1],52,48)});
// 33 — toute petite, au milieu
P(66.1,(p,T)=>{room(T);linaSit(T);face(lina,T,'triste',{ly:0.5});look(lina,0,0.3);CAM(p,[0.7,3.1,5.0],[0.45,2.4,3.9],[-0.2,0.8,-0.5],[-0.2,0.7,-0.2],58,48)});
// 34 — elle a souri : « T'inquiète. Ça va. »
P(69.5,(p,T)=>{room(T);PT.position.set(800.7,1.7,1.7);linaSit(T,0.02,0.5);const k=sm(69.9,70.7,T);face(lina,T,'triste',{smile:lerp(-0.3,0.9,k),brow:0.5,wet:1,speak:T>70.9&&T<72.4?1:0,lx:0.2});look(lina,0.1,0);const h=HP(lina);CAM(p,[h[0]+1.05,h[1]+0.12,h[2]+1.75],[h[0]+0.9,h[1]+0.08,h[2]+1.45],[h[0],h[1]-0.18,h[2]],[h[0],h[1]-0.14,h[2]],44,40)});
P(72.5,(p,T)=>{room(T);linaSit(T,0.02,0.5);face(lina,T,'triste',{smile:0.5,wet:1,ly:T>73.1?0.6:0});fall(T,73.05,0.45,0.13,0.95,2.2,0.17);CAM(p,[1.0,1.5,3.1],[0.95,1.4,2.9],[0.05,0.55,0.4],[0.1,0.5,0.45],50,48)});
// 36 — il s'assoit
P(73.8,(p,T)=>{room(T);linaSit(T);face(lina,T,'triste',{smile:0.3,wet:1,lx:0.5});look(lina,0.3);const w=sm(73.8,74.4,T),d=sm(74.35,75.0,T);if(d<1){put(tom,G.CHA,lerp(1.9,1.15,w),lerp(0.75,0.45,w),-0.75);idle(tom,T);if(d>0){sitG(tom,0.02);tom.g.position.y*=d;for(const s of[-1,1]){tom.leg[s].rotation.x*=d;tom.knee[s].rotation.x*=d}}else walk(tom,T,0.8,0.3)}else tomSit(T);face(tom,T,'doux',{lx:-0.4});look(tom,-0.3);
 CAM(p,[0.7,1.85,4.6],[0.6,1.6,4.0],[0.45,0.75,0.1],[0.45,0.7,0.2],52,46)});
// 37 — « Lina. Est-ce que ça va ? »
P(75.6,(p,T)=>{room(T);PT.position.set(800.3,1.8,2.0);linaSit(T);face(lina,T,'triste',{wet:1});tomSit(T);aim(tom,-1,-0.4,0.5,2.0,0.25);face(tom,T,'doux',{speak:T>76.9?1:0,smile:0.1,lx:-0.35,wet:0.4});look(tom,-0.15);const h=HP(tom);CAM(p,[h[0]-0.95,h[1]+0.12,h[2]+1.65],[h[0]-0.8,h[1]+0.08,h[2]+1.35],[h[0],h[1]-0.17,h[2]],[h[0],h[1]-0.13,h[2]],44,40)});
// 38 — pour la première fois… (plan large, immobiles)
P(79.1,(p,T)=>{room(T);linaSit(T);face(lina,T,'triste',{smile:0.3,lx:0.5,wet:1});look(lina,0.3);tomSit(T);face(tom,T,'doux',{lx:-0.4});look(tom,-0.3);CAM(p,[0.5,2.3,5.2],[0.5,2.1,4.7],[0.4,0.95,-0.4],[0.4,0.9,-0.3],58,54)});
// 39 — LE SILENCE : le sourire tremble et tombe
const vis=(T,p,a,b)=>{room(T);PT.position.set(800.6,1.6,1.7);linaSit(T,0.02,0.5);const k=sm(81.7,83.6,T);const tr=0.12*Math.sin(T*23)*k*(1-sm(83.4,84.2,T));face(lina,T,'triste',{smile:lerp(0.75,-0.65,k)+tr,wet:1,tear:sm(82.9,85.6,T),lx:0.25,redeye:0.5*k,speak:T>85.0&&T<85.8?1:0});look(lina,0.12,0.06*k);const h=HP(lina);CAM(p,[h[0]+0.75*a,h[1]+0.08,h[2]+1.35*a],[h[0]+0.75*b,h[1]+0.05,h[2]+1.35*b],[h[0],h[1]-0.13,h[2]],[h[0],h[1]-0.1,h[2]],40,38)};
P(82.25,(p,T)=>vis(T,p,1.05,0.88));
P(84.35,(p,T)=>vis(T,p,0.74,0.68));
// 41 — une pierre tombe en poussière
P(86.75,(p,T)=>{room(T,'night',0.99);linaSit(T);face(lina,T,'surpris',{ly:0.6,wet:1,tear:1});tomSit(T);face(tom,T,'surpris',{ly:0.6});const k=sm(87.7,88.7,T);const s=0.3*(1-k);if(s>0.01){const m=FS[39];m.visible=true;m.position.set(800.45,0.22*(1-k*0.6),0.95);m.scale.set(s*(1+k*0.5),Math.max(0.01,s*(1-k*0.6)),s*(1+k*0.5));m.rotation.set(1,2,0.03*Math.sin(T*40)*(T>87.2?1:0))}
 SMALL.visible=k>0.05;SMALL.scale.set(0.42*k+0.01,0.16*k+0.01,0.42*k+0.01);SMALL.position.set(800.45,0.01,0.95);dust(T,87.55,1.5,0.45,0.2,0.95,0.4,0.9);CAM(p,[0.75,1.75,3.0],[0.65,1.55,2.7],[0.42,0.45,0.6],[0.42,0.4,0.65],56,52)});
// 42 — puis une autre, puis toutes
P(89.05,(p,T)=>{const k=sm(89.1,90.4,T);room(T,'night',1-0.22*k);G.sandK(0.2*k);linaSit(T,0.04);face(lina,T,'doux',{wet:1,tear:1,lx:0.3,open:0.3});gest(lina,T,1,0.7);tomSit(T,0.04);face(tom,T,'doux',{lx:-0.3});dust(T,89.1,1.5,-1.4,1.2,-0.6,1.6,0.8);CAM(p,[2.3,2.0,4.6],[1.9,2.0,4.6],[0.1,1.0,-0.5],[0.0,1.0,-0.6],54,54)});
// 43 — on a parlé jusqu'au matin (accéléré)
P(90.25,(p,T)=>{const k=sm(90.25,92.0,T);room(T,k>0.62?'morn':'night',0.78*(1-k));G.sandK(0.2+0.8*k);if(k<=0.62)HEMI.intensity=0.78+k*0.6;const TT=T*2.2;linaSit(TT,0.05+0.13*k);face(lina,TT,k>0.5?'rit':'doux',{speak:0.8,wet:0.7});gest(lina,TT,1,1);look(lina,0.35);tomSit(TT,0.05+0.13*k);face(tom,TT,k>0.5?'rit':'doux');if(k>0.4)gest(tom,TT,-1,1);look(tom,-0.35);dust(T,90.3,1.9,0.2,0.6,-1.4,2.6,1.2);
 CAM(p,[1.9,2.0,4.6],[-0.4,2.1,4.9],[0.0,1.0,-0.6],[0.2,0.9,-0.8],54,56)});
// 44 — maman ouvre la porte
const nap=(T)=>{lay(lina,G.CHA,-0.1,0.42,1.0,-0.17);idle(lina,T*0.7,false,0);lina.shadow.visible=false;lina.arm[1].rotation.z=0.7;face(lina,T,'dort');lay(tom,G.CHA,1.1,0.42,0.95,0.2);idle(tom,T*0.7,false,0);tom.shadow.visible=false;tom.arm[1].rotation.z=0.8;tom.neck.rotation.z=0.25;face(tom,T,'dort',{smile:0.4})};
P(92.1,(p,T)=>{room(T,'morn',0);G.sandK(1);const o=sm(92.5,93.2,T);G.cdoor.rotation.y=-1.45*o;nap(T);put(maman,G.CHA,lerp(4.9,4.15,sm(92.9,93.6,T)),0.95,-PI/2+0.1);idle(maman,T);aim(maman,-1,-0.3,0.4,1.7,0.6);if(T>93.6)aim(maman,1,0.15,1.7,1.0,1.2);face(maman,T,T<94.2?'surpris':'doux',{wet:sm(93.6,94.6,T),ly:0.4});look(maman,0,0.2);
 CAM(p,[-3.3,2.3,2.0],[-3.0,2.1,1.9],[2.2,0.85,0.75],[2.2,0.8,0.75],52,48)});
P(95.0,(p,T)=>{room(T,'morn',0);G.sandK(1);G.cdoor.rotation.y=-1.45;nap(T);PT.position.set(800.6,2.6,1.6);CAM(p,[0.5,2.5,1.0],[0.55,3.2,1.35],[0.5,0.3,-0.05],[0.5,0.3,0.05],58,60)});
// 46 — les plus lourds, c'est pas ceux qui pleurent
P(97.1,(p,T)=>{RUEM(-1,-4);life(T,[0,3,5]);put(gw,G.RUE,-2.6+(T-97.1)*0.35,-4.65,0.75,0.12);idle(gw,T);walk(gw,T,0.5,0.25);aim(gw,1,0.5,0.1,1.2,2.25);face(gw,T,'triste',{wet:1,tear:sm(97.2,99,T)});G.sackVis(gw,false);
 CAM(p,[0.4,1.6,-1.2],[0.3,1.55,-1.6],[-2.1,1.15,-4.7],[-1.7,1.2,-4.7],50,44)});
// 47 — c'est ceux qui font rire tout le monde
P(100.75,(p,T)=>{RUEM(4,-4);life(T,[0,3,5,8]);CAR2.visible=CAR3.visible=false;const x=4.6;put(clown,G.RUE,x-0.2,-5.0,-0.7,0.12);idle(clown,T);lean(clown,0.22);clown.arm[-1].rotation.x=-1.3+0.4*Math.sin(T*10);clown.arm[1].rotation.x=-1.3-0.4*Math.sin(T*10);clown.elb[1].rotation.x=clown.elb[-1].rotation.x=-0.8;face(clown,T,T<102.4?'rit':'triste',T<102.4?{}:{smile:0.6,wet:1});
 for(let i=0;i<3;i++){const q=wrap(T*0.95+i/3,1);const m=JB[i];m.visible=true;m.position.set(x+0.55*Math.cos(q*PI*2),1.55+0.75*Math.abs(Math.sin(q*PI)),-4.55)}
 kids.slice(0,4).forEach((c,i)=>{put(c,G.RUE,x+[-1.5,-0.85,0.95,1.6][i],-3.75+0.35*(i%3===0?1:0),PI+[-0.6,-0.4,0.4,0.6][i],0.02);idle(c,T);face(c,T,'rit');c.chest.rotation.x=0.08*Math.sin(T*12+i);if(i%2)gest(c,T,1,1);G.sackVis(c,false)});
 CAM(p,[x+0.5,2.1,0.0],[x+0.75,2.15,-0.9],[x+0.1,1.25,-5.0],[x+0.35,1.35,-5.1],54,52)});
// 48 — « Et toi ? Ça va ? » : il nous regarde, il attend. Toc.
P(103.35,(p,T)=>{RUEM(-1.5,-3);life(T,[0,3,5]);put(tom,G.RUE,-1.75,-3.05,0.0,0.0);idle(tom,T,false,0.4);const dn=sm(107.0,107.2,T)*(1-sm(107.55,107.8,T));face(tom,T,'doux',{speak:T<105.3?1:0,smile:0.25,lx:0,ly:0.9*dn,fix:1});look(tom,0,0.05+0.3*dn,T>105.2?0.09:0);if(T<105.4)gest(tom,T,1,0.35);
 put(lina,G.RUE,-0.85,-3.3,-0.12,0.0);idle(lina,T);face(lina,T,'doux',{smile:0.6,fix:1});fall(T,107.02,-1.6,0.13,-1.95,2.4,0.17);CAM(sm(103.35,106.9,T),[-1.25,1.35,0.9],[-1.35,1.3,0.35],[-1.3,1.1,-3.1],[-1.35,1.0,-3.05],52,50)});
const FIN=TL.total+3.0;
// ---------- exécution ----------
const SUB=document.createElement('div');SUB.style.cssText='position:absolute;left:0;right:0;top:66%;text-align:center;font:900 '+Math.round(H*0.046)+'px/1.15 "Arial Black",Arial,sans-serif;color:#fff;-webkit-text-stroke:'+Math.max(3,Math.round(H*0.009))+'px #111;paint-order:stroke fill;padding:0 8%';document.body.appendChild(SUB);if(new URLSearchParams(location.search).get('subs')==='0')SUB.style.display='none';
function subAt(T){let h='';for(const c of TL.chunks){if(T>=c.t-0.02&&T<c.e){h=c.h;break}}SUB.innerHTML=h}
function frame(T){for(const c of ALL)c.g.visible=false;RESET();let k=0;for(let i=0;i<SH.length;i++)if(T>=SH[i][0])k=i;
 const t0=SH[k][0],t1=k+1<SH.length?SH[k+1][0]:FIN,p=cl((T-t0)/(t1-t0),0,1);freeze(0);SH[k][1](p,T);
 cam.position.x+=Math.sin(T*1.3)*0.004;cam.position.y+=Math.sin(T*1.9)*0.003;subAt(T)}
window.rendreImage=(T)=>{frame(T);cam.aspect=L/H;cam.updateProjectionMatrix();postRender(S,cam,T);return{T}};
window.pret=true;
