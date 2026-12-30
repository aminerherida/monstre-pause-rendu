// S02 — BESOIN DE RIEN
const [jp,jm,doc,K1]=Z("jp","jm","doc","k1"),petite=T("petite",{}),BO_=allumettes(),VA=valise(),LET=lettre(['LE TRAVAIL','DE TES RÊVES','800 km']),LO=loupe(),SC=sacP(3),GA_=gateau(0),MIR=0,AIG=aiguille(),PULL=objet(g=>{A(rb(.44,.05,.34,.02),0x4f9a62,0,.03,0,g,.008);for(let i=0;i<3;i++)bx(.445,.02,.05,0xf4ecd6,0,.048,-.10+i*.10,g,0);for(const q of[-1,1])A(rb(.10,.045,.30,.02),0x4f9a62,q*.25,.03,.02,g,.007);A(cyl(.028,.028,.012,18),0xf0c84a,.05,.066,.09,g,.004)}),FEU=objet(g=>{for(let i=0;i<2;i++)bx(.15,.004,.22,0xfdf8ea,i*.24-.12,0,0,g,.004)}),MARQ=objet(g=>{plan(.30,.10,txt(300,100,(c,w,h)=>{c.fillStyle='#ffe98a';c.fillRect(0,0,w,h);c.fillStyle='#8a1f3a';c.textAlign='center';c.font='bold 44px "DejaVu Sans", Arial';c.fillText('12 sept.',w/2,66)}),0,0,0,g)});
voixDe({M:maman,D:doc,I:[ines,inesT]});
const X=CU,TY=.655,TX=X+.75,TZ=-.55; // table
const POR=X-1.55; // porte aux traits
const lum_=k=>lueurs(0,0,0,0);
// Sam assis derrière la table, maman minuscule posée dessus
const TAB=(t,s,es='doux',em_='doux',os={},om={},m='n')=>{int('cui',m,m==='n'?{hem:1.05,pts:[[X+.75,1.9,.2,2.0,0xffdcae,5]]}:{});as(sam,X-.28,-.55,1.25,es,os);vers(sam,TX,-.5,.5,.22);mainL(sam,1,.16,.46,.34);mainL(sam,-1,-.16,.40,.30);st(maman,TX-.42,-.42,-.95,em_,om,TY);taille(maman,s);ventre(maman);maman.fantome=1;tete(maman,-.22,.0)};
const LIT_=(t,s,x=TX+.25)=>{met(BO_,x,TY,TZ+.05,-.12);dort(maman,x-.14+s*1.3,TY+.085,TZ+.05,{},s);maman.g.rotation.set(-PI/2,PI/2-.12,0);maman.fantome=1;maman.g.position.x+=0};
P(0,'',(t,u)=>{int('cui','n',{hem:1.1,pts:[[X+.4,1.9,.8,2.2,0xffdcae,5]]});st(sam,X+.10,.62,.10,'surpris',{ly:.4});const p=paumeP(sam,1,maman,.27,.27,.62,.36,.15,'joie',{happy:0,mouth:'sourire'});mainL(maman,1,.26,1.25+.05*Math.sin(t*9),.10,.6);vers(sam,p.x,p.z,.6,.30);K(X+.20,1.10,.8,2.15,u,{f:42,dy:.06,av:.10})});
P(0,'tu rapetisses',(t,u,s)=>{rue('jour',t);const k=e01(s,.10,.75);st(maman,Q+.05,2.2,.0,'surpris');taille(maman,lerp(1,.30,k));leve(maman,1.1,.3);maman.fantome=1;st(lea,Q-1.1,.6,.5,'surpris');st(hugo,Q+1.15,.4,-.5,'surpris');vers(lea,Q,2.2,.6);vers(hugo,Q,2.2,.6);K(Q+.03,.78,2,3.9,u,{f:42,dy:.05})});
P(1,'',(t,u)=>{int('cui','n',{hem:1.05,pts:[[TX,1.6,.3,2.0,0xffdcae,4]]});LIT_(t,.185,TX);K(TX-.02,TY+.10,TZ,1.55,u,{f:36,dy:.42,dy2:.36,av:.22})});
P(2,'',(t,u)=>{rue('jour',t);[[jp,-.95,1.2,.4,.62],[jm,-.45,1.5,-.2,.70],[K1,-.05,1.75,0,1],[albert,1.05,.7,-.5,.86],[petite,.55,1.2,-.3,1.0]].forEach(([c,x,z,r,k],i)=>{va(c,t,Q+x,z+.25*u,r*.3,i===2?'joie':'doux',{},1.2,.25);taille(c,k)});K(Q,.80,1.2,5.4,u,{f:44,dy:.10})});
P(2,'à la maternité',(t,u)=>{int('mag','j',{v:0});MG_();K(MG+.22,.98,-.8,5.0,u,{f:47,dy:.08})});
P(2,'pantalons',(t,u)=>{int('mag','j',{v:0});K(MG-1.0,1.40,-1.8,2.5,u,{f:44,dy:-.02,sx:.4,dx2:.18})});
P(3,'',(t,u)=>{gar('j');st(bruno,GA-.25,.15,.12,'joie',{happy:0,mouth:'sourire',brow:-.2});taille(bruno,1.36);poings(bruno);corps(bruno,q=>[q*.30,bruno.tl*.18,.02]);st(albert,GA-1.05,.75,1.1,'surpris');vers(albert,GA-.2,.2,.4,-.35);albert.fantome=bruno.fantome=1;K(GA-.30,1.12,.2,4.4,u,{f:47,dy:-.10})});
P(3,'jamais',(t,u)=>{gar('j');st(bruno,GA-.10,.15,-.45,'blase',{brow:-.4});taille(bruno,1.36);croise(bruno);vers(bruno,GA+2,.8,.5);st(albert,GA-1.0,.70,1.1,'doux');vers(albert,GA-.2,.2,.4,-.35);mainL(albert,1,.16,.75,.40);albert.fantome=bruno.fantome=1;K(GA-.45,1.10,.3,3.9,u,{f:46,dy:.02})});
P(4,'',(t,u)=>{boul();BOUL_(t,.95);K(BO+.10,1.05,-.8,4.9,u,{f:47})});
P(4,'deux centimètres',(t,u,s)=>{boul();BOUL_(t,lerp(.95,.88,e01(s,.1,.5)));em(inesT,'surpris',{open:.2});K(BO+.45,1.04,-1.2,2.7,u,{f:42})});
P(4,'elle dit',(t,u)=>{boul();BOUL_(t,.88);em(inesT,'joie',{happy:0,mouth:'sourire',lx:.6,brow:.5});tete(inesT,.12,.35,.08);mainL(inesT,1,.24,.62,.26);K(BO+.15,1.04,-1,3.6,u,{f:44})});
P(5,'',(t,u)=>{int('cui','j');st(sam,X-.72,.0,-.75,'doux');vers(sam,X-1.6,-1.9,.55);bras(sam,-1,.04,.13);K(X-1.0,1.12,-1.2,4.4,u,{f:46,dx:.05})});
P(5,'les miens',(t,u)=>{int('cui','j');K(POR-.18,lerp(.55,1.45,u),-1.9,1.55,u,{f:42,dx:.0,dy:.0,av:0})});
P(5,'ceux',(t,u)=>{int('cui','j');K(POR+.18,lerp(1.42,.55,sm(0,1,u)),-1.9,1.55,u,{f:42,dx:.0,dy:.0,av:0})});
P(6,'',(t,u)=>{int('cui','j');st(sam,X-.05,.35,.35,'doux');st(maman,X+.62,.42,-.45,'doux');taille(maman,.90);versP(sam,maman,.5,.1);versP(maman,sam,.5,-.1);ventre(maman);K(X+.28,1.05,.4,3.9,u,{f:45})});
P(6,'il y a',(t,u)=>{int('cui','j');st(sam,X-.05,.35,.35,'perplexe');st(maman,X+.60,.42,-.45,'doux');taille(maman,.74);versP(sam,maman,.5,.18);versP(maman,sam,.5,-.15);mainL(sam,1,.38,.84,.10);ventre(maman);maman.fantome=1;K(X+.28,1.02,.4,3.5,u,{f:45})});
P(6,'maintenant',(t,u)=>{int('cui','n',{hem:1.1,pts:[[X+.4,1.9,.8,2.2,0xffdcae,5]]});st(sam,X+.10,.62,.10,'triste',{wet:.6});const p=paumeP(sam,1,maman,.15,.10,.70,.36,.35,'doux');vers(sam,p.x,p.z,.6,.30);ventre(maman);K(X+.20,1.10,.9,1.9,u,{f:40,dy:.10,av:.2})});
P(7,'',(t,u)=>{int('cui','n',{hem:1.1});as(sam,X-.28,-.55,.55,'perplexe',{lx:.4});mainL(sam,1,.10,.95,.24);mainL(sam,-1,-.10,.42,.30);tete(sam,.06,.1,.08);K(X-.05,.95,-.5,3.2,u,{f:44})});
P(7,'je paye',(t,u)=>{rue('jour',t);va(sam,t,Q+.05,lerp(1.4,2.2,u),0,'doux');mainL(sam,1,.12,.44,.27);const p=loc(sam,.12,.42,.30);met(SC,p.x,p.y-.10,p.z,.1);mainL(sam,-1,-.10,.36,.30);K(Q+.03,1.02,2,3.9,u,{f:44})});
P(7,'je lave',(t,u)=>{int('cui','j');st(sam,X+.62,.28,-.15,'doux');const p=loc(sam,0,.40,.38);met(PULL,p.x,p.y,p.z,-.1,.25);corps(sam,q=>[q*.20,sam.tl*.34,.34]);vers(sam,X+.6,2,.3,.2);K(X+.62,1.02,.3,3.1,u,{f:43})});
P(7,'elle se',(t,u)=>{int('cui','n',{hem:1.05});as(sam,X-.28,-.55,1.0,'inquiet',{wet:.4,ly:.2});vers(sam,TX,-.4,.5,.15);LIT_(t,.17,TX+.1);mainL(sam,1,.16,.50,.34);mainL(sam,-1,-.12,.40,.30);K(X+.28,.92,-.5,3.5,u,{f:44})});
P(8,'',(t,u)=>{TAB(t,.20,'doux','doux',{lx:.3});dis(sam,t,8,'maman tas','chose');K(X+.12,.92,-.5,3.1,u,{f:44})});
P(8,'elle me dit',(t,u)=>{TAB(t,.20,'doux','doux',{lx:.3},{lx:.4});K(TX-.38,TY+.16,-.4,1.25,u,{f:36,dy:.05,av:.15})});
P(9,'',(t,u)=>{TAB(t,.20,'doux','joie',{lx:.3},{happy:0,mouth:'sourire',brow:.5,bang:.5,lx:.3});mainL(maman,1,.22,.80+.05*Math.sin(t*6),.22);K(TX-.40,TY+.17,-.4,.98,u,{f:34,dy:.05})});
P(10,'',(t,u,s)=>{TAB(t,s<.75?.17:s<1.35?.135:.10,'peur','doux',{},{},'j');K(X+.30,.90,-.5,2.7,u,{f:42,av:.2})});
P(11,'',(t,u)=>{DOC(t);K(X+.48,1.0,-.4,4.4,u,{f:46})});
P(12,'',(t,u)=>{DOC(t);em(doc,'neutre',{mouth:'plat',brow:.2});K(X+1.02,1.18,-.1,2.7,u,{f:42})});
P(12,'et votre mère',(t,u)=>{DOC(t);em(sam,'inquiet',{wet:.5,lx:.4});K(X-.02,1.10,.2,2.6,u,{f:42,dx:.12})});
P(13,'',(t,u)=>{DOC(t,1);K(X+.70,.98,-.2,2.7,u,{f:42})});
P(14,'',(t,u)=>{DOC(t,1);em(doc,'inquiet',{mouth:'plat'});tete(doc,.12,-.35);K(X+.98,1.12,-.1,2.3,u,{f:41})});
P(14,'demain',(t,u)=>{int('cui','n',{hem:1.05,pts:[[TX,1.6,.3,2.0,0xffdcae,4]]});LIT_(t,.115,TX);met(LO,TX-.13,TY+.17,TZ+.36,0,-.35);K(TX-.08,TY+.10,TZ,1.05,u,{f:34,dy:.35,av:.2})});
P(15,'',(t,u)=>{int('cui','n',{hem:1.15,pts:[[POR+.5,1.7,-.6,1.8,0xffdcae,4]]});st(sam,X-.95,-.75,-2.65,'perplexe');vers(sam,POR,-1.9,.6,.05);mainL(sam,1,.10,.98,.34);K(POR+.35,1.10,-1.3,3.5,u,{f:44,dx:.10})});
P(15,'le jour où',(t,u)=>{int('cui','n',{hem:1.25,pts:[[POR+.4,1.5,-.9,1.6,0xffd8a0,4]]});K(POR+.17,1.20,-1.9,1.5,u,{f:40,dx:.06,dy:.02,av:.3})});
P(15,'le douze',(t,u)=>{int('cui','n',{hem:1.25,pts:[[POR+.4,1.5,-.9,1.6,0xffd8a0,4]]});met(MARQ,POR+.17,1.475,-1.90);K(POR+.17,1.38,-1.9,.95,u,{f:38,dx:.05,dy:.02,av:.12})});
P(16,'',(t,u)=>{rue('jour',t);st(sam,Q+.05,2.2,.0,'joie');sam.g.position.y=.10*Math.abs(Math.sin(t*7));leve(sam,1.45,.30);const p=dMain(sam,1);met(LET,p.x-.02,p.y+.14,p.z+.05);LET.rotation.set(PI/2,0,0);st(albert,Q-1.15,.6,.5,'joie');st(lea,Q+1.2,.4,-.5,'joie');K(Q+.03,1.10,2.2,4.3,u,{f:44})});
P(16,'jai recu',(t,u)=>{rue('jour',t);st(sam,Q,2.2,0,'surpris',{open:.3,wet:.3});feuille(LET,sam,0,.62,.36,-1.15,1.1);corps(sam,q=>[q*.17,sam.tl*.52,.33]);tete(sam,.22,0);K(Q,1.10,2.2,2.5,u,{f:42})});
P(16,'le travail',(t,u)=>{rue('jour',t,{exp:.98});st(sam,Q,2.2,0,'joie');const p=montre(LET,sam,1,.06,.62,.36,1.35);K(p.x,p.y+.08,p.z,1.30,u,{f:40,dy:.02,dx:0})});
P(16,'je pars',(t,u)=>{ch(0,'s');st(sam,CH-.35,.35,.25,'triste',{lx:.3});met(VA,CH+.28,0,.45,-.2);K(CH-.05,.95,.4,3.6,u,{f:45})});
P(17,'',(t,u)=>{int('cui','j',SOUV);st(maman,X+.55,.35,-.35,'joie');maman.g.position.y=.12*Math.abs(Math.sin(t*7));leve(maman,1.3,.3);st(sam,X-.15,.35,.45,'joie');versP(sam,maman,.4);const p=loc(sam,.14,.5,.36);met(LET,p.x,p.y,p.z,0);LET.rotation.set(PI/2-.3,0,0);mainL(sam,1,.10,.42,.32);K(X+.20,1.08,.4,3.7,u,{f:45})});
P(18,'',(t,u)=>{int('cui','j',SOUV);st(maman,X+.55,.35,-.35,'emu',{wet:.6});joues(maman);st(sam,X-.35,.30,.75,'joie');K(X+.52,1.12,.4,2.4,u,{f:42,dx:-.10})});
P(18,'moi',(t,u,s)=>{int('cui','j',SOUV);st(maman,X+.55,.35,-.10,s>1.1?'triste':'doux',{wet:.9,mouth:'sourire'});ventre(maman);taille(maman,lerp(1,.965,e01(s,1.2,1.6)));K(X+.55,1.18,.4,1.85,u,{f:40,av:.14})});
P(19,'',(t,u)=>{int('cui','n',{hem:1.1,pts:[[POR+.5,1.7,-.4,1.8,0xffdcae,4]]});st(sam,X-.95,-.75,.35,'surpris',{wet:.5,open:.15});K(X-.95,1.10,-.7,3.2,u,{f:44})});
P(19,'cétait pas le',(t,u)=>{int('cui','n',{hem:1.1,pts:[[POR+.5,1.7,-.4,1.8,0xffdcae,4]]});st(sam,X-.95,-.75,.20,'inquiet',{wet:.8,lx:.5});K(X-.95,1.20,-.7,2.2,u,{f:42})});
P(19,'cétait cette',(t,u)=>{int('cui','n',{hem:1.1,pts:[[POR+.5,1.7,-.4,1.8,0xffdcae,4]]});st(sam,X-.95,-.75,.10,'triste',{wet:1,open:.2,brow:.9});pleureM(sam);K(X-.95,1.26,-.7,1.55,u,{f:39,av:.15})});
P(20,'',(t,u,s)=>{const k=[.62,.42,.26,.15][Math.min(3,Math.floor(s/.62))];int('cui','n',{hem:1.05,pts:[[X+.75,1.9,.2,2.0,0xffdcae,5]]});if(k>.4){st(sam,X-.12,.42,.55,'doux');st(maman,X+.62,.45,-.45,'doux');versP(sam,maman,.5,.2);versP(maman,sam,.5,-.2);maman.fantome=1;ventre(maman);taille(maman,k);K(X+.25,.95,.4,3.3,0,{f:44})}else{TAB(t,k);K(X+.12,.92,-.5,3.0,0,{f:44})}});
P(21,'',(t,u)=>{int('cui','n',{hem:1.05});court(sam,t,X+lerp(-1.5,-.35,u),.35,1.45,'peur');K(X+.05,.98,.2,4.0,u,{f:46})});
P(21,'elle était vide',(t,u)=>{int('cui','n',{hem:1.05,pts:[[TX,1.6,.3,2.0,0xffdcae,4]]});met(BO_,TX,TY,TZ+.05,-.12);K(TX,TY+.10,TZ,1.35,u,{f:36,dy:.45,av:.25})});
P(22,'',(t,u)=>{int('cui','n',{hem:1.05});const q=t*1.2;auSol(sam,X+.10,.55,.4+.5*Math.sin(t*3),'peur',{ly:-.3,lx:.7*Math.sin(t*5)});corps(sam,q=>[q*.24,sam.tl*.10,.40]);K(X+.10,.62,.5,2.9,u,{f:44,dy:.14})});
P(22,'et sur',(t,u)=>{COU(t,0);K(CH-.02,.52,.6,2.3,u,{f:40,dy:.22,av:.2})});
P(22,'elle recousait',(t,u)=>{COU(t,1);K(CH+.05,.46,.62,1.05,u,{f:36,dy:.38,av:.15})});
P(23,'',(t,u)=>{COU(t,1);auSol(sam,CH-.42,.30,.75,'triste',{wet:1,ly:-.4});corps(sam,q=>[q*.12,sam.tl*.30,.34]);tete(sam,.38,.1);dis(sam,t,23,'maman','moi');K(CH-.18,.70,.5,2.3,u,{f:42,dy:.12})});
P(24,'',(t,u)=>{COU(t,1);const k=.12+.10*Math.sin(t*3);lueurs(t,CH+.05,.70,.45,.4,0xffd890,.10);K(CH+.05,.46,.64,.95,u,{f:36,dy:.36,av:.1})});
P(25,'',(t,u,s)=>{COU(t,s<.5?1:2);auSol(sam,CH-.42,.30,.75,'triste',{wet:1,tear:e01(s,.5,1.6),ly:-.4,brow:.9});corps(sam,q=>[q*.12,sam.tl*.30,.34]);tete(sam,.34,.1);K(CH-.12,.68,.5,2.4,u,{f:42,dy:.12})});
P(26,'',(t,u)=>{VIDE(t);dis(sam,t,26,'tas besoin','moi');K(CH-.05,.98,.3,3.8,u,{f:46})});
P(26,'et tu',(t,u)=>{VIDE(t);dis(sam,t,26,'et tu','dit');K(CH-.05,1.10,.3,2.4,u,{f:42,dx:.1})});
P(26,'mais je',(t,u)=>{VIDE(t);dis(sam,t,26,'mais je','sais');K(CH-.05,1.20,.3,1.65,u,{f:40})});
P(27,'',(t,u,s)=>{VIDE(t);const k=e01(s,.4,1.5);em(sam,'surpris',{wet:1,ly:-.6,open:.3});if(k>.02){const p=paumeP(sam,1,maman,lerp(.02,.16,k),.02,.62,.40,.3,'emu');vers(sam,p.x,p.z,.6,.34);lueurs(t,p.x,p.z,k,1.4,0xffd890,.10)}else{mainL(sam,1,.02,.62,.40);tete(sam,.34,0)}K(CH-.05,1.04,.4,1.9,u,{f:40,dy:.10,av:.18})});
const GR=(t,s,a,b,m='doux',o={})=>{int('cui','n',{hem:1.2,pts:[[X+.35,1.9,.9,2.0,0xffdcae,5]]});st(sam,X-.18,.35,.45,'emu',{wet:.8});const k=lerp(a,b,s);st(maman,X+.62,.42,-.40,m,o);taille(maman,k);ventre(maman,.60,.03);maman.fantome=1;versP(sam,maman,.45,lerp(.35,-.05,k));versP(maman,sam,.45,lerp(-.35,.05,k));lueurs(t,X+.62,.45,.7,1.5*k+.2,0xffd890,.22)};
P(28,'',(t,u)=>{int('cui','j',SOUV);as(samk,X-.28,-.50,1.25,'joie',{happy:0,mouth:'sourire'});as(maman,X+1.75,-.55,-1.25,'doux');ventre(maman,.40,.10);met(GA_,TX-.30,TY,-.35,0,0,0,.72);vers(samk,TX,-.4,.4,.1);vers(maman,TX-.3,-.4,.4,.1);K(X+.72,.90,-.4,4.9,u,{f:48,dy:.10})});
P(28,'tavais faim',(t,u)=>{int('cui','j',SOUV);as(maman,X+1.75,-.55,-.75,'triste',{mouth:'sourire',lx:-.5,ly:-.3});ventre(maman,.46,.12);met(GA_,TX-.30,TY,-.35,0,0,0,.72);K(X+1.45,.95,-.4,2.4,u,{f:42})});
P(28,'elle a',(t,u,s)=>{GR(t,e01(s,.0,.55),.16,.42);K(X+.22,.95,.4,3.4,u,{f:45})});
P(29,'',(t,u)=>{rue('jour',t,{...SOUV,hc:0xd8e4f8,exp:.88});neige(t,{x:Q,z:2,w:7,h:4.5,d:8,v:.5});va(maman,t,Q-.35,lerp(1.6,2.2,u),.05,'doux',{},1.1,.3);croise(maman);va(samk,t,Q+.38,lerp(1.75,2.35,u),-.05,'joie',{},1.4,.35);K(Q,.88,2,4.0,u,{f:45})});
P(29,'moi javais',(t,u)=>{rue('jour',t,{...SOUV,hc:0xd8e4f8,exp:.88});neige(t,{x:Q,z:2,w:7,h:4.5,d:8,v:.5});va(samk,t,Q+.30,2.3,.0,'joie',{},1.8,.5);va(maman,t,Q-.45,2.15,.05,'doux',{},1.1,.3);croise(maman);K(Q-.06,.66,2.3,3.4,u,{f:43,dy:.05})});
P(29,'elle a',(t,u,s)=>{GR(t,e01(s,.0,.55),.42,.70,'emu');K(X+.22,1.0,.4,3.4,u,{f:45})});
P(30,'',(t,u)=>{int('cui','n',{hem:1.0,pts:[[X+1.2,1.9,.0,1.8,0xffb870,4]],...SOUV});st(maman,X+1.35,-.95,PI-.75,'triste',{wet:1,tear:1});maman.g.position.z=-.45;vers(maman,X-.6,.4,.6,.2);pleureM(maman);st(samk,X-.25,.25,1.15,'inquiet');vers(samk,X+1.3,-.9,.4);K(X+.55,.98,-.3,4.6,u,{f:47})});
P(30,'tu disais',(t,u)=>{int('cui','n',{hem:1.05,pts:[[X+1.2,1.9,.0,1.8,0xffb870,4]],...SOUV});st(maman,X+1.05,.15,-.55,'triste',{wet:1,tear:1,mouth:'sourire',happy:0,lx:-.4});mainL(maman,1,.10,1.12,.30);st(samk,X+.25,.42,.85,'inquiet');versP(samk,maman,.4,-.15);K(X+.72,1.05,.2,2.9,u,{f:43})});
P(31,'',(t,u,s)=>{GR(t,e01(s,.0,1.2),.70,.98,'emu');K(X+.22,1.05,.4,3.5,u,{f:45})});
P(31,'elle a dépassé son',(t,u,s)=>{PRT(t,lerp(.92,1.10,e01(s,.1,1.2)));K(POR+.42,1.12,-1.0,3.9,u,{f:46,dx:.08})});
P(31,'et elle ne',(t,u,s)=>{PRT(t,lerp(1.10,1.42,e01(s,.0,1.4)));K(POR+.42,1.28,-1.0,4.3,u,{f:49,dx:.08,av:-.08})});
P(32,'',(t,u)=>{GRA(t);K(X+.10,1.30,.2,4.6,u,{f:49,dy:-.12})});
P(32,'je ne savais',(t,u)=>{GRA(t);K(X+.38,1.72,.2,2.4,u,{f:43,dy:-.16})});
P(33,'',(t,u)=>{GRA(t);em(maman,'doux',{wet:.5,ly:-.4});K(X+.12,1.30,.2,4.2,u,{f:48,dy:-.04})});
P(34,'',(t,u)=>{GRA(t);em(maman,'doux',{wet:.5,ly:-.4,brow:-.1});mainL(maman,-1,-.30,.62,.36);K(X+.36,1.62,.2,2.7,u,{f:43,dy:-.08})});
P(34,'cest toi',(t,u)=>{GRA(t);em(sam,'triste',{wet:1,ly:.7});tete(sam,-.35,.35);K(X-.02,1.22,.4,3.1,u,{f:43,dy:.08})});
P(35,'',(t,u,s)=>{int('cui','n',{hem:1.2,pts:[[X,1.9,.9,2.0,0xffdcae,5]]});st(sam,X-.25,.45,.15,'colere',{wet:.4,brow:-.3});const k=e01(s,.35,.6),p=loc(sam,0,.66,.36);met(FEU,p.x,p.y,p.z,0,PI/2-.3);FEU.children[0].position.x=-.076-.10*k;FEU.children[1]&&(FEU.children[1].position.x=.076+.10*k);corps(sam,q=>[q*(.15+.10*k),sam.tl*.62,.36]);st(maman,X+.75,-.05,-.35,'surpris',{wet:.6});taille(maman,1.38);maman.fantome=1;K(X+.12,1.18,.4,3.6,u,{f:46})});
P(35,'et on a',(t,u)=>{PRT2(t);K(POR+.55,1.12,-1.0,4.3,u,{f:47,dx:.05})});
P(36,'',(t,u)=>{PRT2(t);em(sam,'surpris',{ly:.6,open:.2});K(POR+.50,1.22,-1.2,3.2,u,{f:43,dx:.05})});
P(37,'',(t,u)=>{PRT2(t);sam.g.rotation.y=.75;maman.g.rotation.y=-.6;versP(sam,maman,.5,-.15);versP(maman,sam,.5,.15);em(sam,'emu');em(maman,'emu');K(POR+.60,1.16,-1.0,3.3,u,{f:45,dx:.05})});
P(37,'javais',(t,u)=>{int('cui','n',{hem:1.2,pts:[[X+.1,1.9,.9,2.0,0xffdcae,5]]});enlace(sam,maman,X+.1,.35,t,{ea:'joie',eb:'emu',d:.34});taille(maman,1.18);K(X+.1,1.12,.4,2.9,u,{f:44,av:.14})});
P(38,'',(t,u)=>{boul();BOUL_(t,.88);sam.parle=0;em(sam,'joie',{happy:0,mouth:'ouvert'});dis(sam,t,38,'le lendemain','inès');K(BO+.05,1.05,-.8,4.1,u,{f:46})});
P(38,'elle a souri',(t,u)=>{boul();BOUL_(t,.88);em(inesT,'doux',{blush:1.6});K(BO+.45,1.06,-1.2,2.3,u,{f:41})});
P(38,'et elle a',(t,u,s)=>{boul();BOUL_(t,lerp(.88,.80,e01(s,.35,.75)));em(inesT,'doux',{blush:1.6,brow:.5});K(BO+.45,1.0,-1.2,2.8,u,{f:42})});
P(39,'',(t,u)=>{boul();BOUL_(t,.80);dis(sam,t,39,'inès tas','chose');em(sam,'inquiet',{lx:.4});K(BO+.02,1.06,-.8,3.4,u,{f:45})});
P(39,'elle ma dit',(t,u)=>{boul();BOUL_(t,.80);em(inesT,'triste',{mouth:'sourire',lx:-.35});K(BO+.45,1.02,-1.2,2.3,u,{f:41})});
P(40,'',(t,u)=>{boul();BOUL_(t,.80);em(inesT,'triste',{mouth:'sourire',lx:-.35,wet:.7,blush:1.6});K(BO+.45,1.06,-1.2,1.75,u,{f:39,av:.14})});
function MG_(){st(lina,MG+1.30,-1.55,-.35,'joie',{happy:0,mouth:'sourire'});mainL(lina,1,.18,.55,.30);st(jm,MG-.30,.05,.65,'doux');taille(jm,.72);st(jp,MG-.92,-.05,.75,'doux');taille(jp,.66);vers(jm,MG+1.2,-1.5,.4,-.25);vers(jp,MG+1.2,-1.5,.4,-.25);ventre(jm);bras(jp,1,-.9,.2,-.6)}
function BOUL_(t,k){st(sam,BO-.55,-.62,1.15,'doux');vers(sam,BO+.5,-1.4,.5);st(inesT,BO+.52,-1.38,-.42,'doux');taille(inesT,k);inesT.g.position.y=.0;vers(inesT,BO-.5,-.6,.45,-.06);em(inesT,'doux',{lx:-.35,blush:1.6});corps(inesT,q=>[q*.12,inesT.tl*.48,.21]);inesT.fantome=1}
function DOC(t,l=0){int('cui','n',{hem:1.12,pts:[[X+.75,1.9,.4,2.0,0xffdcae,5]]});met(BO_,TX+.05,TY,TZ+.08,-.12);dort(maman,TX+.21,TY+.085,TZ+.08,{},.12);maman.fantome=1;st(doc,X+1.10,.28,-.75,'neutre',{mouth:'plat'});vers(doc,X-.1,.4,.5);bras(doc,-1,.05,.14);st(sam,X-.12,.38,.85,'inquiet');vers(sam,X+1.1,.3,.4);if(l){tete(doc,.42,-.12);const p=V(X+.82,1.0,.02);vise(doc,1*-1,p.x+.02,p.y-.20,p.z+.02,1.1);met(LO,p.x,p.y,p.z,-.3,-.35,0,1.35);vers(sam,X+.8,-.3,.4,.18)}else mainL(doc,1,.20,.62,.30)}
function COU(t,m){ch(0,'n',{hem:1.12,pts:[[CH+.2,1.5,1.0,1.8,0xffdcae,4]]});met(VA,CH+.05,-.0,.62,0,PI/2*0);VA.rotation.set(-PI/2,0,0);VA.position.set(CH+.05,.09,.80);met(PULL,CH+.05,.175,.62,-.08);if(m<2){const a=t*(m?5:3.2),b=.5+.5*Math.sin(a);met(AIG,CH+.10+.05*Math.cos(a*.5),.27+.08*b,.70,0,.35*Math.cos(a),.3,1.9)}}
function VIDE(t){ch(0,'n',{hem:1.08,pts:[[CH+.2,1.7,1.2,1.8,0xffdcae,4]]});st(sam,CH-.05,.30,.0,'triste',{wet:1,tear:1,brow:.8});ouvre(sam,.3);met(VA,CH+.75,0,.35,-.3)}
function PRT(t,k){int('cui','n',{hem:1.25,pts:[[POR+.5,1.9,.3,2.0,0xffdcae,5]]});st(maman,POR+.10,-1.42,.12,'surpris',{wet:.6,mouth:'sourire'});taille(maman,k);maman.fantome=1;ventre(maman,.60,.03);st(sam,X-.62,-.55,-.95,'surpris',{wet:.8,ly:.5});vers(sam,POR,-1.4,.5,-.25);sam.fantome=1;lueurs(t,POR+.1,-1.2,.7,1.8,0xffd890,.3)}
function PRT2(t){int('cui','n',{hem:1.25,pts:[[POR+.5,1.9,.3,2.0,0xffdcae,5]]});st(maman,POR+.95,-1.30,-.15,'doux',{lx:-.3});taille(maman,1.30);maman.fantome=1;ventre(maman);st(sam,POR+.12,-1.38,.10,'inquiet',{ly:.6});sam.fantome=1}
function GRA(t){int('cui','n',{hem:1.25,pts:[[X+.1,2.0,1.0,2.0,0xffdcae,5]]});st(sam,X-.32,.45,.70,'surpris',{wet:1,tear:.6,ly:.7,open:.2});tete(sam,-.34,.35);st(maman,X+.42,.20,-.42,'emu',{ly:-.4,wet:.8});taille(maman,1.42);maman.fantome=1;vers(maman,X-.3,.5,.5,.28);ventre(maman)}
mini(t=>{int('cui','n',{hem:1.25,pts:[[X+.4,1.9,.9,2.4,0xffdcae,5]]});st(sam,X,.6,.05,'surpris',{wet:1,ly:-.3,open:.3});const p=paumeP(sam,1,maman,.30,.27,.62,.36,.10,'doux',{wet:.4});tete(sam,.18,-.05);ventre(maman);K(X+.13,1.14,.9,2.1,0,{f:44,dy:.05})});
