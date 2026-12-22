// LE VU — plans du film (même monde que MONSIEUR PAUSE : rue, maison, classe, boulangerie)
import {THREE,R,S,cam,L,H,PI,cl,lerp,ease,sm,freeze,M,B,mesh,SPH,CYL,box,glow,rbox,tex} from './base.js';
import {perso,face,idle,arms,walk,look,gest,put,EMO} from './avatar.js';
import {G} from './sets.js';
import './details.js';
import './decor2.js';
import './vu_decor.js';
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
const PH_L=new THREE.PointLight(0xbfe4ff,0,1.4,2);S.add(PH_L);// lumière bleue de l'écran sur le visage
function sunAt(x,z,dx=-8,dy=7,dz=6,sz=7){SUN.position.set(x+dx,dy,z+dz);SUN.target.position.set(x,0,z);const c=SUN.shadow.camera;c.left=-sz;c.right=sz;c.top=sz;c.bottom=-sz;c.near=0.5;c.far=40;c.updateProjectionMatrix();FILL.position.set(x+6,4,z+8)}
const SETS={rue:G.RUE,mai:G.MAI,cla:G.CLA,bou:G.BOU};
const MOOD={day:{h:1.2,hc:0xf2e2cc,s:1.6,sc:0xffe0b0,pt:6,sky:0xffffff,fs:0x9fd0f0,lamp:0.6},
 eve:{h:0.85,hc:0xe8c8c8,s:0.7,sc:0xffa870,pt:10,sky:0xff9a70,fs:0xe08a6a,lamp:0.9},
 night:{h:0.78,hc:0x9aa4c8,s:0.2,sc:0x8aa0ff,pt:13,sky:0x18224a,fs:0x16224e,lamp:1.0},
 morn:{h:1.45,hc:0xfff0d8,s:2.6,sc:0xffd8a0,pt:3,sky:0xffffff,fs:0xcfeaff,lamp:0.2}};
let OX=0;function scene(w,mood='day'){for(const k in SETS)SETS[k].visible=k===w;OX=SETS[w].position.x;PH_L.intensity=0;
 if(w==='rue'){S.fog=new THREE.Fog(0xcfe6f6,30,110);HEMI.intensity=1.7;HEMI.color.set(0xd2e8ff);HEMI.groundColor.set(0x9aa070);SUN.intensity=3.3;SUN.color.set(0xfff0d8);PT.intensity=0;
  if(mood==='morn'){SUN.color.set(0xffe2b0);HEMI.color.set(0xe8eeff)}}
 else{const m=MOOD[mood];S.fog=null;HEMI.intensity=m.h;HEMI.color.set(m.hc);HEMI.groundColor.set(0x9a8a70);SUN.intensity=m.s;SUN.color.set(m.sc);PT.intensity=m.pt;
  if(w==='mai'){G.winGlass.material.color.set({day:0x9fc8e8,eve:0xe0a07a,night:0x1e2a52,morn:0xcfeaff}[mood]);G.maiSky.material.color.set(m.sky);G.frontSky.material.color.set(m.fs);G.lampGlow.material.opacity=m.lamp}}}
// ---------- personnages ----------
const tom=perso({own:'tom',h:1.12,top:0x3a6ab0,shirt:'hoodie',pant:0x2f3a4a,shoe:0xf2f2f2,hair:0x6a4228,style:'boy',iris:0x5a8a3a,freckles:1,ph:0.3});
const maman=perso({own:'mam',kid:false,h:0.95,top:0x5a8ab0,shirt:'cardigan',pant:0x3a3a52,hair:0x5a3424,style:'long',lashes:1,lipstick:1,iris:0x4a6a3a,ph:1.3});
const mamie=perso({own:'mamie',kid:false,h:0.86,top:0x8a5aa0,shirt:'cardigan',skirt:0x6a4a7a,pant:0x6a4a7a,hair:0xeeeee8,style:'bun',glasses:1,lashes:1,iris:0x6a7a9a,ph:2.2});
const prof=perso({own:'prof',kid:false,h:1.0,top:0x8a6a4a,pant:0x3a3f4a,hair:0x8a8a8a,style:'short',shirt:'cardigan',glasses:1,ph:2});
const boul=perso({own:'boul',kid:false,h:0.95,top:0xb86a6a,pant:0x3a3a42,hair:0x6a3a2a,style:'bun',shirt:'apron',lashes:1,lipstick:1,iris:0x3a6a9a,ph:0.7});
const client=perso({own:'cli',kid:false,h:1.05,top:0x5a7a6a,pant:0x2f2f36,hair:0x3a2a22,style:'short',shirt:'plaid',ph:1.7});
const bural=perso({own:'bur',kid:false,h:1.05,top:0x8a3a3a,shirt:'tshirt',shortsleeve:1,pant:0x3a3a42,hair:0x3a3030,style:'bald',must:0x2a2222,iris:0x3a2a1a,ph:0.4});
const liv=perso({own:'liv',kid:false,h:1.0,top:0xd94a3a,shirt:'jacket',top2:0xf2f2f2,pant:0x2a2a32,hair:0x2a2020,style:'short',ph:0.8});
const pote1=perso({own:'p1',h:1.1,top:0x3a8a5a,shirt:'hoodie',logo:'10',pant:0x2a2a32,hair:0x2a2020,style:'boy',iris:0x4a3a2a,ph:1.9});
const pote2=perso({own:'p2',h:1.08,top:0xd9a040,shirt:'tshirt',logo:'★',pant:0x3a4a6a,hair:0x6a3a22,style:'long',lashes:1,iris:0x5a8a3a,ph:2.6});
const gw=perso({own:'gw',kid:false,h:0.95,top:0xc85a7a,shirt:'jacket',top2:0xf2e8d8,pant:0x3a3a52,hair:0x3a2a20,style:'long',lashes:1,lipstick:1,iris:0x3a5a7a,ph:0.9});
const gm=perso({own:'gm',kid:false,h:1.02,top:0x6a6a8a,shirt:'plaid',pant:0x3a3a42,hair:0x8a6a4a,style:'short',must:0x7a5a3a,iris:0x4a3a2a,ph:1.4});
const kids=[0x6f8fb0,0xb06f6f,0x7fa07a,0xc09a5a,0x9a7ab0,0x6aa0a0].map((c,i)=>perso({own:'k'+i,h:1.1,top:c,pant:0x3a4252,hair:[0x3a2a20,0xb88a4a,0x6a4228,0x2a2020][i%4],style:i%2?'long':'boy',shirt:['hoodie','plaid','tshirt','jacket'][i%4],ph:i*0.7}));
const crowd=[...Array(10)].map((_,i)=>perso({own:'f'+i,kid:false,h:0.9+(i%3)*0.06,top:[0x8a5a4a,0x4a6a8a,0x7a8a4a,0xb08a5a,0x6a4a7a][i%5],shirt:['jacket','plaid','tshirt','cardigan','hoodie'][i%5],pant:[0x2f2f36,0x3a4a6a,0x4a3a2a][i%3],hair:[0x2a2020,0x6a4228,0xb88a4a,0x8a8a8a,0x3a2a20][i%5],style:['short','long','boy','bun','short'][i%5],must:i%5===0?0x3a2a20:0,lashes:i%5===1||i%5===3,glasses:i===3,ph:i*0.53}));
const ALL=[tom,maman,mamie,prof,boul,client,bural,liv,pote1,pote2,gw,gm,...kids,...crowd];
// oreilles du buraliste (chauve : on voit qu'il en manque une)
bural.ears={};for(const s of[-1,1]){const u=bural.u;const e=mesh(SPH(0.26*u,14,10),M(0xf0c6a4,'bur'),s*0.84*u,bural.headC+0.02*u,0.22*u,bural.neck,0.006);e.scale.set(0.42,1.0,0.7);bural.ears[s]=e}
// casque + pizza du livreur (restent visibles quand lui disparaît)
const HELM=new THREE.Group();liv.neck.add(HELM);{const u=liv.u,y=liv.headC;const hm=M(0xd94a3a,'livk');const sh=mesh(SPH(0.8*u,24,16),hm,0,y+0.12*u,0,HELM,0.01);sh.scale.set(1,1.02,1.08);
 const vz=mesh(new THREE.SphereGeometry(0.81*u,24,10,-0.9,1.8,1.15,0.75),M(0x1a2230,'livk'),0,y+0.12*u,0,HELM,0);vz.scale.set(1,1.02,1.08);
 box(HELM,0.14*u,0.5*u,1.6*u,0xf2f2f2,0,y+0.85*u,0,{th:0,own:'livk'})}
