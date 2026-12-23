// aides communes aux films « règle absurde »
import {THREE,S,PI,cl,lerp,ease,sm,M,B,mesh,TX} from './base.js';import {hum,idle,walk,face,put,reset,sitS} from './persos.js';import * as K from './kit.js';import {G} from './ville.js';
const {show,obj,b,cy,sp,pl,sun,assis,tete}=K;
export const ech=(p,k,x=0,y=0,z=0)=>{for(const [c,q] of[[0x2a4ab0,-0.18],[0xffffff,0],[0xe0303a,0.18]]){const s=b(p,0.2*k,2.35*k,0.06*k,c,x+q*k*1.05,y+0.9*k,z+0.53*k,0.01);s.rotation.z=0.75}};
export const gueule=c=>{const u=c.u,g=new THREE.Group();g.position.set(0,c.headC-0.4*u,0.6*u);c.neck.add(g);c.gg=g;const L=sp(g,1,0xd8606a,0,0,0),D=sp(g,1,B(0x3a0610),0,0,0),t=sp(g,1,0xff7a92,0,0,0),d=b(g,1,1,1,0xffffff,0,0,0,0.2);c.gu=o=>{g.visible=o>0.03;if(c.nzz)c.nzz.visible=o<0.35;const w=u*(0.16+0.26*o),h=u*(0.05+0.42*o);L.scale.set(w*1.16,h*1.14,u*0.1);D.scale.set(w,h,u*0.12);D.position.z=0.015*u;t.scale.set(w*0.62,h*0.35,u*0.07);t.position.set(0,-h*0.6,0.09*u);d.scale.set(w*0.95,h*0.16,u*0.05);d.position.set(0,h*0.72,0.09*u)};c.gu(0);return c};
export const D={
 nar:{h:0.8,style:'boy',hair:0x5a3420,freck:1,iris:0x3f7a3a,ph:.3,top:0xffc23a,shirt:'stripe',pant:0x2f6fb0,shoe:0xe0483a,short:1},
 soe:{h:0.74,top:0xff7ab0,shirt:'star',style:'couettes',hair:0xc98a3a,lashes:1,freck:1,iris:0x3a7ab0,pant:0x6a5ae0,short:1,ph:4},
 mam:{h:0.98,top:0xe0607a,style:'long',hair:0x8a4a24,lashes:1,iris:0x3a7ab0,pant:0x2f3d5c,ph:3},
 pap:{h:1.05,top:0x3fa86a,shirt:'plaid',pant:0x3a4a6a,shoe:0xffffff,style:'short',hair:0x3a2416,must:0x3a2416,iris:0x3f7a3a,ph:.9,nez:.1},
 mai:{h:1.0,style:'bun',hair:0x5a3a6a,lashes:1,iris:0x3a7ab0,top:0x6a5ae0,shirt:'star',robe:1,pant:0xf2c9a2,shoe:0x3a2a6a,ph:2.1},
 maire:{h:1.02,top:0x2f3d5c,shirt:'suit',pant:0x2f3d5c,shoe:0x1c1c22,semelle:0x2a2a30,style:'bald',must:0x4a3020,brow:0x4a3020,ph:2.7,nez:.11,iris:0x3a2a1a},
 mamie:{h:0.95,style:'bun',hair:0xe4e6f0,brow:0xa8acb8,vieux:1,lun:0x8a3a5a,lashes:1,iris:0x3a7ab0,top:0xa05ad8,robe:1,pant:0xf2c9a2,shoe:0x5a2a7a,ph:1.1}};
