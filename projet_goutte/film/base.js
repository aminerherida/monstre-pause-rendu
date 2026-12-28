// JUSQU'À LA DERNIÈRE GOUTTE — base : rendu, matières douces, contours épais, finition d'image
import * as THREE from 'three';
export {THREE};
const q=new URLSearchParams(location.search);export const L=+q.get('l')||576,H=+q.get('h')||1024;
export const R=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});R.setSize(L,H);R.setPixelRatio(1);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.outputColorSpace=THREE.LinearSRGBColorSpace;R.toneMapping=THREE.NoToneMapping;document.body.appendChild(R.domElement);
export const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(36,L/H,0.05,120);
export const PI=Math.PI,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,sm=(a,b,u)=>{u=cl((u-a)/(b-a));return u*u*(3-2*u)};
export const graine=s=>()=>(s=(s*16807)%2147483647)/2147483647;const rnd=graine(777);
export const INK=0x150d16;
// ---------- matières : Lambert doux ; option « dissolution en pluie » par personnage ----------
const MC=new Map();
export function M(c,o={}){const k=c+'|'+(o.map?o.map.uuid:'')+'|'+(o.e||0)+'|'+(o.dis?o.dis.id:'')+'|'+(o.side||0)+'|'+(o.op||1);if(MC.has(k))return MC.get(k);
 const m=new THREE.MeshLambertMaterial({color:c,map:o.map||null,emissive:o.e||0,side:o.side||THREE.FrontSide,transparent:!!o.op,opacity:o.op||1});if(o.dis)dissout(m,o.dis);MC.set(k,m);return m}
export function dissout(m,D){m.onBeforeCompile=sh=>{sh.uniforms.uD=D.u;sh.uniforms.uP=D.p||{value:-9};sh.uniforms.uC=D.c||{value:0};const LB=m.isMeshLambertMaterial;sh.vertexShader='varying vec3 vWp;varying vec3 vLp;\n'+sh.vertexShader.replace('#include <begin_vertex>',m.userData.th?`vec3 transformed=position+normalize(normal)*${m.userData.th.toFixed(5)};`:'#include <begin_vertex>').replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;vLp=position;');
  if(LB)sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
float sP=0.;if(uP>-5.){float e=(hh(floor(vLp*34.))-.5)*.035;sP=step(vWp.y,uP+e);float n=.80+.22*hh(floor(vLp*85.))+.10*sin(vLp.y*31.+vLp.x*17.+sin(vLp.z*23.)*2.);vec3 gr=vec3(.235,.25,.285)*n;${m.map?'gr*=mix(.16,1.35,dot(diffuseColor.rgb,vec3(.3,.59,.11)));':''}diffuseColor.rgb=mix(diffuseColor.rgb,gr,sP);}`).replace('#include <opaque_fragment>',`#include <opaque_fragment>
if(uC>0.&&sP>.5){vec3 q=vWp*8.5,c0=floor(q);float a=9.,b=9.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){vec3 o=vec3(float(i),float(j),float(k)),w=c0+o,z=o+vec3(hh(w),hh(w+7.3),hh(w+3.1))-fract(q);float d=dot(z,z);if(d<a){b=a;a=d;}else if(d<b)b=d;}float l=sqrt(b)-sqrt(a);gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.9,1.25,.42),smoothstep(.17*uC,.05*uC,l));}`);
  sh.fragmentShader='uniform float uD;uniform float uP;uniform float uC;varying vec3 vWp;varying vec3 vLp;\nfloat hh(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nfloat nD=1.;if(uD>0.){vec3 g=vec3(floor(vWp.x*46.),floor(vWp.y*5.+hh(vec3(floor(vWp.x*46.),1.,floor(vWp.z*46.)))*7.),floor(vWp.z*46.));nD=hh(g)*.75+.25*clamp(vWp.y/1.7,0.,1.)-uD;if(nD<0.)discard;}').replace('#include <opaque_fragment>','#include <opaque_fragment>\nif(uD>0.){float lw=dot(gl_FragColor.rgb,vec3(.3,.59,.11));gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.20,.31,.50)+lw*vec3(.7,.85,1.),clamp(uD*1.5,0.,.85));gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.62,.76,.95),smoothstep(.12,0.,nD)*.7);}')};
 m.customProgramCacheKey=()=>'dis'+m.type+(m.map?1:0)+(m.userData.th||0)}
const OC=new Map();
function encre(th,D){const k=th.toFixed(4)+(D?D.id:'');if(OC.has(k))return OC.get(k);const m=new THREE.MeshBasicMaterial({color:INK,side:THREE.BackSide});m.userData.th=th;
 if(D)dissout(m,D);else{m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position+normalize(normal)*${th.toFixed(5)};`)};m.customProgramCacheKey=()=>'enc'+th.toFixed(4)}OC.set(k,m);return m}