HELM.userData.keep=1;
const PIZ=G.pizza('livk');liv.hand[-1].add(PIZ);PIZ.position.set(0.1*liv.u,-0.6*liv.u,0.9*liv.u);PIZ.userData.keep=1;
const SCOOT=G.scoot();G.RUE.add(SCOOT);
// ---------- transparence ----------
function prep(c){c.g.traverse(o=>{if(o.material&&!o.userData.fm){const cl1=m=>{const n=m.clone();n.userData={op0:m.opacity,tr0:m.transparent,dw0:m.depthWrite};return n};o.material=Array.isArray(o.material)?o.material.map(cl1):cl1(o.material);o.userData.fm=1;o.userData.cs=o.castShadow}})}
function fade(obj,op){obj.traverse(o=>{if(!o.userData.fm)return;let p=o,k=false;while(p&&p!==obj.parent){if(p.userData.keep){k=true;break}p=p.parent}if(k)return;for(const m of(Array.isArray(o.material)?o.material:[o.material])){const u=m.userData;m.opacity=u.op0*op;m.transparent=u.tr0||op<0.999;m.depthWrite=op>0.3?u.dw0:false}o.visible=op>0.004;o.castShadow=!!o.userData.cs&&op>0.45})}
const FADERS=[maman,prof,liv,gw,gm,client,bural];FADERS.forEach(prep);
// ---------- téléphones (écran dessiné) ----------
const SW=360,SHh=760;
function phone(){const g=new THREE.Group();const c=document.createElement('canvas');c.width=SW;c.height=SHh;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 mesh(rbox(0.078,0.158,0.009,0.009),M(0x15151a),0,0,-0.0045,g,0.002);const s=mesh(new THREE.PlaneGeometry(0.071,0.15),new THREE.MeshBasicMaterial({map:t,toneMapped:false}),0,0,0.0012,g,0,false);g.userData={c,g2:c.getContext('2d'),t};S.add(g);return g}
const PH=phone(),PH2=phone();PH.userData.keep=1;PH2.userData.keep=1;
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function heart(g,x,y,s,c='#e8344a'){g.fillStyle=c;g.beginPath();g.moveTo(x,y+s*0.35);g.bezierCurveTo(x-s*0.9,y-s*0.3,x-s*0.4,y-s*0.95,x,y-s*0.35);g.bezierCurveTo(x+s*0.4,y-s*0.95,x+s*0.9,y-s*0.3,x,y+s*0.35);g.fill()}
function wrapT(g,t,mw){const w=t.split(' ');const out=[];let cur='';for(const x of w){const n=cur?cur+' '+x:x;if(g.measureText(n).width>mw&&cur){out.push(cur);cur=x}else cur=n}if(cur)out.push(cur);return out}
function statusBar(g,dark){g.fillStyle=dark?'#fff':'#111';g.font='bold 20px Arial';g.fillText('21:47',22,30);g.fillRect(SW-60,16,30,14);g.fillRect(SW-29,20,3,6)}
// conversation : msgs = [{me,t,at,vu,hearts}], T = temps courant ; scroll en px ; opts {title,sub,typing,badge,minus,fast}
function drawChat(P,T,msgs,o={}){const g=P.userData.g2;g.setTransform(1,0,0,1,0,0);g.fillStyle='#efe7de';g.fillRect(0,0,SW,SHh);
 g.fillStyle='rgba(0,0,0,.03)';for(let i=0;i<40;i++){g.beginPath();g.arc((i*97)%SW,(i*131)%SHh,10,0,7);g.fill()}
 // bulles (du bas vers le haut)
 g.font='24px Arial';let y=SHh-96+(o.scroll||0);const vis=msgs.filter(m=>T>=m.at);
 for(let i=vis.length-1;i>=0;i--){const m=vis[i];const lines=wrapT(g,m.t,205);const bw=Math.max(...lines.map(l=>g.measureText(l).width))+34+(m.hearts?70:0);const bh=lines.length*30+40;
  const pop=cl((T-m.at)/0.18,0,1),sc=0.6+0.4*ease(pop);y-=bh+12;if(y<-bh)break;
  const x=m.me?SW-bw-14:14;g.save();g.translate(x+(m.me?bw:0),y+bh);g.scale(sc,sc);g.translate(-(x+(m.me?bw:0)),-(y+bh));g.globalAlpha=pop;
  g.fillStyle=m.me?'#d6f8c4':'#ffffff';rr(g,x,y,bw,bh,18);g.fill();g.fillStyle='#1b1b1b';lines.forEach((l,k)=>g.fillText(l,x+16,y+32+k*30));
  if(m.hearts)for(let k=0;k<3;k++)heart(g,x+bw-60+k*20,y+26,18);
  g.font='15px Arial';g.fillStyle='#8a8a8a';const st=m.me?(m.vu!==undefined&&T>=m.vu?'Vu':'Envoyé'):'';g.fillText(m.time||'18:42',x+bw-(m.me?96:56),y+bh-9);
  if(m.me){g.fillStyle=st==='Vu'?'#2a8ad9':'#8a8a8a';g.font='bold 15px Arial';g.fillText(st==='Vu'?'✓✓ Vu':'✓ Envoyé',x+bw-58,y+bh-9)}
  else if(o.seen){g.fillStyle='#2a8ad9';g.font='bold 15px Arial';g.fillText('Vu',x+bw+8,y+bh-8)}
  g.font='24px Arial';g.restore()}
 // en-tête
 g.fillStyle='#1f6e62';g.fillRect(0,0,SW,104);statusBar(g,1);g.fillStyle=o.avc||'#e0a070';g.beginPath();g.arc(50,70,24,0,7);g.fill();g.fillStyle='#fff';g.font='bold 22px Arial';g.fillText((o.title||'')[0]||'',43,78);
 g.fillStyle='#fff';g.font='bold 26px Arial';g.fillText(o.title||'',86,68);g.font='16px Arial';g.fillStyle='#cfe8e0';g.fillText(o.sub||'',86,90);
 // barre de saisie
 g.fillStyle='#efe7de';g.fillRect(0,SHh-70,SW,70);g.fillStyle='#fff';rr(g,12,SHh-60,SW-84,48,24);g.fill();g.fillStyle=o.typing?'#1b1b1b':'#9a9a9a';g.font='22px Arial';g.fillText(o.typing||'Message',30,SHh-29);
 if(o.typing&&Math.floor(T*3)%2===0)g.fillRect(30+g.measureText(o.typing).width+2,SHh-48,2,26);g.fillStyle='#1f8a6a';g.beginPath();g.arc(SW-36,SHh-36,24,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(SW-46,SHh-46);g.lineTo(SW-24,SHh-36);g.lineTo(SW-46,SHh-26);g.fill();
 if(o.badge){const r=58;g.fillStyle='rgba(225,40,50,.95)';g.beginPath();g.arc(SW/2,SHh/2-30,r,0,7);g.fill();g.fillStyle='#fff';g.font='900 46px Arial Black';g.textAlign='center';g.fillText(o.badge,SW/2,SHh/2-14);g.font='bold 18px Arial';g.fillText('messages en vu',SW/2,SHh/2+52);g.textAlign='left'}
 if(o.minus){const k=o.minus;g.globalAlpha=cl(k*3,0,1)*(1-cl((k-0.8)*5,0,1));g.fillStyle='#e8344a';g.font='900 64px Arial Black';g.textAlign='center';g.fillText('-1 %',SW/2,330-k*60);g.textAlign='left';g.globalAlpha=1}
 P.userData.t.needsUpdate=true}
// liste des conversations
function drawList(P,T,rows,o={}){const g=P.userData.g2;g.setTransform(1,0,0,1,0,0);g.fillStyle='#ffffff';g.fillRect(0,0,SW,SHh);
 let y=110-(o.scroll||0);for(const r of rows){if(y>-90&&y<SHh){if(r.hi){g.fillStyle=`rgba(255,220,120,${r.hi})`;g.fillRect(0,y,SW,86)}
  g.fillStyle=r.c;g.beginPath();g.arc(46,y+43,30,0,7);g.fill();g.fillStyle='#fff';g.font='bold 26px Arial';g.fillText(r.n[0],37,y+52);
  g.fillStyle='#111';g.font='bold 23px Arial';g.fillText(r.n,90,y+36);g.font='19px Arial';g.fillStyle=r.grey?'#9a9a9a':'#555';g.fillText(r.m,90,y+66);
  g.font='15px Arial';g.fillStyle=r.badge?'#1f8a6a':'#9a9a9a';g.fillText(r.time||'',SW-64,y+32);
  if(r.badge){g.fillStyle='#25b36a';g.beginPath();g.arc(SW-38,y+58,15,0,7);g.fill();g.fillStyle='#fff';g.font='bold 15px Arial';g.textAlign='center';g.fillText(r.badge,SW-38,y+63);g.textAlign='left'}
  if(r.vu){g.fillStyle='#2a8ad9';g.font='bold 16px Arial';g.fillText('Vu',SW-46,y+64)}
  g.fillStyle='#eee';g.fillRect(90,y+85,SW-90,1)}y+=86}
 g.fillStyle='#1f6e62';g.fillRect(0,0,SW,104);statusBar(g,1);g.fillStyle='#fff';g.font='bold 30px Arial';g.fillText('Discussions',20,84);P.userData.t.needsUpdate=true}
// ---------- outils ----------
const V=new THREE.Vector3(),V2=new THREE.Vector3();
function CAM(p,A,Bp,la,lb,fa,fb){const e=ease(cl(p,0,1));cam.position.set(OX+lerp(A[0],Bp[0],e),lerp(A[1],Bp[1],e),lerp(A[2],Bp[2],e));cam.lookAt(OX+lerp(la[0],lb[0],e),lerp(la[1],lb[1],e),lerp(la[2],lb[2],e));cam.fov=lerp(fa,fb??fa,e)}
const CF=(A,la,f)=>CAM(0,A,A,la,la,f,f);
const HP=(c,dy=0)=>{c.g.updateMatrixWorld(true);c.hd.getWorldPosition(V);return[V.x-OX,V.y+dy,V.z]};
const FR=(c,d,dy=0,lat=0)=>{const h=HP(c);const r=c.g.rotation.y;return[h[0]+Math.sin(r)*d+Math.cos(r)*lat,h[1]+dy,h[2]+Math.cos(r)*d-Math.sin(r)*lat]};
function sit(c,seatY){for(const a of[-1,1]){c.leg[a].rotation.x=-PI/2;c.knee[a].rotation.x=PI/2}c.g.position.y=seatY-c.hipY}
const wrap=(v,m)=>((v%m)+m)%m;
// tenir le téléphone devant soi (2 mains), écran tourné vers le visage
function aim(c,a,x,y,z,el=0){const u=c.u;const d=new THREE.Vector3(x*u-a*1.5*u,y*u-1.3*u,z*u).normalize();c.arm[a].quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0),d);c.elb[a].rotation.set(-el,0,0)}
function hold(c,T,P,type=1){const hv=window.HV||[0.28,-0.2,1.6,0.95];for(const a of[-1,1]){aim(c,a,a*hv[0],hv[1],hv[2],hv[3]);c.hand[a].rotation.set(0,0,0)}
 if(type===2){c.elb[1].rotation.x-=0.08*Math.sin(T*22);c.elb[-1].rotation.x-=0.08*Math.sin(T*19+1)}
 const u=c.u,sc=1.25*u/0.263;c.g.updateMatrixWorld(true);V.set(0,-0.34*u,0.12*u);c.hand[-1].localToWorld(V);V2.set(0,-0.34*u,0.12*u);c.hand[1].localToWorld(V2);V.add(V2).multiplyScalar(0.5);
 const fw=new THREE.Vector3(Math.sin(c.g.rotation.y),0,Math.cos(c.g.rotation.y));V.addScaledVector(fw,0.05*sc);V.y-=0.05*sc;c.hd.getWorldPosition(V2);
 P.visible=true;P.scale.setScalar(sc);P.userData.s=sc;P.position.copy(V);P.lookAt(V2);P.rotateX(0.1);
 PH_L.position.copy(V).lerp(V2,0.3);PH_L.intensity=0.45}
