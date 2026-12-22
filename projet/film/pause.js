// MONSIEUR PAUSE — plans (prototype : 0 à 13,4 s)
import {THREE,R,S,cam,L,H,PI,cl,lerp,ease,sm,freeze,M,B,mesh,SPH,CYL,box,glow,rbox} from './base.js';
import {perso,face,idle,arms,walk,look,gest,put,EMO} from './avatar.js';
import {G} from './sets.js';
import './details.js';
import './monstre.js';
import './decor2.js';
import {render as postRender} from './post.js';
const TL=await (await fetch('/projet/film/timeline.json')).json();
{const out=[];for(const c of TL.chunks){const t=c.h.replace(/<[^>]+>/g,'');if(out.length&&/^[\s«»!?.,:;…]*$/.test(t)){out[out.length-1].e=c.e;out[out.length-1].h+=c.h}else out.push(Object.assign({},c))}TL.chunks=out}
// ---------- lumières ----------
const HEMI=new THREE.HemisphereLight(0xd2e8ff,0x9aa070,1.7);S.add(HEMI);
const SUN=new THREE.DirectionalLight(0xffc890,2.4);SUN.castShadow=true;SUN.shadow.mapSize.set(2048,2048);SUN.shadow.bias=-0.0004;S.add(SUN,SUN.target);
const FILL=new THREE.DirectionalLight(0x9fb4ff,0.5);S.add(FILL);
const PT=new THREE.PointLight(0xffc070,0,8,1.6);S.add(PT);
function sunAt(x,z,dx=-8,dy=7,dz=6,sz=7){SUN.position.set(x+dx,dy,z+dz);SUN.target.position.set(x,0,z);const c=SUN.shadow.camera;c.left=-sz;c.right=sz;c.top=sz;c.bottom=-sz;c.near=0.5;c.far=40;c.updateProjectionMatrix();FILL.position.set(x+6,4,z+8)}
const SETS={rue:G.RUE,mai:G.MAI,cla:G.CLA,bou:G.BOU};
let OX=0;function scene(w){for(const k in SETS)SETS[k].visible=k===w;OX=SETS[w].position.x;
 if(w==='rue'){S.fog=new THREE.Fog(0xcfe6f6,30,110);HEMI.intensity=1.7;HEMI.color.set(0xd2e8ff);HEMI.groundColor.set(0x9aa070);SUN.intensity=3.3;SUN.color.set(0xfff0d8);PT.intensity=0}
 else{S.fog=null;HEMI.intensity=1.2;HEMI.color.set(0xf2e2cc);SUN.intensity=1.6;SUN.color.set(0xffe0b0);PT.intensity=6}}
// ---------- personnages ----------
const tom=perso({own:'tom',top:0xe0a030,shirt:'hoodie',logo:'T',pant:0x3a5a8a,shoe:0xf2f2f2,hair:0x6a4228,style:'boy',iris:0x5a8a3a,freckles:1,backpack:0x3a6ab0,ph:0.3});
const crieur=perso({own:'cri',kid:false,h:1.0,top:0x4f7fb0,shirt:'jacket',top2:0xf2f2f2,pant:0x3a3a42,hair:0x4a3a30,style:'short',must:0x4a3a30,iris:0x4a3a2a,watch:1,ph:1.1});
const prof=perso({own:'prof',kid:false,h:1.0,top:0x8a6a4a,pant:0x3a3f4a,hair:0x8a8a8a,style:'short',shirt:'cardigan',glasses:1,ph:2});
const boul=perso({own:'boul',kid:false,h:0.95,top:0xb86a6a,pant:0x3a3a42,hair:0x6a3a2a,style:'bun',shirt:'apron',lashes:1,lipstick:1,iris:0x3a6a9a,ph:0.7});
const kids=[0x6f8fb0,0xb06f6f,0x7fa07a,0xc09a5a,0x9a7ab0,0x6aa0a0].map((c,i)=>perso({own:'k'+i,top:c,pant:0x3a4252,hair:[0x3a2a20,0xb88a4a,0x6a4228,0x2a2020][i%4],style:i%2?'pig':'boy',shirt:['hoodie','plaid','dress','jacket'][i%4],ph:i*0.7}));
const client=perso({own:'cli',kid:false,h:1.05,top:0x5a7a6a,pant:0x2f2f36,hair:0x3a2a22,style:'short',shirt:'plaid',ph:1.7});
const ALL=[tom,crieur,prof,boul,client,...kids];
const pigeons=[];for(let i=0;i<7;i++){const p=G.pigeon();G.RUE.add(p);pigeons.push(p)}
const leaves=[];for(let i=0;i<22;i++){const l=box(G.RUE,0.12,0.01,0.08,[0xc8783a,0xd9a040,0x9a5a2a][i%3],0,0,0,{th:0.003});leaves.push(l)}
// ---------- outils caméra ----------
function CAM(p,A,Bp,la,lb,fa,fb){const e=ease(cl(p,0,1));cam.position.set(OX+lerp(A[0],Bp[0],e),lerp(A[1],Bp[1],e),lerp(A[2],Bp[2],e));cam.lookAt(OX+lerp(la[0],lb[0],e),lerp(la[1],lb[1],e),lerp(la[2],lb[2],e));cam.fov=lerp(fa,fb??fa,e)}
// temps figé de la rue : t0 = instant où ça se fige
const FREEZE_T=2.85;
function fzAmt(T,t0){return sm(t0,t0+0.35,T)}
function pigeonsAt(T,t0,x0){pigeons.forEach((pg,i)=>{const tt=Math.min(T,t0)+i*0.37;const x=x0-3+i*1.1+tt*0.9,y=1.2+i*0.35+Math.sin(tt*2+i)*0.25;pg.position.set(x,y,-1.4+(i%3)*0.9);pg.rotation.set(0,-0.3+i*0.2,Math.sin(tt*3)*0.1);const fl=T<t0?Math.sin(T*28+i)*0.9:0.7;pg.userData.wings.forEach((w,k)=>w.rotation.x=(k?1:-1)*fl);pg.visible=true})}
function leavesAt(T,t0,x0){leaves.forEach((l,i)=>{const tt=Math.min(T,t0)+i*0.5;l.position.set(x0-4+(i*0.43)%8+tt*0.6,0.4+((i*0.77+tt*0.45)%3.2),-2+(i%5)*0.8);l.rotation.set(tt*2+i,tt+i,tt*1.3);l.visible=true})}
// ---------- plans (début, fonction) ----------
const SH=[];const P=(t,f)=>SH.push([t,f]);
// 1 — le crieur dit « attends » à Tom
P(0,(p,T)=>{scene('rue');sunAt(-2,-3);freeze(0);put(crieur,G.RUE,-1.2,-4.3,0.5,0.12);idle(crieur,T);face(crieur,T,T>1.6?'crie':'neutre',{speak:T>1.5&&T<2.5?1:0});arms(crieur,-0.3,0.2,T>1.4?-1.35:-0.2,T>1.4?-0.55:-0.1,0,T>1.4?0.5:0);
 put(tom,G.RUE,1.4,-2.2,-2.2);idle(tom,T);walk(tom,T,0.8,0.4);pigeonsAt(T,FREEZE_T,0);leavesAt(T,FREEZE_T,0);life(T,FREEZE_T);
 CAM(p,[3.6,1.75,1.4],[3.0,1.7,0.6],[-0.8,1.25,-4.0],[-1.0,1.3,-4.1],46,42)});
// 2 — tout se fige (rue large), Tom reste en couleur
P(1.9,(p,T)=>{scene('rue');sunAt(0,-2);freeze(fzAmt(T,FREEZE_T),['tom']);const fr=T>FREEZE_T;put(crieur,G.RUE,-1.2,-4.3,0.5,0.12);idle(crieur,T,fr);face(crieur,Math.min(T,FREEZE_T),'crie',fr?{open:0.75,noblink:1,fix:1}:{speak:T<2.5?1:0});arms(crieur,-0.3,0.2,-1.35,-0.55,0,0.5);
 put(tom,G.RUE,1.4,-2.2,-2.2+(fr?sm(FREEZE_T+0.3,FREEZE_T+0.9,T)*1.6:0));idle(tom,T);if(!fr)walk(tom,T,0.8,0.4);face(tom,T,fr?'surpris':'neutre',{lx:fr?-0.5:0});look(tom,fr?0.3*sm(FREEZE_T+0.3,FREEZE_T+0.9,T):0);
 pigeonsAt(T,FREEZE_T,0);leavesAt(T,FREEZE_T,0);life(T,FREEZE_T);CAM(p,[5.6,2.6,5.4],[5.4,2.6,5.1],[0,1.2,-3],[0,1.2,-3],46,46)});
// 3 — pour de vrai : Tom pousse un pigeon figé du doigt
P(3.0,(p,T)=>{scene('rue');sunAt(0,-2);freeze(1,['tom']);pigeonsAt(T,FREEZE_T,0);leavesAt(T,FREEZE_T,0);const pg=pigeons[0];
 put(tom,G.RUE,pg.position.x+0.85,pg.position.z+0.1,-1.05);idle(tom,T);const e=sm(0.15,0.55,p);arms(tom,-0.1,0.1,-1.5-e*0.1,-0.25);face(tom,T,e>0.6?'malin':'surpris',{lx:0.6,ly:0.2});look(tom,0.25,0.15);
 tom.g.position.y=0;life(T,FREEZE_T);CAM(p,[pg.position.x+2.6,1.5,pg.position.z+4.4],[pg.position.x+2.3,1.45,pg.position.z+3.9],[pg.position.x+0.5,0.9,pg.position.z],[pg.position.x+0.5,0.95,pg.position.z],44,42)});
