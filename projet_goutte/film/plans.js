// S09 — LE VISAGE
const [doc,ado1,ado2,beau,mere2]=Z('doc','ado1','ado2','beau','mere2');
voixDe({I:inesT,D:doc,B:bruno,A:albert});
// Inès (tablier vert) avec la tête d'une autre ; les autres avec la tête d'un seul
const MASQ=(n,b,o)=>{const c=T(b,o);c.nom=n;return c};
const inEx=MASQ('inEx','ines',{tablier:0xfdf6ea,style:'long',hair:0x2a1c22,sourcil:'#1c1216',yeux:'#5a3a2a',taches:0}),
 inCl=MASQ('inCl','ines',{tablier:0xfdf6ea,style:'carre',hair:0xe0b04a,sourcil:'#9a7028',yeux:'#3f78c8',taches:0,lunettes:0x8a2f48}),
 inYv=MASQ('inYv','mamie',{tablier:0xfdf6ea,top:0x1f9a86}),
 ex=MASQ('ex','ines',{style:'long',hair:0x2a1c22,sourcil:'#1c1216',yeux:'#5a3a2a',taches:0,top:0xc8406a}),
 samB=MASQ('samB','sam',{style:'homme',hair:0xf0c860,sourcil:'#b08838',yeux:'#3f90c8'}),
 brBq=MASQ('brBq','papa',{style:'homme',barbe:0,moust:1,hair:0x8a8a94,sourcil:'#5a5a64',lunettes:0x2a2630});