// caméra d'insert : par-dessus l'épaule, l'écran remplit l'image
function INS(P,c,T,k=0.36,f=34,lat=0.04){P.updateMatrixWorld(true);const ss=P.userData.s||1;k*=ss;lat*=ss;const n=new THREE.Vector3(0,0,1).applyQuaternion(P.quaternion);const up=new THREE.Vector3(0,1,0).applyQuaternion(P.quaternion);const sd=new THREE.Vector3(1,0,0).applyQuaternion(P.quaternion);
 cam.position.copy(P.position).add(n.multiplyScalar(k)).add(up.clone().multiplyScalar(0.02)).add(sd.multiplyScalar(lat+0.004*Math.sin(T*0.8)));cam.up.copy(up);cam.lookAt(P.position);cam.up.set(0,1,0);cam.fov=f}
// passants (trottoirs) + voitures
const CAR2=G.car(0x3a7ab0);G.RUE.add(CAR2);const CAR3=G.car(0xd9b23a);G.RUE.add(CAR3);
function life(T,skip=[],sp0=1){crowd.forEach((c,i)=>{if(skip.includes(i))return;const ln=[[-5.0,1],[4.6,-1],[5.6,1],[-5.2,-1],[4.6,1]][i%5];const sp=(0.85+0.12*(i%3))*sp0;
  const x=wrap(-14+i*3.1+ln[1]*sp*T+20,40)-20;put(c,G.RUE,x,ln[0],ln[1]>0?PI/2:-PI/2,0.12);idle(c,T);walk(c,T+i*0.37,sp,0.42);face(c,T,['neutre','content','neutre','blase','content'][i%5])});
 CAR2.visible=true;CAR2.position.set(wrap(59.8-4*T+30,60)-30,0,1.7);CAR2.rotation.y=PI;CAR3.visible=true;CAR3.position.set(wrap(10+3.4*T+30,70)-30,0,-1.0)}
// poussière qui s'envole quand quelqu'un disparaît
const SPK=[];for(let i=0;i<26;i++){const s=glow(S,0,0,0,0.12,0xfff4d8,0);SPK.push(s)}
function sparks(T,t0,dur,x,y,z){SPK.forEach((s,i)=>{const t=(T-t0)/dur-(i%9)*0.05;if(t<0||t>1){s.material.opacity=0;return}const a=i*2.4;s.position.set(OX+x+Math.cos(a)*(0.15+t*0.5),y+(i%7)*0.15+t*1.2,z+Math.sin(a)*(0.15+t*0.4));s.scale.setScalar(0.1+0.06*Math.sin(i));s.material.opacity=0.9*Math.sin(t*PI)})}
const VASE=G.DIN.children.find(o=>o.geometry&&o.geometry.type==='CylinderGeometry'&&Math.abs(o.position.y-0.95)<0.01);
function RESET(){G.DIN.children.forEach(o=>{if(o.position.y>0.8&&o.position.y<1.2)o.visible=true});SCOOT.visible=false;CAR2.visible=false;CAR3.visible=false;PH.visible=false;PH2.visible=false;HELM.visible=false;PIZ.visible=false;
 FADERS.forEach(c=>fade(c.g,1));for(const s of[-1,1])fade(bural.ears[s],1);SPK.forEach(s=>s.material.opacity=0);G.steamAt(0,false);
 G.fphotos.forEach(w=>w.material.opacity=0);G.wphotos.forEach(w=>w.material.opacity=0);G.sframeW.material.opacity=0;G.crepe.position.y=0.05;G.crepe.rotation.x=0;
 G.clkH[0].rotation.z=-0.6;G.clkH[1].rotation.z=2.1;G.backFull.visible=false;G.backWin.visible=true;G.backBroken.visible=false;G.ombre.material.opacity=0;G.flaques.forEach(f=>f.visible=false);G.dust.forEach(d=>d.visible=false);
 if(G.examSheets)G.examSheets.forEach(s=>s.visible=false)}