// 4 — panneau ATTENDS barré
P(4.86,(p,T)=>{scene('rue');sunAt(-3,-4);freeze(0);pigeons.forEach(x=>x.visible=false);leaves.forEach(x=>x.visible=false);
 life(T);CAM(p,[0.6,1.7,1.6],[-0.4,1.85,0.4],[-3.4,1.9,-4.6],[-3.3,2.1,-4.3],48,44)});
// 5 — le prof : PATIENCE
P(6.9,(p,T)=>{scene('cla');sunAt(400,-1,-4,6,6,6);PT.position.set(400,3,0);freeze(0);G.board('PATIENCE',sm(0.0,0.45,p));
 put(prof,G.CLA,1.1,-2.5,-0.35);idle(prof,T);face(prof,T,'content',{speak:T>8.0&&T<8.7?1:0});arms(prof,-0.2,0.15,-1.2+Math.sin(T*3)*0.1,-0.9,0,-0.6);look(prof,-0.35);
 kids.forEach((k,i)=>{const d=G.desks[i];put(k,G.CLA,d.position.x,d.position.z+0.55,PI);idle(k,T);face(k,T,'neutre',{lx:0,ly:-0.3});});
 CAM(p,[-2.8,2.5,4.9],[-2.4,2.4,4.3],[0.4,1.4,-2.6],[0.5,1.5,-2.6],52,50)});
// 6 — le feu affiche PASSEZ
P(9.1,(p,T)=>{scene('rue');sunAt(2,-4);freeze(0);G.feuGlow.material.opacity=0.45+0.15*Math.sin(T*6);const f=G.FEU.position;
 life(T);[0,1,2,3].forEach(i=>{const c=crowd[i];const z=-3.6+((T-9.1)*1.6+i*1.5)%7.4;put(c,G.RUE,3.3+i*0.95,z,0,0);idle(c,T);walk(c,T+i*0.3,1.3,0.5);face(c,T,'content')});
 CAM(p,[12.5,2.3,3.0],[12.0,2.3,2.8],[3.6,1.4,-2.0],[3.5,1.5,-2.2],44,42)});
// 7 — la boulangère tend la baguette à toute vitesse
P(10.9,(p,T)=>{scene('bou');sunAt(600,-1,-4,6,6,6);PT.position.set(596,3,1);freeze(0);put(boul,G.BOU,-3.6,-1.4,0,0.3);idle(boul,T);
 const e=sm(0.25,0.38,p);arms(boul,-0.3,0.15,-1.6*e-0.1,-0.2);face(boul,T,e>0.5?'content':'neutre',{curve:1.1,mw:80,lx:0.4});
 put(client,G.BOU,-4.7,0.35,PI-0.5);idle(client,T);face(client,T,'surpris',{lx:-0.2});
 [5,6].forEach((k,j)=>{const c=crowd[k];put(c,G.BOU,-4.0+j*0.9,1.5+j*0.8,PI-0.2);idle(c,T);face(c,T,j?'blase':'neutre')});
 CAM(p,[-0.6,1.8,3.9],[-0.9,1.8,3.6],[-3.9,1.3,-0.4],[-3.9,1.3,-0.5],56,52)});
// ===== plans 8 à 51 (inséré dans pause.js) =====
const papa=perso({own:'papa',kid:false,top:0x4f7a4a,shirt:'jacket',top2:0xf2e8d8,pant:0x3a3f4a,hair:0x4a3226,style:'short',iris:0x5a4a2a,watch:1,ph:0.5});
const maman=perso({own:'mam',kid:false,h:0.95,top:0x5a8ab0,shirt:'cardigan',pant:0x3a3a52,hair:0x5a3424,style:'long',lashes:1,lipstick:1,iris:0x4a6a3a,ph:1.3});
const mamie=perso({own:'mamie',kid:false,h:0.86,top:0x8a5aa0,shirt:'cardigan',skirt:0x6a4a7a,pant:0x6a4a7a,hair:0xeeeee8,style:'bun',glasses:1,lashes:1,iris:0x6a7a9a,ph:2.2});
const lea=perso({own:'lea',h:0.8,top:0xf28ab0,shirt:'dress',skirt:0xf28ab0,pant:0xf6c8d8,shoe:0xe05a80,hair:0x7a4a2a,style:'pig',lashes:1,iris:0x5a8a3a,freckles:1,ph:0.9});
const bural=perso({own:'bur',kid:false,h:1.05,top:0x8a3a3a,shirt:'tshirt',shortsleeve:1,pant:0x3a3a42,hair:0x3a3030,style:'bald',must:0x2a2222,iris:0x3a2a1a,ph:0.4});
const frere=perso({own:'fre',kid:false,h:0.8,top:0x3a6a9a,shirt:'hoodie',logo:'23',pant:0x2a2a32,hair:0x4a3226,style:'boy',iris:0x4a3a2a,ph:1.9});
const soeur=perso({own:'soe',kid:false,h:0.78,top:0xd9a040,shirt:'tshirt',logo:'♥',pant:0x3a4a6a,hair:0x6a3a22,style:'long',lashes:1,iris:0x5a8a3a,ph:2.6});
const crowd=[...Array(10)].map((_,i)=>perso({own:'f'+i,kid:false,h:0.9+(i%3)*0.06,top:[0x8a5a4a,0x4a6a8a,0x7a8a4a,0xb08a5a,0x6a4a7a][i%5],shirt:['jacket','plaid','tshirt','cardigan','hoodie'][i%5],pant:[0x2f2f36,0x3a4a6a,0x4a3a2a][i%3],hair:[0x2a2020,0x6a4228,0xb88a4a,0x8a8a8a,0x3a2a20][i%5],style:['short','long','boy','bun','short'][i%5],must:i%5===0?0x3a2a20:0,lashes:i%5===1||i%5===3,glasses:i===3,ph:i*0.53}));
ALL.push(papa,maman,mamie,lea,bural,frere,soeur,...crowd);
const casque=new THREE.Group();papa.neck.add(casque);{const u=papa.u,y=papa.headC;const cm=M(0xf2c040,'papa');mesh(rbox(1.66*u,0.72*u,1.66*u,0.32*u),cm,0,y+0.72*u,-0.02*u,casque,0.01);
 for(const x of[-0.45,0,0.45])box(casque,0.16*u,0.06*u,1.2*u,0x2a2e36,x*u,y+1.09*u,0,{th:0,own:'papa'});box(casque,1.5*u,0.08*u,0.45*u,0x2a2e36,0,y+0.4*u,0.85*u,{th:0.004,own:'papa'}).rotation.x=0.25;
 for(const s of[-1,1])box(casque,0.06*u,0.75*u,0.08*u,0x2a2e36,s*0.7*u,y+0.05*u,0.2*u,{th:0,own:'papa'})}