// normales soudées : contour sans trous aux arêtes
export function soude(g0){const g=g0.clone(),p=g.attributes.position,n=g0.attributes.normal,A=new Map(),K=i=>Math.round(p.getX(i)*2000)+','+Math.round(p.getY(i)*2000)+','+Math.round(p.getZ(i)*2000);
 for(let i=0;i<p.count;i++){const k=K(i);let a=A.get(k);if(!a)A.set(k,a=[0,0,0,new Set()]);const s=[n.getX(i),n.getY(i),n.getZ(i)].map(v=>Math.round(v*50)).join();if(a[3].has(s))continue;a[3].add(s);a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i)}
 const o=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const a=A.get(K(i)),l=Math.hypot(a[0],a[1],a[2])||1;o[i*3]=a[0]/l;o[i*3+1]=a[1]/l;o[i*3+2]=a[2]/l}g.setAttribute('normal',new THREE.BufferAttribute(o,3));return g}
// ---------- formes ----------
export const ell=(a,b=a,c=a,n=28)=>{const g=new THREE.SphereGeometry(1,n,Math.round(n*.7));g.scale(a,b,c);return g};
export const cyl=(a,b,h,n=20,op=false)=>new THREE.CylinderGeometry(a,b,h,n,1,op);
export const cap=(r,h,n=14)=>new THREE.CapsuleGeometry(r,h,8,n);
export const lathe=(pts,n=30,zs=1)=>{const g=new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),n);g.scale(1,1,zs);g.computeVertexNormals();return g};
export function rb(w,h,d,r=.02){r=Math.min(r,w/2.01,h/2.01,d/2.01);const s=new THREE.Shape(),x=w/2-r,y=h/2-r;s.absarc(x,y,r,0,PI/2);s.absarc(-x,y,r,PI/2,PI);s.absarc(-x,-y,r,PI,1.5*PI);s.absarc(x,-y,r,1.5*PI,2*PI);
 const e=Math.min(r,d/2.01);const g=new THREE.ExtrudeGeometry(s,{depth:d-2*e*.7,bevelEnabled:true,bevelThickness:e*.7,bevelSize:0,bevelSegments:1,curveSegments:4});g.translate(0,0,-(d-2*e*.7)/2);return g}
// ajoute un objet : géométrie, couleur (nombre) ou matière, position, parent, épaisseur du trait, rotation
export function A(g,c,x=0,y=0,z=0,par=S,th=.010,rot=null,o={}){const m=new THREE.Mesh(g,typeof c==='number'?M(c,o):c);m.position.set(x,y,z);if(rot)m.rotation.set(...rot);m.castShadow=o.sh!==false;m.receiveShadow=true;par.add(m);
 if(th>0){const h=new THREE.Mesh(soude(g),encre(th,o.dis));h.userData.encre=th;m.add(h)}return m}