// ---------- contenus des écrans ----------
const MAMAN_MSGS=[{t:"T'as mangé ?",at:36.75,time:'12:04'},{t:'Tu rentres à quelle heure ?',at:37.77,time:'17:31'},{t:'Bisous',at:39.05,hearts:1,time:'22:10'}];
const OLD=[];{const base=["T'as mangé ?",'Tu rentres à quelle heure ?','Bisous','Tu as pris ton manteau ?',"T'as mangé ?",'Fais attention à toi','Bisous','Tu rentres à quelle heure ?',"T'as mangé ?",'Je t\'aime mon grand'];for(let i=0;i<60;i++)OLD.push({t:base[i%base.length],at:0,time:['08:12','12:04','17:31','22:10'][i%4],hearts:base[i%base.length]==='Bisous'?1:0})}
const REPLIES=['Oui. Et toi ?','Je rentre à 18h','Oui j\'ai mangé','Bisous maman','Merci pour la soupe','Je t\'aime','Tu me manques','Oui','Désolé','Je rentre bientôt','Bonne nuit maman','Merci'];
const ROWS0=[{n:'Les potes',m:'Toi : Grave !! J\'arrive',c:'#3a8a5a',time:'21:46'},{n:'Foot U15',m:'Toi : Ok coach',c:'#d9a040',time:'21:45'},{n:'Lucas',m:'Toi : Mdrrr',c:'#6a7ab0',time:'21:45'},{n:'PROMO -50 %',m:'Toi : Merci !',c:'#d94a3a',time:'21:44'},{n:'Groupe 4eB',m:'Toi : Ok',c:'#8a6aa0',time:'21:40'},{n:'Inès',m:'Toi : Trop bien',c:'#c85a7a',time:'21:38'},{n:'Mamie',m:'Toi : Oui mamie',c:'#a07ab0',time:'21:30'},{n:'Maman',m:'Bisous',c:'#5a8ab0',time:'22:10',grey:1,vu:1}];
// ---------- plans ----------
const SH=[];const P=(t,f)=>SH.push([t,f]);
const RUEM=(x,z)=>{scene('rue');sunAt(x,z)};
// 1 — rue : une femme à moitié transparente, les gens passent ; Tom marche les yeux sur son téléphone
P(0,(p,T)=>{RUEM(0,-4);life(T,[0,3]);put(gw,G.RUE,-1.6,-5.2,0.35,0.12);idle(gw,T);fade(gw.g,0.5);hold(gw,T,PH2);face(gw,T,'triste',{ly:0.6});
 put(tom,G.RUE,-5.4+T*1.05,-4.3,PI/2,0.12);idle(tom,T);walk(tom,T,0.9,0.4);face(tom,T,'neutre',{ly:0.5});hold(tom,T,PH,0);drawList(PH,T,ROWS0,{});drawChat(PH2,T,[{t:'Tu viens ce soir ?',me:1,at:0,vu:0,time:'18:40'}],{title:'Lucas',sub:'vu à 18:42'});
 CAM(p,[0.9,1.75,0.2],[0.3,1.7,-0.9],[-1.8,1.3,-5.0],[-1.7,1.35,-5.1],48,44)});
// 2 — plan moyen : on voit la rue à travers elle ; elle pâlit encore
P(2.3,(p,T)=>{RUEM(0,-4);life(T,[0,3]);put(gw,G.RUE,-1.6,-5.2,0.35,0.12);idle(gw,T);fade(gw.g,lerp(0.5,0.3,sm(3.6,4.4,T)));hold(gw,T,PH2);face(gw,T,'triste',{ly:0.6});
 drawChat(PH2,T,[{t:'Tu viens ce soir ?',me:1,at:0,vu:0,time:'18:40'}],{title:'Lucas',sub:'vu à 18:42'});const h=HP(gw);CAM(p,[h[0]+1.2,h[1]-0.2,h[2]+2.3],[h[0]+1.0,h[1]-0.15,h[2]+1.9],[h[0],h[1]-0.45,h[2]],[h[0],h[1]-0.4,h[2]],40,38)});
// 3 — son écran : « Vu », pas de réponse ; -1 %
P(4.68,(p,T)=>{RUEM(0,-4);life(T,[0,3]);put(gw,G.RUE,-1.6,-5.2,0.35,0.12);idle(gw,T);fade(gw.g,0.3);hold(gw,T,PH2);
 drawChat(PH2,T,[{t:'Coucou !',me:1,at:0,vu:0,time:'18:39'},{t:'Tu viens ce soir ?',me:1,at:0,vu:5.2,time:'18:40'}],{title:'Lucas',sub:T>5.2?'vu à 18:42':'en ligne',minus:T>6.0?(T-6.0)/1.0:0});INS(PH2,gw,T,0.3,36,0.03)});
// 4 — boulangerie : un client paie… il lui manque un doigt
P(7.0,(p,T)=>{scene('bou');sunAt(600,-1,-4,6,6,6);PT.position.set(596,3,1);put(boul,G.BOU,-3.6,-1.4,0,0.3);idle(boul,T);face(boul,T,'content',{lx:0.4});arms(boul,-0.3,0.15,-0.9,-0.2,0,0,0.15,0.6);
 put(client,G.BOU,-3.0,0.3,-2.8);idle(client,T);aim(client,-1,-0.4,0.0,1.9,0.3);aim(client,1,0.4,0.0,1.9,0.3);face(client,T,'neutre',{ly:0.3});fade(client.elb[1],1-0.93*sm(8.2,8.6,T));
 [5,6].forEach((k,j)=>{const c=crowd[k];put(c,G.BOU,-5.4+j*0.9,1.6+j*0.7,PI-0.3);idle(c,T);face(c,T,j?'blase':'neutre');PH.visible=false});
 CAM(p,[-5.2,1.75,1.6],[-4.8,1.55,1.1],[-3.4,1.2,-0.3],[-3.25,1.1,-0.2],50,42)});
// 5 — le buraliste : il lui manque une oreille
P(9.2,(p,T)=>{scene('bou');sunAt(603,-1,-4,6,6,6);PT.position.set(603.6,3,1);put(bural,G.BOU,3.7,-1.35,0.5,0.3);idle(bural,T);face(bural,T,'blase',{lx:-0.3});fade(bural.ears[1],0.08);arms(bural,-0.2,0.1,-0.5,-0.2,0,0,0.2,0.9);
 const h=HP(bural);CAM(p,[h[0]+0.75,h[1]+0.05,h[2]+1.55],[h[0]+0.6,h[1],h[2]+1.3],[h[0],h[1]-0.1,h[2]],[h[0],h[1]-0.08,h[2]],40,38)});
// 6 — la classe : le prof a créé le groupe ; personne ne répond (élèves sur leur téléphone)
P(9.94,(p,T)=>{scene('cla');sunAt(400,-1,-4,6,6,6);PT.position.set(400,3,0.5);G.board('RÉPONDEZ !',sm(0,0.25,p));put(prof,G.CLA,1.1,-2.55,-0.25);idle(prof,T);fade(prof.g,0.55);hold(prof,T,PH);face(prof,T,'triste',{ly:0.5});
 drawChat(PH,T,[],{title:'Groupe 4eB'});kids.forEach((k,i)=>{const d=G.desks[i];put(k,G.CLA,d.position.x,d.position.z+0.55,PI);idle(k,T);sit(k,0.49);face(k,T,['blase','neutre','content'][i%3],{ly:0.6});arms(k,-0.9,-0.2,-0.9,-0.2,0,0,0.9,0.9)});
 CAM(p,[-2.9,2.5,4.9],[-2.3,2.35,4.2],[0.5,1.4,-2.6],[0.6,1.45,-2.6],52,48)});