const MON=G.monstre('mon'),MINI=G.monstre('mon');const MH=G.mhand('mon');S.add(MH);
const ECU=G.ecureuil();G.RUE.add(ECU.g);const CARP=G.carOpen(0x3a6a9a,'papa');G.RUE.add(CARP);const TROT=G.trott();G.RUE.add(TROT);
const CARE=G.car(0x8a5a4a);G.RUE.add(CARE);const DOU=G.doudou();lea.hand[-1].add(DOU);DOU.position.set(0,-0.2*lea.u,0.1*lea.u);DOU.scale.setScalar(lea.u/0.19);
const FEUT=G.feutre();tom.hand[1].add(FEUT);FEUT.position.set(0,-0.35*tom.u,0.2*tom.u);FEUT.rotation.x=1.2;
const SUC=G.sucette();tom.hand[1].add(SUC);SUC.position.set(0,-0.3*tom.u,0.25*tom.u);SUC.rotation.x=-0.3;
const TRC=G.tricot();mamie.corps.add(TRC);TRC.position.set(0,0.45*mamie.u,1.3*mamie.u);
const PROPS=[MON.g,MINI.g,MH,ECU.g,CARP,TROT,CARE,casque,DOU,FEUT,SUC,TRC];
const V=new THREE.Vector3(),V2=new THREE.Vector3();
const HP=(c,dy=0)=>{c.g.updateMatrixWorld(true);c.hd.getWorldPosition(V);return[V.x-OX,V.y+dy,V.z]};
const HW=(c,a)=>{c.g.updateMatrixWorld(true);c.hand[a].getWorldPosition(V);return[V.x-OX,V.y,V.z]};
const CF=(A,la,f)=>CAM(0,A,A,la,la,f,f);
const FR=(c,d,dy=0,lat=0)=>{const h=HP(c);const r=c.g.rotation.y;return[h[0]+Math.sin(r)*d+Math.cos(r)*lat,h[1]+dy,h[2]+Math.cos(r)*d-Math.sin(r)*lat]};
const CS=1.45,MX=24;CARP.scale.setScalar(CS);
const inCar=(T,fz)=>{const cx=carX(T);CARP.visible=true;CARP.position.set(cx,0,-1.0);put(papa,G.RUE,cx-0.15*CS,-1.0-0.4*CS,PI/2);idle(papa,T,fz);sit(papa,0.67*CS);return cx};
function aim(c,a,x,y,z){const u=c.u;const d=new THREE.Vector3(x*u-a*1.5*u,y*u-1.3*u,z*u).normalize();c.arm[a].quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0),d);c.elb[a].rotation.x=0}
function sit(c,seatY){for(const a of[-1,1]){c.leg[a].rotation.x=-PI/2;c.knee[a].rotation.x=PI/2}c.g.position.y=seatY-c.hipY}
function shake(T,t0,amp,dur=0.6){if(T<t0)return;const k=Math.max(0,1-(T-t0)/dur)*amp;cam.position.x+=Math.sin(T*90)*k;cam.position.y+=Math.sin(T*77+1)*k}
function monAt(m,x,y,z,s=1,ry=0){m.g.visible=true;m.g.position.set(OX+x,y,z);m.g.scale.setScalar(s);m.g.rotation.set(0,ry,0)}
function monLive(m,T,open=0.2,eyes=1){m.body.scale.set(1+0.012*Math.sin(T*2),1+0.018*Math.sin(T*2),1);m.pend.rotation.z=0.32*Math.sin(T*2.4);m.hammer.rotation.z=0.25*Math.sin(T*31)*(Math.sin(T*1.3)>0.7?1:0);m.jaw.rotation.x=open+0.05*Math.sin(T*5);m.eyes.forEach((e,i)=>{e.scale.setScalar(eyes);e.children[1].position.x=0.12*Math.sin(T*0.9+i)});
 m.gears.forEach((g,i)=>{if(!g.userData.q0)g.userData.q0=g.quaternion.clone();g.quaternion.copy(g.userData.q0).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),T*(i%2?1.2:-0.9)))});m.head.rotation.z=0.04*Math.sin(T*0.9);
 for(const s of[-1,1])m.arms[s].rotation.set(Math.sin(T*1.3+s)*0.08,0,s*(0.25+0.05*Math.sin(T)))}
function steamAt(m,T,t0,on){m.steam.forEach((sp,i)=>{if(!on||T<t0){sp.material.opacity=0;return}const t=(T-t0+i*0.05)%1.2;sp.position.set(Math.sin(i*2.1)*t*2.5,12.4+t*4,1.5+Math.cos(i*1.7)*t*2);sp.scale.setScalar(1+t*4);sp.material.opacity=0.6*(1-t/1.2)})}
const CAR2=G.car(0x3a7ab0);G.RUE.add(CAR2);PROPS.push(CAR2);const CAR3=G.car(0xd9b23a);G.RUE.add(CAR3);PROPS.push(CAR3);
const wrap=(v,m)=>((v%m)+m)%m;
// passants : ils marchent sur les trottoirs ; quand le temps s'arrête ils restent figés en plein pas
function life(T,fz=1e9,skip=[]){const tt=Math.min(T,fz),fr=T>fz;crowd.forEach((c,i)=>{if(skip.includes(i))return;const ln=[[-5.0,1],[4.6,-1],[5.6,1],[-5.0,-1],[4.6,1]][i%5];const sp=0.85+0.12*(i%3);
  const x=wrap(-14+i*3.1+ln[1]*sp*tt+20,40)-20;put(c,G.RUE,x,ln[0],ln[1]>0?PI/2:-PI/2,0.12);idle(c,T,fr);walk(c,tt+i*0.37,sp,0.42);face(c,fr?1:T,['neutre','content','neutre','blase','content'][i%5],fr?{noblink:1,fix:1}:{})});
 CAR2.visible=true;CAR2.position.set(wrap(59.8-4*tt+30,60)-30,0,1.7);CAR2.rotation.y=PI;CAR3.visible=true;CAR3.position.set(wrap(10+3.4*tt+30,70)-30,0,-1.0);
 if(Math.abs(CAR3.position.x-carX(T))<6&&T>13&&T<22)CAR3.visible=false}
function carX(T){return T<17.2?-12+3.2*(T-13.4):-12+3.2*3.8}
const ECX=4.1,ECZ=-1.2;
const LEA=[-5.2,2.76,-2.5],TOMP=[-4.45,2.76,-2.45],LRY=1.0,TRY=-PI/2;
function RESET(){PROPS.forEach(o=>o.visible=false);G.backFull.visible=false;G.backWin.visible=true;G.backBroken.visible=false;G.frames.forEach(o=>o.visible=true);G.stairPieces.forEach(o=>o.visible=true);G.SOFA.visible=true;G.SOFA.position.set(0,0,-1.9);G.SOFA.rotation.set(0,0,0);
 G.sky.material.color.set(0xffffff);G.maiSky.material.color.set(0xffffff);G.towerSector.material.opacity=0;G.examSheets.forEach(s=>s.visible=false);G.ombre.material.opacity=0;G.flaques.forEach(f=>f.visible=false);G.dust.forEach(d=>d.visible=false);G.debrisAt(0,1e9);
 pigeons.forEach(x=>x.visible=false);leaves.forEach(x=>x.visible=false);G.towerHands.forEach(h=>h.rotation.set(0,0,0));
 for(const c of ALL)c.face.material.opacity=1}
// 8 — papa au volant crie « attends » (vu à travers le pare-brise)
P(13.4,(p,T)=>{scene('rue');sunAt(carX(T),-1.6);freeze(0);const cx=inCar(T,false);const y=T>14.1&&T<15;arms(papa,-1.25,0.05,y?-2.3:-1.25,y?-0.3:0.05,0,0,0.5,y?0.2:0.5);face(papa,T,y?'crie':'neutre',{speak:y?1:0});look(papa,y?-0.15:0,y?-0.1:0);
 life(T);const h=HP(papa);CF([cx+7.2,2.0,3.0],[h[0]+0.6,h[1]-0.5,h[2]],40);cam.position.y+=Math.sin(T*31)*0.004;G.dustAt(T,cx,-1.0,false)});
// 9 — l'écureuil au milieu de la route, la voiture arrive
P(14.9,(p,T)=>{scene('rue');sunAt(1,-1.4);freeze(0);const cx=inCar(T,false);face(papa,T,'crie',{speak:T<15.0?1:0});
 ECU.g.visible=true;ECU.g.position.set(ECX,0,ECZ);ECU.g.rotation.set(0,-PI/2,0);ECU.hd.rotation.set(-0.25,0.2*Math.sin(T*3),0);ECU.tail.rotation.x=0.1*Math.sin(T*4);
 life(T);CF([ECX+2.2,0.75,ECZ+2.6],[ECX-1.0,0.35,ECZ],44)});
// 10 — tout se fige ; feuilles en l'air ; l'écureuil reste en couleur
const FZ2=17.2;
P(16.78,(p,T)=>{scene('rue');sunAt(1,-1.4);freeze(fzAmt(T,FZ2),['ecu']);const cx=inCar(T,T>FZ2);face(papa,Math.min(T,FZ2),'crie',{open:0.8,noblink:1,fix:1});arms(papa,-1.25,0.05,-2.3,-0.3,0,0,0.5,0.2);
 ECU.g.visible=true;ECU.g.position.set(ECX,0,ECZ);ECU.g.rotation.set(0,-PI/2,0);ECU.hd.rotation.set(-0.25,0,0);leavesAt(T,FZ2,1);G.dustAt(T,1,-1,T>FZ2,FZ2);
 life(T,FZ2);CF([7.4,3.2,6.0],[2.8,0.6,-1.2],46)});
// 11 — sauf l'écureuil : il cligne, regarde autour
P(17.94,(p,T)=>{scene('rue');sunAt(1,-1.4);freeze(1,['ecu']);const cx=inCar(T,true);face(papa,FZ2,'crie',{open:0.8,noblink:1,fix:1});
 ECU.g.visible=true;ECU.g.position.set(ECX,0,ECZ);ECU.g.rotation.set(0,-PI/2,0);const bl=(T>18.25&&T<18.36)||(T>18.75&&T<18.85);ECU.eyes.forEach(e=>e.scale.y=bl?0.12:1);ECU.hd.rotation.set(-0.1,T<18.5?0:0.7*Math.sin((T-18.5)*4),0.15*Math.sin(T*2));leavesAt(T,FZ2,1);
 life(T,FZ2);CF([ECX+1.6,0.6,ECZ+1.4],[ECX,0.35,ECZ],36)});
// 12 — il traverse tranquille, une noisette à la main
P(19.04,(p,T)=>{scene('rue');sunAt(1,-1.4);freeze(1,['ecu']);const cx=inCar(T,true);face(papa,FZ2,'crie',{open:0.8,noblink:1,fix:1});
 const z=ECZ+(T-19.04)*0.95;ECU.g.visible=true;ECU.g.position.set(ECX-0.75,Math.abs(Math.sin(T*7))*0.04,z);ECU.g.rotation.set(0,0,0);ECU.nut.position.set(0,0.27+0.015*Math.sin(T*20),0.12);ECU.hd.rotation.set(0.25+0.08*Math.sin(T*20),0,0);ECU.tail.rotation.x=0.15*Math.sin(T*7);leavesAt(T,FZ2,1);
 life(T,FZ2);CF([ECX+3.0,1.0,z+2.6],[ECX-0.75,0.4,z],42)});
