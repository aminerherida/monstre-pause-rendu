// personnages : grosse tête ronde, visage dessiné, contour épais, bras articulés, mains à doigts
import {THREE,S,PI,cl,lerp,sm,A,G,ell,cyl,cap,lathe,rb,M,dissout,graine} from './base.js';
const FW=768,FH=640,K='#150d16';
export const EM={neutre:{},triste:{brow:.35,bang:.8,mouth:'moue',lid:.12},doux:{mouth:'sourire',brow:.2,bang:.25},joie:{happy:1,mouth:'rire',open:.7,blush:1.3},surpris:{eye:1.14,pup:.62,brow:.9,mouth:'o',open:.7},inquiet:{brow:.6,bang:.9,mouth:'vague',pup:.8},perplexe:{brow:.4,dis:.8,mouth:'biais'},parle:{mouth:'ouvert',open:.6},peur:{eye:1.16,pup:.5,brow:.9,bang:.7,mouth:'vague'},blase:{lid:.4,mouth:'plat'},vide:{lid:.22,mouth:'plat',pup:.9},emu:{brow:.45,bang:.85,mouth:'sourire',wet:1,pup:1.15}};
function visage(F,p,o){const k=JSON.stringify(p);if(F.k===k)return;F.k=k;const g=F.g;g.clearRect(0,0,FW,FH);g.lineCap='round';g.lineJoin='round';const cx=384,ey=262,ex=146,E=Object.assign({eye:1,pup:1,lx:0,ly:0,brow:0,bang:0,dis:0,blush:1,open:0,mouth:'plat',lid:0,tear:0,wet:0},p);
 // maquillage de clown : blanc, losanges, grande bouche rouge, traînées
 if(E.blanc>0){g.globalAlpha=cl(E.blanc);g.fillStyle='#fdfaf6';g.beginPath();g.ellipse(cx,322,322,292,0,0,7);g.fill();g.globalAlpha=1}
 if(E.maq>0){g.globalAlpha=cl(E.maq);const Q=o.maq||['#3a86d8','#e0323c'];for(const s of[-1,1]){const x=cx+s*ex;g.fillStyle=Q[0];g.beginPath();g.moveTo(x,ey-176);g.quadraticCurveTo(x+30,ey-60,x+66,ey);g.quadraticCurveTo(x+26,ey+70,x,ey+158);g.quadraticCurveTo(x-26,ey+70,x-66,ey);g.quadraticCurveTo(x-30,ey-60,x,ey-176);g.fill()}
  g.fillStyle=Q[1];g.beginPath();g.moveTo(cx-150,ey+168);g.quadraticCurveTo(cx,ey+206,cx+150,ey+168);g.quadraticCurveTo(cx+118,ey+300,cx,ey+300);g.quadraticCurveTo(cx-118,ey+300,cx-150,ey+168);g.fill();
  if(E.coul>0){for(const s of[-1,1])for(const [dx,l,w] of[[-44,150,17],[-14,250,24],[20,205,19],[48,120,13]]){g.fillStyle=Q[0];g.globalAlpha=.62*E.coul;g.beginPath();g.roundRect(cx+s*(ex+dx)-w/2,ey+40,w,l*E.coul+40,w/2);g.fill()}g.fillStyle=Q[1];g.globalAlpha=.5*E.coul;g.beginPath();g.ellipse(cx+150,ey+215,74,26,-.5,0,7);g.fill();g.fillRect(cx-70,ey+280,13,60);g.fillRect(cx+34,ey+280,10,44)}g.globalAlpha=1}
 for(const s of[-1,1]){g.fillStyle=o.joue||'rgba(236,112,104,.55)';g.globalAlpha=.75*cl(E.blush,0,1.4);g.beginPath();g.ellipse(cx+s*224,ey+128,46,27,0,0,7);g.fill();g.globalAlpha=1;
  if(o.taches){g.fillStyle='rgba(170,80,50,.7)';for(const [a,b] of[[-18,-6],[2,6],[20,-7]]){g.beginPath();g.arc(cx+s*224+a,ey+122+b,5,0,7);g.fill()}}}
 if(o.age){g.strokeStyle='rgba(120,70,60,.55)';g.lineWidth=6;for(const s of[-1,1]){for(const a of[-.35,0,.35]){g.beginPath();g.moveTo(cx+s*(ex+104),ey+20+a*46);g.lineTo(cx+s*(ex+136),ey+20+a*84);g.stroke()}g.beginPath();g.arc(cx+s*ex,ey+44,84,PI*.3,PI*.7);g.stroke();g.beginPath();g.moveTo(cx+s*62,ey+176);g.quadraticCurveTo(cx+s*92,ey+206,cx+s*82,ey+246);g.stroke()}}
 if(o.cernes){g.fillStyle='rgba(110,70,110,.32)';for(const s of[-1,1]){g.beginPath();g.ellipse(cx+s*ex,ey+66,72,36,0,0,7);g.fill()}}
 for(const s of[-1,1]){const x=cx+s*ex;
  if(E.happy){g.strokeStyle=K;g.lineWidth=16;g.beginPath();g.arc(x,ey+34,62,PI*1.12,PI*1.88);g.stroke();if(o.fem)for(const a of[-.1,.18]){const q=s>0?PI*(1.88+a*.6):PI*(1.12-a*.6);g.beginPath();g.moveTo(x+62*Math.cos(q),ey+34+62*Math.sin(q));g.lineTo(x+86*Math.cos(q),ey+30+86*Math.sin(q));g.lineWidth=9;g.stroke()}}
  else if(E.eye<.14){g.strokeStyle=K;g.lineWidth=15;g.beginPath();g.moveTo(x-64,ey+8);g.quadraticCurveTo(x,ey+36,x+64,ey+8);g.stroke()}
  else{const rx=74*Math.min(1.12,.86+.14*E.eye),ry=84*E.eye,yl=ey-ry+2*ry*E.lid;g.save();g.beginPath();g.rect(x-130,yl,260,400);g.clip();g.fillStyle='#fffdf8';g.beginPath();g.ellipse(x,ey,rx,ry,0,0,7);g.fill();
   g.save();g.beginPath();g.ellipse(x,ey,rx,ry,0,0,7);g.clip();const px=x+E.lx*34-s*4,py=ey+E.ly*34+6,pr=40*E.pup;g.fillStyle='#120b12';g.beginPath();g.ellipse(px,py,pr,pr*1.1,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(px+pr*.36,py-pr*.44,pr*.36,0,7);g.fill();g.beginPath();g.arc(px-pr*.4,py+pr*.42,pr*.16,0,7);g.fill();
   if(E.wet){g.fillStyle='rgba(120,190,245,.85)';g.beginPath();g.ellipse(x,ey+ry*(1.12-.22*E.wet),rx,ry*.42,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.ellipse(x-22,ey+ry*(.86-.1*E.wet),9,5,0,0,7);g.fill()}g.restore();
   g.strokeStyle=K;g.lineWidth=13;g.beginPath();g.ellipse(x,ey,rx,ry,0,0,7);g.stroke();g.restore();
   if(E.lid>0){const d=Math.sqrt(Math.max(0,1-((yl-ey)/ry)**2))*rx;g.strokeStyle=K;g.lineWidth=14;g.beginPath();g.moveTo(x-d,yl);g.lineTo(x+d,yl);g.stroke()}
   if(o.fem){g.strokeStyle=K;g.lineWidth=10;for(const a of[.2,.5]){g.beginPath();g.moveTo(x+s*rx*Math.cos(a),ey-ry*Math.sin(a));g.lineTo(x+s*(rx+24)*Math.cos(a),ey-(ry+22)*Math.sin(a));g.stroke()}}}
  const by=ey-116-E.brow*24-(s>0?E.dis*34:0),b=E.bang*24;g.strokeStyle=o.sourcil||'#2a1a1c';g.lineWidth=o.age?13:12;g.beginPath();g.moveTo(x-s*48,by-b*.9+6);g.quadraticCurveTo(x+s*4,by-22-b*.1,x+s*52,by+b+6);g.stroke()}
 const my=ey+196+(o.barbe?6:0),w=o.kid?40:44;g.strokeStyle=K;g.lineWidth=11;const op=cl(E.open);
 if(o.moust){g.fillStyle=o.moust;g.strokeStyle=K;g.lineWidth=8;g.beginPath();g.moveTo(cx,my-34);g.bezierCurveTo(cx+30,my-62,cx+86,my-44,cx+104,my-12);g.bezierCurveTo(cx+66,my-2,cx+26,my-6,cx,my-20);g.bezierCurveTo(cx-26,my-6,cx-66,my-2,cx-104,my-12);g.bezierCurveTo(cx-86,my-44,cx-30,my-62,cx,my-34);g.fill();g.stroke();g.lineWidth=11}
 const m=E.mouth,yy=my+(o.moust?14:0);
 if(m==='rire'||m==='ouvert'){const h=20+66*op,ww=w*(m==='rire'?1.35:1);g.fillStyle='#6a1c28';g.beginPath();if(m==='rire'){g.moveTo(cx-ww,yy-8);g.quadraticCurveTo(cx,yy+6,cx+ww,yy-8);g.bezierCurveTo(cx+ww*.8,yy+h,cx-ww*.8,yy+h,cx-ww,yy-8)}else{g.moveTo(cx-ww,yy+2);g.quadraticCurveTo(cx,yy-20,cx+ww,yy+2);g.bezierCurveTo(cx+ww*.9,yy+h*.95,cx-ww*.9,yy+h*.95,cx-ww,yy+2)}g.closePath();g.fill();g.save();g.clip();g.fillStyle='#e26a70';g.beginPath();g.ellipse(cx,yy+h*.72,ww*.55,h*.3,0,0,7);g.fill();g.restore();g.stroke()}
 else if(m==='o'){g.fillStyle='#6a1c28';g.beginPath();g.ellipse(cx,yy+4,20+10*op,14+26*op,0,0,7);g.fill();g.stroke()}
 else if(m==='vague'){g.beginPath();for(let i=0;i<=24;i++){const u=i/24*2-1,x=cx+u*w,y=yy+Math.sin(u*PI*3)*7;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
 else if(m!=='rien'){const c={sourire:30,moue:-24,plat:0,biais:6}[m]??0;g.beginPath();g.moveTo(cx-w*(m==='plat'?.6:1),yy-c*.35+(m==='biais'?6:0));g.quadraticCurveTo(cx,yy+c*.75,cx+w*(m==='plat'?.6:1),yy-c*.35-(m==='biais'?14:0));g.stroke()}
 if(E.tear>0)for(const s of[-1,1]){const x=cx+s*(ex+26),y0=ey+74,n=E.tear*190;g.fillStyle='#8fd0ff';g.strokeStyle='#2b5f96';g.lineWidth=5;g.beginPath();g.moveTo(x-9,y0);g.lineTo(x-11,y0+n);g.arc(x,y0+n+4,13,PI,0,true);g.lineTo(x+9,y0);g.closePath();g.fill();g.stroke()}
 F.t.needsUpdate=true}
let NID=1;export const TOUS=[];
export function perso(o){const g=G(),D={id:NID++,u:{value:0},p:{value:-9},c:{value:0}},c={g,o,D,bras:{},coude:{},main:{},jambe:{},ph:o.ph??NID*1.37};const dk={dis:D};
 const mk=o.mains||(o.skin||0xf0cdb4),kid=o.kid,h=o.h||1,Rr=(kid?.305:.32)*(o.tete||1),jl=o.jl||(kid?.24:.34)*h,tl=(kid?.46:.62)*h,sk=o.skin||0xf0cdb4,hem=(kid?.25:.29)*(o.gros||1),ep=(kid?.155:.19)*(o.gros||1);c.Rr=Rr;c.jl=jl;c.tl=tl;
 const AA=(gg,col,x,y,z,p,th=.012,r=null,oo={})=>A(gg,col,x,y,z,p,th,r,{...dk,...oo});c.AA=AA;
 for(const a of[-1,1]){const j=G(a*hem*.42,jl,0,g);AA(cyl(.062,.058,jl+.06,14),o.pant||0x3a3036,0,-jl/2+.05,0,j);AA(ell(.085,.062,.13,18),o.shoe||0x2a1d1c,0,-jl+.055,.045,j,.012);c.jambe[a]=j}
 c.corps=G(0,jl,0,g);const T=o.top||0x7583a6;
 // manteau / robe en cloche, ou pull + ceinture
 const pr=o.robe===false?[[.001,-.03],[ep*1.12,-.03],[ep*1.2,.05],[ep*1.14,tl*.6],[ep*1.02,tl*.84],[ep*.62,tl*.97],[.001,tl]]:[[.001,-.045],[hem*.93,-.045],[hem,-.012],[hem*.97,.04],[lerp(hem,ep,.5),tl*.42],[ep*1.08,tl*.72],[ep*.98,tl*.86],[ep*.62,tl*.97],[.001,tl]];
 c.tronc=AA(lathe(pr,34,.84),T,0,0,0,c.corps,.017);const zf=y=>{const u=y/tl;return (o.robe===false?ep*1.15:lerp(hem,ep*1.06,cl(u/.75)))*.84};c.zf=zf;
 if(o.boutons)for(let i=0;i<3;i++){const y=tl*(.72-i*.24);AA(ell(.02,.02,.012,12),o.boutons,0,y,zf(y)+.004,c.corps,.005)}
 if(o.tablier){const p=new THREE.SphereGeometry(1,20,14,PI*.22,PI*.56,PI*.22,PI*.56);p.scale(hem*1.05,tl*.62,hem*.9);AA(p,o.tablier,0,tl*.30,0,c.corps,.006,null,{side:THREE.DoubleSide})}
 if(o.col){AA(new THREE.TorusGeometry(ep*.6,.036,10,24),o.col,0,tl*.93,0,c.corps,.009,[PI/2,0,0])}
 if(o.echarpe){AA(new THREE.TorusGeometry(ep*.66,.05,10,24),o.echarpe,0,tl*.95,0,c.corps,.011,[PI/2,0,0]);AA(rb(.09,.26,.035,.02),o.echarpe,.07,tl*.74,zf(tl*.72)+.02,c.corps,.010,[-.1,0,.08])}
 if(o.veste){for(const a of[-1,1])AA(rb(.075,tl*.42,.018,.01),o.veste,a*.07,tl*.7,zf(tl*.6)-.012,c.corps,.006,[-.22,0,a*-.28]);AA(rb(.05,tl*.36,.014,.01),o.cravate||0x8c2f35,0,tl*.70,zf(tl*.62)-.012,c.corps,.005,[-.2,0,0])}
 if(o.bretelles)for(const a of[-1,1])AA(rb(.034,tl*.72,.014,.006),o.bretelles,a*.09,tl*.52,zf(tl*.5)+.0,c.corps,.004,[-.12,0,0]);
 const lb=(kid?.215:.30)*h*(o.lb||1),rbr=kid?.052:.06;c.lb=lb;
 for(const a of[-1,1]){const b=G(a*ep*.98,tl*.83,0,c.corps);AA(cap(rbr,lb,14),o.manche??T,0,-lb/2,0,b,.012);const e=G(0,-lb,0,b);AA(cap(rbr*.95,lb*.85,14),o.manche??T,0,-lb*.42,0,e,.012);const m=G(0,-lb*.98,0,e);
  AA(ell(.052,.05,.038,16),mk,0,-.022,0,m,.010);for(let i=0;i<4;i++)AA(cap(.0145,.032,8),mk,-.032+i*.0215,-.074+Math.abs(i-1.5)*.004,.004,m,.007);AA(cap(.0155,.026,8),mk,-a*.052,-.03,.012,m,.007,[0,0,-a*.75]);c.bras[a]=b;c.coude[a]=e;c.main[a]=m;c.dgt=c.dgt||{};c.dgt[a]=m.children.slice(1,5)}
 // tête
 c.cou=G(0,tl*.95,0,c.corps);const hy=Rr*.93;c.hy=hy;const tg=G(0,hy,0,c.cou);c.tete=tg;
 AA(ell(Rr*1.07,Rr,Rr*.98,40),sk,0,0,0,tg,.019);for(const a of[-1,1]){AA(ell(Rr*.17,Rr*.22,Rr*.12,16),sk,a*Rr*1.08,-Rr*.1,-Rr*.05,tg,.014)}
 const HA=o.hair??0x5a3826,capg=(r,th0,tilt,sy=1)=>{const q=new THREE.SphereGeometry(Rr*r,40,20,0,PI*2,0,th0);q.scale(1.07,sy,1);q.rotateX(tilt);return q};
 const mch=(x,y,z,a,b,d,rz=0,rx=0)=>AA(ell(Rr*a,Rr*b,Rr*d,20),HA,x*Rr,y*Rr,z*Rr,tg,.013,[rx,0,rz]);
 const st=o.style;
 if(st==='homme'){AA(capg(1.05,1.32,-.42),HA,0,0,0,tg,.014,null,{side:THREE.DoubleSide});if(!o.chapeau&&!o.casquette){mch(.24,.86,.34,.72,.3,.5,-.16);mch(-.52,.8,.3,.42,.26,.46,.42)}mch(0,-.06,-.42,1.02,.68,.62);for(const a of[-1,1])mch(a*1.03,.18,.02,.1,.36,.2)}
 if(st==='mamie'){AA(capg(1.06,1.42,-.34),HA,0,0,0,tg,.014,null,{side:THREE.DoubleSide});mch(.4,.74,.46,.62,.26,.4,-.42);mch(-.4,.74,.46,.62,.26,.4,.42);mch(0,1.2,-.22,.4,.36,.4);for(const a of[-1,1])mch(a*1.02,.2,-.05,.13,.42,.3)}
 if(st==='femme'){AA(capg(1.06,1.5,-.42),HA,0,0,0,tg,.014,null,{side:THREE.DoubleSide});mch(.34,.8,.42,.68,.24,.4,-.36);mch(-.5,.72,.42,.44,.22,.4,.55);mch(0,-.02,-.62,1.02,1.0,.5);for(const a of[-1,1])mch(a*1.0,-.28,-.2,.24,.74,.42,a*.06)}
 if(st==='chignon'){AA(capg(1.06,1.42,-.34),HA,0,0,0,tg,.014,null,{side:THREE.DoubleSide});mch(0,1.12,-.25,.38,.34,.38)}
 if(st==='gosse'){AA(capg(1.05,1.4,-.4),HA,0,0,0,tg,.014,null,{side:THREE.DoubleSide});for(const [x,y,z,a,b,r] of[[-.55,.76,.44,.3,.22,.5],[-.15,.86,.5,.32,.2,.15],[.28,.86,.48,.34,.2,-.2],[.62,.7,.4,.28,.22,-.6],[.05,.97,.12,.42,.15,.2]])mch(x,y,z,a,b,.3,r)}
 if(st==='couettes'){AA(capg(1.05,1.42,-.36),HA,0,0,0,tg,.014,null,{side:THREE.DoubleSide});mch(.36,.76,.46,.6,.22,.36,-.4);mch(-.36,.76,.46,.6,.22,.36,.4);for(const a of[-1,1]){mch(a*1.22,.02,-.2,.26,.44,.26,a*.25);AA(ell(Rr*.12),o.elast||0xd8483a,a*1.12*Rr,.36*Rr,-.2*Rr,tg,.010)}}
 if(o.bonnet){AA(capg(1.13,1.36,-.2,1.05),o.bonnet,0,Rr*.04,0,tg,.016,null,{side:THREE.DoubleSide});AA(new THREE.TorusGeometry(Rr*1.03,Rr*.15,14,36),o.bonnet,0,Rr*.36,Rr*.06,tg,.014,[PI/2-.2,0,0]);AA(ell(Rr*.24),0xf3ead8,0,Rr*1.24,-Rr*.2,tg,.013)}
 if(o.chapeau){AA(cyl(Rr*1.62,Rr*1.62,Rr*.1,36),o.chapeau,0,Rr*.60,0,tg,.014,[-.1,0,0]);AA(lathe([[.001,Rr*.95],[Rr*.5,Rr*.95],[Rr*.95,Rr*.84],[Rr*1.05,.02],[.001,0]],32),o.chapeau,0,Rr*.6,0,tg,.014,[-.1,0,0]);AA(cyl(Rr*1.02,Rr*1.03,Rr*.16,32),0x241c22,0,Rr*.73,-.01,tg,0,[-.1,0,0])}
 if(o.casquette){AA(capg(1.1,1.3,-.2,1.0),o.casquette,0,Rr*.05,0,tg,.014,null,{side:THREE.DoubleSide});AA(ell(Rr*.66,Rr*.07,Rr*.42,24),o.casquette,0,Rr*.5,Rr*.98,tg,.012,[.2,0,0])}
 if(o.barbe){AA(ell(Rr*.34,Rr*.36,Rr*.22,18),o.barbe,0,-Rr*.9,Rr*.52,tg,.012)}
 // visage
 const cv=document.createElement('canvas');cv.width=FW;cv.height=FH;const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;c.F={g:cv.getContext('2d'),t};const vm=new THREE.MeshLambertMaterial({map:t,transparent:true,depthWrite:false});dissout(vm,D);const vg=new THREE.SphereGeometry(Rr*1.008,48,32,PI/2-.95,1.9,.85,1.5);vg.scale(1.07,1,.98);const f=new THREE.Mesh(vg,vm);f.renderOrder=3;tg.add(f);
 // gouttes : perles blanches qui roulent sur la tête et tombent sur les épaules
 const r=graine(NID*991+7);c.gt=[];const gm=new THREE.MeshBasicMaterial({color:0xdfeaf6});for(let i=0;i<34;i++){const q=.7+r()*.6,m=new THREE.Mesh(ell(.0095*q,.0165*q,.0085*q,8),gm);m.userData={az:r()*PI*2,ph:r(),v:.22+r()*.4,q};m.visible=false;(i<24?tg:c.corps).add(m);c.gt.push(m)}
 c.mouille=0;g.visible=false;TOUS.push(c);return c}
// pièces de clown attachées au personnage : nez, touffes, fraise, chaussures géantes
export function costume(c,t=0xe8602c,f=[0xfdf6ea,0xe0484e]){const R=c.Rr,K={};K.nez=G(0,-.09*R,.99*R,c.tete);c.AA(ell(.185*R,.175*R,.165*R,24),0xe2222c,0,0,.05*R,K.nez,.012);A(ell(.045*R,.03*R,.02*R,10),0xffc8c4,.06*R,.08*R,.19*R,K.nez,0);
 K.tou=G(0,0,0,c.tete);for(const a of[-1,1])for(const [x,y,z,r] of[[1.06,.30,-.05,.27],[1.20,.08,-.10,.27],[1.10,-.18,-.12,.25],[.96,.56,-.14,.25],[1.02,.10,-.42,.31]])c.AA(ell(r*R,r*R*.95,r*R,16),t,a*x*R,y*R,z*R,K.tou,.012);
 K.fra=G(0,c.tl*.93,0,c.corps);for(let i=0;i<14;i++){const a=i/14*PI*2;c.AA(ell(.058,.030,.075,12),f[i%2],Math.sin(a)*.165,.0,Math.cos(a)*.15,K.fra,.007,[0,a,0])}
 K.ch=[-1,1].map(a=>{const g=G(a*.035,-c.jl,0,c.jambe[a]);c.AA(ell(.098,.080,.215,24),0xe0323c,0,.080,.105,g,.013);c.AA(ell(.080,.062,.075,18),0xf6c03a,0,.072,.275,g,.010);for(const q of[-1,1])c.AA(ell(.045,.020,.022,10),0xfdf6ea,q*.035,.160,.09,g,.006,[0,0,q*.4]);return g});c.KL=K;c.K=null;return c}
export function appliquer(c){const K=c.KL;if(!K)return;const k=c.K||{},v=(g,s)=>{g.visible=s>.01;g.scale.setScalar(Math.max(s,.01))};v(K.nez,k.nez||0);v(K.tou,k.tou||0);v(K.fra,k.fra||0);K.ch.forEach(g=>v(g,k.ch||0));if(k.blanc)c.em.blanc=k.blanc;if(k.maq)c.em.maq=k.maq;if(k.coul)c.em.coul=k.coul}
// pose de base, puis réglages
export function pose(c,x,z,ry=0,em='neutre',y=0){c.g.visible=true;c.g.position.set(x,y,z);c.g.rotation.set(0,ry,0);c.corps.rotation.set(0,0,0);c.corps.position.set(0,c.jl,0);c.cou.rotation.set(0,0,0);for(const a of[-1,1]){c.bras[a].rotation.set(0,0,a*.14);c.coude[a].rotation.set(-.12,0,0);c.main[a].rotation.set(0,0,0);c.main[a].scale.setScalar(1);index(c,a,0);c.jambe[a].rotation.set(0,0,0)}c.em={...EM[em]};c.mouille=0;c.D.u.value=0;c.D.p.value=-9;c.D.c.value=0;c.parle=0;c.clin=1;c.assis=0;return c}
export function index(c,a,on){c.dgt[a].forEach((f,i)=>{const id=a>0?0:3;f.scale.set(1,on?(i===id?1.35:.45):1,1);f.position.y=-.074+Math.abs(i-1.5)*.004+(on?(i===id?-.012:.03):0);f.position.z=on&&i!==id?.022:.004})}
export function assis(c,x,z,ry,em='neutre',siege=.26){pose(c,x,z,ry,em,siege+.045-c.jl);c.assis=1;for(const a of[-1,1])c.jambe[a].rotation.x=-1.45;return c}
export const bras=(c,a,x,z=.14,coude=-.12,y=0)=>{c.bras[a].rotation.set(x,y*a,z*a);c.coude[a].rotation.set(coude,0,0)};
// cinématique inverse : pose la main du côté a sur un point du monde
const V=()=>new THREE.Vector3();
export function vise(c,a,x,y,z,plie=1){c.g.updateMatrixWorld(true);const p=c.corps.worldToLocal(V().set(x,y,z)).sub(c.bras[a].position);const l1=c.lb,l2=c.lb*.98+.03,d=cl(p.length(),.05,(l1+l2)*.995),dir=p.clone().normalize();const A1=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),pole=(plie<0?V().set(a*1.0,.30,-.35):V().set(a*.55*plie,-1,-.35)).projectOnPlane(dir).normalize();const u=dir.clone().multiplyScalar(Math.cos(A1)).addScaledVector(pole,Math.sin(A1));
 const e=u.clone().multiplyScalar(l1),w=dir.clone().multiplyScalar(d).sub(e).normalize();const dn=V().set(0,-1,0),q=new THREE.Quaternion().setFromUnitVectors(dn,u);c.bras[a].quaternion.copy(q);const wl=w.clone().applyQuaternion(q.clone().invert());c.coude[a].quaternion.setFromUnitVectors(dn,wl)}
export function marche(c,t,v=1,amp=.55){const w=t*v*PI*2;for(const a of[-1,1]){c.jambe[a].rotation.x=Math.sin(w+(a>0?PI:0))*amp;c.bras[a].rotation.x=Math.sin(w+(a>0?0:PI))*amp*.7}c.corps.position.y=c.jl+Math.abs(Math.cos(w))*.022;c.corps.rotation.z=Math.sin(w)*.025}
export function vit(c,t){const p=c.ph;c.corps.scale.set(1,1+Math.sin(t*2.1+p)*.006,1);c.cou.rotation.z+=Math.sin(t*1.1+p)*.014;c.cou.rotation.x+=Math.sin(t*1.7+p)*.01;const e={...c.em};if(c.clin&&!e.happy){const b=(t*.31+p*.173)%1;if(b<.036)e.eye=.05}if(c.parle)e.open=.25+.75*Math.abs(Math.sin(t*13+p)*Math.sin(t*5.3+p));for(const k of['blanc','maq','coul','open','lx','ly','tear','wet','eye','brow','bang'])if(e[k]!=null)e[k]=Math.round(e[k]*40)/40;if(!window.VERIF)visage(c.F,e,c.o);
 const R1=c.Rr;c.gt.forEach((m,i)=>{m.visible=c.mouille>0&&i%10<c.mouille*10;if(!m.visible)return;const u=m.userData,k=(u.ph+t*u.v*.32)%1;if(i<24){const th=.5+k*2.1,az=u.az+.05*Math.sin(t*2+i);const rr=R1*(th<1.25?1.075:1.012);m.position.set(Math.cos(az)*Math.sin(th)*rr*1.07,Math.cos(th)*rr,Math.sin(az)*Math.sin(th)*rr*.98);m.scale.setScalar(sm(0,.1,k)*(1-sm(.93,1,k)))}else{const y=c.tl*(.8-k*.75),az=PI/2+(u.az-PI)*.32,rr=c.zf(y)/.84+.004;m.position.set(Math.cos(az)*rr,y,Math.sin(az)*rr*.84);m.scale.setScalar(sm(0,.1,k)*(1-sm(.93,1,k)))}})}