export const bx=(w,h,d,c,x,y,z,par=S,th=.010,rot=null,o={})=>A(new THREE.BoxGeometry(w,h,d),c,x,y,z,par,th,rot,o);
export const G=(x=0,y=0,z=0,par=S,ry=0)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;par.add(g);return g};
export const MURS=[];
// fusion du décor fixe : un seul objet couleurs + un seul objet contours (rapide)
export function fige(g){g.updateWorldMatrix(true,true);const inv=g.matrixWorld.clone().invert(),P=[[],[]],N=[[],[]],C=[],del=[];g.traverse(o=>{if(!o.isMesh||o.userData.encre||o.userData.libre||o.isSprite)return;o.geometry.computeBoundingBox();const q=o.geometry.boundingBox,s=q.getSize(new THREE.Vector3());if(s.x*s.y*s.z<1e-5||Math.min(s.x,s.y,s.z)<.004)return;MURS.push({l:g.parent,i:o.matrixWorld.clone().invert(),b:q.clone(),c:o.material.color?.getHexString?.()})});
 const v=new THREE.Vector3(),nm=new THREE.Matrix3(),mm=new THREE.Matrix4();
 g.traverse(o=>{if(!o.isMesh||o.userData.libre)return;const e=o.userData.encre,m=o.material;if(!e&&(!m.isMeshLambertMaterial||m.map||m.transparent||m.emissive.getHex()))return;const gg=o.geometry.index?o.geometry.toNonIndexed():o.geometry,p=gg.attributes.position,n=gg.attributes.normal;mm.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(mm);const k=e?1:0;
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);if(e){v.x+=n.getX(i)*e;v.y+=n.getY(i)*e;v.z+=n.getZ(i)*e}v.applyMatrix4(mm);P[k].push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();N[k].push(v.x,v.y,v.z);if(!e)C.push(m.color.r,m.color.g,m.color.b)}del.push(o)});
 for(const o of del){const p=o.parent;for(const c of [...o.children])if(!del.includes(c)){o.updateMatrix();c.applyMatrix4(o.matrix);p.add(c)}p.remove(o)}
 for(const k of[0,1]){if(!P[k].length)continue;const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(P[k],3));b.setAttribute('normal',new THREE.Float32BufferAttribute(N[k],3));if(!k)b.setAttribute('color',new THREE.Float32BufferAttribute(C,3));const m=new THREE.Mesh(b,k?new THREE.MeshBasicMaterial({color:INK,side:THREE.BackSide}):new THREE.MeshLambertMaterial({vertexColors:true}));m.castShadow=!k;m.receiveShadow=!k;m.frustumCulled=false;g.add(m)}return g}