// 7 — on voit le tableau à travers sa tête
P(13.5,(p,T)=>{scene('cla');sunAt(400,-1,-4,6,6,6);PT.position.set(400,3,0.5);G.board('RÉPONDEZ !',1);put(prof,G.CLA,0.35,-2.6,0.1);idle(prof,T);fade(prof.g,lerp(0.5,0.22,sm(14.6,15.6,T)));hold(prof,T,PH);face(prof,T,'triste',{ly:0.4});drawChat(PH,T,[],{title:'Groupe 4eB'});
 kids.forEach((k,i)=>{const d=G.desks[i];put(k,G.CLA,d.position.x,d.position.z+0.55,PI);idle(k,T);sit(k,0.49);face(k,T,'blase',{ly:0.6})});
 const h=HP(prof);CAM(p,[h[0]+0.5,h[1]+0.05,h[2]+3.2],[h[0]+0.25,h[1]+0.02,h[2]+1.7],[h[0]-0.15,h[1]-0.05,h[2]],[h[0]-0.1,h[1],h[2]],44,40)});
// 8 — le livreur : on ne voit plus que son casque et la pizza
const LX=G.LIVX;
P(16.28,(p,T)=>{RUEM(LX,-5);life(T,[1,4]);SCOOT.visible=true;SCOOT.position.set(LX-2.6,0,-3.3);put(liv,G.RUE,LX+0.35,-5.7,0.35,0.12);idle(liv,T);HELM.visible=true;PIZ.visible=true;fade(liv.g,0.0);
 arms(liv,-0.95,0.1,-0.6,-0.3,0,0,1.0,1.3);hold(liv,T,PH,0);arms(liv,-1.0,0.15,-0.7,-0.35,0,0,1.0,1.35);
 drawChat(PH,T,[{t:'Je suis en bas',me:1,at:0,vu:0,time:'20:31'}],{title:'Client n°12'});CAM(p,[LX+4.8,1.9,-0.4],[LX+3.6,1.75,-1.4],[LX+0.2,1.3,-5.6],[LX+0.25,1.35,-5.6],46,42)});
// 9 — plus près : le casque flotte ; son message « je suis en bas » reste en vu
P(19.9,(p,T)=>{RUEM(LX,-5);life(T,[1,4]);SCOOT.visible=true;SCOOT.position.set(LX-2.6,0,-3.3);put(liv,G.RUE,LX+0.35,-5.7,0.35,0.12);idle(liv,T);HELM.visible=true;PIZ.visible=true;fade(liv.g,0.0);
 arms(liv,-1.0,0.15,-0.7,-0.35,0,0,1.0,1.35);hold(liv,T,PH,0);arms(liv,-1.0,0.15,-0.7,-0.35,0,0,1.0,1.35);look(liv,0.1*Math.sin(T*0.8),0.15);
 drawChat(PH,T,[{t:'Bonsoir, livraison',me:1,at:0,vu:0,time:'20:29'},{t:'Je suis en bas',me:1,at:0,vu:0,time:'20:31'},{t:'Je suis en bas',me:1,at:21.1,vu:21.4,time:'20:38'}],{title:'Client n°12',sub:'vu à 20:38'});
 if(T<21.0){const h=HP(liv);CAM(sm(19.9,21.0,T),[h[0]+1.6,h[1]-0.35,h[2]+2.2],[h[0]+1.3,h[1]-0.3,h[2]+1.7],[h[0],h[1]-0.25,h[2]],[h[0],h[1]-0.2,h[2]],44,42)}else INS(PH,liv,T,0.32,36,0.03)});
// 10 — à 100 % : l'homme du banc disparaît ; les gens passent sans le voir
P(22.73,(p,T)=>{RUEM(12,-4);life(T,[2]);put(gm,G.RUE,12,-4.25,0,0.12);idle(gm,T);sit(gm,0.62);gm.g.position.y+=0.0;face(gm,T,'triste',{ly:0.3});arms(gm,-0.4,0.1,-0.4,0.1,0,0,0.7,0.7);
 const o=lerp(0.18,0,sm(23.4,24.2,T));fade(gm.g,o);sparks(T,23.5,1.3,12,0.9,-4.25);
 const w=crowd[2];put(w,G.RUE,lerp(9.0,15.0,cl((T-24.6)/3,0,1)),-4.75,PI/2,0.12);idle(w,T);walk(w,T,1,0.42);face(w,T,'content');
 CAM(p,[15.6,1.9,-0.2],[14.9,1.75,-1.0],[12.0,0.9,-4.4],[12.0,0.95,-4.4],46,42)});
// 11 — même tes photos s'effacent
P(26.2,(p,T)=>{scene('mai');sunAt(204,0,-4,6,6,6);PT.position.set(203,3,0);G.sframeW.material.opacity=sm(26.5,27.4,T);
 CAM(p,[3.8,2.75,-1.6],[3.98,2.7,-1.9],[4.2,2.67,-2.58],[4.2,2.67,-2.58],42,38)});
// 12 — moi, je réponds à tout le monde : Tom et ses potes dans la rue, il tape à toute vitesse
P(27.81,(p,T)=>{RUEM(4,-4);life(T,[0,3,5]);const x=2.6+(T-27.81)*0.9;put(tom,G.RUE,x,-4.45,PI/2,0.12);idle(tom,T);walk(tom,T,0.8,0.32);hold(tom,T,PH,2);face(tom,T,T>29.7?'rit':'content',{ly:0.5});
 put(pote1,G.RUE,x-0.55,-5.05,PI/2,0.12);idle(pote1,T);walk(pote1,T+0.3,0.8,0.36);face(pote1,T,'rit',{lx:0.6});look(pote1,0.5);put(pote2,G.RUE,x+0.45,-5.15,PI/2,0.12);idle(pote2,T);walk(pote2,T+0.6,0.8,0.36);face(pote2,T,'content',{lx:-0.6});look(pote2,-0.6);gest(pote2,T,1,0.7);
 drawList(PH,T,ROWS0,{});CAM(p,[x+3.3,1.55,-1.6],[x+3.1,1.55,-1.8],[x,1.15,-4.7],[x,1.15,-4.7],46,44)});
// 13 — son écran : il répond à tout, en une seconde (la liste défile)
P(30.6,(p,T)=>{RUEM(4,-4);life(T,[0,3,5]);const x=5.1;put(tom,G.RUE,x,-4.45,PI/2,0.12);idle(tom,T);hold(tom,T,PH,2);put(pote1,G.RUE,x-0.55,-5.05,PI/2,0.12);idle(pote1,T);put(pote2,G.RUE,x+0.45,-5.15,PI/2,0.12);idle(pote2,T);
 const rows=ROWS0.map((r,i)=>Object.assign({},r,{hi:T>30.6+i*0.3&&T<30.9+i*0.3&&i<7?0.6:0,time:i<7?"à l'instant":r.time}));drawList(PH,T,rows,{scroll:0});INS(PH,tom,T,0.3,38,0.03)});
// 14 — « Sauf à une personne » : son sourire tombe
P(33.5,(p,T)=>{RUEM(4,-4);life(T,[0,3,5]);const x=5.1;put(tom,G.RUE,x,-4.45,PI/2,0.12);idle(tom,T);hold(tom,T,PH,0);face(tom,T,T>34.3?'blase':'content',{ly:0.55});
 put(pote1,G.RUE,x-0.55,-5.05,PI/2,0.12);idle(pote1,T);face(pote1,T,'rit',{lx:0.6});look(pote1,0.5);put(pote2,G.RUE,x+0.45,-5.15,PI/2,0.12);idle(pote2,T);face(pote2,T,'content',{lx:-0.6});look(pote2,-0.6);
 drawList(PH,T,ROWS0.map((r,i)=>Object.assign({},r,{hi:i===7?sm(34.5,35.0,T)*0.7:0})),{});const h=HP(tom);CAM(p,[h[0]+1.7,h[1]+0.02,h[2]+0.75],[h[0]+1.45,h[1],h[2]+0.62],[h[0],h[1]-0.12,h[2]],[h[0],h[1]-0.1,h[2]],42,38)});