const CH_=[0,1,2,3,4].map(i=>MASQ('ch'+i,'hugo',{style:'homme',hair:0x3a2a5a,sourcil:'#2a1c44',yeux:'#7a50c0',top:[0xd8504a,0x3f86c0,0xe8b040,0x58a860,0xa860c0][i],h:.93+.01*i}));
const LUN='LUN. · MAR. · MER.',MI=miroir(),PAN=objet(g=>{pan(g,2.3,.56,['LYCÉE'],0,0,0,{fond:'#2f5f9a',c:'#fff6e0'})}),APP=objet(g=>{A(rb(.24,.17,.12,.03),0x2a2630,0,0,0,g,.008);A(cyl(.055,.06,.09,20),0x5a5a66,0,0,.09,g,.006,[PI/2,0,0]);A(cyl(.04,.04,.01,20),0xa8d8f0,0,0,.14,g,0,[PI/2,0,0]);bx(.06,.04,.05,0xf4f0e4,.07,.10,0,g,.005)}),CRED=papier(.30,.40,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.fillStyle='#3a2a44';c.textAlign='center';c.font='bold 92px "DejaVu Sans", Arial';c.fillText('CRÉDIT',w/2,130);c.fillStyle='#d8d0c0';for(let i=0;i<4;i++)c.fillRect(70,190+i*52,w-140,18);c.save();c.translate(w/2,h*.74);c.rotate(-.22);c.strokeStyle='#d8303a';c.lineWidth=12;c.strokeRect(-190,-62,380,124);c.fillStyle='#d8303a';c.font='bold 84px "DejaVu Sans", Arial';c.fillText('ACCORDÉ',0,30,350);c.restore()}),CAB=sacP(2);
const JR=['LUNDI','MARDI','MERCREDI','JEUDI'].map((j,i)=>objet(g=>{pan(g,1.02,.22,[j],0,0,0,{fond:['#c8503c','#3f7fb8','#7a5a9a','#2a2630'][i],c:'#fff6e0'})}));
const KB=(u,d=2.6,o={})=>K(BO+.42,1.12,-1.2,d,u,{f:42,...o});
const COMP=(c,t,e='doux',o={},ry=-.10)=>{st(c,BO+.45,-1.38,ry,e,o);corps(c,q=>[q*.12,c.tl*.40,.21])};
const SB=(e='doux',o={},ry=1.15)=>{st(sam,BO-.55,-.62,ry,e,o);if(ry>1)vers(sam,BO+.45,-1.4,.5)};
const JOUR=(t,i,c,e,o)=>{boul();COMP(c,t,e,o);met(JR[i],BO+.42,1.86,-1.60,0,0,.02*Math.sin(t*3))};
const ASS=(t,m='n',o={})=>{boul({hem:1.35,...o})};
// Inès assise au milieu de la boulangerie, la ville autour
const XI=BO-.62,ZI=.10,CHA=objet(g=>{A(rb(.46,.06,.44,.02),0x9a6238,0,.42,0,g,.009);for(const a of[-1,1])for(const b of[-1,1])A(cyl(.022,.022,.42,8),0x7a4a28,a*.19,.21,b*.17,g,.007);A(rb(.46,.10,.04,.02),0x9a6238,0,.86,-.20,g,.008);for(const a of[-1,1])A(cyl(.02,.02,.46,8),0x7a4a28,a*.19,.65,-.20,g,.006)});
const INE=(t,ef=3,e='triste',o={},ry=.25)=>{met(CHA,XI,0,ZI,ry);as(inesT,XI,ZI+.04,ry,e,o,.46);inesT.efface=ef;inesT.fantome=1};
const FOULE=(t,L)=>L.forEach(([c,x,z,e,o])=>{st(c,BO+x,z,Math.atan2(XI-(BO+x),ZI-z)*.75,e||'inquiet',o);c.fantome=1});
const V1=[[albert,-1.80,-.20],[yv,-1.45,-.85],[hugo,.28,-.25],[lea,.75,.30]];
const PARLE=(t,e='doux',o={},ef=3)=>{ASS(t);INE(t,ef,ef?'neutre':'emu',ef?{}:{wet:.6});st(sam,XI+.78,ZI+.42,-1.15,e,o);versP(sam,inesT,.35,.12);sam.fantome=1};
P(0,'',(t,u,s)=>{rue('jour',t);const k=s>1.0;st(k?samB:sam,Q-.45,2.15,.35,k?'surpris':'inquiet',{lx:.5,open:k?.3:0});st(beau,Q+.50,1.9,-.15,'joie',{happy:0,mouth:'sourire'});if(k&&s<1.7)lueurs(t,Q-.42,1.15,2.5,.9*(1.7-s)/.7,0xffe08a,.35);versP(k?samB:sam,beau,.35);K(Q,1.10,2.1,3.0,u,{f:44})});
P(0,'tu prends',(t,u)=>{rue('jour',t);st(samB,Q-.05,2.15,.10,'surpris',{open:.3});corps(samB,q=>[q*.20,samB.tl*.95,.26]);K(Q-.05,1.18,2.1,2.0,u,{f:42})});
P(1,'',(t,u)=>{boul();COMP(inEx,t,'joie',{happy:0,mouth:'sourire',lx:-.3});st(sam,BO-.55,-.62,.70,'peur',{open:.4,lx:.4});K(BO+.02,1.10,-.8,3.4,u,{f:45})});
P(1,'avait la tête',(t,u)=>{boul();COMP(inEx,t,'joie',{happy:0,mouth:'sourire'});KB(u,2.0)});
P(2,'',(t,u)=>{ext('cour','jour',t);met(PAN,CR,2.30,-4.40);[[-1.15,-.3],[-.55,.35],[0,-.3],[.58,.35],[1.15,-.3]].forEach(([x,z],i)=>{st(CH_[i],CR+x,z,-x*.15,'blase',{mouth:'biais'})});K(CR,1.05,.1,5.2,u,{f:47,dy:.10})});
P(2,'celle dun',(t,u)=>{ext('cour','jour',t);met(PAN,CR,2.30,-4.40);st(CH_[0],CR-.55,.6,.10,'blase',{mouth:'biais'});st(CH_[1],CR+.0,.75,0,'blase',{mouth:'biais'});st(CH_[2],CR+.55,.6,-.10,'blase',{mouth:'biais'});K(CR,1.18,.7,2.7,u,{f:43})});
P(2,'pour la photo',(t,u,s)=>{ext('cour','jour',t);met(PAN,CR,2.30,-4.40);st(CH_[1],CR+.25,.2,-.15,'joie',{happy:0,mouth:'sourire'});st(albert,CR-.75,1.35,2.35,'doux');mainL(albert,1,.10,.92,.34);mainL(albert,-1,-.10,.92,.34);const p=dMain(albert,1),q=dMain(albert,-1);met(APP,(p.x+q.x)/2,p.y+.05,(p.z+q.z)/2,2.35);if(s>1.0&&s<1.12)lueurs(t,p.x,p.y+.1,p.z+.1,3,0xffffff,.05);K(CR-.10,1.04,.6,3.9,u,{f:45})});
P(3,'',(t,u)=>{gar('j');st(brBq,GA-.05,.35,.05,'joie',{happy:0,mouth:'sourire',brow:.3});HAN(brBq);K(GA-.02,1.12,.3,2.8,u,{f:44})});
P(3,'il sest accordé',(t,u,s)=>{gar('j');st(brBq,GA-.05,.35,.05,'joie',{happy:0,mouth:'rire'});montre(CRED,brBq,1,.26,.88,.36,.95);K(GA+.02,1.14,.4,2.3,u,{f:43})});
P(4,'',(t,u)=>{rue('soir',t);st(sam,Q+.03,2.2,.05,'inquiet',{brow:.4});K(Q+.03,1.10,2.2,2.5,u,{f:43})});
P(4,'à chaque fois',(t,u)=>{rue('soir',t);const k=u<.5;st(lina,Q,2.2,.05,'inquiet',{wet:.3});lina.efface=k?0:2;corps(lina,q=>[q*.24,lina.tl*.90,.24]);K(Q,1.14,2.2,2.3,u,{f:42})});
P(4,'et si plus',(t,u)=>{rue('nuit',t,{hem:1.3});st(lina,Q,2.2,.0,'triste');lina.efface=3;K(Q,1.12,2.2,2.9,u,{f:43,av:.14})});
P(5,'',(t,u)=>{JOUR(t,0,inEx,'joie',{happy:0,mouth:'sourire',lx:-.2});KB(u,2.7)});
P(5,'mardi',(t,u)=>{JOUR(t,1,inCl,'joie',{happy:0,mouth:'sourire',lx:-.2});KB(u,2.7)});
P(5,'à qui',(t,u)=>{boul();st(sam,BO-1.05,.30,.60,'doux');st(mere2,BO-.10,.10,-.35,'doux',{mouth:'sourire',blush:1.2});versP(sam,mere2,.4);versP(mere2,sam,.4);mainL(sam,-1,-.30,.62,.26);K(BO-.56,1.04,.1,3.5,u,{f:45})});
P(5,'mercredi',(t,u)=>{JOUR(t,2,inYv,'joie',{happy:0,mouth:'sourire',lx:-.2});KB(u,2.7)});
P(5,'je venais',(t,u)=>{rue('jour',t);va(sam,t,Q-.42,lerp(1.0,2.0,u),.05,'doux',{lx:.4});va(yv,t,Q+.40,lerp(1.0,2.0,u),-.05,'joie',{happy:0,mouth:'sourire',lx:-.4});const p=(mainL(sam,-1,-.26,.10,.06),dMain(sam,-1));met(CAB,p.x,p.y-.34,p.z,.4);K(Q,1.0,1.8,3.9,u,{f:45,av:.03})});
P(6,'',(t,u)=>{rue('jour',t);st(sam,Q+.03,2.2,.05,'perplexe',{ly:.4});mainL(sam,1,.10,.98,.20);tete(sam,-.05,.10);K(Q+.03,1.12,2.2,2.3,u,{f:42})});
P(6,'à part',(t,u)=>{rue('jour',t);st(sam,Q+.03,2.2,.05,'perplexe',{mouth:'biais'});ouvre(sam,1);K(Q+.03,1.06,2.2,3.0,u,{f:44})});
P(7,'',(t,u)=>{ASS(t);st(inesT,BO+.42,.05,.35,'triste');corps(inesT,q=>[q*.16,inesT.tl*.62,.30]);met(MI,BO+.52,.92,.42,.35,0,0,.8);inesT.efface=2;st(sam,BO-.75,.15,.80,'inquiet');versP(sam,inesT,.4);K(BO-.12,1.04,.1,3.5,u,{f:45})});
P(7,'jai dit',(t,u)=>{ASS(t);st(sam,BO-.75,.15,.55,'inquiet',{wet:.5,brow:.7});dis(sam,t,7,'ton visage','seffacer');K(BO-.70,1.12,.1,2.2,u,{f:42})});
P(8,'',(t,u)=>{ASS(t);MIRI(t);KM(u,2.4)});
P(8,'de toute façon',(t,u)=>{ASS(t);MIRI(t);em(inesT,'triste',{wet:1,mouth:'sourire',brow:.8});KM(u,1.8,.14)});
P(9,'',(t,u)=>{JOUR(t,3,inesT,'neutre');inesT.efface=3;st(sam,BO-.55,-.62,.80,'peur',{open:.5});K(BO+.02,1.12,-.8,3.5,u,{f:45,dy:.04})});
P(9,'pas dyeux',(t,u)=>{boul({exp:1.0,vig:.75});COMP(inesT,t,'neutre');inesT.efface=3;KB(u,2.0,{av:.14})});
P(9,'pas de bouche',(t,u)=>{boul({exp:.98,vig:.8});COMP(inesT,t,'neutre');inesT.efface=3;KB(u,1.35,{av:.06,dy:.0})});
P(10,'',(t,u)=>{ASS(t);INE(t);st(doc,XI+.80,ZI+.10,-.55,'inquiet');versP(doc,inesT,.2,.10);HAN(doc);K(XI+.36,.98,ZI,3.5,u,{f:45})});
P(11,'',(t,u)=>{ASS(t);INE(t);st(doc,XI+.80,ZI+.10,-.35,'inquiet',{brow:.2});mainL(doc,-1,-.20,.78,.34);K(XI+.70,1.18,ZI,2.2,u,{f:42,dx:-.12})});
P(12,'',(t,u)=>{ASS(t);INE(t);FOULE(t,V1);K(BO-.80,1.05,-.1,5.3,u,{f:48,dy:.08})});
P(12,'bruno a dit',(t,u)=>{ASS(t);BRU(t);K(BO+.12,1.10,.2,2.7,u,{f:43})});
P(13,'',(t,u)=>{ASS(t);BRU(t);K(BO+.12,1.18,.2,2.0,u,{f:42})});
P(14,'',(t,u)=>{ASS(t);ALB(t);K(BO+.12,1.12,.2,2.6,u,{f:43})});
P(15,'',(t,u)=>{ASS(t);ALB(t);em(albert,'joie',{happy:0,mouth:'sourire'});K(BO+.12,1.16,.2,2.0,u,{f:42})});
P(16,'',(t,u)=>{ASS(t);INE(t);FOULE(t,[[albert,-1.80,-.20,'perplexe',{ly:-.4}],[yv,-1.45,-.85,'triste',{ly:-.5}],[hugo,.28,-.25,'perplexe',{ly:-.5}],[lea,.75,.30,'triste',{ly:-.5}]]);K(BO-.80,1.05,-.1,5.2,u,{f:48,dy:.08})});
P(16,'elle les sert',(t,u)=>{boul();COMP(inesT,t,'joie',{happy:0,mouth:'sourire',lx:-.3});st(hugo,BO-.55,-.62,1.0,'blase',{ly:-.6});tel(TEL,hugo,1);K(BO+.02,1.10,-.8,3.4,u,{f:45})});
P(16,'et personne',(t,u)=>{ASS(t);INE(t);tete(inesT,.20,0);K(XI,1.0,ZI,2.3,u,{f:42,av:.15})});
P(17,'',(t,u)=>{PARLE(t,'inquiet');K(XI+.40,.98,ZI+.2,3.5,u,{f:45})});
P(17,'moi je suis',(t,u)=>{PARLE(t,'inquiet',{blush:1});sam.g.rotation.y=-.45;dis(sam,t,17,'moi','ris');mainL(sam,-1,-.10,1.0,.12);K(XI+.74,1.14,ZI+.4,2.1,u,{f:42,dx:-.1})});
P(17,'mais tas',(t,u)=>{PARLE(t,'doux',{blush:1.2,mouth:'sourire'});sam.g.rotation.y=-.45;dis(sam,t,17,'moi','ris');K(XI+.74,1.16,ZI+.4,1.8,u,{f:41,dx:-.1})});
P(17,'celui de',(t,u)=>{boul(SOUV);COMP(inesT,t,'joie',{happy:0,mouth:'rire',lx:-.2});inesT.clin=0;KB(u,1.9)});
P(18,'',(t,u,s)=>{ASS(t);const k=s>.35;INE(t,k?2:3,'emu',{wet:.8,brow:.6},.05);lueurs(t,XI,1.0,ZI+.35,1.1*e01(s,.1,.5)*(1-e01(s,.9,1.5)),0xfff0b0,.30);K(XI,1.02,ZI,1.9,u,{f:41,av:.12})});
P(19,'',(t,u)=>{boul(SOUV);COMP(inesT,t,'perplexe',{brow:.8,lx:-.4,mouth:'biais'});KB(u,1.9)});
P(19,'quand il fait',(t,u)=>{rue('jour',t,{...FROI});neige(t,{x:Q,z:1.5,w:6,h:4,d:7,v:.5});st(ines,Q-.40,2.2,.25,'doux',{blush:2.4,mouth:'sourire'});st(hugo,Q+.55,1.7,-.2,'neutre');met(NEZ,...NZ(ines));K(Q-.05,1.10,2.1,3.0,u,{f:44})});
P(19,'tas le nez',(t,u)=>{rue('jour',t,{...FROI});neige(t,{x:Q,z:1.5,w:6,h:4,d:7,v:.5});st(ines,Q-.05,2.2,.10,'doux',{blush:2.4,mouth:'sourire'});met(NEZ,...NZ(ines));K(Q-.05,1.18,2.2,1.8,u,{f:41})});
P(20,'',(t,u)=>{PARLE(t,'emu',{blush:1.4,wet:.4,mouth:'sourire'},2);sam.g.rotation.y=-.55;dis(sam,t,20,'et','sonne');em(inesT,'emu',{wet:1});K(XI+.42,1.02,ZI+.2,3.0,u,{f:44})});
P(20,'tu souris',(t,u,s)=>{boul(SOUV);COMP(inesT,t,'joie',{happy:0,mouth:'sourire',blush:1.5,lx:-.4});K(BO+.42,1.14,-1.2,2.0,u,{f:42})});
P(21,'',(t,u,s)=>{ASS(t);const k=s>.4;INE(t,k?0:2,'emu',{wet:1,tear:.8,mouth:'sourire'},.05);lueurs(t,XI,.95,ZI+.35,1.1*e01(s,.1,.5)*(1-e01(s,1.0,1.6)),0xffc0d0,.30);K(XI,1.02,ZI,1.9,u,{f:41,av:.1})});
P(21,'elle ma regardé',(t,u)=>{PARLE(t,'doux',{blush:1.2},0);versP(inesT,sam,.4,-.10);em(inesT,'emu',{wet:1,mouth:'sourire',blush:1.4});K(XI+.40,1.0,ZI+.2,3.1,u,{f:44})});
P(22,'',(t,u)=>{PARLE(t,'doux',{},0);inesT.g.rotation.y=.45;em(inesT,'emu',{wet:1,mouth:'sourire',blush:1.8,lx:.35});sam.g.visible=false;K(XI+.04,1.02,ZI,1.7,u,{f:41})});
P(23,'',(t,u)=>{PARLE(t,'joie',{happy:0,mouth:'sourire'},0);sam.g.rotation.y=-.45;dis(sam,t,23,'ben','matins');inesT.g.visible=false;CHA.visible=false;K(XI+.76,1.14,ZI+.4,2.0,u,{f:42,dx:-.1})});
P(24,'',(t,u)=>{ASS(t);[[albert,-1.75,.10],[yv,-1.15,-.35],[lea,-.45,-.40],[hugo,.15,.10]].forEach(([c,x,z],i)=>{st(c,BO+x,z,.05,'blase',{mouth:'plat',brow:.2})});K(BO-.80,1.08,0,4.3,u,{f:47})});
P(24,'bruno sest',(t,u,s)=>{ASS(t);st(bruno,BO+.10,.25,-.05,'blase',{eye:s>.3?.05:1});const k=e01(s,.05,.35),p=bruno.tete.localToWorld(V(-.02,.30,.36));vise(bruno,1,p.x,lerp(.8,p.y,k),p.z,1.3);tete(bruno,.14*k,0);K(BO+.10,1.16,.2,2.2,u,{f:42})});
P(25,'',(t,u)=>{ASS(t);st(sam,BO-.55,.25,.05,'perplexe',{lx:.4});ouvre(sam,.9);K(BO-.55,1.10,.2,2.4,u,{f:43})});
P(26,'',(t,u)=>{boul();COMP(inesT,t,'joie',{happy:1,lx:-.3});st(beau,BO-.55,-.62,1.0,'joie',{happy:0,mouth:'rire'});vers(beau,BO+.5,-1.4,.5);leve(beau,.7,.30);K(BO+.02,1.10,-.8,3.4,u,{f:45})});
P(26,'un beau blond',(t,u)=>{boul();st(beau,BO-.55,-.62,.45,'joie',{happy:0,mouth:'sourire',lx:.2});K(BO-.52,1.16,-.6,2.0,u,{f:42})});
P(26,'je me suis',(t,u)=>{VIT(t);K(XV-.05,1.12,.4,3.1,u,{f:45})});
P(27,'',(t,u)=>{VIT(t);corps(samB,q=>[q*.20,samB.tl*.95,.26]);K(XV+.34,1.16,.1,2.0,u,{f:42,dx:-.04})});
const TEL=mobile(),XV=5700,FROI={hc:0xc8d8ff,cc:0xf0f4ff,sat:1.0,vig:.5},NEZ=objet(g=>{A(ell(.017,.014,.012),0xe8606a,0,0,0,g,.002)}),NZ=c=>{c.g.updateMatrixWorld(true);const p=c.tete.localToWorld(V(0,NZY,NZZ));return[p.x,p.y,p.z]},NZY=-.030,NZZ=.345;
function BRU(t){INE(t);inesT.g.visible=false;CHA.visible=false;st(bruno,BO+.10,.25,-.15,'perplexe',{ly:.4,lx:-.3});mainL(bruno,1,.10,.96,.18)}
function ALB(t){INE(t);inesT.g.visible=false;CHA.visible=false;st(albert,BO+.10,.25,-.15,'doux',{lx:-.3});HAN(albert)}
function MIRI(t){st(inesT,BO+.42,.05,.10,'triste',{wet:.7,mouth:'sourire',ly:-.4});corps(inesT,q=>[q*.16,inesT.tl*.62,.30]);met(MI,BO+.44,.80,.42,.10,.5,0,.8);tete(inesT,.12,0)}
function KM(u,d,av=.08){K(BO+.42,1.14,.1,d,u,{f:42,av})}
// la vitrine : Sam devant, son reflet avec la tête du blond
const VITR=objet(g=>{const M=0x2f8a7c;bx(5,.62,.20,M,0,.31,-.10,g,.012);bx(5,1.0,.20,M,0,2.75,-.10,g,.012);for(const x of[-1.55,1.55])bx(.16,1.7,.22,0x256e62,x,1.45,-.10,g,.010);for(const q of[-1,1])bx(1.2,1.7,.2,M,q*2.2,1.45,-.12,g,0);bx(3.1,1.66,.04,0xffffff,0,1.44,-1.30,g,0).material=new THREE.MeshBasicMaterial({color:0xc89a5a});bx(3.1,.05,1.3,0x9a6238,0,.615,-.65,g,0);for(const y of[.95,1.35,1.75])bx(3.1,.05,.30,0x9a6238,0,y,-1.1,g,.006);for(let i=0;i<8;i++){A(ell(.14,.09,.10,14),0xe0a050,-1.3+i*.37,1.05,-1.05,g,.006);A(ell(.11,.08,.09,14),0xf0a8b8,-1.3+i*.37,1.45,-1.05,g,.006)}pan(g,2.2,.40,['CHEZ INÈS'],0,2.62,.06,{fond:'#2f6a5e',c:'#ffe9b8',cadre:0x1f5248});const v=plan(3.0,1.68,new THREE.MeshBasicMaterial({color:0xbfe6f4,transparent:true,opacity:.15,depthWrite:false}),0,1.44,.0,g);v.renderOrder=8;for(const [x,w] of[[-.9,.16],[-.62,.07]]){const q=plan(w,1.6,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35,depthWrite:false}),x,1.44,.01,g,[0,0,-.35]);q.renderOrder=9}bx(8,.06,5,0xb8a894,0,-.03,2.4,g,0);for(let j=0;j<6;j++)bx(8,.012,.014,0x98887a,0,.004,.5+j*.7,g,0)});
function VIT(t){int('yvo','j',{cible:[XV,0,.5],hem:1.7,hc:0xfff0e0,exp:1.14,vig:.5});met(VITR,XV,0,0);st(sam,XV-.52,.85,PI-.65,'surpris');sam.fantome=1;st(samB,XV+.30,-.42,-.35,'surpris',{open:.5,lx:-.3},.10);samB.clin=0;samB.fantome=1}
mini(t=>{boul({hem:1.35});COMP(inesT,1,'neutre',{},-.05);inesT.efface=3;st(sam,BO-.52,-.62,.60,'peur',{open:.6});corps(sam,q=>[q*.22,sam.tl*.92,.24]);K(BO-.04,1.16,-.8,3.25,0,{f:45})});