export function tex(w,h,f,rep){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep)}return t}
export const HALO=tex(128,128,(g)=>{const f=g.createRadialGradient(64,64,0,64,64,64);f.addColorStop(0,'rgba(255,255,255,1)');f.addColorStop(.25,'rgba(255,255,255,.42)');f.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=f;g.fillRect(0,0,128,128)});
export function halo(x,y,z,s,c=0xffb45a,op=.5,par=S){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:HALO,color:c,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending}));m.position.set(x,y,z);m.scale.set(s,s,1);par.add(m);return m}
// ---------- finition : halo lumineux, étalonnage, vignette, grain ----------
const HF=THREE.HalfFloatType,RT=new THREE.WebGLRenderTarget(L,H,{samples:4,type:HF}),q4=4,Ra=new THREE.WebGLRenderTarget(L/q4|0,H/q4|0,{type:HF}),Rb=Ra.clone();
const c2=new THREE.OrthographicCamera(-1,1,1,-1,0,1),qd=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),s2=new THREE.Scene();s2.add(qd);qd.frustumCulled=false;
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',SM=(u,f)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:'varying vec2 v;'+f,depthTest:false});
const m1=SM({t:{value:RT.texture}},'uniform sampler2D t;void main(){vec3 c=min(texture2D(t,v).rgb,vec3(4.));float l=dot(c,vec3(.3,.59,.11));gl_FragColor=vec4(c*smoothstep(.55,1.1,l),1.);}');
const m2=SM({t:{value:null},d:{value:new THREE.Vector2()}},'uniform sampler2D t;uniform vec2 d;void main(){vec3 s=texture2D(t,v).rgb*.227;s+=(texture2D(t,v+d*1.38).rgb+texture2D(t,v-d*1.38).rgb)*.316;s+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.07;gl_FragColor=vec4(s,1.);}');
export const FIN=SM({t:{value:RT.texture},b:{value:Ra.texture},bl:{value:.4},sat:{value:.95},vig:{value:.55},seed:{value:0},exp:{value:1},teinte:{value:new THREE.Color(1,1,1)},noir:{value:0}},`uniform sampler2D t,b;uniform float bl,sat,vig,seed,exp,noir;uniform vec3 teinte;
 void main(){vec3 c=texture2D(t,v).rgb+texture2D(b,v).rgb*bl;c*=exp*teinte;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c=c/(1.+max(c-.75,0.)*.55);vec2 p=(v-.5)*vec2(.95,1.1);c*=1.-vig*smoothstep(.12,.62,dot(p,p)*1.6);
 c=mix(c*12.92,1.055*pow(max(c,vec3(.0001)),vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(v*917.+seed,vec2(12.9898,78.233)))*43758.5453)-.5)*.022;gl_FragColor=vec4(c*(1.-noir),1.);}`);
export function peindre(t){R.setRenderTarget(RT);R.render(S,cam);const p=(m,o)=>{qd.material=m;R.setRenderTarget(o);R.render(s2,c2)};p(m1,Ra);for(const k of[1.2,2.6]){m2.uniforms.t.value=Ra.texture;m2.uniforms.d.value.set(k*q4/L,0);p(m2,Rb);m2.uniforms.t.value=Rb.texture;m2.uniforms.d.value.set(0,k*q4/H);p(m2,Ra)}FIN.uniforms.seed.value=(t*24|0)%97*.13;p(FIN,null)}
// ---------- lumières ----------
export const HEM=new THREE.HemisphereLight(0x8fa3c4,0x2c2c3a,1.4);S.add(HEM);
export const CLE=new THREE.DirectionalLight(0xc8d6f0,1.6);CLE.castShadow=true;CLE.shadow.mapSize.set(1536,1536);CLE.shadow.bias=-.0008;CLE.shadow.normalBias=.02;Object.assign(CLE.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:24});S.add(CLE);S.add(CLE.target);
export const PT=[0,1,2,3].map(()=>{const p=new THREE.PointLight(0xffa850,0,7,1.6);S.add(p);return p});
export function lum({hem=1.4,hc=0x8fa3c4,hs=0x2c2c3a,cle=1.6,cc=0xc8d6f0,dir=[2,5,4],cible=[0,0,0],fog=[0x2f3a4e,8,42],pts=[],exp=1,sat=.95,vig=.55,bl=.4,teinte=[1,1,1],noir=0}){HEM.intensity=hem;HEM.color.set(hc);HEM.groundColor.set(hs);CLE.intensity=cle;CLE.color.set(cc);CLE.target.position.set(...cible);CLE.position.set(cible[0]+dir[0]*2,cible[1]+dir[1]*2,cible[2]+dir[2]*2);
 S.fog=S.fog||new THREE.Fog(0,1,2);S.fog.color.set(fog[0]);S.fog.near=fog[1];S.fog.far=fog[2];S.background=S.fog.color;PT.forEach((p,i)=>{const d=pts[i];p.intensity=d?d[3]:0;if(d){p.position.set(d[0],d[1],d[2]);p.color.set(d[4]||0xffa850);p.distance=d[5]||7}});const u=FIN.uniforms;u.exp.value=exp;u.sat.value=sat;u.vig.value=vig;u.bl.value=bl;u.teinte.value.setRGB(...teinte);u.noir.value=noir}
