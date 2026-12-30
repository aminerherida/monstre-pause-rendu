// S05 — LE RÊVE
voixDe({P:[pere,pereJ]});
const VE=velo(),CHN=chien(),BA=balle(0xe0484e),VAL=valise(),RV=reveil(),SC=sacP(2);
const nuage=f=>objet(g=>{const w=520,h=400,m=txt(w,h,(c)=>{c.clearRect(0,0,w,h);const L=[[150,220,88],[250,140,100],[370,170,92],[400,250,80],[270,270,96]];for(const [k,s] of[['#1c1426',14],['#fff8ea',0]]){c.fillStyle=k;for(const [x,y,r] of L){c.beginPath();c.arc(x,y,r+s,0,7);c.fill()}for(const [x,y,r] of[[130,340,24],[84,378,14]]){c.beginPath();c.arc(x,y,r+s*.6,0,7);c.fill()}}f(c)}),q=new THREE.MeshBasicMaterial({map:m.map,color:0xc4c0d0,transparent:true,depthWrite:false});const p=plan(.86,.66,q,0,0,0,g);p.renderOrder=20;g.q=q});
const dV=c=>{c.lineWidth=13;c.lineCap='round';c.strokeStyle='#2a2630';for(const x of[190,345]){c.beginPath();c.arc(x,250,46,0,7);c.stroke()}c.strokeStyle='#d83038';c.lineWidth=16;c.beginPath();c.moveTo(190,250);c.lineTo(235,170);c.lineTo(325,170);c.lineTo(268,250);c.lineTo(190,250);c.moveTo(268,250);c.lineTo(235,170);c.moveTo(345,250);c.lineTo(318,140);c.stroke();c.strokeStyle='#2a2630';c.beginPath();c.moveTo(212,152);c.lineTo(252,152);c.moveTo(300,134);c.lineTo(338,142);c.stroke()};
const dP=c=>{c.fillStyle='#2a2f58';c.fillRect(205,95,130,205);c.fillStyle='#c88a4a';c.fillRect(222,112,96,188);c.fillStyle='#ffd880';c.beginPath();c.arc(300,212,9,0,7);c.fill();c.fillStyle='#fff';c.font='bold 34px "DejaVu Sans", Arial';c.textAlign='center';c.fillText('SAM',270,165)};
const N1=nuage(dV),N2=nuage(dP);
const bulle=(o,t,x,y,z,s=1)=>{met(o,x,y+.02*Math.sin(t*2.2),z,0,0,0,s)};
const DO=(c,x,y,z,o)=>{dort(c,x,y,z,o);relax(c);c.g.rotation.set(-PI/2,-PI/2,0)};
// le couloir du rêve
const XC=5400,COUL=objet(g=>{bx(1.9,.05,8,0x6a5078,0,-.025,1.2,g,0);for(const q of[-1,1]){bx(.08,2.7,8,0x46507e,q*.95,1.35,1.2,g,.010);bx(.10,.30,8,0x2c3258,q*.93,.15,1.2,g,0);for(let i=0;i<3;i++){const f=G(q*.90,1.55,-.6+i*1.5,g);A(rb(.03,.42,.34,.01),0xd6a640,0,0,0,f,.006);bx(.035,.32,.24,0xcfe0ec,-q*.006,0,0,f,0)}}bx(1.9,2.7,.08,0x525c8c,0,1.35,-2.05,g,0);bx(1.9,.06,8,0x2a3058,0,2.7,1.2,g,0);bx(1.0,2.06,.08,0xe8dcc4,0,1.03,-1.99,g,.010);const v=bx(.82,1.92,.05,0xffe2a0,0,.96,-1.95,g,0);v.material=new THREE.MeshBasicMaterial({color:0xffdf9a});const d=G(-.41,0,-1.92,g);g.D=d;A(rb(.82,1.92,.06,.02),0xb8763a,.41,.96,0,d,.010);A(rb(.60,.66,.02,.02),0xa4662e,.41,1.42,.032,d,.004);A(rb(.60,.70,.02,.02),0xa4662e,.41,.50,.032,d,.004);A(ell(.04),0xf0c84a,.74,.94,.06,d,.005);plan(.40,.16,txt(400,160,(c,w,h)=>{c.fillStyle='#fff6e0';c.fillRect(0,0,w,h);c.fillStyle='#4f9a62';c.textAlign='center';c.font='bold 104px "DejaVu Sans", Arial';c.fillText('SAM',w/2,118)}),.41,1.42,.05,d);bx(.7,.012,5.2,0xa03c48,0,.008,1.6,g,0)});
const COU=(t,o=0)=>{int('yvo','n',{cible:[XC,0,0],hem:1.05,hc:0xa8a4ec,cle:.55,exp:1.18,vig:.72,teinte:[.94,.97,1.12],pts:[[XC,1.2,-1.2,1.8+2.2*o,0xffd080,5],[XC,2.1,1.6,1.1,0x9aa8ff,5]]});met(COUL,XC,0,0);COUL.D.rotation.y=1.35*o};
const DOS=(t,z,m=1)=>{va(pereJ,t,XC-.08,z,PI,'triste',{},m?.9:0,m?.26:0);mainL(pereJ,-1,-.26,.02,.02);const p=dMain(pereJ,-1);met(VAL,p.x,p.y-.40,p.z,PI/2)};
// chambre du père : lit2 à la distance e du grand lit ; Sam couché dans lit2
const L2=(e=.55)=>{lit2();SCN.pe.l2.position.z=e;return PE},ZS=e=>LZ+1.14+e;
const NU=(t,o={})=>pe('n',{hem:1.18,pts:[[PE+1.3,1.7,.9,2.0,0xffc890,5]],...o});
const DORT=(t,e=.55,o={})=>{NU(t,o);L2(e);DO(pere,PE+.12,.465,LZ);DO(sam,PE+.12,.465,ZS(e));pere.fantome=sam.fantome=1};
const MAL=(t,e='doux',o={},m='j')=>{pe(m,m==='n'?{hem:1.18,pts:[[PE+1.3,1.7,.9,2.0,0xffc890,5]]}:{});lit_(pere,PE+LX+.50,LZ,e,o);pere.fantome=1};
const SAMD=(t,e='inquiet',o={})=>{st(sam,PE+LX-.55,-.42,1.15,e,o);vers(sam,PE+LX+.5,LZ,.35,.02);vers(pere,PE+LX-.55,-.42,.62,-.10);sam.fantome=1};
const RVE=(o={})=>rue('jour',0,{...SOUV,hem:2.05,exp:.98,vig:.70,...o});
const ROULE=(t,x,z,k=1,a=0)=>{met(VE,x,0,z,0,0,.10*Math.sin(t*5)*k);assis(samk,x,z-.12,0,'joie',.44);em(samk,'joie',{happy:0,mouth:'ouvert'});samk.fantome=1;samk.g.rotation.z=.10*Math.sin(t*5)*k;samk.jambe[1].rotation.x=-1.1+.35*Math.sin(t*7);samk.jambe[-1].rotation.x=-1.1-.35*Math.sin(t*7);samk.g.updateMatrixWorld(true);for(const q of[-1,1])vise(samk,q,x+q*.14,.60,z+.18,1.2)};
const TOMBE=(t,x,z,o={})=>{met(VE,x-.55,.10,z-.12,.5,0,PI/2-.12);auSol(samk,x+.12,z+.10,.15,'triste',{wet:.8,mouth:'moue',...o});samk.fantome=1};
P(0,'',(t,u)=>{DORT(t);bulle(N1,t,PE+.95,1.62,-.45,1.15);K(PE+1.02,1.02,-.6,3.6,u,{f:46,dy:.18})});
P(0,'le rêve',(t,u)=>{DORT(t);bulle(N1,t,PE+lerp(1.05,1.25,e01(u,0,.8)),lerp(1.45,1.40,u),lerp(-1.1,-.05,e01(u,0,.8)),1);K(PE+1.22,.92,-.5,2.9,u,{f:44,dy:.26})});
P(1,'',(t,u)=>{RVE();ROULE(t,Q+.05,lerp(1.2,2.3,u));K(Q+.05,.72,1.9,3.5,u,{f:44})});
P(1,'qui tombe',(t,u,s)=>{RVE();TOMBE(t,Q,2.2,{open:.4,mouth:'ouvert'});secoue(t,W(1,'qui tombe'),.03);K(Q-.12,.48,2.2,2.6,u,{f:43})});
P(2,'',(t,u)=>{ext('de','nuit',t,{hem:1.35,exp:1.16});st(hugo,DE-.85,1.1,.55,'blase',{lx:.4});st(lina,DE+.85,1.1,-.55,'doux',{lx:-.4});croise(hugo);ventre(lina);K(DE,1.08,.9,5.0,u,{f:47})});
P(2,'dorment',(t,u)=>{ext('de','nuit',t,{hem:1.35,exp:1.16});SCN.de.m[0].P.rotation.y=1.75;SCN.de.m[1].P.rotation.y=1.75;st(hugo,DE-1.82,-.45,PI/2-.55,'doux',{},.3);st(lina,DE+1.82,-.45,-PI/2+.55,'doux',{},.3);hugo.fantome=lina.fantome=1;mainL(hugo,1,.24,1.05+.05*Math.sin(t*8),.24);mainL(lina,-1,-.24,1.05+.05*Math.sin(t*8+1),.24);K(DE,1.25,-.5,7.4,u,{f:60,dy:.03})});
P(3,'',(t,u)=>{gar('n',{hem:1.3,hc:0xc8c4e4});DO(bruno,GA-1.15,.17,.62);bruno.fantome=1;met(MAT,GA-.45,0,.62);met(CHN,GA-.45,-.10,1.12,PI/2);CHN.h.rotation.x=.45;CHN.anim&&CHN.anim(t*.2);K(GA-.10,.50,.7,3.3,u,{f:44,dy:.20})});
P(3,'toutes les',(t,u)=>{RVE({hc:0xfff0d8});court(bruno,t,Q-.35,lerp(.9,2.1,u),.10,'joie',{happy:0,mouth:'ouvert'});met(CHN,Q+.38,.04+.10*Math.abs(Math.sin(t*9)),lerp(1.0,2.2,u),-.1);CHN.anim&&CHN.anim(t);met(BA,Q+.02,.08+.35*Math.abs(Math.sin(t*4)),lerp(1.7,3.0,u),0,t*8);K(Q,.80,2,3.9,u,{f:45})});
P(3,'il se',(t,u)=>{gar('j');st(bruno,GA-.35,.45,.05,'joie',{happy:0,mouth:'sourire'});leve(bruno,1.35,.36);met(CHN,GA+.30,.0,.70,-.4);CHN.anim&&CHN.anim(t);K(GA-.10,.98,.5,3.6,u,{f:45})});
P(4,'',(t,u)=>{rue('jour',t);as(sam,Q+2.42,5.2,-PI/2+.75,'doux',{eye:.05});sam.clin=0;tete(sam,.18,.1,.12);bulle(N3,t,Q+1.95,1.62,5.35,.9);K(Q+2.0,.98,5.3,3.4,u,{f:45,dx:-.14})});
P(4,'jai rêvé',(t,u)=>{boul({...SOUV,vig:.78,hem:1.95});st(sam,BO-.35,-.35,.35,'joie',{happy:0,mouth:'sourire'});mainL(sam,1,.24,1.02+.05*Math.sin(t*7),.22);lueurs(t,BO-.35,.9,.9,1.6,0xffa0b8,.5);K(BO-.28,1.12,-.3,2.6,u,{f:42,av:.14})});
P(4,'jai pas',(t,u)=>{rue('jour',t);st(sam,Q+.10,2.2,.05,'perplexe',{lx:.4,mouth:'biais'});ouvre(sam,1);K(Q+.10,1.10,2.2,2.6,u,{f:42})});
P(5,'',(t,u)=>{MAL(t,'neutre',{lx:-.3},'n');st(sam,PE-1.05,.30,.55,'triste');vers(sam,PE+1.1,-1.2,.45);met(VAL,PE-.62,0,.62,-.2);K(PE-.10,.98,-.2,5.3,u,{f:47})});
P(5,'il est',(t,u)=>{MAL(t,'vide',{lx:.2},'n');vers(pere,PE+.4,2,.55,.05);K(PE+1.05,1.02,-1.2,2.4,u,{f:43,dx:-.10,dy:.08})});
P(5,'il a oublié',(t,u,s)=>{MAL(t,'perplexe',{lx:-.4},'n');SAMD(t,'triste',{wet:.4});K(PE+.55,1.05,-.8,3.7,u,{f:44})});
P(5,'le matin',(t,u)=>{MAL(t,'doux',{lx:-.4});SAMD(t,'doux');mainL(sam,1,.12,.45,.30);K(PE+.55,1.05,-.8,3.8,u,{f:45})});
P(6,'',(t,u)=>{MAL(t,'doux',{lx:-.3,brow:.4});vers(pere,PE+.35,.6,.75,0);K(PE+1.05,1.02,-1.2,2.0,u,{f:42,dx:-.16})});
P(6,'vous êtes',(t,u)=>{MAL(t,'doux',{lx:-.4});SAMD(t,'triste',{wet:.7,mouth:'sourire',lx:.3});sam.g.rotation.y=.55;K(PE+.22,1.12,-.4,2.1,u,{f:42})});
P(7,'',(t,u)=>{DORT(t);bulle(N1,t,PE+.95,1.55,-.55,1.05);K(PE+1.05,.98,-.6,3.3,u,{f:45,dy:.22,av:.16})});
P(7,'et dans',(t,u)=>{RVE();st(pereJ,Q-.30,2.0,.35,'joie',{happy:0,mouth:'sourire'});st(samk,Q+.32,2.15,-.30,'joie',{happy:0,mouth:'sourire'});versP(pereJ,samk,.4,.25);versP(samk,pereJ,.4,-.25);pereJ.fantome=samk.fantome=1;const p=samk.tete.localToWorld(V(-.08,.30,.02));vise(pereJ,1,p.x,p.y,p.z,1.1);lueurs(t,Q,.7,2.2,.9,0xffe2a0,.5);K(Q,.94,2,3.2,u,{f:44})});
P(8,'',(t,u)=>{RVE();met(VE,Q-.05,0,2.2,-.95);lueurs(t,Q,.45,2.2,1.0,0xffe2a0,.35);K(Q,.45,2.2,2.3,u,{f:42,dy:.12})});
P(8,'un petit',(t,u,s)=>{RVE();if(s<.65)ROULE(t,Q,lerp(1.7,2.1,s/.65),2.2);else TOMBE(t,Q,2.2,{mouth:'ouvert',open:.4});K(Q-.05,.60,2.2,3.0,u,{f:43})});
P(8,'et quelquun',(t,u)=>{RVE();court(pereJ,t,Q-.10,lerp(-.8,1.3,u),0,'peur',{mouth:'ouvert'});K(Q,.95,1.3,4.1,u,{f:45,av:.05})});
P(8,'le petit garçon',(t,u)=>{RVE();SOIN(t);K(Q,.62,2.1,2.9,u,{f:43,dy:.10})});
P(8,'vu par',(t,u)=>{RVE();SOIN(t);em(samk,'emu',{wet:.8,mouth:'sourire'});samk.g.rotation.y=-.1;pereJ.g.visible=false;tete(samk,-.18,-.1);K(Q+.30,.62,2.2,1.7,u,{f:41,dy:.16})});
P(9,'',(t,u)=>{MAL(t,'perplexe',{lx:-.4});SAMD(t,'triste',{mouth:'sourire'});mainL(pere,-1,-.16,.70,.34);K(PE+.55,1.05,-.8,3.7,u,{f:44})});
P(9,'la nuit',(t,u)=>{RVE();LACET(t);K(Q+.02,.62,2.1,2.9,u,{f:43,dy:.10})});
P(9,'il me fait',(t,u)=>{RVE();LACET(t);K(Q-.02,.46,2.2,1.9,u,{f:42,dy:.12})});
P(10,'',(t,u,s)=>{DORT(t,.55,{hem:1.0});const k=s<1.4;bulle(k?N1:N2,t,PE+.95,1.55,-.5,1.1);em(sam,'inquiet',{eye:.05});K(PE+1.08,.98,-.6,3.2,u,{f:44,dy:.24})});
P(10,'un couloir',(t,u)=>{COU(t);DOS(t,lerp(1.7,1.1,u));K(XC,1.15,.6,4.6,u,{f:50,dx:0,dy:.03})});
P(10,'une valise',(t,u)=>{COU(t);DOS(t,.6);K(XC+.16,.42,.6,2.1,u,{f:42,dx:0,dy:.12})});
P(10,'et la porte',(t,u)=>{COU(t);K(XC,1.18,-1.9,lerp(2.9,2.3,u),0,{f:44,dx:0,dy:.0})});
P(10,'il tend',(t,u,s)=>{COU(t);DOS(t,-1.05,0);const k=e01(s,.1,.8);if(k>.02)vise(pereJ,1,XC+.30,lerp(.6,.98,k),lerp(-1.1,-1.72,k),1.2);K(XC+.10,1.12,-1.2,2.5,u,{f:44,dx:.14,dy:.05,av:.16})});
P(10,'et je me',(t,u)=>{NU(t);L2(.55);lit_(sam,PE+LX+.50,ZS(.55),'peur',{open:.5});DO(pere,PE+.12,.465,LZ);sam.fantome=pere.fantome=1;tete(sam,0,.62);secoue(t,W(10,'et je me'),.02);K(PE+1.10,1.0,-.2,2.6,u,{f:43,dy:.08})});
P(11,'',(t,u)=>{NU(t);L2(.55);DO(pere,PE+.12,.465,LZ);as(sam,PE+.20,.62,.10,'triste',{wet:.4,ly:-.3},.46);sam.fantome=1;K(PE+.40,.92,.4,3.1,u,{f:45})});
P(11,'celle où',(t,u)=>{rue('nuit',t,{hem:1.25});va(pereJ,t,Q+.05,lerp(1.4,-.4,u),PI,'triste',{},1.0,.30);mainL(pereJ,-1,-.26,.02,.02);const p=dMain(pereJ,-1);met(VAL,p.x,p.y-.40,p.z,PI/2);neige(t,{x:Q,z:1,w:7,h:4.5,d:8,v:.5});K(Q+.05,1.05,.8,4.4,u,{f:46,av:.02})});
P(11,'il y a huit',(t,u)=>{rue('nuit',t,{hem:1.75,hc:0xd8d4f4,exp:1.15});neige(t,{x:Q,z:1.5,w:6,h:4,d:7,v:.5});st(samk17(),Q,2.1,.05,'triste',{wet:.8});K(Q,1.10,2.1,2.5,u,{f:43})});
P(11,'ça je',(t,u)=>{NU(t);L2(.55);DO(pere,PE+.12,.465,LZ);as(sam,PE+.20,.62,.05,'colere',{wet:.7,brow:-.1,mouth:'moue',lx:.4},.46);sam.fantome=1;poingsG(sam);K(PE+.20,1.10,.6,1.9,u,{f:41,av:.14})});
P(12,'',(t,u)=>{NU(t);st(sam,PE-.55,.45,.15,'colere',{brow:-.2,mouth:'plat'});mainL(sam,1,.10,.66,.36);const p=dMain(sam,1);met(RV,p.x-.02,p.y+.04,p.z+.05,.1,0,0,1.2);mainL(sam,-1,-.12,.68,.34);K(PE-.50,1.02,.5,2.4,u,{f:43})});
P(12,'jai collé',(t,u,s)=>{NU(t);const e=lerp(.55,.0,e01(s,.2,1.1));L2(e);DO(pere,PE+.12,.465,LZ);pere.fantome=1;st(sam,PE+.35,ZS(e)+.95,PI,'neutre');sam.corps.rotation.x=.42;sam.fantome=1;vise(sam,1,PE+.62,.62,ZS(e)+.52);vise(sam,-1,PE+.08,.62,ZS(e)+.52);K(PE+.60,.90,-.2,4.3,u,{f:46,dy:.18})});
P(12,'et jai fermé',(t,u,s)=>{DORT(t,0);if(s<.7)em(sam,'neutre',{ly:.3,eye:lerp(1,.05,e01(s,.25,.6))});K(PE+1.38,.80,-.5,2.2,u,{f:42,dy:.42})});
P(13,'',(t,u)=>{COU(t);DOS(t,1.0);K(XC,1.15,.6,4.0,u,{f:50,dx:0,dy:.03,av:.18})});
P(13,'la valise',(t,u)=>{COU(t);met(VAL,XC-.45,0,-1.30,.4);K(XC-.38,.28,-1.3,1.5,u,{f:42,dx:.1,dy:.14})});
P(13,'la porte',(t,u)=>{COU(t);K(XC+.05,1.10,-1.9,1.9,u,{f:44,dx:0,dy:.0})});
P(13,'et cette',(t,u,s)=>{const o=e01(s,.35,1.5);COU(t,o);DOS(t,-.95,0);vise(pereJ,1,XC+.30-.35*o,.98,-1.70,1.2);met(VAL,XC-.62,0,-.75,.4);K(XC+.05,1.15,-1.2,3.1,u,{f:46,dx:.02,dy:.03,av:.16})});
P(14,'',(t,u)=>{ADO(t);K(CH+1.08,.86,-1.1,3.0,u,{f:44,dy:.22})});
P(14,'il sest',(t,u,s)=>{ADO(t);BORD(t);K(CH+.55,.95,-.8,3.5,u,{f:45,dy:.12})});
P(14,'et il ma',(t,u)=>{ADO(t);BORD(t);parle(t);K(CH+.22,1.15,-.5,2.0,u,{f:42})});
P(14,'pendant',(t,u)=>{ADO(t);BORD(t);parle(t);K(CH+.45,1.05,-.8,4.3,u,{f:46,dy:.08})});
P(15,'',(t,u)=>{ADO(t);BORD(t);CARESSE(t);K(CH+.52,.98,-.8,3.7,u,{f:43,dy:.14})});
P(15,'cest moi',(t,u)=>{ADO(t);K(CH+1.35,.72,-1.2,1.55,u,{f:41,dy:.42})});
P(16,'',(t,u)=>{ADO(t);BORD(t,1);K(CH+.22,1.18,-.5,1.75,u,{f:41,av:.12})});
P(16,'alors garde',(t,u)=>{ADO(t);BORD(t,1);CARESSE(t);K(CH+.52,.98,-.8,3.6,u,{f:43,dy:.14})});
P(16,'gardele pour',(t,u)=>{ADO(t);BORD(t,1);em(pereJ,'emu',{wet:1,tear:1,mouth:'sourire'});K(CH+.22,1.20,-.5,1.45,u,{f:40,av:.12})});
P(17,'',(t,u)=>{REV(t);em(sam,'triste',{wet:1,tear:1,open:.2});pere.g.visible&&DO(pere,PE+.12,.465,LZ);K(PE+.42,1.0,.0,2.2,u,{f:42,dy:.08})});
P(17,'et à côté',(t,u)=>{REV(t);K(PE+.92,1.0,-.6,3.4,u,{f:45,dy:.12})});
P(18,'',(t,u)=>{REV(t);sam.g.visible=false;em(pere,'joie',{happy:0,mouth:'sourire',brow:.5});K(PE+1.08,1.04,-1.1,2.2,u,{f:42,dx:-.10,dy:.08})});
P(19,'',(t,u)=>{RVE();POUSSE(t,lerp(1.1,1.9,u));K(Q+.05,.86,1.7,3.8,u,{f:45,av:.03})});
P(19,'il ne le',(t,u)=>{RVE();POUSSE(t,lerp(1.6,2.1,u));K(Q-.05,1.02,1.8,2.4,u,{f:42,av:.03})});
P(20,'',(t,u)=>{REV(t);em(sam,'surpris',{wet:1,open:.4});pere.g.visible=false;K(PE+.42,1.02,.0,1.75,u,{f:41,dy:.08})});
P(20,'il avait',(t,u)=>{REV(t);em(sam,'emu',{wet:1});em(pere,'doux');bulle(N1,t,PE+lerp(.72,1.12,e01(u,0,.8)),lerp(1.72,1.78,u),lerp(.0,-1.0,e01(u,0,.8)),.95);K(PE+.92,1.18,-.6,3.3,u,{f:45,dy:.12})});
P(21,'',(t,u)=>{REV(t);sam.g.visible=false;em(pere,'doux',{wet:.5,brow:.5});K(PE+1.08,1.06,-1.1,1.9,u,{f:41,dx:-.10,dy:.08,av:.12})});
P(22,'',(t,u)=>{REV(t);em(sam,'emu',{wet:1,tear:.8,mouth:'sourire'});dis(sam,t,22,'oui','meilleur');pere.g.visible=false;K(PE+.42,1.02,.0,1.9,u,{f:41,dy:.08})});
P(23,'',(t,u)=>{REV(t);em(pere,'perplexe',{ly:.5});K(PE+.92,1.02,-.6,3.1,u,{f:44,dy:.12})});
P(24,'',(t,u)=>{REV(t);sam.g.visible=false;em(pere,'inquiet',{wet:.7,mouth:'sourire',brow:.7,lx:-.3});K(PE+1.08,1.06,-1.1,1.75,u,{f:40,dx:-.10,dy:.08,av:.12})});
P(25,'',(t,u)=>{REV(t);em(sam,'emu',{wet:.9,mouth:'sourire'});em(pere,'emu',{wet:.8,mouth:'sourire'});vise(sam,-1,PE+.86,.84,-.72,1.2);vise(pere,1,PE+.90,.84,-.78,1.2);sam.k=pere.k=.9*e01(u,.1,.6);lueurs(t,PE+1.1,1.0,-.6,.9*u,0xffe2a0,.5);K(PE+.92,1.0,-.6,3.3,u,{f:45,dy:.12,av:.04})});
const MAT=objet(g=>{A(rb(1.9,.15,.86,.06),0xcfc4b0,.10,.075,0,g,.010);A(rb(.36,.12,.62,.05),0xf6f0e4,.78,.19,0,g,.008)}),N3=nuage(c=>{c.strokeStyle='#c82a4a';c.fillStyle='#e8506a';const h=(x,y,s)=>{c.beginPath();c.moveTo(x,y+s);c.bezierCurveTo(x-s*1.6,y-s*.1,x-s*.8,y-s*1.2,x,y-s*.35);c.bezierCurveTo(x+s*.8,y-s*1.2,x+s*1.6,y-s*.1,x,y+s);c.fill()};c.fillStyle='#d8944a';c.save();c.translate(225,225);c.rotate(-.6);c.beginPath();c.ellipse(0,0,92,24,0,0,7);c.fill();c.restore();c.fillStyle='#e8506a';h(345,175,40)});
const samk17=()=>{taille(sam,.94);return sam},poingsG=c=>corps(c,q=>[q*.12,c.tl*.32,.26]);
const parle=t=>{if((t*3.1)%1<.62&&Math.sin(t*2.3)>-.7)pereJ.parle=1};
function SOIN(t){auSol(samk,Q+.34,2.20,-.55,'emu',{wet:.6});auSol(pereJ,Q-.36,1.95,.75,'doux');versP(samk,pereJ,.5,-.18);versP(pereJ,samk,.5,.18);samk.fantome=pereJ.fantome=1;const p=samk.tete.localToWorld(V(-.20,.10,.06));vise(pereJ,1,p.x,p.y,p.z,1.1);met(VE,Q+.95,.10,1.55,.5,0,PI/2-.12)}
function LACET(t){st(samk,Q+.32,2.05,-.45,'joie',{happy:0,mouth:'sourire',ly:-.4});auSol(pereJ,Q-.36,2.10,.95,'doux',{ly:-.5});tete(pereJ,.34,.1);tete(samk,.22,-.2);samk.fantome=pereJ.fantome=1;const k=.03*Math.sin(t*8);vise(pereJ,1,Q+.16,.16,2.36+k,1.3);vise(pereJ,-1,Q+.06,.16,2.40-k,1.3)}
function ADO(t){ch(0,'n',{hem:1.15,...SOUV,pts:[[CH+.2,1.7,.6,1.9,0xffc890,5]]});DO(sam,CH+.12,.465,LZ);sam.g.scale.setScalar(.95);sam.fantome=1}
function BORD(t,l=0){as(pereJ,CH+.18,-.62,.62,'triste',{wet:.8,ly:-.4,...(l?{tear:1,mouth:'vague'}:{})},.46);pereJ.fantome=1;tete(pereJ,.16,.45)}
function CARESSE(t){const p=sam.tete.localToWorld(V(-.10,.20,.16));vise(pereJ,1,p.x-.12,p.y+.05+.015*Math.sin(t*2),p.z+.06,1.35)}
function REV(t){pe('n',{hem:1.42,hc:0xe0d4e8,pts:[[PE+1.3,1.7,.9,2.2,0xffd0a0,5]]});L2(0);lit_(pere,PE+LX+.50,LZ,'doux',{});lit_(sam,PE+LX-.16,ZS(0),'emu',{wet:1,tear:1});sam.fantome=pere.fantome=1;tete(pere,.02,.95);tete(sam,-.02,.55)}
function POUSSE(t,z){ROULE(t,Q+.22,z,.5);em(samk,'joie',{happy:0,mouth:'ouvert'});court(pereJ,t,Q-.34,z-.30,.10,'joie',{happy:0,mouth:'sourire',lx:.4});versP(pereJ,samk,.6,.2);pereJ.fantome=1;vise(pereJ,1,Q+.16,.62,z-.22,1.2)}
mini(t=>{NU(t,{hem:1.6,hc:0xe8dcf0});L2(0);DO(pere,PE+.12,.465,LZ);DO(sam,PE+.12,.465,ZS(0));pere.fantome=sam.fantome=1;bulle(N1,1,PE+.72,1.22,-.45,1.15);K(PE+.92,1.20,-.6,3.1,0,{f:45,dy:.26})});