// 13 — mon père ne conduit plus (trottinette + casque)
P(21.66,(p,T)=>{scene('rue');const x=-6+(T-21.66)*1.1;sunAt(x,-3.0);freeze(0);TROT.visible=true;TROT.position.set(x,0,-3.0);TROT.rotation.set(0,0,0);casque.visible=true;
 put(papa,G.RUE,x-0.1,-3.0,PI/2,0.12);idle(papa,T);const k=Math.sin(T*5);papa.leg[1].rotation.x=0;papa.leg[-1].rotation.x=-0.4*k;papa.knee[-1].rotation.x=0.3*Math.max(0,k);arms(papa,-1.15,0.1,-1.15,0.1,0,0,0.3,0.3);face(papa,T,'colere',{lx:0.4});
 life(T,1e9,[0,3,5,8]);const h=HP(papa);CF([x+3.0,1.4,-0.4],[h[0]-0.2,h[1]-0.6,h[2]],44)});
// 14 — les figés sont lourds comme du béton : Tom pousse, rien ne bouge
P(22.86,(p,T)=>{scene('rue');sunAt(0,-0.5);freeze(1,['tom']);put(client,G.RUE,0.3,-0.5,PI/2);idle(client,T,true);walk(client,1.3,1,0.4);face(client,1.3,'neutre',{noblink:1,fix:1});
 put(tom,G.RUE,-0.42+Math.sin(T*40)*0.006,-0.5,PI/2);idle(tom,T);tom.corps.rotation.x=0.4;tom.leg[-1].rotation.x=0.7;tom.leg[1].rotation.x=-0.2;tom.knee[1].rotation.x=0.4;arms(tom,-1.35,0.05,-1.35,0.05,0,0,0.2,0.2);face(tom,T,'effort');look(tom,0,-0.25);
 leavesAt(T,22,0);life(T,22,[]);CF([2.4,1.5,3.4],[-0.1,0.9,-0.5],44)});
// 15 — seul celui à qui on dit « attends » reste libre : foule grise, Tom en couleur
P(25.5,(p,T)=>{scene('rue');sunAt(0,0,-8,9,6,9);freeze(1,['tom']);crowd.forEach((c,i)=>{const a=i*2.4;put(c,G.RUE,Math.cos(a)*(1.3+i%3*0.9),Math.sin(a)*(1.1+i%3*0.8)-0.3,a*1.7);idle(c,T,true);walk(c,i*0.31,1,0.45);face(c,1,'neutre',{noblink:1,fix:1})});
 put(tom,G.RUE,0.15,-0.2,0.5+0.3*Math.sin(T*0.5));idle(tom,T);face(tom,T,'surpris',{lx:0.5*Math.sin(T*1.1)});look(tom,0.4*Math.sin(T*0.9),-0.1);leavesAt(T,24,0);
 const h=HP(tom);CAM(p,[0.5,9,7.5],[1.2,1.7,3.4],[0,0.4,-0.5],[h[0],h[1]-0.35,h[2]],44,40)});
// 16 — moi, je suis le petit dernier (repas de famille, Tom au bout)
P(28.7,(p,T)=>{scene('mai');sunAt(203.6,1.8,-4,6,6,6);PT.position.set(203.6,3.2,2.6);freeze(0);const D=G.DIN.position;const ch=G.dinCh;
 const seat=(c,i,emo)=>{const q=ch[i];put(c,G.MAI,D.x+q.position.x,D.z+q.position.z,q.rotation.y);idle(c,T);sit(c,0.49);const st=T>29.3;arms(c,st?-1.3:-0.8,0.1,st&&i<3?-1.75:-0.8,st&&i<3?-0.2:0.1,0,0,0.9,st&&i<3?0.15:0.9);face(c,T,emo,{lx:st?0.5:0})};
 seat(papa,0,'neutre');seat(frere,1,'blase');seat(maman,2,'neutre');seat(mamie,3,'content');seat(soeur,5,'neutre');
 const q=ch[6];put(tom,G.MAI,D.x+q.position.x,D.z+q.position.z,q.rotation.y);idle(tom,T);sit(tom,0.49);arms(tom,-0.6,0.1,T>29.5?-2.6:-0.7,T>29.5?-0.2:0.1,0,0,0.6,0.1);face(tom,T,T>30?'blase':'content');
 CF([6.0,2.8,5.8],[3.2,0.9,1.5],46)});
// 17 — on me le dit cinquante fois par jour (traits à la craie)
P(30.56,(p,T)=>{scene('mai');sunAt(195,1,-4,6,6,6);PT.position.set(196,2.6,2.4);freeze(0);const n=Math.min(50,40+Math.floor((T-30.56)/1.6*10));G.tally(n);
 put(tom,G.MAI,-5.35,1.02,0.35);idle(tom,T);sit(tom,0.88);const mk=(T*6.25)%1;arms(tom,-0.5-0.15*Math.sin(mk*PI),1.25,-0.3,0.1,0,0,0.4,0.6);face(tom,T,'blase',{lx:-0.6});look(tom,-0.35,0.1);
 CF([-4.95,2.2,2.05],[-5.8,1.35,0.9],56)});
// 18 — alors je me balade (rue figée, mains dans les poches)
P(32.28,(p,T)=>{scene('rue');const x=-5+(T-32.28)*0.9;sunAt(x,-1.5);freeze(1,['tom']);put(crieur,G.RUE,-1.2,-4.3,0.5,0.12);idle(crieur,T,true);face(crieur,FREEZE_T,'crie',{open:0.75,noblink:1,fix:1});arms(crieur,-0.3,0.2,-1.35,-0.55,0,0.5);
 life(T,20);pigeonsAt(T,FREEZE_T,-3);
 put(tom,G.RUE,x,-1.5,PI/2);idle(tom,T);walk(tom,T,0.75,0.35);arms(tom,0.22,0.1,0.22,0.1,0,0,0.5,0.5);face(tom,T,'content',{round:0.8,open:0.22,mw:50,lx:0.3});look(tom,0.15*Math.sin(T*0.8),-0.05);
 const h=HP(tom);CF([x+4.2,1.7,2.6],[h[0]-0.4,h[1]-0.6,h[2]-0.6],46);G.dustAt(T,x,-1.5,true,32)});
// 19 — des moustaches à toute la classe (panoramique le long du rang)
P(33.46,(p,T)=>{scene('cla');sunAt(400,-1,-4,6,6,6);PT.position.set(400,3,0.5);freeze(1,['tom']);G.board('PATIENCE',1);
 kids.forEach((k,i)=>{const d=G.desks[4+i];put(k,G.CLA,d.position.x,d.position.z+0.55,PI);idle(k,T,true);sit(k,0.38);arms(k,-0.9,0.1,-0.9,0.1,0,0,0.6,0.6);face(k,1,['neutre','blase','content','surpris','neutre','content'][i],{felt:i<3||T>34.7?1:0,noblink:1,fix:1})});
 const d=G.desks[7];put(tom,G.CLA,d.position.x+0.55,d.position.z+0.25,-PI/2-0.5);idle(tom,T);arms(tom,-0.3,0.1,-1.45,-0.25,0,0.3,0.2,0.4+0.15*Math.sin(T*12));FEUT.visible=true;face(tom,T,'malin',{lx:-0.4});look(tom,0.1,0.25);
 CAM(p,[1.9,1.7,-1.7],[1.7,1.65,-1.5],[-0.2,0.9,1.4],[0.0,0.9,1.4],54,50)});
// 20 — le buraliste le doigt dans le nez
P(35.94,(p,T)=>{scene('bou');sunAt(603,-1,-4,6,6,6);PT.position.set(603.6,3,1);freeze(1,['tom']);put(bural,G.BOU,3.7,-1.35,0,0.3);idle(bural,T,true);arms(bural,-0.25,0.12,0,0);aim(bural,1,0,2.1,0.78);face(bural,1,'blase',{ly:-0.7,noblink:1,fix:1});
 put(tom,G.BOU,2.45,0.35,0.45);idle(tom,T);arms(tom,-0.1,0.1,-0.9,0.2,0,0,0.3,1.3);face(tom,T,'malin',{lx:-0.3});look(tom,-0.3);
 const h=HP(bural);CAM(p,[1.9,1.8,2.6],[2.4,1.85,1.6],[3.6,1.4,-1.2],[h[0],h[1]-0.3,h[2]],46,40)});
// 21 — je lui devais bien ça (clin d'œil, sucette)
P(38.52,(p,T)=>{scene('bou');sunAt(603,-1,-4,6,6,6);PT.position.set(602,2.6,1.5);freeze(1,['tom']);put(bural,G.BOU,3.7,-1.35,0,0.3);idle(bural,T,true);arms(bural,-0.25,0.12,0,0);aim(bural,1,0,2.1,0.78);face(bural,1,'blase',{ly:-0.7,noblink:1,fix:1});
 put(tom,G.BOU,2.45,0.35,0.3);idle(tom,T);SUC.visible=true;arms(tom,-0.1,0.1,0,0);aim(tom,1,0.5,1.7,1.3);face(tom,T,'malin',{wink:T>38.75&&T<39.3?1:0,lx:0});
 const h=HP(tom);CF([h[0]+0.15,h[1]-0.02,h[2]+1.25],[h[0],h[1]-0.08,h[2]],32)});