// salon : Tom sur le canapé
const sofaTom=(T,type=0)=>{put(tom,G.MAI,0.35,-1.72,0.0);idle(tom,T);sit(tom,0.56);if(type>=0)hold(tom,T,PH,type)};
// 15 — les messages de maman arrivent
P(35.99,(p,T)=>{scene('mai');sunAt(200,-1,-4,6,6,6);PT.position.set(200.5,2.8,0.5);sofaTom(T,0);drawChat(PH,T,MAMAN_MSGS,{title:'Maman',sub:'en ligne',avc:'#5a8ab0',seen:1});INS(PH,tom,T,0.31,36,0.03)});
// 16 — maman dans la cuisine écrit, souriante (tous les jours)
P(39.4,(p,T)=>{scene('mai');sunAt(203,3,-4,6,6,6);PT.position.set(202.6,2.8,3.0);put(maman,G.MAI,2.5,3.7,-2.3);idle(maman,T);hold(maman,T,PH2,1);face(maman,T,'content',{ly:0.5});fade(maman.g,lerp(1,0.88,sm(40.9,42.3,T)));G.steamAt(T,true);
 drawChat(PH2,T,[],{title:'Mon grand'});CAM(p,[0.2,1.65,1.9],[0.55,1.62,2.35],[2.7,1.3,3.9],[2.75,1.3,3.95],48,44)});
// 17 — alors je laisse en vu ; il pose le téléphone
P(42.85,(p,T)=>{scene('mai');sunAt(200,-1,-4,6,6,6);PT.position.set(200.5,2.8,0.5);const dn=T>44.2;sofaTom(T,dn?-1:0);face(tom,T,'blase',{ly:dn?0.1:0.5,lx:dn?0.4:0});
 if(dn){arms(tom,-0.2,0.1,-0.35,0.1,0,0,0.3,0.4);PH.visible=true;PH.position.set(200.9,0.58,-1.75);PH.rotation.set(-PI/2,0,0.3)}drawChat(PH,T,MAMAN_MSGS.map(m=>Object.assign({},m,{at:0})),{title:'Maman',avc:'#5a8ab0',seen:1});
 CAM(p,[1.4,1.35,2.3],[1.1,1.3,1.8],[0.1,0.95,-1.8],[0.2,0.95,-1.8],50,46)});
// repas : Tom, maman, mamie à table
const D=G.DIN.position;
const dinner=(T,mo,hands=null)=>{put(tom,G.MAI,D.x,D.z-0.8,0);idle(tom,T);sit(tom,0.49);put(maman,G.MAI,D.x-0.8,D.z-0.8,0);idle(maman,T);sit(maman,0.49);put(mamie,G.MAI,D.x+1.55,D.z,-PI/2);idle(mamie,T);sit(mamie,0.49);
 for(const a of[-1,1])aim(maman,a,a*0.55,0.2,2.3,0.35);fade(maman.g,mo);if(hands!==null){fade(maman.arm[-1],hands);fade(maman.arm[1],hands)}
 arms(mamie,-1.0,-0.2,-1.0,-0.2,0,0,0.6,0.6);face(mamie,T,'content',{lx:-0.6});look(mamie,0.25)};
// 18 — j'ai rien remarqué : le repas, Tom sur son téléphone
P(45.51,(p,T)=>{scene('mai','eve');sunAt(203,1.5,-4,6,6,6);PT.position.set(203.6,2.6,1.8);dinner(T,0.62);hold(tom,T,PH,2);face(tom,T,'neutre',{ly:0.6});face(maman,T,'content',{lx:0.6});look(maman,-0.35);drawList(PH,T,ROWS0,{});
 CAM(p,[3.1,2.4,3.95],[3.35,2.3,3.85],[D.x-0.35,0.95,D.z-0.7],[D.x-0.3,0.95,D.z-0.7],56,52)});
// 19 — ses mains, où on voyait la soupe à travers
P(47.33,(p,T)=>{scene('mai','eve');sunAt(203,1.5,-4,6,6,6);PT.position.set(203.6,2.6,1.8);dinner(T,0.6,0.16);hold(tom,T,PH,2);face(maman,T,'content',{lx:0.6,ly:0.3});look(maman,-0.3,0.2);drawList(PH,T,ROWS0,{});
 const bx=D.x-0.8,bz=D.z-0.25;CAM(p,[bx-0.75,1.55,bz+0.95],[bx-0.62,1.47,bz+0.8],[bx,0.9,bz-0.1],[bx,0.9,bz-0.1],42,38)});
// 20 — sa voix, qui venait de plus loin
P(50.6,(p,T)=>{scene('mai','eve');sunAt(201,0,-4,6,6,6);PT.position.set(201.5,2.8,1.5);sofaTom(T,2);face(tom,T,'neutre',{ly:0.6});drawList(PH,T,ROWS0,{});
 put(maman,G.MAI,2.6,3.6,PI-0.5);idle(maman,T);fade(maman.g,0.45);gest(maman,T,1,0.6);face(maman,T,'content',{speak:0.6});
 CAM(p,[-0.6,1.45,-2.55],[-0.45,1.4,-2.45],[1.8,1.0,2.6],[1.9,1.0,2.7],44,42)});
// 21 — le frigo : ses photos devenaient blanches
P(52.83,(p,T)=>{scene('mai','eve');sunAt(204.5,3,-4,6,6,6);PT.position.set(204.6,2.4,2.8);G.fphotos.forEach((w,i)=>w.material.opacity=0.35+0.55*sm(53.0+i*0.25,54.6+i*0.2,T));G.wphotos.forEach(w=>w.material.opacity=0.5);
 CAM(p,[4.1,1.55,2.1],[4.75,1.5,3.0],[5.6,1.35,4.2],[5.6,1.4,4.2],46,40)});
// 22 — un soir, mamie m'a pris le bras
P(55.41,(p,T)=>{scene('mai','night');sunAt(200,-1,-4,6,6,6);PT.position.set(198.6,2.0,-1.6);sofaTom(T,2);face(tom,T,'neutre',{ly:0.6});drawList(PH,T,ROWS0,{});
 PT.position.set(200.6,1.9,0.4);const k=sm(55.9,56.9,T);put(mamie,G.MAI,lerp(-1.9,-0.55,k),lerp(-0.6,-1.05,k),lerp(0.6,1.4,k));idle(mamie,T);if(k<1)walk(mamie,T,0.7,0.3);face(mamie,T,'peur',{lx:0.6});if(T>56.9){arms(mamie,-0.2,0.1,-0.9,0.1,0,0.2,0.2,0.4)}
 G.wphotos.forEach(w=>w.material.opacity=0.75);CAM(p,[2.2,1.8,2.4],[1.9,1.75,2.0],[-0.5,0.95,-1.5],[-0.4,0.95,-1.5],50,48)});
// 23 — « Ta mère… »
P(57.65,(p,T)=>{scene('mai','night');sunAt(200,-1,-4,6,6,6);PT.position.set(198.6,2.0,-1.6);sofaTom(T,-1);arms(tom,-0.6,0.1,-0.5,0.1,0,0,1.0,1.0);face(tom,T,'surpris',{lx:-0.6});look(tom,-0.5);
 put(mamie,G.MAI,-0.55,-1.05,1.4);idle(mamie,T);arms(mamie,-0.2,0.1,-0.9,0.1,0,0.2,0.2,0.4);face(mamie,T,'peur',{speak:T>58.0?1:0,lx:0.3});look(mamie,-0.2,0.1);
 const h=HP(mamie);PT.position.set(OX+h[0]+1.0,h[1]+0.3,h[2]+0.6);CAM(p,[h[0]+1.4,h[1]+0.02,h[2]+0.55],[h[0]+1.2,h[1],h[2]+0.45],[h[0],h[1]-0.05,h[2]],[h[0],h[1]-0.04,h[2]],40,36)});
// 24 — on voit le carrelage à travers elle
P(59.3,(p,T)=>{scene('mai','night');sunAt(203,3,-4,6,6,6);PT.position.set(202.6,2.6,3.2);put(maman,G.MAI,2.85,3.95,PI);idle(maman,T);fade(maman.g,0.22);arms(maman,-0.5,-0.2,-0.5,-0.2,0,0,0.9,0.9);face(maman,T,'neutre',{ly:0.6});
 G.steamAt(T,true);CAM(p,[1.6,2.55,2.4],[1.85,2.4,2.6],[2.85,0.4,3.95],[2.85,0.5,3.95],46,42)});
// 25 — j'ai couru à la cuisine
P(60.81,(p,T)=>{scene('mai','night');sunAt(202,1,-4,6,6,6);PT.position.set(202,2.6,1.5);const k=cl((T-60.9)/1.3,0,1);put(tom,G.MAI,lerp(0.4,2.3,k),lerp(-1.1,3.1,k),Math.atan2(1.9,4.2));idle(tom,T);if(k<1)walk(tom,T,1.6,0.65);face(tom,T,'peur');
 put(mamie,G.MAI,-0.55,-1.05,1.0);idle(mamie,T);face(mamie,T,'peur',{lx:0.5});CAM(p,[-2.6,1.75,3.6],[-2.3,1.7,3.4],[1.0,1.0,0.8],[1.8,1.0,2.2],50,46)});
