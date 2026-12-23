// contrôle des collisions : personnage/personnage, bras/tête, personnage/décor. window.collisions(t) -> liste
import {THREE,MURS} from './base.js';
import {TOUS} from './persos.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
function boules(c){c.g.updateMatrixWorld(true);const B=[],R=c.Rr,add=(o,x,y,z,r,k)=>B.push({p:o.localToWorld(V(x,y,z)),r,k});
 add(c.tete,0,0,0,R*1.02,'tete');const lz=u=>c.zf(u*c.tl);for(const u of[.06,.3,.55,.78])add(c.corps,0,u*c.tl,0,lz(u)*1.0,'corps');
 for(const a of[-1,1]){const s=a>0?'D':'G';for(const u of[.35,.7,1])add(c.bras[a],0,-c.lb*u,0,.058,'bras'+s);for(const u of[.35,.7])add(c.coude[a],0,-c.lb*u,0,.056,'avb'+s);add(c.main[a],0,-.045,0,.05,'main'+s);add(c.jambe[a],0,-c.jl*.5,0,.06,'jambe'+s)}return B}
export function collisions(){const L=[],P=TOUS.filter(c=>c.g.visible&&c.D.u.value<.6&&!c.fantome).map(c=>[c,boules(c)]);const petit=k=>/bras|avb|main/.test(k);
 for(let i=0;i<P.length;i++){const [c,B]=P[i];
  for(const x of B)if(/avb|main/.test(x.k))for(const y of B)if(y.k==='tete'){const e=x.r+y.r-x.p.distanceTo(y.p);if(e>.055)L.push([c.nom,x.k,c.nom,'sa tete',+e.toFixed(3)])}
  for(let j=i+1;j<P.length;j++)for(const x of B)for(const y of P[j][1]){const e=x.r+y.r-x.p.distanceTo(y.p),tol=petit(x.k)||petit(y.k)?.06:.012;if(e>tol)L.push([c.nom,x.k,P[j][0].nom,y.k,+e.toFixed(3)])}
  const cp=B[0].p;for(const o of MURS){if(!o.w){const bb=o.b.clone().applyMatrix4(o.i.clone().invert());o.w=bb.getBoundingSphere(new THREE.Sphere())}if(o.w.center.distanceToSquared(cp)>(o.w.radius+1.9)**2)continue;let g=o.l,vu=true;for(let q=g;q;q=q.parent)if(!q.visible)vu=false;if(!vu)continue;for(const x of B){const l=x.p.clone().applyMatrix4(o.i),q=o.b.clampPoint(l,V()),e=x.r-l.distanceTo(q);const tol=petit(x.k)?.05:x.k[0]==='j'?.05:.02;if(e>tol&&!(c.assis&&/corps|jambe/.test(x.k)))L.push([c.nom,x.k,'DECOR',o.c+' h'+(new THREE.Vector3().applyMatrix4(o.i.clone().invert()).y).toFixed(2),+e.toFixed(3)])}}}
 return L}