// 22 — ça dure toujours deux minutes (horloge figée)
P(39.62,(p,T)=>{scene('mai');sunAt(199,-2,-4,6,6,6);PT.position.set(199,3,-1.5);freeze(1,[]);G.clkH[0].rotation.z=-0.6;G.clkH[1].rotation.z=2.1+0.03*Math.sin(T*60)*(T%0.7<0.2?1:0);
 CAM(p,[0.6,2.2,1.8],[0.1,2.5,0.6],[-1.0,2.6,-2.9],[-1.0,3.0,-2.9],50,40)});
// 23 — parce que quelqu'un finit par attendre (maman sur le pas de la porte, la couleur revient)
P(41.2,(p,T)=>{scene('mai');sunAt(204,0.6,-4,6,6,6);PT.position.set(204,3,1.5);put(maman,G.MAI,5.35,0.6,-PI/2);idle(maman,T,T<42.4);arms(maman,-0.95,-0.55,-0.95,-0.55,0,0,1.7,1.7);if(T>42.4)maman.leg[1].rotation.x=-0.15*Math.max(0,Math.sin(T*8));face(maman,T<42.4?41.5:T,T<42.4?'blase':'doux',T<42.4?{noblink:1,fix:1}:{});
 const h=HP(maman);V2.set(h[0]+OX,h[1],h[2]);freeze(1,[],V2,T<42.4?-10:(T-42.4)*7);CF([2.4,1.6,1.9],[h[0],h[1]-0.4,h[2]],44)});
// 24 — ma grand-mère dit : le temps repart quand on attend pour de vrai
P(43.36,(p,T)=>{scene('mai');sunAt(197,-1.6,-4,6,6,6);PT.position.set(196.6,1.7,-1.2);freeze(0);const A=G.ARM.position;put(mamie,G.MAI,A.x,A.z,0.55);idle(mamie,T);sit(mamie,0.53);TRC.visible=true;
 const up=T>44.5;arms(mamie,-0.95,0.15,up?-2.5:-0.95+0.1*Math.sin(T*9),up?-0.1:0.15,0,0,0.8,up?0.6:0.8+0.1*Math.sin(T*9));face(mamie,T,up?'doux':'content',{speak:T>44.5&&T<46.8?1:0,lx:up?0.3:0,ly:up?0:0.4});
 const h=HP(mamie);CAM(p,[-0.2,1.5,1.7],[-0.9,1.35,0.8],[h[0],h[1]-0.35,h[2]],[h[0],h[1]-0.2,h[2]],44,38)});
// 25 — je croyais que c'était une phrase de grand-mère (Tom lève les yeux au ciel)
P(47.14,(p,T)=>{scene('mai');sunAt(200,-1.9,-4,6,6,6);PT.position.set(201,2.4,0);freeze(0);put(tom,G.MAI,0.35,-1.75,0);idle(tom,T);sit(tom,0.55);arms(tom,-0.4,0.25,-0.4,0.25,0,0,0.6,0.6);const r=sm(47.4,47.9,T);face(tom,T,'blase',{ly:-0.95*r,lx:0.2,noblink:1});look(tom,0,-0.18*r,0.1*r);
 const h=HP(tom);CF([1.0,1.25,1.7],[h[0],h[1]-0.3,h[2]],38)});
// 26 — mais si le temps reste figé dix minutes (tour de l'horloge)
P(49.1,(p,T)=>{scene('rue');sunAt(42,0,-8,12,6,10);G.towerSector.material.userData.own='tw';freeze(1,['tw']);const k=sm(49.2,51.2,T);G.towerSector.material.opacity=0.85*k;G.towerHands[1].rotation.x=-k*PI/3;G.towerHands[0].rotation.x=-0.5;
 G.sky.material.color.lerpColors(new THREE.Color(0xffffff),new THREE.Color(0x8a7a92),k);CAM(p,[30,1.3,2.2],[33,4.5,1.6],[41.9,17.5,0],[41.9,19,0],34,28)});
// 27 — il arrive (ombre géante, flaques qui tremblent, secousse)
P(51.44,(p,T)=>{scene('rue');sunAt(0,-1);freeze(1,[]);G.sky.material.color.set(0x8a7a92);pigeonsAt(T,FREEZE_T,0);G.flaques.forEach((f,i)=>{f.visible=true;const a=T>51.5?Math.max(0,1-(T-51.5)*1.2):0;f.scale.set(1.6*(1+0.08*a*Math.sin(T*70+i)),1+0.08*a*Math.sin(T*63+i),1)});
 life(T,20);G.ombre.material.opacity=0.8*sm(51.44,52.0,T);G.ombre.position.set(lerp(18,2,sm(51.44,52.3,T)),0.02,0);CF([-6.5,2.6,5.0],[4,0.4,-1.2],52);shake(T,51.5,0.08,0.7)});
// 28 — Monsieur Pause (tête derrière les toits, yeux-cadrans)
P(52.34,(p,T)=>{scene('rue');sunAt(0,-6,-8,12,4,12);freeze(1,['mon']);G.sky.material.color.set(0x8a7a92);monAt(MON,MX,-1.0,0,1.3,-PI/2);monLive(MON,T,0.15,T<52.6?0.25:1);MON.head.rotation.set(0.12,0.1*Math.sin(T),0);
 life(T,20);CF([-2,1.2,2.4],[MX-2,9.5,0],50);shake(T,52.6,0.04,0.6)});
// 29 — grand comme un immeuble (plan large, Tom minuscule)
P(53.62,(p,T)=>{scene('rue');sunAt(0,-6,-8,12,4,14);freeze(1,['mon','tom']);G.sky.material.color.set(0x8a7a92);monAt(MON,MX,0,0,1.35,-PI/2);monLive(MON,T,0.25,1);put(tom,G.RUE,13,0.3,PI/2);idle(tom,T);face(tom,T,'peur');look(tom,0,-0.5);arms(tom,-0.2,0.25,-0.2,0.25);
 life(T,20);CF([-1,1.6,3.0],[MX-4,8.5,0],56)});
// 30 — fait d'horloges cassées (gros plan matière)
P(55.02,(p,T)=>{scene('rue');sunAt(4,-12,-6,14,10,10);freeze(1,['mon']);G.sky.material.color.set(0x8a7a92);monAt(MON,MX,0,0,1.35,-PI/2);monLive(MON,T,0.25,1);
 CAM(p,[MX-22,4,-7],[MX-22,6.5,5],[MX,8,-1],[MX,10,1],48,48)});
// 31 — il mange tout ce qui est figé (il croque une voiture)
P(56.44,(p,T)=>{scene('rue');sunAt(4,-6,-8,12,6,12);freeze(1,['mon']);G.sky.material.color.set(0x8a7a92);monAt(MON,MX,0,0,1.3,-PI/2);MON.g.updateMatrixWorld(true);const ch=T>57.2;monLive(MON,T,ch?0.15+0.35*Math.abs(Math.sin(T*9)):0.55,1);
 const mouth=new THREE.Vector3(0,11.6,1.7).applyMatrix4(MON.g.matrixWorld);const k=sm(56.44,57.2,T);const c0=new THREE.Vector3(OX+17,0,-2.2);
 if(!ch){CARE.visible=true;CARE.position.lerpVectors(c0,mouth,ease(k));CARE.position.x-=OX;CARE.rotation.set(0.6*k,0.4*k,0.3*k);MH.visible=true;MH.scale.setScalar(1.3);MH.position.set(CARE.position.x+OX-0.6,CARE.position.y+0.9,CARE.position.z-0.8);MH.rotation.set(0.9,0.5,0)}
 life(T,20);G.debrisAt(T,57.2,mouth.x,mouth.y,mouth.z,30,3);CF([4,1.6,4.8],[MX-4,8.5,0],56);shake(T,57.2,0.06,0.5)});
// 32 — samedi, ma petite sœur Léa (en haut de l'escalier, doudou)
P(58.1,(p,T)=>{scene('mai');sunAt(196,-1.5,-4,6,6,6);PT.position.set(197,3.4,0.5);freeze(0);put(lea,G.MAI,LEA[0],LEA[2],LRY,LEA[1]);idle(lea,T);DOU.visible=true;arms(lea,-0.5,0.15,-0.2,0.15,0,0,1.1,0.2);face(lea,T,'content',{lx:0.4});look(lea,0.1,0.2);
 put(tom,G.MAI,5.0,0.6,PI/2);idle(tom,T);walk(tom,T,0.6,0.3);face(tom,T,'neutre');
 const h=HP(lea);CF([-1.6,2.4,2.6],[-4.8,3.0,-2.2],46)});
