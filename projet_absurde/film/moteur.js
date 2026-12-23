// boucle commune : charge le film demandé (?film=frigo), affiche une image à l'instant T
import {THREE,S,cam,L,H,cl} from './base.js';import {debut,cadre} from './kit.js';import {render as post} from './post.js';import {G} from './ville.js';
const q=new URLSearchParams(location.search);const F=await import('./f_'+q.get('film')+'.js');
S.fog=new THREE.Fog(0xc4e6ff,45,210);
window.rendreImage=T=>{debut();for(const c of F.PERSOS)c.g.visible=false,c.tph&&(c.tph.visible=false);G.all.visible=false;const SH=F.SH;let k=0;for(let i=0;i<SH.length;i++)if(T>=SH[i][0]-1e-6)k=i;const t0=SH[k][0],t1=k+1<SH.length?SH[k+1][0]:F.FIN;const o=SH[k][1](cl((T-t0)/(t1-t0),0,1),T,t0,t1)||{};if(G.all.visible)G.anim(T);cam.aspect=L/H;cam.updateProjectionMatrix();cadre(cam,L/H);post(S,cam,T,{bloom:o.bloom??0.26,sat:o.sat??1.16});return{T,plan:k+1}};
window.SHT=[...F.SH.map(s=>s[0]),F.FIN];window.pret=true;
