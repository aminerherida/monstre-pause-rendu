// SAISON 1 — outils de mise en scène partagés par les neuf films
export {T} from "./troupe.js";export * from './base.js';export * from './kit.js';export * from './lieux.js';export * from './ville.js';export * from './persos.js';export {pluie} from './decors.js';
import {THREE,S,cam,PI,cl,lerp,sm,A,bx,G,ell,cyl,rb,lum,peindre,halo,CLE} from './base.js';
import {pose,assis,bras,index,vise,marche,vit,TOUS,EM} from './persos.js';
import {collisions} from './collisions.js';
import {pluie,plan as plan_} from './decors.js';
const ciel=(n,m)=>{const g=SCN[n];if(!g.np)return;if(!g.cj){g.cj=plan_(1.9,1.7,new THREE.MeshBasicMaterial({color:0xa8d4ee}),.95,1.6,-2.36,g);const b=plan_(1.9,.5,new THREE.MeshBasicMaterial({color:0x7ab070}),.95,1.10,-2.35,g);g.cj.add(b);b.position.set(0,-.45,.01);for(const[x,y,q]of[[-.3,.25,.16],[-.15,.28,.2],[.02,.24,.15],[.4,.05,.14],[.52,.08,.17]]){const c=new THREE.Mesh(new THREE.CircleGeometry(q,20),new THREE.MeshBasicMaterial({color:0xfafdff}));c.position.set(x,y,.005);g.cj.add(c)}}g.np.visible=m!=='j';g.cj.visible=m==='j'};
import {range,met,lueurs,cadreur as C,lieu,SCN,V,objet} from './kit.js';
import {SOU} from './ville.js';
import {Q,CH,PE,CI,GA,BO,SA,E,PX,DX,LX,LZ,sam,eclats} from './lieux.js';
import {LT,MT,FINV} from './temps.js';
Object.assign(CLE.shadow.camera,{left:-7,right:7,top:7,bottom:-7,far:40});CLE.shadow.mapSize.set(2048,2048);
export {C,collisions};
// ---------- temps : ancrés sur les mots de la voix ----------
const nm=s=>s.toLowerCase().replace(/œ/g,'oe').normalize('NFD').replace(/[^a-z0-9]/g,'');
const cherche=(i,m,fin=0)=>{if(!LT[i])throw Error('ligne '+i);let[,mot,d]=/^([^+]*?)(?:\+(-?[\d.]+))?$/.exec(m||'');d=+(d||0);const L=MT.filter(x=>x[3]===i);if(!mot)return (fin?LT[i][2]:LT[i][1])+d;const q=nm(mot);for(let k=0;k<L.length;k++){let a='';for(let j=k;j<L.length&&a.length<q.length;j++){a+=nm(L[j][0]);if(a.startsWith(q))return (fin?L[j][2]:L[k][1])+d}}throw Error('mot absent : ligne '+i+' « '+mot+' »')};
export const W=(i,m='')=>cherche(i,m),WF=(i,m='')=>cherche(i,m,1);
const PLANS=[],VX={};let MINIF=null,FINF=FINV+1.5;
export const P=(i,m,f)=>PLANS.push([i===0&&!m?0:Math.max(0,W(i,m)-.04),f]);
export const voixDe=o=>Object.assign(VX,o),mini=f=>MINIF=f,fini=()=>FINF;
// ---------- gestes ----------
export const e01=(t,a,b)=>sm(a,b,t),em=(c,e,o={})=>{c.em={...EM[e],...o}},tete=(c,x=0,y=0,z=0)=>c.cou.rotation.set(x,y,z);
export const vers=(c,x,z,k=.8,inc=0)=>{const p=c.g.position;let a=Math.atan2(x-p.x,z-p.z)-c.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));c.cou.rotation.set(inc,cl(a*k,-1,1),0)};
export const versP=(c,d,k=.6,inc=0)=>vers(c,d.g.position.x,d.g.position.z,k,inc);
export const corps=(c,L)=>{c.g.updateMatrixWorld(true);for(const q of[-1,1]){const m=c.corps.localToWorld(V(...L(q)));vise(c,q,m.x,m.y,m.z,1.3)}};
export const ventre=(c,k=.42,e=.055)=>corps(c,q=>[q*e,c.tl*k,c.zf(c.tl*k)+.06]),HAN=c=>corps(c,q=>[q*.13,c.tl*.34,c.zf(c.tl*.34)+.05]),croise=c=>corps(c,q=>[-q*.10,c.tl*(.44+q*.035),c.zf(c.tl*.45)+.085+q*.02]),coeurM=c=>corps(c,q=>[q*.045,c.tl*.66,c.sf(.04,c.tl*.66)+.075]);
export const joues=c=>corps(c,q=>[q*.17,c.tl*1.02,.27]),pleureM=c=>corps(c,q=>[q*.085,c.tl*1.22,.31]);
export const mainL=(c,a,x,y,z,p=1.1)=>{c.g.updateMatrixWorld(true);const m=c.corps.localToWorld(V(x,y*c.tl,z));vise(c,a,m.x,m.y,m.z,p)};
export const loc=(c,x,y,z)=>{c.g.updateMatrixWorld(true);return c.corps.localToWorld(V(x,y*c.tl,z))},dMain=(c,a,dx=0,dy=-.05,dz=0)=>{c.g.updateMatrixWorld(true);return c.main[a].localToWorld(V(dx,dy,dz))};
export const relax=c=>{bras(c,1,.04,.13);bras(c,-1,.04,.13);return c},poings=c=>{for(const a of[-1,1]){bras(c,a,-.10,.24,-.45);c.main[a].scale.set(1,.72,1.15)}},leve=(c,h=1.35,e=.34)=>corps(c,q=>[q*e,c.tl*h,.12]),ouvre=(c,k=1)=>corps(c,q=>[q*lerp(.2,.42,k),c.tl*lerp(.35,.70,k),lerp(.12,.30,k)]);
export const st=(c,x,z,ry=0,e='neutre',o={},y=0)=>{pose(c,x,z,ry,e,y);em(c,e,o);return relax(c)};
export const as=(c,x,z,ry=0,e='neutre',o={},si=.26)=>{assis(c,x,z,ry,e,si);em(c,e,o);HAN(c);return c};
export const va=(c,t,x,z,ry=0,e='neutre',o={},v=1.35,a=.42)=>{st(c,x,z,ry,e,o);marche(c,t,v,a);return c};
export const court=(c,t,x,z,ry=PI,e='inquiet',o={})=>{st(c,x,z,ry,e,o);marche(c,t,2.5,.85);c.corps.rotation.x=.20;return c};
export const lit_=(c,x,z,e,o={})=>{assis(c,x,z,-PI/2,e,.46);em(c,e,o);for(const a of[-1,1]){c.jambe[a].rotation.x=-1.43;c.genou[a].rotation.x=0}corps(c,q=>[q*.09,c.tl*.36,c.zf(c.tl*.36)+.09]);return c};
// allongé (dort) : tête vers +x
export const dort=(c,x,y,z,o={},s=1)=>{pose(c,x,z,0,'doux');c.clin=0;em(c,'doux',{eye:.05,mouth:'plat',...o});c.g.scale.setScalar(s);c.g.rotation.order='YXZ';c.g.rotation.set(-PI/2,PI/2,0);c.g.position.set(x,y,z);corps(c,q=>[q*.07,c.tl*.42,c.zf(c.tl*.42)+.05]);return c};
export const auSol=(c,x,z,ry,e,o={})=>{assis(c,x,z,ry,e,.05);em(c,e,o);for(const a of[-1,1]){c.jambe[a].rotation.x=-2.15;c.genou[a].rotation.x=2.02}corps(c,q=>[q*.09,c.tl*.42,c.zf(c.tl*.4)+.20]);return c};
export const face=(a,b,X,z,d=.95,r=1.0)=>{a.g.position.set(X-d/2,a.g.position.y,z);b.g.position.set(X+d/2,b.g.position.y,z);a.g.rotation.y=r;b.g.rotation.y=-r;versP(a,b,.45);versP(b,a,.45)};
export const clinG=(c,k=1)=>{c.clin=0;if(k>.5)c.em={...c.em,eye:.05,happy:0,wet:0}};
// enlacer : b dans les bras de a (de profil à la caméra)
export const enlace=(a,b,X,z,t=0,o={})=>{const d=o.d||.30;st(a,X-d/2,z,1.25,o.ea||'emu',o.oa);st(b,X+d/2,z+.02,-1.25,o.eb||'emu',o.ob);a.fantome=b.fantome=1;tete(a,.10,-.30,-.16);tete(b,.10,.30,.16);for(const [c,q] of[[a,b],[b,a]]){q.g.updateMatrixWorld(true);for(const s of[-1,1]){const m=q.corps.localToWorld(V(s*.10,q.tl*(.60-.16*(s>0?1:0)),-q.zf(q.tl*.55)-.02));vise(c,-s,m.x,m.y,m.z,1.2)}}};
export const tel=(o,c,a)=>{c.g.updateMatrixWorld(true);const p=c.tete.localToWorld(V(a*(c.Rr*.93+.045),-.04,.075));met(o,p.x,p.y,p.z,0);c.tete.getWorldQuaternion(o.quaternion);o.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-.12,a*1.15,0)));const q=c.tete.localToWorld(V(a*(c.Rr*.93+.085),-.125,.070));vise(c,a,q.x,q.y,q.z,1.2)};
// feuille tenue à deux mains, face lisible vers la caméra (vers=1) ou vers le lecteur (vers=0)
export const feuille=(o,c,x=0,y=.62,z=.30,inc=-.95,s=1)=>{const p=loc(c,x,y,z);met(o,p.x,p.y,p.z,0,0,0,s);o.quaternion.copy(c.corps.getWorldQuaternion(new THREE.Quaternion())).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-inc,PI,0,'YXZ')));return p};
export const montre=(o,c,a=1,x=.22,y=.80,z=.32,s=1)=>{mainL(c,a,x,y,z);const p=loc(c,x,y+.24,z+.02);met(o,p.x,p.y,p.z,0,0,0,s);o.rotation.set(PI/2-.12,0,0);return p};
// main à plat, paume vers le ciel
export const platM=(c,a)=>{c.g.updateMatrixWorld(true);const r=c.g.rotation.y-a*.5,y=V(-Math.sin(r),0,-Math.cos(r)),z=V(0,1,0),x=y.clone().cross(z),q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));c.main[a].quaternion.copy(c.main[a].parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q))};
// petite personne debout dans la paume
export const paumeP=(c,a,m,s,x=.05,y=.72,z=.36,ry=null,e='doux',o={})=>{mainL(c,a,x*a,y,z,1.2);platM(c,a);const p=dMain(c,a,0,-.055,.02);pose(m,p.x,p.z,ry??c.g.rotation.y+PI+.6*a,e,p.y+.012);em(m,e,o);relax(m);m.g.scale.setScalar(s);m.fantome=1;return p};
export const taille=(c,s)=>{c.g.scale.setScalar(s);return c},fant=(...L)=>L.forEach(c=>c.fantome=1);
// couleur du corps entier (vêtements + peau)
export const teins=(c,col,k=1)=>{if(!c.tm){c.tm=[];const vu=new Set();c.g.traverse(m=>{const q=m.material;if(!m.isMesh||!q?.isMeshLambertMaterial||q.map||vu.has(q)||m.userData.encre)return;if(q.color.getHex()===0x150d16)return;vu.add(q);c.tm.push([q,q.color.clone()])})}const K=new THREE.Color(col),lk=.2126*K.r+.7152*K.g+.0722*K.b;c.tm.forEach(([q,o])=>{const l=.2126*o.r+.7152*o.g+.0722*o.b,d=K.clone().multiplyScalar(cl(.55+l*1.1,.5,1.5));q.color.copy(o).lerp(d,k*(l>.55?.80:.92))});c.teint=1};
const deteins=c=>{if(c.teint){c.tm.forEach(([q,o])=>q.color.copy(o));c.teint=0}};
// ---------- caméra ----------
// vise (x,y,z) à la distance d ; av = part d'avancée ; dx/dy = décalage de l'œil en fraction de d
export const K=(x,y,z,d,u,o={})=>{const{dx=.03,dy=.07,f=45,av=.09,dx2=dx,dy2=dy}=o,d2=d*(1-av);C([x+dx*d,y+dy*d,z+d,x,y,z],[x+dx2*d2,y+dy2*d2,z+d2,x+(o.sx||0),y+(o.sy||0),z],u,f)};
export const secoue=(t,t0,k=.02)=>{const j=t>t0?Math.exp(-(t-t0)*5):0;cam.position.y+=k*j*Math.sin(t*70)};
// ---------- lumières et lieux ----------
export const JOUR=(X=Q,o={})=>lum({hem:1.95,hc:0xeaf4ff,hs:0xb0987c,cle:1.75,cc:0xfff0d0,dir:[-1.0,2.8,3.0],cible:[X,0,0],fog:[0xcfe4f0,26,80],sat:1.13,vig:.36,bl:.24,exp:.92,...o});
export const SOIR=(X=Q,o={})=>lum({hem:1.45,hc:0xc8b4f0,hs:0x7a5a78,cle:1.15,cc:0xffc0a0,dir:[-1.4,2.0,2.6],cible:[X,0,0],fog:[0xb088b0,24,76],sat:1.14,vig:.46,bl:.42,exp:.98,...o});
export const NUIT=(X=Q,o={})=>lum({hem:1.02,hc:0x8f9fe6,hs:0x565a84,cle:.72,cc:0xb4c4fa,dir:[-1.0,2.6,2.8],cible:[X,0,0],fog:[0x222c5c,18,62],sat:1.12,vig:.50,bl:.50,exp:1.10,...o});
export const PIN=(X,o={})=>lum({hem:1.10,hc:0xb0b6ec,hs:0x5a5270,cle:.62,cc:0xd0d6ff,dir:[-.8,1.7,3.6],cible:[X,0,-.8],fog:[0x1e2850,20,70],sat:1.12,vig:.50,bl:.50,exp:1.20,...o});
export const PIS=(X,o={})=>lum({hem:1.38,hc:0xfff0e2,hs:0x80686a,cle:1.0,cc:0xffe0c4,dir:[-.8,1.6,3.6],cible:[X,0,-.6],fog:[0x6a5048,20,70],sat:1.13,vig:.50,bl:.40,exp:1.0,...o});
export const PIJ=(X,o={})=>lum({hem:1.85,hc:0xfff4e6,hs:0x98806e,cle:1.35,cc:0xffe8c8,dir:[-.8,1.6,3.6],cible:[X,0,-.6],fog:[0xe8dcc8,20,70],sat:1.12,vig:.40,bl:.28,exp:.94,...o});
const MD={jour:JOUR,soir:SOIR,nuit:NUIT},MI={j:PIJ,s:PIS,n:PIN};
export const rue=(m,t,o,k=1)=>{lieu('vil');SCN.vil.anime(t,m,k);SCN.vil.mp.P.rotation.y=0;MD[m](Q,o)};
export const ext=(n,m,t,o)=>{const g=lieu(n)||SCN[n];SCN[n].anime(t,m);if(SCN[n].m)SCN[n].m.forEach(h=>h.P.rotation.y=0);if(SCN[n].pod)SCN[n].pod.visible=false;MD[m](SCN[n].position.x,o)};
export const int=(n,m='j',o={},t=0)=>{lieu(n);const X=SCN[n].X;(n==='cui'&&m==='n'?PIS:MI[m])(X,o);if(SCN[n].v)SCN[n].v.forEach((q,i)=>q.visible=i===(o.v||0))};
export const boul=(o={})=>{lieu('boul');if(SCN.boul.ouvert)SCN.boul.ouvert.visible=false;PIJ(BO,{pts:[[BO+.4,2.0,.6,1.8,0xffc080,6]],...o})};
export const gar=(m='j',o={})=>{lieu('gar');lum(m==='j'?{hem:1.15,hc:0xc0cce8,hs:0x6a6070,cle:.95,cc:0xfff0d8,dir:[-.8,1.7,3.6],cible:[GA,0,-.5],fog:[0x3a4460,20,70],sat:1.12,vig:.46,bl:.44,exp:1.04,...o}:{hem:1.05,hc:0xb8bce4,hs:0x645c70,cle:.66,cc:0xffe0b8,dir:[-.8,1.7,3.6],cible:[GA,0,-.5],fog:[0x1e2850,20,70],sat:1.12,vig:.54,bl:.5,exp:1.10,pts:[[GA-1.4,1.9,-.9,2.2,0xffb868,5]],...o})};
export const ch=(enf,m='n',o={})=>{lieu('ch');MI[m](CH,o);SCN.ch.mode(enf);SCN.ch.P.rotation.y=.0;ciel('ch',m);if(SCN.ch.hal)SCN.ch.hal.visible=m!=='n'};
export const sou=(m='n',o={})=>{lieu('sou');MI[m](SOU,o);ciel('sou',m);SCN.sou.lp.visible=m!=='j';if(SCN.sou.hal)SCN.sou.hal.visible=m==='s'};
export const pe=(m='n',o={})=>{lieu('pe');MI[m](PE,o);SCN.pe.P.rotation.y=0;ciel('pe',m);if(SCN.pe.l2)SCN.pe.l2.visible=false;if(SCN.pe.hal)SCN.pe.hal.visible=m!=='n'};
export const sal=(t,m='n',o={})=>{lieu('sal');MI[m](SA,{...(m==='n'?{hc:0xc0b4e0,exp:1.10,pts:[[SA+1.78,1.2,-1.2,2.4,0xffb060,5]]}:{}),...o});SCN.sal.mp.lum(m==='n'?1:0,t);const k=.75+.25*Math.sin(t*9)*Math.sin(t*3.7);if(o.eteint)SCN.sal.ecr.material.color.set(0x2a2a3a);else SCN.sal.ecr.material.color.setRGB(.55*k,.85*k,1.3*k)};
export const cine=(o={})=>{lieu('cine');lum({hem:.60,hc:0x9a88d8,hs:0x50304a,cle:.42,cc:0xa8c4ff,dir:[.2,1.4,3.6],cible:[CI,0,-.6],fog:[0x1c1028,20,70],sat:1.12,vig:.5,bl:.5,exp:1.10,...o})};
export const HX=Q+PX,FACE={hem:1.12,pts:[[HX+.05,1.35,E+.45,1.9,0xffc983,6]]},porteP=(k=1)=>SCN.vil.mp.P.rotation.y=1.75*k;
// ---------- souvenir : teinte chaude ----------
export const SOUV={teinte:[1.08,.98,.84],vig:.62};
// ---------- boucle ----------
export const lance=()=>{
 PLANS.sort((a,b)=>a[0]-b[0]);const T=PLANS.map(p=>p[0]);window.SHT=[...T,FINF];
 const poser=t=>{let i=T.length-1;while(i&&t<T[i]-1e-4)i--;const a=T[i],b=T[i+1]??FINF;range();cam.up.set(0,1,0);for(const c of TOUS){c.g.visible=false;c.g.scale.setScalar(1);c.g.rotation.order='XYZ';c.cou.visible=true;c.k=0;c.fantome=0;c.efface=0;deteins(c)}lueurs(t,0,0,0);pluie(0,null);
  if(t>900)MINIF&&MINIF(3);else PLANS[i][1](t,cl((t-a)/(b-a)),t-a);
  if(t<900)for(let j=0;j<LT.length;j++){const c0=VX[LT[j][0]];if(!c0||t<LT[j][1]||t>LT[j][2])continue;if(MT.some(m=>m[3]===j&&t>=m[1]-.03&&t<m[2]))for(const c of [].concat(c0))if(c.g.visible)c.parle=1}
  for(const c of TOUS)if(c.g.visible){if(c.parle){c.em.mouth='ouvert';if(c.em.happy)c.em.happy=0}vit(c,t>900?3:t)}eclats(t);return i+1};
 window.rendreImage=t=>{const i=poser(t);peindre(t);return i};
 window.verif=(a,b,p=.1)=>{window.VERIF=1;const D={};for(let t=a;t<b;t+=p){const n=poser(t);for(const [x,k,y,l,e] of collisions()){const q=[n,x,k,y,l].join(' '),o=D[q]=D[q]||{n:0,max:0,t:0};o.n++;if(e>o.max){o.max=e;o.t=+t.toFixed(2)}}}return Object.entries(D).sort((a,b)=>b[1].max-a[1].max).map(([k,v])=>k+' | '+v.max+' @'+v.t+' x'+v.n)};
 window.pret=true};
// parole de Sam rapportée par le narrateur : dis(sam,t,ligne,'du mot','au mot')
export const dis=(c,t,i,a='',b='')=>{if(t>=W(i,a)-.03&&t<=WF(i,b)&&MT.some(m=>m[3]===i&&t>=m[1]-.03&&t<m[2]+.02))c.parle=1};