// 33 — en haut des escaliers, a crié « attends-moi ! »
P(60.04,(p,T)=>{scene('mai');sunAt(196,-1.5,-4,6,6,6);PT.position.set(197,3.4,0.5);freeze(0);put(lea,G.MAI,LEA[0],LEA[2],LRY,LEA[1]);idle(lea,T);DOU.visible=true;const cr=T>60.9;arms(lea,-0.5,0.15,cr?-1.5:-0.2,cr?-0.1:0.15,0,0,1.1,0.1);
 face(lea,T,cr?'crie':'surpris',{speak:T>60.9&&T<62.3?1.1:0});look(lea,0.15,0.15);put(tom,G.MAI,5.2,0.6,PI/2);idle(tom,T);face(tom,T,'neutre');look(tom,T>61.4?-0.9:0);
 const h=HP(lea);if(T<60.95)CF([LEA[0]-0.55,LEA[1]+1.1,LEA[2]-0.45],[3,1.2,0.6],40);else CF([h[0]+1.35,h[1]-0.05,h[2]+0.45],[h[0],h[1]-0.08,h[2]],32)});
// 34 — tout s'est arrêté (la maison devient grise, Léa figée)
const FZ3=63.2;
P(63.02,(p,T)=>{scene('mai');sunAt(198,-1,-4,6,6,6);PT.position.set(199,3,1);freeze(fzAmt(T,FZ3),['tom']);put(lea,G.MAI,LEA[0],LEA[2],LRY,LEA[1]);idle(lea,T,T>FZ3);DOU.visible=true;arms(lea,-0.5,0.15,-1.5,-0.1,0,0,1.1,0.1);face(lea,Math.min(T,62),'crie',{open:0.85,noblink:1,fix:1});
 put(tom,G.MAI,5.2,0.6,PI/2-1.4*sm(63.4,63.9,T));idle(tom,T);face(tom,T,T>63.4?'surpris':'neutre');CF([4.9,1.75,2.6],[-3.6,2.2,-1.4],46)});
// 35 — et j'ai entendu :
P(64.16,(p,T)=>{scene('mai');sunAt(205,0.6,-4,6,6,6);PT.position.set(204,2.6,2);freeze(1,['tom']);put(tom,G.MAI,5.2,0.6,PI/2-1.4);idle(tom,T);const r=sm(64.5,65.1,T);face(tom,T,'peur',{lx:-0.6*r});look(tom,-0.6*r,0.05);
 CF(FR(tom,2.0,0.05,0.4),HP(tom,-0.35),38)});
// 36 — tic. Tac. Tic. Tac. (4 coupes sèches)
P(65.38,(p,T)=>{scene('mai');sunAt(199,-2,-4,6,6,6);PT.position.set(199,3,-1.5);freeze(1,['tom','mon']);G.clkH[0].rotation.z=-0.6;G.clkH[1].rotation.z=2.1-0.1;CF([-1.0,3.18,-1.75],[-1.0,3.2,-2.92],34)});
P(66.12,(p,T)=>{scene('mai');sunAt(205,0.6,-4,6,6,6);PT.position.set(204,2.6,2);freeze(1,['tom']);put(tom,G.MAI,5.2,0.6,PI/2-1.4);idle(tom,T);face(tom,T,'peur',{lx:0.6*Math.sin((T-66.12)*6),iris:0.7,noblink:1});CF(FR(tom,0.75,0.06),HP(tom,0.06),28)});
P(66.94,(p,T)=>{scene('mai');sunAt(202,-3,-4,6,6,6);PT.position.set(201,3,-1);freeze(1,['tom']);G.maiSky.material.color.set(0x8a7a92);monAt(MON,-3+(T-66.94)*9,-10.2,-6.5,1,0);monLive(MON,T,0.1,0.15);CF([2.2,1.85,-0.4],[2.2,1.9,-2.95],38)});
P(67.86,(p,T)=>{scene('mai');sunAt(202,-3,-4,6,6,6);PT.position.set(201,3,-1);freeze(1,['tom','mon']);G.maiSky.material.color.set(0x8a7a92);monAt(MON,2.2+0.95,1.9-12.4-0.55,-5.4,1,0);monLive(MON,T,0.1,1);MON.eyes[0].children[1].position.x=0.12;CF([2.2,1.85,-0.9],[2.15,1.95,-2.95],34)});
// 37 — dix minutes. J'ai couru. (traversée du salon puis montée de l'escalier)
function tomRun(T){const a=sm(68.73,69.95,T),b=sm(69.95,70.75,T);let x,y=0,z,ry;if(T<69.95){x=lerp(5.2,-4.9,a);z=lerp(0.6,2.35,a);ry=Math.atan2(-10.1,1.75)}else{x=-5.35;z=lerp(2.35,-1.25,b);y=b*2.76;ry=PI}
 if(T>=70.75){x=TOMP[0];y=TOMP[1];z=TOMP[2];ry=-2.4}return[x,y,z,ry]}
P(68.73,(p,T)=>{scene('mai');sunAt(200,0,-6,6,6,8);PT.position.set(200,3,1);freeze(1,['tom','mon']);G.maiSky.material.color.set(0x8a7a92);put(lea,G.MAI,LEA[0],LEA[2],LRY,LEA[1]);idle(lea,T,true);DOU.visible=true;arms(lea,-0.5,0.15,-1.5,-0.1,0,0,1.1,0.1);face(lea,62,'crie',{open:0.85,noblink:1,fix:1});
 const q=tomRun(T);put(tom,G.MAI,q[0],q[2],q[3],q[1]);idle(tom,T);walk(tom,T,1.9,0.85);face(tom,T,'peur');const h=HP(tom);CF([h[0]+3.6,h[1]+1.2,h[2]+4.0],[h[0],h[1]-0.6,h[2]],50)});
// 38 — il a mangé le canapé (la main-aiguille arrache le canapé par le mur)
P(70.77,(p,T)=>{scene('mai');sunAt(200,-2,-6,6,8,8);PT.position.set(200,3,0.5);freeze(1,['tom','mon']);G.maiSky.material.color.set(0x8a7a92);G.backWin.visible=false;G.backBroken.visible=true;G.frames.forEach(o=>o.visible=false);
 put(lea,G.MAI,LEA[0],LEA[2],LRY,LEA[1]);idle(lea,T,true);DOU.visible=true;arms(lea,-0.5,0.15,-1.5,-0.1,0,0,1.1,0.1);face(lea,62,'crie',{open:0.85,noblink:1,fix:1});put(tom,G.MAI,TOMP[0],TOMP[2],TRY,TOMP[1]);idle(tom,T);face(tom,T,'peur');look(tom,0.5,0.2);
 monAt(MON,0.5,-10.0,-5.2,1,0);monLive(MON,T,0.6,1);G.debrisAt(T,70.8,0,1.6,-3.0,24,2.5);
 const g=sm(70.8,71.25,T),b=sm(71.41,72.0,T);MH.visible=true;MH.scale.setScalar(1);MH.position.set(OX+lerp(0.5,0,g),lerp(2.0,1.3,g)+b*1.0,lerp(-7,-1.9,g)+b*(-6));MH.rotation.set(1.2,0,0);MH.userData.f.forEach((f,i)=>f.rotation.x=T>71.3?0.9:0.1);
 if(T>71.3){G.SOFA.position.set(0,0.2+b*1.0,-1.9-b*6);G.SOFA.rotation.set(0.3*b,0.4*b,0)}CF([3.8,2.5,4.6],[-0.6,1.6,-3.0],54);shake(T,71.41,0.05,0.5)});
// 39 — puis l'escalier (le bas des marches croqué, Léa et Tom coincés en haut)
P(72.11,(p,T)=>{scene('mai');sunAt(196,0,-6,6,8,8);PT.position.set(198,3,1.5);freeze(1,['tom','mon']);G.maiSky.material.color.set(0x8a7a92);G.backWin.visible=false;G.backBroken.visible=true;G.frames.forEach(o=>o.visible=false);G.SOFA.visible=false;
 put(lea,G.MAI,LEA[0],LEA[2],LRY,LEA[1]);idle(lea,T,true);DOU.visible=true;arms(lea,-0.5,0.15,-1.5,-0.1,0,0,1.1,0.1);face(lea,62,'crie',{open:0.85,noblink:1,fix:1});put(tom,G.MAI,TOMP[0],TOMP[2],-0.6,TOMP[1]);idle(tom,T);face(tom,T,'peur',{ly:0.6});look(tom,0,0.4);
 const gone=T>72.3;G.stairPieces.forEach((s,i)=>{if(i<6&&gone)s.visible=false});const sw=sm(72.0,72.5,T);MH.visible=T<72.7;MH.scale.setScalar(1);MH.position.set(OX-1+lerp(0,-4.2,sw),0.9,lerp(-3.5,1.6,sw));MH.rotation.set(1.4,-0.8,0);
 monAt(MON,-1,-10.0,-5.2,1,0.3);monLive(MON,T,0.5,1);G.debrisAt(T,72.3,-5.4,0.6,1.3,30,2.2);CF([2.8,2.4,4.8],[-4.4,1.8,-0.4],52);shake(T,72.3,0.05,0.5)});