const CC=[[0x7a6af0,'plaid','boy',0x3a2416],[0x3fb86a,'stripe','long',0xc98a3a],[0xff8a3a,'star','short',0x1c1614],[0xa05ad8,'plaid','bun',0x8a4a24],[0x35b0d8,'hoodie','afro',0x2a1810],[0xf06a9a,'stripe','queue',0xe0c070],[0xe0b030,'plaid','couettes',0x3a2416]];
export const foule=(n,enf=6,f=hum)=>[...Array(n)].map((_,i)=>{const [t,s,st,h]=CC[i%7],w=['long','bun','queue','couettes'].includes(st);return f({h:i<enf?0.8:0.94,top:t,shirt:s,style:st,hair:h,pant:[0x2f3d5c,0x4a3a2a,0x2a5a7a][i%3],shoe:[0xffffff,0xd8433a,0x2a2a30][(i+1)%3],skin:[0xf2c9a2,0xe0a878,0xf6d6b8,0xc98a5a][(i*3)%4],lashes:w,short:i%3===1,ph:i*0.61,iris:[0x6b3d1e,0x3f7a3a,0x3a7ab0][i%3]})});
export const J={X:[],P:[],raz:()=>{}};
export const P=(t,f)=>J.X.push([t,(k,T,a,z)=>{for(const c of J.P){if(c.gu)c.gu(0);c.g.scale.setScalar(1);c.neck.scale.setScalar(1);c.chest.scale.setScalar(1);c.g.rotation.set(0,0,0)}G.sky.material.color.setHex(0xffffff);LG.emissiveIntensity=1;J.raz(T);return f(k,T,a,z)}]);
const LG=M(0xffe9b0,'',{e:0x8a6420});
export const ville=(x,z,r,o)=>{G.all.visible=true;G.fan.visible=true;sun(x,z,r,o)};
export const NL={c:0xffe6c8,i:2.4,h:1.5,hc:0xc8c0e0,hg:0x5a5a7a};export const NOIR={c:0xdde4ff,i:1.4,h:1.08,hc:0xb4beff,hg:0x6a6a9a};
export const nuit=(eteint)=>{G.sky.material.color.setHex(0x1c2c78);G.fan.visible=!1;if(eteint)LG.emissiveIntensity=0};
export const poing=c=>{for(const a of[-1,1]){c.arm[a].rotation.set(0.15,0,a*0.75);c.elb[a].rotation.set(-0.3,0,-a*1.55)}};
export const croises=c=>{for(const a of[-1,1]){c.arm[a].rotation.set(-0.75,0,a*0.2);c.elb[a].rotation.set(-1.0,0,-a*1.25)}};
export const hausse=c=>{for(const a of[-1,1]){c.arm[a].rotation.set(-0.35,0,a*0.5);c.elb[a].rotation.set(-1.2,0,a*0.7)}};
export const leve=(c,a=1,T=0)=>{c.arm[a].rotation.set(0,0,a*(2.5+0.3*Math.sin(T*10)));c.elb[a].rotation.set(0,0,a*0.2)};
export const classe=(O,T)=>{show(O.CLA);sun(0,-1,8)};export const cuisine=(O,T)=>{show(O.CUI);sun(0,-1,9);show(O.FRI,0.95,0,-4.9)};
export const eleves=(O,F,T,e='content',lx=0,L=[0,1,2,5])=>{show(O.BUR);[[0,-1.75,-1.9],[1,-0.55,-2.1],[2,0.65,-2.0],[5,1.85,-1.9]].forEach(([i,x,z])=>{if(!L.includes(i))return;assis(F[i],x,z,0,T,0.5);tete(F[i],lx*0.4);face(F[i],T,e,lx)})};
export const passe=(F,T,L=[[6,0,-8,1,1.0],[7,6,-9.5,-1,0.9],[8,3,-11,1,1.1]])=>L.forEach(([i,x0,z,d,v])=>{const c=F[i],x=((x0+d*v*T+40)%14)-7;put(c,x,z,d*PI/2);walk(c,T,v);face(c,T,'content')});
export const main=(c,a=1)=>{c.hand[a].updateWorldMatrix(true,false);return c.hand[a].getWorldPosition(new THREE.Vector3())};
export const tetePos=(c,x=0,y=0,z=0)=>{c.neck.updateWorldMatrix(true,false);return c.neck.localToWorld(new THREE.Vector3(x*c.u,c.headC+y*c.u,z*c.u))};
// câble / corde : n morceaux entre deux points, avec du mou
export const cable=(n,r,col)=>{const G0=[...Array(n)].map(()=>{const g=obj();const m=cy(g,r,r,1,col,0,0.5,0,8);return g});return(p,q,mou=0.3)=>{const pt=i=>{const u=i/n;return new THREE.Vector3(lerp(p.x,q.x,u),lerp(p.y,q.y,u)-mou*4*u*(1-u),lerp(p.z,q.z,u))};G0.forEach((g,i)=>{const A=pt(i),C=pt(i+1),d=C.clone().sub(A);g.visible=true;g.position.copy(A);g.scale.set(1,d.length()*1.08,1);g.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize())})}};
export const tomber=(c,T,t,sens=1,du=0.5)=>{const u=cl((T-t)/du,0,1),q=u*u;c.g.rotation.x=sens*PI/2*q*(1);if(u>=1){const v=T-t-du;c.g.rotation.x=sens*(PI/2-0.12*Math.abs(Math.sin(v*14))*Math.exp(-v*8))}c.g.position.y+=0.22*q;return u};