// 26 — il restait ses chaussons
P(62.33,(p,T)=>{scene('mai','night');sunAt(203,3.5,-4,6,6,6);PT.position.set(203,2.2,3.0);CAM(p,[2.35,0.42,2.75],[2.5,0.38,2.95],[3.0,0.06,3.75],[3.0,0.05,3.75],40,36)});
// 27 — sa tasse, encore chaude
P(63.47,(p,T)=>{scene('mai','night');sunAt(204,4,-4,6,6,6);PT.position.set(203.4,2.0,3.6);G.steamAt(T,true);CAM(p,[3.45,1.25,3.55],[3.6,1.2,3.8],[3.95,1.08,4.42],[3.95,1.1,4.42],40,36)});
// 28 — seul dans la cuisine ; une toute petite voix : « T'as mangé ? »
P(65.23,(p,T)=>{scene('mai','night');sunAt(203,3,-4,6,6,6);PT.position.set(202.4,2.6,2.6);put(tom,G.MAI,2.6,3.35,PI+0.3);idle(tom,T);face(tom,T,T>66.9?'triste':'peur',{lx:T>66.9?0.6:0});look(tom,T>66.9?-0.5:0.3*Math.sin(T*1.5));
 put(maman,G.MAI,3.6,3.95,PI-0.6);idle(maman,T);fade(maman.g,T>66.9?0.04+0.03*Math.sin(T*6):0);G.steamAt(T,true);
 CAM(p,[1.6,1.55,0.9],[1.95,1.5,1.6],[2.7,1.25,3.4],[2.75,1.25,3.45],48,42)});
// 29 — mon téléphone
P(67.95,(p,T)=>{scene('mai','night');sunAt(203,3,-4,6,6,6);PT.position.set(202.4,2.6,2.6);put(tom,G.MAI,2.6,3.35,PI+0.3);idle(tom,T);hold(tom,T,PH,0);face(tom,T,'peur',{ly:0.55});
 drawChat(PH,T,OLD.slice(-6),{title:'Maman',avc:'#5a8ab0',seen:1});const h=HP(tom);CAM(p,[h[0]-0.35,h[1]+0.0,h[2]-1.15],[h[0]-0.3,h[1]-0.02,h[2]-0.95],[h[0],h[1]-0.12,h[2]],[h[0],h[1]-0.1,h[2]],40,36)});
// 30 — trois cent douze messages, tous en vu
P(69.3,(p,T)=>{scene('mai','night');sunAt(203,3,-4,6,6,6);PT.position.set(202.4,2.6,2.6);put(tom,G.MAI,2.6,3.35,PI+0.3);idle(tom,T);hold(tom,T,PH,0);
 const n=Math.min(312,Math.floor(312*ease(cl((T-68.6)/1.2,0,1))));drawChat(PH,T,OLD,{title:'Maman',avc:'#5a8ab0',seen:1,scroll:-((T-69.3)*900)%1800,badge:String(n)});INS(PH,tom,T,0.3,36,0.03)});
// 31 — alors j'ai répondu (silence)
P(72.01,(p,T)=>{scene('mai','night');sunAt(203,3,-4,6,6,6);PT.position.set(202.4,2.6,2.6);put(tom,G.MAI,2.6,3.35,PI+0.3);idle(tom,T);hold(tom,T,PH,T>72.4?2:0);face(tom,T,'triste',{ly:0.55,wet:1,tear:sm(72.5,73.8,T)});
 drawChat(PH,T,OLD.slice(-4),{title:'Maman',avc:'#5a8ab0',seen:1});const h=HP(tom);CAM(p,[h[0]-0.55,h[1]+0.03,h[2]-0.95],[h[0]-0.4,h[1]+0.01,h[2]-0.75],[h[0],h[1]-0.08,h[2]],[h[0],h[1]-0.06,h[2]],38,34)});
// 32 — « Oui. Et toi ? » ; puis « Vu »
P(74.03,(p,T)=>{scene('mai','night');sunAt(203,3,-4,6,6,6);PT.position.set(202.4,2.6,2.6);put(tom,G.MAI,2.6,3.35,PI+0.3);idle(tom,T);hold(tom,T,PH,T<74.5?2:0);
 const txt='Oui. Et toi ?';const ty=T<74.5?txt.slice(0,Math.floor((T-74.03)/0.47*txt.length)):'';drawChat(PH,T,[...OLD.slice(-3),{t:txt,me:1,at:74.5,vu:75.6,time:'23:58'}],{title:'Maman',avc:'#5a8ab0',seen:1,typing:ty,sub:T>75.6?'en ligne':''});INS(PH,tom,T,0.3,36,0.03)});
// 33 — la première fois qu'il lui pose la question : seul, à table
P(76.21,(p,T)=>{scene('mai','night');sunAt(203.6,1.8,-4,6,6,6);PT.position.set(203.6,2.4,1.8);put(tom,G.MAI,D.x,D.z-0.8,0);idle(tom,T);sit(tom,0.49);hold(tom,T,PH,0);face(tom,T,'triste',{ly:0.4,wet:1});G.lampGlow.material.opacity=1;
 CAM(p,[D.x+0.9,2.45,3.95],[D.x+0.7,2.35,3.75],[D.x,0.95,D.z-0.75],[D.x,0.95,D.z-0.8],50,46)});
// table la nuit : maman (invisible) assise en face de Tom
const nightTable=(T,mo)=>{G.DIN.children.forEach(o=>{if(o.position.y>0.8&&o.position.y<1.2)o.visible=false});put(tom,G.MAI,D.x,D.z-0.8,0);idle(tom,T);sit(tom,0.49);put(maman,G.MAI,D.x,D.z+0.8,PI);idle(maman,T);sit(maman,0.49);fade(maman.g,mo);aim(maman,-1,-0.3,0.4,1.6,0.6);aim(maman,1,-0.2,-0.22,2.2,0.1);face(maman,T,'doux',{ly:0.3})};
// 34 — une main est revenue, posée sur la table
P(78.45,(p,T)=>{scene('mai','night');sunAt(203.6,1.8,-4,6,6,6);PT.position.set(203.6,2.4,1.8);nightTable(T,0);fade(maman.hand[1],sm(78.7,79.5,T));hold(tom,T,PH,0);face(tom,T,T>79.2?'surpris':'triste',{ly:0.2,wet:1});
 maman.g.updateMatrixWorld(true);V.set(0,-0.25*maman.u,0);maman.hand[1].localToWorld(V);const hx=[V.x-OX,V.y,V.z];CAM(p,[hx[0]+0.55,hx[1]+0.45,hx[2]-0.6],[hx[0]+0.45,hx[1]+0.38,hx[2]-0.5],hx,hx,46,42)});
// 35 — il répond au deuxième, au troisième… (le bras revient)
P(81.91,(p,T)=>{scene('mai','night');sunAt(203.6,1.8,-4,6,6,6);PT.position.set(203.6,2.4,1.8);nightTable(T,0);fade(maman.arm[1],1);fade(maman.arm[-1],sm(82.6,83.8,T));hold(tom,T,PH,2);face(tom,T,'effort',{ly:0.5,red:0,blush:0.7});
 CAM(p,[D.x+2.4,1.75,D.z-1.5],[D.x+2.2,1.7,D.z-1.3],[D.x+0.1,1.0,D.z-0.2],[D.x+0.1,1.0,D.z-0.2],46,44)});
// 36 — l'écran : ses réponses s'empilent
P(84.0,(p,T)=>{scene('mai','night');sunAt(203.6,1.8,-4,6,6,6);PT.position.set(203.6,2.4,1.8);nightTable(T,0.1);hold(tom,T,PH,2);
 const ms=[...OLD.slice(-2),...REPLIES.map((t,i)=>({t,me:1,at:84.0+i*0.13,vu:84.2+i*0.13,time:['23:59','00:41','01:30','02:12','03:05','03:50'][i%6]}))];drawChat(PH,T,ms,{title:'Maman',avc:'#5a8ab0',sub:'en ligne'});INS(PH,tom,T,0.3,36,0.03)});