// 40 — Léa, bras tendu (figée), poussée lente
const HOUSE=(T,broken=true)=>{scene('mai');G.maiSky.material.color.set(0x8a7a92);if(broken){G.backWin.visible=false;G.backBroken.visible=true;G.frames.forEach(o=>o.visible=false);G.SOFA.visible=false;G.stairPieces.forEach((s,i)=>{if(i<6)s.visible=false})}};
const leaFrozen=(T)=>{put(lea,G.MAI,LEA[0],LEA[2],LRY,LEA[1]);idle(lea,T,true);DOU.visible=true;arms(lea,-0.5,0.15,-1.5,-0.1,0,0,1.1,0.1);face(lea,62,'crie',{open:0.85,noblink:1,fix:1})};
P(73.27,(p,T)=>{HOUSE(T);sunAt(196,-2,-6,6,8,8);PT.position.set(197,3.6,0);freeze(1,['tom','mon']);leaFrozen(T);put(tom,G.MAI,TOMP[0],TOMP[2],TRY,TOMP[1]);idle(tom,T);face(tom,T,'peur');
 monAt(MON,-3.0,-9.95,-4.7,1,0.15);monLive(MON,T,0.35,1);const h=HP(lea);CAM(p,[-3.95,3.75,-0.1],[-4.2,3.65,-0.6],[h[0],h[1]-0.45,h[2]],[h[0],h[1]-0.3,h[2]],48,42)});
// 41 — pesait comme du béton, je ne pouvais pas la porter
P(74.81,(p,T)=>{HOUSE(T);sunAt(196,-2,-6,6,8,8);PT.position.set(197,3.6,0);freeze(1,['tom','mon']);leaFrozen(T);put(tom,G.MAI,LEA[0]+0.85,LEA[2]+0.05,TRY,LEA[1]);idle(tom,T);tom.corps.rotation.x=-0.3;tom.leg[1].rotation.x=-0.5;tom.leg[-1].rotation.x=0.25;
 arms(tom,-1.35,-0.1,-1.35,-0.1,0,0,0.1,0.1);tom.g.position.x+=Math.sin(T*35)*0.006;face(tom,T,T<76.1?'effort':'triste');monAt(MON,-3.0,-9.95,-4.7,1,0.15);monLive(MON,T,0.25+0.25*sm(74.8,77.3,T),1);
 CF([-3.9,3.75,0.1],[-4.8,3.2,-2.2],56)});
// 42 — alors j'ai pris sa main (gros plan des mains)
P(78.19,(p,T)=>{HOUSE(T);sunAt(196,-2,-6,6,8,8);PT.position.set(196,3.6,-1);freeze(1,['tom','mon']);leaFrozen(T);const k=sm(78.3,79.4,T);put(tom,G.MAI,LEA[0]+0.75,LEA[2]+0.05,TRY,LEA[1]);idle(tom,T);arms(tom,-0.3,0.1,-0.3-1.05*k,0.1-0.3*k,0,0,0.2,0.2);face(tom,T,'triste');
 monAt(MON,-3.0,-9.95,-4.7,1,0.15);monLive(MON,T,0.5,1);const a=HW(lea,1),b=HW(tom,1),m=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];CF([m[0]-0.1,m[1]+0.4,m[2]+2.6],[m[0],m[1]+0.2,m[2]],44)});
// 43 — et j'ai dit : « Je t'attends. » (visage de Tom, yeux mouillés, silence)
P(79.77,(p,T)=>{HOUSE(T);sunAt(196,-2,-6,6,8,8);PT.position.set(196,3.6,-1);freeze(1,['tom','mon']);leaFrozen(T);put(tom,G.MAI,LEA[0]+0.75,LEA[2]+0.05,TRY,LEA[1]);idle(tom,T);arms(tom,-0.3,0.1,-1.35,-0.2,0,0,0.2,0.2);
 face(tom,T,'doux',{speak:T>81.9?1:0,wet:1,tear:sm(81.2,82.4,T)*0.6});look(tom,0,0.12);monAt(MON,-3.0,-9.95,-4.7,1,0.15);monLive(MON,T,0.5,1);
 CAM(sm(79.77,82.3,T),FR(tom,0.62,0.1,0.22),FR(tom,0.52,0.08,0.16),HP(tom,-0.04),HP(tom,-0.04),46,40)});
// 44 — visage de Léa : les joues reprennent leur rose
P(82.62,(p,T)=>{HOUSE(T);sunAt(196,-2,-6,6,8,8);PT.position.set(196,3.6,-1);leaFrozen(T);monAt(MON,-3.0,-9.95,-4.7,1,0.15);monLive(MON,T,0.5,1);const h=HP(lea);V2.set(h[0]+OX,h[1]-0.08,h[2]+0.1);freeze(1,['tom','mon'],V2,-0.3+(T-82.62)*0.55);
 CF(FR(lea,1.0,0,-0.35),[h[0],h[1]-0.05,h[2]],30)});
// 45 — tout est reparti (la couleur revient, Léa saute dans les bras de Tom)
P(83.27,(p,T)=>{HOUSE(T);G.maiSky.material.color.set(0xffffff);sunAt(196,-2,-6,6,8,8);PT.position.set(197,3.6,0);freeze(0);const j=sm(83.35,83.8,T);
 put(lea,G.MAI,lerp(LEA[0],LEA[0]+0.3,j),lerp(LEA[2],LEA[2]+0.3,j),LRY+0.3*j,LEA[1]+Math.sin(j*PI)*0.25);idle(lea,T);DOU.visible=true;arms(lea,-1.5*j-0.3,-0.5*j,-1.5*j-0.3,-0.5*j,0,0,1.2*j,1.2*j);face(lea,T,j>0.5?'rit':'surpris');
 put(tom,G.MAI,LEA[0]+0.75,LEA[2]+0.05,TRY,LEA[1]);idle(tom,T);arms(tom,-1.3*j,-0.6*j,-1.3*j,-0.6*j,0,0,1.0*j,1.0*j);face(tom,T,j>0.5?'rit':'surpris');monAt(MON,-3.0,-9.95,-4.7,1,0.15);monLive(MON,T,0.2,1);
 CAM(p,[-3.95,3.7,-0.1],[-3.7,3.95,0.7],[-4.85,3.2,-2.15],[-4.85,3.25,-2.2],40,46)});
// 46 — le monstre n'avait plus rien à manger. Pschiit.
P(84.53,(p,T)=>{HOUSE(T);G.maiSky.material.color.set(0xffffff);sunAt(198,-6,-6,10,8,12);PT.position.set(199,3.6,1);freeze(0);const d=sm(86.17,87.3,T);
 monAt(MON,-1.2,lerp(-8.3,0,d),-6.0,lerp(1,0.04,d),0);monLive(MON,T,0.6*(1-d),1);MON.head.rotation.set(0,0.4*Math.sin(T*1.6)*(1-d),0);steamAt(MON,T,86.17,T<87.6);
 put(lea,G.MAI,-0.6,0.9,PI,0);idle(lea,T);DOU.visible=true;face(lea,T,d>0.5?'rit':'surpris');put(tom,G.MAI,0.1,1.0,PI,0);idle(tom,T);face(tom,T,d>0.5?'content':'surpris');tom.arm[-1].rotation.x=-0.4;lea.arm[1].rotation.x=-0.4;
 CF([2.4,1.6,4.6],[-1.0,2.4,-8],50)});
// 47 — il mesure trois centimètres (dans la paume de Tom)
P(87.69,(p,T)=>{scene('mai');sunAt(201,1.6,-4,6,6,6);PT.position.set(201,2.4,3.4);freeze(0);put(tom,G.MAI,1.0,1.6,0.3);idle(tom,T);arms(tom,-0.2,0.1,-1.15,-0.25,0,0.35,0.2,0.55);face(tom,T,'content',{ly:0.6,lx:0.2});look(tom,0.15,0.35);
 const hw=HW(tom,1);monAt(MINI,hw[0],hw[1]+0.03,hw[2]+0.02,0.009,PI+0.3);monLive(MINI,T,0.3+0.25*Math.abs(Math.sin(T*6)),1);
 CF([hw[0]+0.25,hw[1]+0.25,hw[2]+0.75],hw,32)});
// 48 — il est dans ma poche
P(89.57,(p,T)=>{scene('rue');const x=-2+(T-89.57)*0.8;sunAt(x,-1.5);freeze(0);put(tom,G.RUE,x,-1.5,PI/2);idle(tom,T);walk(tom,T,0.6,0.3);face(tom,T,'content',{lx:0.4});
 tom.chest.updateMatrixWorld(true);const pc=tom.chest.localToWorld(new THREE.Vector3(0.35*tom.u,0.55*tom.u,0.55*tom.u));MINI.g.visible=true;MINI.g.position.copy(pc);MINI.g.scale.setScalar(0.009);MINI.g.rotation.set(0,PI/2,0);monLive(MINI,T,0.2,1);
 life(T);const h=HP(tom);CF([x+2.6,1.3,1.2],[h[0],h[1]-0.55,h[2]],40)});
