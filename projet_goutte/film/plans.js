// S04 — LE CHEMIN
const mamie_=Z('jm')[0],[yvJ,yvM,ju1,ju2,K3,K4]=Z('yvJ','yvM','ju1','ju2','k3','k4'),FLE=fleurs(0xf0b84a),FL1=[0,1,2,3,4].map(()=>fleurs(0xe0484e)),SC=sacP(2),CA=cartes(5),CB=cartes(5,1),TA=objet(g=>{for(let i=0;i<5;i++)bx(.085,.006,.125,0xffffff,(i-2)*.05,.004+i*.004,(i%2)*.04,g,.004,[0,i*.5,0])}),CHU=objet(g=>{for(let i=0;i<5;i++)bx(.085,.005,.125,0xffffff,0,0,0,g,.004)}),BU_=busX();
voixDe({Y:[yv,yvJ,yvM],A:albert,I:[ines,inesT]});
const D=DE,XP=DE-2.05,XA=DE+2.05,ZD=-.45,SE=.3;
const por=(k,a=1)=>SCN.de.m[a>0?1:0].P.rotation.y=1.75*k*(a>0?1:1);
// Yvonne sur son seuil (c = l'une de ses trois versions)
const SEUIL=(c,e='blase',o={},x=.12)=>{st(c,XP+x,ZD+.0,PI/2-.55,e,o,SE);c.fantome=1;return c};
const SONNE=(t,m='jour')=>{ext('de',m,t);st(sam,XP+1.10,.35,-PI/2-.35,'doux');sam.g.rotation.y=-1.9};
const cam1=(u,d=4.6,o={})=>K(XP+.75,1.12,-.1,d,u,{f:46,dx:.55,...o});
const FEN=(t,c,e,o={})=>{int('yvo','n',{hem:1.05,pts:[[YV+1.9,1.2,-1.0,2.0,0xffb868,5]]});st(c,YV+.02,-1.15,PI-.55,e,o);vers(c,YV+.6,-3,.7);mainL(c,-1,-.12,.82,.34);c.fantome=1};
P(0,'',(t,u)=>{ext('de','soir',t);st(yvJ,D-.55,.9,.25,'triste');st(yv,D+.45,.9,-.20,'triste',{wet:.5});ventre(yvJ);ventre(yv);versP(yv,yvJ,.25);K(D-.05,1.02,.9,4.0,u,{f:45})});
P(0,'chaque jour',(t,u,s)=>{ext('de','soir',t);const c=s<.75?yvJ:s<1.5?yvM:yv;st(c,D,1.1,.02,s<.75?'neutre':'triste',{wet:.4});ventre(c);K(D,1.10,1.1,2.4,u,{f:42,av:.14})});
P(1,'',(t,u)=>{ext('de','jour',t);SEUIL(yv,'blase');por(1,-1);ventre(yv);K(XP+.30,1.32,-.4,2.9,u,{f:43,dx:.55})});
P(1,'elle a',(t,u)=>{ext('de','jour',t);SEUIL(yv,'triste',{ly:-.3});por(1,-1);ventre(yv);K(XP+.10,1.52,-.4,1.8,u,{f:41,dx:.55})});
P(2,'',(t,u)=>{rue('soir',t);[[hugo,-.95,1.4],[lea,-.40,1.0],[lina,.25,1.5],[bruno,.85,.9]].forEach(([c,x,z],i)=>{st(c,Q+x,z,.2-x*.3,'inquiet',{lx:.5*Math.sin(t*2+i)});if(i%2)croise(c);else ventre(c)});K(Q-.05,1.05,1.2,5.4,u,{f:46})});
P(2,'le dimanche',(t,u)=>{BUS(t);K(BU,1.02,.2,4.7,u,{f:47,dy:.05})});
P(2,'il ne va',(t,u)=>{BUS(t);[lea,bruno,yvM].forEach(c=>em(c,'joie'));K(BU,1.20,-.5,3.8,u,{f:46,dy:.05})});
P(3,'',(t,u)=>{rue('jour',t);va(ju1,t,Q-.33,lerp(1.6,2.3,u),.12,'joie',{},1.5,.4);va(ju2,t+.33,Q+.33,lerp(1.6,2.3,u),-.12,'joie',{},1.5,.4);ju1.fantome=ju2.fantome=1;mainL(ju1,1,.28,.18,.08);mainL(ju2,-1,-.28,.18,.08);K(Q,.80,2.1,3.2,u,{f:44})});
P(3,'ils ont',(t,u)=>{ext('cour','jour',t);JUM(t);st(lea,CR+.95,-.75,-.4,'perplexe');K(CR+.05,.85,.4,3.6,u,{f:45})});
P(3,'ils sont',(t,u)=>{ext('cour','jour',t);JUM(t);[[K3,-1.15,-.6],[K4,1.15,-.6]].forEach(([c,x,z])=>st(c,CR+x,z,-x*.3,'joie'));ouvre(ju1);ouvre(ju2);K(CR,.92,.2,5.2,u,{f:47})});
P(4,'',(t,u)=>{rue('jour',t,SOUV);va(yvJ,t,Q+.05,lerp(1.2,2.2,u),0,'joie',{happy:0,mouth:'sourire'},1.3,.32);st(albert,Q+1.15,-.2,-.6,'doux');K(Q+.05,1.06,2,3.8,u,{f:45})});
P(4,'et un soir',(t,u,s)=>{ext('de','soir',t);SEUIL(yvJ,'triste',{wet:.6,ly:-.2},.08);por(1-e01(s,.7,1.6),-1);K(XP+.45,1.32,-.4,3.4,u,{f:44,dx:.55})});
P(4,'à tout',(t,u)=>{ext('de','nuit',t);K(XP+.30,1.35,-.5,3.9,u,{f:46,dx:.55})});
P(5,'',(t,u)=>{SONNE(t);por(0,-1);sam.g.rotation.y=.2;sam.g.position.set(D-.45,0,1.2);K(D-.30,1.12,1.1,3.0,u,{f:44})});
P(5,'jai sonné',(t,u)=>{SONNE(t);PORTE_S(SC);mainL(sam,-1,-.10,1.05,.46);cam1(u,3.9)});
P(5,'elle ma',(t,u,s)=>{SONNE(t);PORTE_S(SC);SEUIL(yvM,'colere',{brow:-.4},.08);por(.35+.25*e01(s,0,.3),-1);cam1(u,3.6)});
P(6,'',(t,u)=>{SONNE(t);PORTE_S(SC);SEUIL(yvM,'colere',{brow:-.4},.08);por(.6,-1);K(XP+.22,1.50,-.3,2.2,u,{f:42,dx:.55})});
P(7,'',(t,u)=>{SONNE(t);PORTE_S(FLE,1);SEUIL(yvM,'colere',{brow:-.4},.08);por(.6,-1);cam1(u,3.8)});
P(8,'',(t,u,s)=>{SONNE(t);PORTE_S(FLE,1);SEUIL(yvM,'colere',{},.08);por(.6*(1-e01(s,.75,1.0)),-1);yvM.g.visible=s<.98;em(sam,'surpris');cam1(u,3.4);secoue(t,W(8)+1.0,.03)});
P(9,'',(t,u,s)=>{const c=s<.9?yvM:yv;FEN(t,c,'triste',{wet:.3});c.g.rotation.y=-.15;tete(c,0,.1);ventre(c);K(YV+.05,1.16,-1.1,2.2,u,{f:42})});
P(10,'',(t,u)=>{ext('de','jour',t);st(sam,D-.55,.8,-.35,'triste');vers(sam,XP,-.4,.4);K(D-.70,1.16,.5,3.3,u,{f:45})});
P(10,'mais le',(t,u)=>{FEN(t,yv,'triste',{wet:.7});K(YV+.22,1.18,-1.4,3.2,u,{f:45,dx:-.03})});
P(10,'elle regardait',(t,u)=>{FEN(t,yv,'emu',{wet:.8});yv.g.rotation.y=.75;vers(yv,YV+2.5,-.3,.5);K(YV+.06,1.24,-1.1,1.8,u,{f:41})});
P(10,'en face',(t,u)=>{ext('de','nuit',t);SCN.de.m[1];st(albert,XA-.05,ZD,-PI/2+.55,'triste',{},SE);por(1,1);albert.fantome=1;ventre(albert);K(XA-.35,1.35,-.5,3.9,u,{f:46,dx:-.55})});
P(11,'',(t,u)=>{ext('de','jour',t);va(albert,t,lerp(XA-.95,D+.35,u),.45,-PI/2+.55,'doux',{},.9,.2);TFLEUR(albert);K(D+.55,1.10,.4,3.6,u,{f:45})});
P(11,'et tous',(t,u)=>{ext('de','jour',t);st(albert,XP+1.05,.05,-PI/2+.15,'triste');albert.corps.rotation.x=.5;const p=V(XP+.62,.33,-.12);vise(albert,-1,p.x+.05,p.y+.14,p.z+.03);met(FL1[0],p.x,p.y+.06,p.z,0,0,1.3);[1,2,3].forEach(i=>met(FL1[i],XP+.42-.02*i,.36+.01*i,-.45-.22*i,i,0,1.35));albert.fantome=1;K(XP+.75,.95,-.1,3.5,u,{f:45,dx:.55})});
P(11,'il ne',(t,u)=>{ext('de','jour',t);va(albert,t,lerp(XP+1.4,XA-1.6,u),.55,PI/2-.35,'triste',{ly:-.3},.9,.22);met(FL1[0],XP+.62,.39,-.12,0,0,1.3);[1,2,3].forEach(i=>met(FL1[i],XP+.42-.02*i,.36+.01*i,-.45-.22*i,i,0,1.35));K(D-.15,1.05,.3,5.2,u,{f:48})});
P(12,'',(t,u)=>{BAN(t);dis(sam,t,12,'je','pourquoi');K(Q+2.0,.86,5.2,3.7,u,{f:46,dx:-.14})});
P(13,'',(t,u)=>{BAN(t);sam.g.visible=false;K(Q+2.22,.94,4.85,2.2,u,{f:42,dx:-.16})});
P(13,'et jai',(t,u)=>{BAN(t);sam.g.visible=false;em(albert,'triste',{wet:.8,ly:-.5,mouth:'vague'});tete(albert,.20,.05);K(Q+2.22,.94,4.85,1.8,u,{f:41,dx:-.16})});
P(14,'',(t,u)=>{rue('jour',t,SOUV);st(yvJ,Q-.40,2.1,.75,'emu',{wet:.8});st(albert,Q+.50,2.1,-.75,'triste',{wet:.5});versP(yvJ,albert,.3);versP(albert,yvJ,.3,.05);const p=loc(yvJ,.10,.58,.34);met(FLE,p.x,p.y,p.z);corps(yvJ,q=>[.06+q*.03,yvJ.tl*.46,.33]);K(Q+.05,1.06,2.1,3.3,u,{f:44})});
P(14,'moi je',(t,u)=>{BAN(t);sam.g.visible=false;em(albert,'emu',{wet:1,tear:.7});K(Q+2.22,.96,4.85,1.65,u,{f:40,dx:-.16})});
P(15,'',(t,u)=>{BAN(t);em(sam,'surpris',{open:.3,wet:.3});K(Q+2.20,.94,5.6,2.3,u,{f:42,dx:-.45})});
P(15,'elle ne fuyait',(t,u)=>{FEN(t,yv,'emu',{wet:.8});yv.g.rotation.y=.6;vers(yv,YV+2.5,-.3,.5);K(YV+.05,1.10,-1.1,2.7,u,{f:43})});
P(15,'elle le',(t,u,s)=>{FEN(t,s<.6?yvJ:s<1.2?yvM:yv,'triste',{wet:.7});const c=s<.6?yvJ:s<1.2?yvM:yv;c.g.rotation.y=.25;tete(c,0,.05);ventre(c);K(YV+.05,1.14,-1.1,2.3,u,{f:42})});
P(15,'toute seule',(t,u)=>{int('yvo','n',{hem:1.0,pts:[[YV+1.9,1.2,-1.0,2.0,0xffb868,5]]});as(yv,YV-1.30,-.62,.50,'emu',{wet:.6,ly:.2},.27);yv.fantome=1;ventre(yv,.40,.06);K(YV-.55,.95,-.6,4.0,u,{f:46,av:.16})});
P(16,'',(t,u)=>{int('alb','n',{hem:1.05,pts:[[AL,1.9,.2,2.0,0xffcf98,5]]});as(albert,AL-.98,-.28,PI/2-.55,'triste',{ly:-.2});ventre(albert,.50,.08);K(AL-.45,.98,-.4,4.4,u,{f:46})});
P(16,'elle avançait',(t,u)=>{ext('de','nuit',t,{hem:1.45,exp:1.2});SEUIL(yv,'triste',{wet:.6},.22);por(1,-1);st(albert,XA-.22,ZD,-PI/2+.55,'triste',{wet:.4},SE);albert.fantome=1;por(1,1);ventre(yv);ventre(albert);K(D,1.35,-.5,7.6,u,{f:60,dy:.04})});
P(16,'elle ne le',(t,u)=>{ext('de','nuit',t);SEUIL(yv,'triste',{wet:1,tear:1});por(1,-1);ventre(yv);K(XP+.18,1.46,-.4,2.1,u,{f:42,dx:.55})});
P(17,'',(t,u)=>{ext('de','jour',t);st(sam,D+.10,1.1,.05,'doux',{brow:-.3,mouth:'sourire'});K(D+.05,1.16,1.1,2.4,u,{f:42})});
P(17,'jai pris',(t,u)=>{ext('de','jour',t);st(sam,D+.10,1.1,.05,'joie',{happy:0,mouth:'sourire'});mainL(sam,1,.17,.74,.34);const p=dMain(sam,1);met(CA,p.x,p.y+.10,p.z+.03,0,0,0,1.5);K(D+.10,1.10,1.2,1.9,u,{f:41})});
P(17,'et jai',(t,u)=>{ext('de','jour',t);st(sam,XA-1.0,.25,PI/2+.35,'doux');mainL(sam,1,.16,.98,.42);st(albert,XA+.18,ZD,-PI/2+.55,'surpris',{},SE);albert.fantome=1;por(1,1);K(XA-.55,1.15,-.1,4.0,u,{f:46,dx:-.55})});
P(18,'',(t,u)=>{CART(t);K(AL,.95,-.3,5.3,u,{f:46,dy:.10})});
P(18,'pendant',(t,u)=>{CART(t,'j',{hc:0xe0ecff,hem:1.7});em(sam,'colere',{brow:-.3});em(albert,'joie');K(AL,.95,-.3,5.0,u,{f:45,dy:.12})});
P(18,'pour quil',(t,u)=>{CART(t,'n');em(albert,'emu',{wet:.4});K(AL+.70,.98,-.3,2.4,u,{f:42,dx:-.10})});
P(18,'jai perdu',(t,u)=>{CART(t,'j');em(sam,'surpris',{open:.5});em(albert,'joie');leve(albert,1.2,.3);K(AL,1.0,-.3,5.0,u,{f:45,dy:.10})});
P(18,'il triche',(t,u)=>{CART(t,'j');em(albert,'doux',{lx:-.7,mouth:'biais',brow:.5});mainL(albert,1,.27,.14,.02);const p=dMain(albert,1);met(CB,p.x,p.y,p.z+.05,.3,0,1.2,1.1);K(AL+.85,.80,-.3,2.0,u,{f:42,dx:-.06})});
P(19,'',(t,u,s)=>{ext('de','jour',t);por(e01(s,1.3,2.2),-1);if(s>1.2)SEUIL(yv,'doux',{wet:.4},.08);K(XP+.45,1.35,-.4,4.1,u,{f:46,dx:.55,av:.18})});
P(20,'',(t,u)=>{ext('de','jour',t);por(1,-1);va(yv,t,lerp(XP+.95,D-.1,u),.35,PI/2-.55,'doux',{wet:.5},1.1,.28);K(lerp(XP+1.0,D-.25,u),1.06,.3,3.7,0,{f:45,dx:.05})});
P(20,'les cheveux',(t,u)=>{ext('de','jour',t);por(1,-1);st(yv,D-.05,.5,.25,'emu',{wet:.6});ventre(yv);K(D-.04,1.20,.5,2.0,u,{f:41})});
P(20,'quatrevingts',(t,u)=>{ext('de','jour',t);por(1,-1);va(yv,t,lerp(D-.05,D+.45,u),.42,PI/2-.55,'doux',{wet:.6},1.0,.24);K(D+.22,1.06,.4,3.3,u,{f:44})});
P(21,'',(t,u,s)=>{ext('de','jour',t);SCN.de.m[1];por(1,1);st(albert,XA-.05,ZD,-PI/2+.55,'surpris',{wet:.4},SE);albert.fantome=1;ouvre(albert,.7);const h=Math.max(0,.95-4*s*s);for(let i=0;i<1;i++)met(CHU,XA-.42,.34+h,-.25,.4,s<.45?s*9:0);met(TA,XA-.50,.31+h*1.05,-.10,1.2,s<.45?s*7:0);K(XA-.40,1.25,-.4,3.5,u,{f:45,dx:-.55})});
P(22,'',(t,u)=>{FACE_(t);em(albert,'surpris',{wet:1,open:.4});K(XA-.30,1.36,-.1,2.3,u,{f:43,dx:-.55})});
P(23,'',(t,u)=>{FACE_(t);yv.g.rotation.y=.30;em(yv,'emu',{wet:1});K(XA-1.08,1.12,.3,2.1,u,{f:42,dx:.06})});
P(24,'',(t,u)=>{FACE_(t);K(XA-.62,1.20,0,3.5,u,{f:45,dx:-.55})});
P(25,'',(t,u)=>{FACE_(t);em(albert,'triste',{wet:1,tear:1,mouth:'vague'});K(XA-.42,1.40,-.2,1.9,u,{f:42,dx:-.55})});
P(26,'',(t,u)=>{MAINS(t);K(D+.02,1.12,.8,3.3,u,{f:43})});
P(26,'je vous',(t,u)=>{MAINS(t);em(yv,'emu',{wet:1,tear:.6});K(D-.18,1.16,.8,1.9,u,{f:41,dx:.08})});
P(27,'',(t,u)=>{rue('soir',t);va(yv,t,Q-.34,lerp(1.3,2.2,u),.10,'joie',{happy:0,mouth:'sourire'},1.0,.22);va(albert,t,Q+.36,lerp(1.3,2.2,u),-.10,'joie',{happy:0,mouth:'sourire'},1.0,.22);yv.fantome=albert.fantome=1;mainL(yv,1,.30,.16,.10);mainL(albert,-1,-.30,.16,.10);versP(yv,albert,.4);versP(albert,yv,.4);K(Q,1.04,2,3.8,u,{f:45})});
P(27,'et ils',(t,u)=>{CART(t,'s');sam.g.visible=false;as(yv,AL-.98,-.28,PI/2-.45,'joie');yv.fantome=1;vers(yv,AL+1,-.2,.4);mainL(yv,1,.10,.52,.30);const p=dMain(yv,1);met(CB,p.x,p.y+.08,p.z+.03,1.4,0,0,1.3);em(albert,'joie');K(AL,.95,-.3,5.0,u,{f:45,dy:.10})});
P(28,'',(t,u)=>{boul();BO4(t);sam.g.visible=false;K(BO+.35,1.05,-1.1,3.5,u,{f:45})});
P(28,'elle vit',(t,u)=>{boul({hem:1.2,hc:0xffe0c8,exp:1.0});BO4(t);sam.g.visible=false;em(inesT,'triste',{lx:-.4,mouth:'plat'});K(BO+.40,1.08,-1.1,2.7,u,{f:43})});
P(28,'et cette',(t,u)=>{boul();BO4(t);sam.g.visible=false;em(inesT,'joie',{happy:0,mouth:'sourire',blush:1.6});K(BO+.45,1.14,-1.2,1.9,u,{f:41})});
P(29,'',(t,u)=>{boul();BO4(t);dis(sam,t,29,'je','secret');K(BO+.02,1.06,-.8,3.6,u,{f:45})});
P(29,'elle ma',(t,u)=>{boul();BO4(t);em(inesT,'doux',{blush:1.9,ly:-.4});K(BO+.45,1.12,-1.2,2.2,u,{f:41})});
P(30,'',(t,u)=>{boul();BO4(t);em(inesT,'doux',{blush:1.9,lx:-.35});K(BO+.45,1.14,-1.2,1.65,u,{f:40,av:.14})});
P(31,'',(t,u)=>{rue('jour',t);va(sam,t,Q+.02,lerp(1.5,2.3,u),0,'perplexe',{ly:.5});mainL(sam,1,.10,.96,.26);mainL(sam,-1,-.13,.42,.28);const p=dMain(sam,-1);met(SC,p.x+.02,p.y-.12,p.z+.02,.1);K(Q+.02,1.10,2.2,2.9,u,{f:44})});
function BUS(t){int('bus','j');const L=[[lea,-1.45,0],[bruno,-.82,0],[hugo,.82,0],[lina,1.45,0],[maman,-1.45,1],[yvM,-.82,1],[inesT,9,1],[mamie_,.82,1],[ines,1.45,1]];L.forEach(([c,x,r],i)=>{if(x>5)return;const [z,y]=RB[r];as(c,BU+x,z+.04,0,i%2?'joie':'doux',i%2?{}:{lx:.4*Math.sin(t+i)},.26+y);c.fantome=1;c.g.position.y+=.012*Math.sin(t*11+i)});st(sam,BU,-.35,0,'doux');sam.fantome=1;mainL(sam,1,.16,1.55,.05,.4)}
function JUM(t){st(ju1,CR-.36,.55,.10,'joie');st(ju2,CR+.36,.55,-.10,'joie');ju1.fantome=ju2.fantome=1;mainL(ju1,1,.28,.18,.08);mainL(ju2,-1,-.28,.18,.08)}
function PORTE_S(o,f=0){mainL(sam,1,.14,.50,.34);const p=loc(sam,.12,.50,.36);met(o,p.x,p.y+(f?.06:-.12),p.z,-1.2)}
function TFLEUR(c){mainL(c,-1,-.12,.56,.32);const p=dMain(c,-1);met(FL1[0],p.x,p.y+.05,p.z)}
function BAN(t){rue('jour',t);as(albert,Q+2.40,4.80,-PI/2+.62,'triste',{wet:.4,lx:.2});as(sam,Q+2.40,5.62,-PI/2+.35,'inquiet');vers(sam,Q+2.2,4.6,.5);ventre(albert,.40,.06);TFLEUR(albert)}
function CART(t,m='s',o={}){int('alb',m,{hem:m==='n'?1.12:1.35,...(m==='j'?{}:{pts:[[AL,1.9,.2,2.0,0xffcf98,5]]}),...o});as(sam,AL-.98,-.28,PI/2-.45,'perplexe',{ly:-.3});as(albert,AL+.98,-.28,-PI/2+.45,'doux',{ly:-.2});vers(sam,AL+1,-.2,.35,.08);vers(albert,AL-1,-.2,.35,.08);for(const [c,o2,a] of[[sam,CA,1],[albert,CB,-1]]){mainL(c,a,a*.10,.52,.30);const p=dMain(c,a);met(o2,p.x,p.y+.08,p.z+.03,a>0?1.5:-1.5,0,0,1.3)}met(TA,AL,.64,-.22)}
function FACE_(t){ext('de','jour',t);por(1,1);st(albert,XA-.12,ZD+.05,-PI/2+.70,'surpris',{wet:.8},SE);st(yv,XA-1.10,.35,.72,'emu',{wet:.6});versP(yv,albert,.35,-.18);versP(albert,yv,.4,.15);yv.fantome=albert.fantome=1;ventre(yv);ventre(albert,.55,.05)}
function MAINS(t){ext('de','jour',t);st(yv,D-.40,.8,.85,'emu',{wet:1});st(albert,D+.44,.8,-.85,'triste',{wet:1,tear:1,mouth:'vague'});versP(yv,albert,.3);versP(albert,yv,.3);yv.fantome=albert.fantome=1;for(const a of[-1,1]){vise(yv,a,D-.03,.82,1.05-a*.06);vise(albert,a,D+.05,.80,1.05+a*.06)}}
function BO4(t){st(sam,BO-.55,-.62,1.15,'doux');vers(sam,BO+.5,-1.4,.5);st(inesT,BO+.52,-1.38,-.42,'doux');vers(inesT,BO-.5,-.6,.45);em(inesT,'doux',{lx:-.35,blush:1.6});corps(inesT,q=>[q*.12,inesT.tl*.40,.21])}
mini(t=>{ext('de','soir',t,{hem:1.95,hc:0xe8dcf4,cc:0xffe0c8});st(yvJ,D-.42,1.2,.35,'triste',{wet:.6});st(yv,D+.42,1.2,-.35,'emu',{wet:1,tear:.7});ventre(yvJ);ventre(yv);yv.fantome=yvJ.fantome=1;versP(yvJ,yv,.35);versP(yv,yvJ,.35);K(D,1.08,1.2,3.3,0,{f:44,dy:.02})});