// 37 — toute la nuit (l'horloge tourne) ; maman revient peu à peu
P(85.55,(p,T)=>{scene('mai','night');sunAt(203.6,1.8,-4,6,6,6);PT.position.set(203.6,2.4,1.8);nightTable(T,lerp(0.15,0.55,sm(85.6,87.2,T)));hold(tom,T,PH,2);face(tom,T,'neutre',{ly:0.5});
 G.clkH[0].rotation.z=-0.6-(T-85.55)*1.8;G.clkH[1].rotation.z=2.1-(T-85.55)*22;CAM(p,[5.4,2.5,3.9],[5.2,2.45,3.6],[1.6,1.4,-1.2],[1.5,1.45,-1.3],52,50)});
// 38 — le matin, elle était là ; elle faisait des crêpes
P(87.25,(p,T)=>{scene('mai','morn');sunAt(203,3,-6,7,8,7);PT.position.set(202.8,2.6,3.0);put(maman,G.MAI,2.75,3.75,-2.2);idle(maman,T);aim(maman,1,0.6,0.3,1.8,0.5);aim(maman,-1,-0.4,-0.5,0.8,0.3);face(maman,T,'doux',{redeye:0.6,lx:0.3});look(maman,0.35);
 const fl=cl((T-88.9)/0.55,0,1);G.crepe.position.y=0.05+Math.sin(fl*PI)*0.35;G.crepe.rotation.x=fl*PI*2;G.steamAt(T,true);
 put(tom,G.MAI,D.x,D.z-0.8,0);idle(tom,T);sit(tom,0.49);if(T<88.3){tom.chest.rotation.x=0.75;look(tom,0,0.5);arms(tom,-1.3,-0.3,-1.3,-0.3,0,0,1.6,1.6);face(tom,T,'dort')}else{face(tom,T,'surpris',{lx:0.5});look(tom,0.4)}
 CAM(p,[0.3,1.85,1.3],[0.65,1.8,1.75],[2.9,1.15,3.6],[2.95,1.15,3.7],52,48)});
// 39 — les yeux rouges
P(89.6,(p,T)=>{scene('mai','morn');sunAt(203,3,-6,7,8,7);PT.position.set(202.6,2.4,2.6);put(maman,G.MAI,2.8,3.75,PI-0.25);idle(maman,T);face(maman,T,'doux',{wet:1,redeye:1,blush:1.1,smile:0.55});arms(maman,-0.3,0.1,-0.3,0.1,0,0,0.5,0.5);
 const h=HP(maman);CAM(p,[h[0]-0.45,h[1]+0.04,h[2]-1.35],[h[0]-0.35,h[1]+0.02,h[2]-1.1],[h[0],h[1]-0.08,h[2]],[h[0],h[1]-0.06,h[2]],38,34)});
// 40 — son téléphone plein de mes messages
P(91.39,(p,T)=>{scene('mai','morn');sunAt(203,3,-6,7,8,7);PT.position.set(203,2.4,3.6);put(maman,G.MAI,2.8,3.75,PI-0.25);idle(maman,T);hold(maman,T,PH2,0);
 drawChat(PH2,T,REPLIES.map((t,i)=>({t,at:0,time:['23:58','00:41','01:30','02:12','03:05','03:50'][i%6]})),{title:'Mon grand',avc:'#3a6ab0',sub:'en ligne',seen:0,scroll:-sm(91.4,92.9,T)*120});
 INS(PH2,maman,T,0.3,36,0.03)});
// 41 — ils se serrent dans les bras ; mamie sourit ; la caméra recule
P(93.45,(p,T)=>{scene('mai','morn');sunAt(203,3,-6,7,8,7);PT.position.set(202.6,2.6,2.6);put(tom,G.MAI,2.9,3.3,0.15);idle(tom,T);put(maman,G.MAI,2.6,3.72,PI+0.15);idle(maman,T);
 arms(tom,-1.25,-0.55,-1.25,-0.55,0,0,0.9,0.9);arms(maman,-1.1,-0.6,-1.2,-0.6,0,0,1.1,1.1);face(tom,T,'doux');face(maman,T,'doux',{wet:1,redeye:0.7});look(maman,0.1,0.25);look(tom,0.15,-0.15);G.steamAt(T,true);
 put(mamie,G.MAI,0.6,1.6,0.9);idle(mamie,T);face(mamie,T,'content',{lx:0.6});
 CAM(p,[1.7,1.6,2.1],[0.2,2.4,-0.2],[2.55,1.45,3.6],[2.4,1.2,3.0],42,52)});
// 42 — dehors : les gens marchent, téléphone à la main… certains à moitié transparents
P(96.7,(p,T)=>{RUEM(0,-4);life(T,[0,3]);put(gw,G.RUE,-0.8,-5.2,0.25,0.12);idle(gw,T);fade(gw.g,0.4);hold(gw,T,PH2);face(gw,T,'triste',{ly:0.6});drawChat(PH2,T,[{t:'Tu viens ce soir ?',me:1,at:0,vu:0}],{title:'Lucas'});
 put(gm,G.RUE,3.2,-4.6,-0.4,0.12);idle(gm,T);fade(gm.g,0.65);hold(gm,T,PH,0);face(gm,T,'neutre',{ly:0.6});drawChat(PH,T,[],{title:'Papa'});
 CAM(sm(96.7,TL.total+1.4,T),[1.0,1.6,0.4],[3.2,5.6,6.4],[0.2,1.3,-5.0],[0.2,2.2,-6],46,50)});
// ---------- exécution ----------
const PLAN=new URLSearchParams(location.search).get('plan');
if(PLAN==='pose'){SH.length=0;const VAR=[[0.3,0.35,1.7,0.7],[0.45,0.1,1.6,1.0],[0.25,0.5,1.8,0.5],[0.4,0.0,1.4,1.3]];P(0,(p,T)=>{scene('mai','day');sunAt(200,-1);put(tom,G.MAI,0,0,0);idle(tom,T);const k=Math.floor(T);face(tom,T,'neutre',{ly:0.5});
 if(k<4){window.HV=VAR[k];hold(tom,T,PH,0)}else if(k===4){sofaTom(T,0)}else{arms(tom,-1.25,-0.55,-1.25,-0.55,0,0,0.9,0.9)}
 drawChat(PH,T,MAMAN_MSGS.map(m=>Object.assign({},m,{at:0})),{title:'Maman',seen:1});const h=HP(tom);const sd=(T%1)>0.5;CF(sd?[h[0]+2.2,h[1]-0.3,h[2]+0.3]:[h[0]+0.7,h[1]-0.2,h[2]+2.0],[h[0],h[1]-0.4,h[2]],40)})}
const SUB=document.createElement('div');SUB.style.cssText='position:absolute;left:0;right:0;top:66%;text-align:center;font:900 '+Math.round(H*0.046)+'px/1.15 "Arial Black",Arial,sans-serif;color:#fff;-webkit-text-stroke:'+Math.max(3,Math.round(H*0.009))+'px #111;paint-order:stroke fill;padding:0 8%';document.body.appendChild(SUB);if(new URLSearchParams(location.search).get('subs')==='0')SUB.style.display='none';
function subAt(T){let h='';for(const c of TL.chunks){if(T>=c.t-0.02&&T<c.e){h=c.h;break}}SUB.innerHTML=h}
function frame(T){for(const c of ALL)c.g.visible=false;RESET();let k=0;for(let i=0;i<SH.length;i++)if(T>=SH[i][0])k=i;
 const t0=SH[k][0],t1=k+1<SH.length?SH[k+1][0]:TL.total+1.5,p=cl((T-t0)/(t1-t0),0,1);freeze(0);SH[k][1](p,T);
 cam.position.x+=Math.sin(T*1.3)*0.004;cam.position.y+=Math.sin(T*1.9)*0.003;subAt(T)}
window.rendreImage=(T)=>{frame(T);cam.aspect=L/H;cam.updateProjectionMatrix();postRender(S,cam,T);return{T}};
window.DBG={tom,maman,cam,PH};window.pret=true;