// 49 — je le sors pendant les contrôles
P(90.69,(p,T)=>{scene('cla');sunAt(400,-1,-4,6,6,6);PT.position.set(403,3,-2);const fr=T>91.3;freeze(fzAmt(T,91.3),['tom','mon']);G.examSheets.forEach(s=>s.visible=true);G.board('CONTRÔLE',1);G.cckH[1].rotation.z=fr?-1.1:-1.1-(T-90.69)*3;kids.forEach((k,i)=>{const d=G.desks[[4,6,7,8,9,10][i]];put(k,G.CLA,d.position.x,d.position.z+0.55,PI);idle(k,T,fr);sit(k,0.38);arms(k,-0.9,0.1,-1.0,0.1,0,0,0.8,0.9);face(k,fr?1:T,'neutre',{ly:0.8,noblink:fr?1:0,fix:fr?1:0})});const d5=G.desks[5];put(tom,G.CLA,d5.position.x,d5.position.z+0.55,PI);idle(tom,T);sit(tom,0.38);arms(tom,-0.9,0.1,-0.9,0.1,0,0,0.6,0.6);face(tom,T,'malin');
 CF([-1.0,2.9,5.2],[1.0,1.2,-1.5],54)});
P(91.31,(p,T)=>{scene('cla');sunAt(400,-1,-4,6,6,6);PT.position.set(399,3,0);freeze(1,['tom','mon']);G.examSheets.forEach(s=>s.visible=true);G.board('CONTRÔLE',1);
 kids.forEach((k,i)=>{const d=G.desks[[4,6,7,8,9,10][i]];put(k,G.CLA,d.position.x,d.position.z+0.55,PI);idle(k,T,true);sit(k,0.38);arms(k,-0.9,0.1,-1.0,0.1,0,0,0.8,0.9);face(k,1,'neutre',{ly:0.8,noblink:1,fix:1})});
 const d=G.desks[5];put(tom,G.CLA,d.position.x,d.position.z+0.55,PI);idle(tom,T);sit(tom,0.38);arms(tom,-0.9,0.1,-0.9,0.1,0,0,0.6,0.6);face(tom,T,'malin',{lx:0.3});look(tom,0.25,-0.05);
 monAt(MINI,d.position.x-0.25,0.66,d.position.z-0.05,0.009,0.3);monLive(MINI,T,0.3,1);const h=HP(tom);CF([h[0]-1.3,h[1]+0.4,h[2]-2.2],[h[0]-0.2,h[1]-0.45,h[2]],42)});
// 50 — retour rue du début : tout figé, Tom et Léa
const FZ5=94.95,RE5=97.4;
P(92.31,(p,T)=>{scene('rue');sunAt(0,-2);freeze(fzAmt(T,FZ5),['tom','lea']);put(crieur,G.RUE,-1.2,-4.3,0.5,0.12);idle(crieur,T,T>FZ5);face(crieur,Math.min(T,FZ5),'crie',T>FZ5?{open:0.75,noblink:1,fix:1}:{});arms(crieur,-0.3,0.2,-1.35,-0.55,0,0.5);
 const x=0.6+Math.min(T,FZ5)*0-(T-92.31)*0.0;put(tom,G.RUE,1.1,-1.9,-2.3);idle(tom,T);put(lea,G.RUE,1.75,-1.75,-2.3);idle(lea,T);DOU.visible=true;tom.arm[-1].rotation.z=-0.25;lea.arm[1].rotation.z=0.3;face(tom,T,T>FZ5?'surpris':'content');face(lea,T,T>FZ5?'surpris':'content');
 pigeonsAt(T,FZ5,0);leavesAt(T,FZ5,0);life(T,FZ5);CF([5.4,2.5,5.2],[0,1.2,-3],46)});
// 51 — mais quand quelqu'un dit « je t'attends », il repart (la couleur part d'eux, envol)
P(96.23,(p,T)=>{scene('rue');sunAt(0,-2,-8,9,6,10);const c=new THREE.Vector3(OX+1.4,0.8,-1.8);freeze(1,['tom','lea'],c,T<RE5?-10:(T-RE5)*6);const run=T>98.5;
 put(crieur,G.RUE,-1.2,-4.3,0.5,0.12);idle(crieur,T,!run);face(crieur,run?T:FZ5,run?'content':'crie',run?{}:{open:0.75,noblink:1,fix:1});arms(crieur,-0.3,0.2,run?-0.3:-1.35,run?0.1:-0.55,0,0.5);
 put(tom,G.RUE,1.1,-1.9,1.1);idle(tom,T);put(lea,G.RUE,1.75,-1.75,-1.9);idle(lea,T);DOU.visible=true;tom.arm[-1].rotation.z=-0.25;lea.arm[1].rotation.z=0.3;face(tom,T,'doux');face(lea,T,T>97.3?'rit':'doux');look(tom,0.3);look(lea,-0.3,0.1);
 const tp=T<98.5?FZ5:T-(98.5-FZ5);life(run?tp:T,run?1e9:FZ5);pigeonsAt(tp+(run?(T-98.5)*0.8:0),run?1e9:FZ5,0);leavesAt(tp,run?1e9:FZ5,0);
 CAM(sm(96.4,TL.total+1.4,T),[2.3,1.45,2.6],[4.2,5.2,5.6],[1.4,1.1,-1.8],[0.8,1.8,-3.2],36,46)});
// ---------- planche d'expressions (plan=expr) ----------
const PLAN=new URLSearchParams(location.search).get('plan');
if(PLAN==='expr'){SH.length=0;const ks=Object.keys(EMO);P(0,(p,T)=>{scene('rue');sunAt(0,-2);freeze(0);const k=ks[Math.floor(T)%ks.length];const who=[tom,boul,crieur][Math.floor(T/ks.length)%3];put(who,G.RUE,0,-4.5,0);idle(who,T,true);face(who,T,k,{noblink:1,fix:1});
 const hy=who.hipY+who.u*(0.5+1.5)+who.headC;CAM(0,[0,hy+0.05,-4.5+who.u*7],[0,0,0],[0,hy,-4.5],[0,0,0],30)})}
if(PLAN==='arm'){SH.length=0;const C=[[-2.6,-0.5,0,1.2],[-2.3,-0.7,0.3,1.8],[-1.9,-0.6,0,2.3],[-2.2,-0.9,0.6,2.0],[-1.7,-0.8,0.8,2.5],[-2.5,-0.9,0.9,1.5]];P(0,(p,T)=>{scene('rue');sunAt(0,-2);freeze(0);put(bural,G.RUE,0,-1,0);idle(bural,T,true);const c=C[Math.floor(T)];arms(bural,-0.2,0.1,c[0],c[1],0,c[2],0.1,c[3]);face(bural,1,'blase',{fix:1,noblink:1});const h=HP(bural);CF([h[0]+0.35,h[1]-0.1,h[2]+1.3],[h[0],h[1]-0.25,h[2]],40)})}
if(PLAN==='dbg'){SH.length=0;P(0,(p,T)=>{scene('rue');sunAt(0,-2);freeze(0);put(papa,G.RUE,0,-1,T<1?PI/2:0);idle(papa,T);face(papa,T,'content');const h=HP(papa);CF(T<1?[h[0]+1.5,h[1],h[2]]:[h[0],h[1],h[2]+1.5],h,40)})}
if(PLAN==='lips'){SH.length=0;P(0,(p,T)=>{scene('rue');sunAt(0,-2);freeze(0);put(tom,G.RUE,0,-4.5,0.15);idle(tom,T);gest(tom,T,1,0.8);
 const e=T>35.2&&T<37.5?'malin':(T>37.6?'rit':'content');face(tom,T,e,{speak:1});look(tom,0.08*Math.sin(T*0.7),0.04*Math.sin(T*1.1)-0.03,0.04*Math.sin(T*0.9));
 const hy=tom.hipY+tom.u*2+tom.headC*0.7;const k=(T-32.3)/7.3;CAM(0,[0.3-0.4*k,hy+0.05,-4.5+tom.u*9-0.3*k],[0,0,0],[0,hy-0.05,-4.5],[0,0,0],34)})}
// ---------- exécution ----------
const SUB=document.createElement('div');SUB.style.cssText='position:absolute;left:0;right:0;top:66%;text-align:center;font:900 '+Math.round(H*0.046)+'px/1.15 "Arial Black",Arial,sans-serif;color:#fff;-webkit-text-stroke:'+Math.max(3,Math.round(H*0.009))+'px #111;paint-order:stroke fill;padding:0 8%';document.body.appendChild(SUB);if(new URLSearchParams(location.search).get('subs')==='0')SUB.style.display='none';
function subAt(T){let h='';for(const c of TL.chunks){if(T>=c.t-0.02&&T<c.e){h=c.h;break}}SUB.innerHTML=h}
function frame(T){for(const c of ALL)c.g.visible=false;RESET();let k=0;for(let i=0;i<SH.length;i++)if(T>=SH[i][0])k=i;
 const t0=SH[k][0],t1=k+1<SH.length?SH[k+1][0]:TL.total+1.5,p=cl((T-t0)/(t1-t0),0,1);SH[k][1](p,T);
 cam.position.x+=Math.sin(T*1.3)*0.004;cam.position.y+=Math.sin(T*1.9)*0.003;subAt(T)}
window.rendreImage=(T)=>{frame(T);cam.aspect=L/H;cam.updateProjectionMatrix();postRender(S,cam,T);return{T}};
window.DBG={kids,tom,boul,cam};window.pret=true;
