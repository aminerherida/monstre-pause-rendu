// S03 — LES LARMES
const [lili,maire,mairesse,mere2,beauX]=Z('lili','maire','mairesse','mere2','beau'),VAL_=valise(0x3a6a8a),BOC=bocal(),FL=[flaque(),flaque()],PAR=[0xe0484e,0x3f9fc8,0xf0b84a,0x58a860].map(c=>parapluie(c)),BAL=balle(0xffffff),MA_=PL,TE=mobile(),PA=dette(),SC=sacP(2),GLACE=objet(g=>{A(new THREE.ConeGeometry(.04,.13,14),0xd8a05a,0,-.06,0,g,.006,[PI,0,0]);A(ell(.05),0xf4b0c0,0,.03,0,g,.006);A(ell(.042),0xfaf0dc,0,.085,0,g,.006)}),NOTE=lettre(['PUNIE','11 fois'],{c:'#c82a34'}),BID=objet(g=>{A(rb(.24,.30,.12,.03),0xd8303a,0,.15,0,g,.009);A(cyl(.03,.03,.06,12),0xf0c84a,.06,.32,0,g,.005);bx(.12,.03,.03,0xb02430,-.03,.32,0,g,.005)}),GOUT=objet(g=>{for(let i=0;i<14;i++){const m=A(ell(.013,.020,.013,8),BASIC(0x9fdcff),0,0,0,g,0);m.userData.i=i}g.anim=(t,k,h)=>g.children.forEach((m,i)=>{const v=(t*1.3+i*.37)%1;m.visible=true;m.position.set(((i%7)-3)*.05*k,-v*v*h,.02*(i%3))})});
voixDe({L:lili,B:bruno,I:[ines,inesT]});
const LR={wet:1,tear:1},X=GA,GT=(o={})=>gar('n',{hem:1.32,hc:0xc8c4e4,...o});
const LILI=(x,z,r,o={})=>{st(lili,x,z,r,'triste',{...LR,...o})};
const PLIT=(t,o={},z=LZ)=>{ch(0,'n',{hem:1.06,pts:[[CH+1.6,1.1,-.6,1.5,0xffc880,4]]});lit_(lili,CH+LX+.52,z,'triste',{...LR,...o});tete(lili,.04,.62)};
const VOIT=()=>{st(bruno,X-.30,.55,.15,'joie',{happy:0,mouth:'sourire'})};
const ETB=objet(g=>{A(rb(.62,.06,.40,.015),0xa8703c,0,.62,0,g,.010);for(const a of[-1,1])for(const b of[-1,1])bx(.06,.60,.06,0x7a4c28,a*.25,.30,b*.14,g,.008);bx(.50,.05,.05,0x7a4c28,0,.18,.14,g,.006)}),ETA=(t,k=1,b='neutre',ob={},ol={})=>{GT({hem:1.36,pts:[[X-.9,1.9,.6,2.4,0xffc080,5]]});met(ETB,X-.92,0,-.42);met(BOC,X-.92,.652,-.42,.2);BOC.niv(k);st(bruno,X-.33,-.38,-.72,b,{lx:-.4,...ob});vers(bruno,X-.92,-.3,.30,.20);st(lili,X-1.45,-.30,.70,'doux',{lx:.4,...ol});vers(lili,X-.3,-.35,.28,-.18)}; 
P(0,'',(t,u)=>{GT();st(bruno,X+.10,.35,-.10,'joie',{happy:0,mouth:'sourire'});poings(bruno);LILI(X-.55,.75,.12,{mouth:'ouvert',open:.5});joues(lili);K(X-.24,.98,.5,3.5,u,{f:44})});
P(0,'cest celui',(t,u)=>{GT();st(bruno,X+.20,.10,-.10,'doux');LILI(X-.42,.85,.10);vers(lili,X-.4,3,.5,.05);met(FL[0],X-.42,0,.95,0,0,0,.36);FL[0].scale.set(.40,1,.26);K(X-.36,.92,.8,1.95,u,{f:42,av:.14})});
P(1,'',(t,u)=>{gar('j');VOIT();LILI(X-.95,.80,.30);versP(lili,bruno,.3,-.2);K(X-.45,.98,.6,4.0,u,{f:46})});
P(1,'et elle pleure',(t,u)=>{PLIT(t);met(FL[0],CH-.10,.0,.55,0,0,0,.6);K(CH+.62,.92,-1.0,4.0,u,{f:46,dx:-.06})});
P(2,'',(t,u)=>{ext('pl','jour',t);SCN.pl.pod.visible=true;const M=SCN.pl.position.x;st(maire,M-.32,-3.05,.0,'joie',{happy:0,mouth:'sourire'},.34);leve(maire,.9,.34);dis(maire,t,2,'tout','bien');st(mairesse,M+.55,-2.95,-.3,'triste',LR,.34);[[albert,-1.25,-1.1,.6],[lea,1.35,-1.0,-.6]].forEach(([c,x,z])=>{st(c,M+x,z,PI-x*.35,'neutre')});K(M+.08,1.28,-2.4,5.0,u,{f:48,dy:.10})});
P(2,'sa femme',(t,u,s)=>{ext('pl','jour',t);st(maire,MA_-.62,-1.6,.30,'surpris');st(mairesse,MA_+.30,-1.3,-.10,'triste',{...LR,mouth:'ouvert',open:.8});joues(mairesse);met(FL[0],MA_,0,-1.0,0,0,0,1);FL[0].scale.set(lerp(.4,2.6,u),1,lerp(.3,1.6,u));met(FL[1],MA_+.5,.004,-.3,1,0,0,1);FL[1].scale.set(lerp(.1,1.9,u),1,lerp(.1,1.2,u));lea.fantome=1;st(lea,MA_+1.35,-1.9,-.6,'surpris');K(MA_+.10,.95,-1.3,4.6,u,{f:47,dy:.12})});
P(3,'',(t,u)=>{ext('st','jour',t);[[hugo,-.7,.9,.3],[beauX,.5,1.2,-.3]].forEach(([c,x,z,r],i)=>{va(c,t+i*.3,ST+x+.25*Math.sin(t*2+i),z,r,'colere',{brow:-.4},2.1,.6)});met(BAL,ST-.05,.08+.18*Math.abs(Math.sin(t*4)),1.45,0,t*6);K(ST,.98,1,4.7,u,{f:46})});
P(3,'dans les tribunes',(t,u)=>{TRIB(t);K(ST,1.45,-2.2,5.6,u,{f:47,dy:.05})});
P(3,'leurs mères',(t,u)=>{TRIB(t);[ines,yv,mairesse].forEach(c=>c.g.visible=false);K(ST-.35,1.50,-2.0,3.5,u,{f:44,dy:.03})});
P(4,'',(t,u)=>{rue('soir',t);va(sam,t,Q+.32,lerp(1.5,2.2,u),-.05,'doux');va(lili,t,Q-.38,lerp(1.5,2.2,u),.08,'triste',LR,1.6,.35);versP(sam,lili,.4,.2);K(Q,.98,2,3.9,u,{f:45})});
P(4,'elle pleure devant',(t,u)=>{sal(t,'n',{hem:1.12});as(lili,SA+.62,-.42,-.75,'triste',{...LR,lx:-.4},.27);lili.fantome=1;st(sam,SA-.35,-.85,.55,'perplexe');versP(sam,lili,.5,.2);K(SA+.15,.92,-.5,3.7,u,{f:46})});
P(4,'elle pleure en',(t,u)=>{rue('jour',t);st(lili,Q+.05,2.4,.05,'triste',{...LR,ly:.1});mainL(lili,1,.09,.80,.30);const p=dMain(lili,1,0,-.05,.03);met(GLACE,p.x,p.y+.06,p.z);K(Q+.04,.90,2.4,2.1,u,{f:42})});
P(4,'la maîtresse',(t,u)=>{ext('cour','jour',t);LILI(CR-.35,.55,.25);st(lea,CR+.45,.35,-.45,'colere',{brow:-.4});lea.fantome=1;versP(lea,lili,.4,.2);montre(NOTE,lea,-1,-.24,.62,.32,.95);versP(lili,lea,.3,-.2);K(CR+.02,.98,.5,3.3,u,{f:45})});
P(5,'',(t,u)=>{QUI(t);dis(sam,t,5,'pourquoi','pleures');K(CH-.02,.70,.5,3.0,u,{f:44,dy:.09})});
P(6,'',(t,u)=>{QUI(t);em(lili,'perplexe',{...LR,ly:.3});K(CH+.32,.62,.5,1.75,u,{f:41,dy:.06})});
P(6,'cest pas',(t,u)=>{QUI(t);em(lili,'triste',{...LR,lx:-.3,ly:.4});ouvre(lili,.6);K(CH+.32,.60,.5,1.55,u,{f:40,dy:.06})});
P(7,'',(t,u)=>{ch(0,'n',{hem:1.08});st(sam,CH-.15,.45,.15,'perplexe',{ly:.5});mainL(sam,1,.09,.96,.27);K(CH-.12,1.12,.4,2.6,u,{f:43})});
P(8,'',(t,u)=>{gar('j');met(objV(),X-.10,0,.75,-.3);st(mere2,X-.42,.45,PI*.0+.35,'triste');st(lili,X+.55,.35,-.75,'triste',{wet:.6});versP(lili,mere2,.5,-.2);bras(mere2,1,.04,.13);K(X+.05,.98,.5,3.7,u,{f:45})});
P(8,'je lai',(t,u)=>{ch(0,'n',{hem:1.08});st(sam,CH-.10,.45,-.15,'inquiet');tel(TE,sam,1);K(CH-.06,1.12,.4,2.4,u,{f:42})});
P(8,'elle pleurait',(t,u)=>{rue('soir',t);st(mere2,Q+.05,2.2,.08,'triste',{...LR,mouth:'vague'});tel(TE,mere2,-1);mainL(mere2,1,.05,.62,.24);K(Q+.04,1.12,2.2,2.3,u,{f:42})});
P(8,'les siennes',(t,u)=>{rue('soir',t);st(mere2,Q+.05,2.2,.08,'triste',{...LR,mouth:'vague',lx:.4});tel(TE,mere2,-1);K(Q+.04,1.20,2.2,1.6,u,{f:40})});
P(9,'',(t,u)=>{gar('j');SOUSV(t);st(sam,X-.55,.55,.85,'perplexe');vers(sam,X+.4,.5,.4,.30);K(X+.05,.82,.4,3.8,u,{f:46,dy:.11})});
P(9,'il ma dit',(t,u)=>{gar('j');BRS(t);K(X-.08,1.05,.5,3.4,u,{f:45})});
P(10,'',(t,u)=>{gar('j');BRS(t);em(bruno,'joie',{happy:0,mouth:'rire',brow:.4});K(X+.18,1.12,.5,2.3,u,{f:42})});
P(10,'un homme',(t,u,s)=>{gar('j');BRS(t);em(bruno,'neutre',{brow:-.2,mouth:'plat',lx:s>.8?.6:0});poings(bruno);LILI(X-1.05,-.35,.6);K(X+.02,1.05,.5,2.9,u,{f:44})});
P(11,'',(t,u)=>{ESSUIE(t);K(CH+.62,.95,-.8,3.7,u,{f:45,dx:-.05})});
P(11,'jai senti',(t,u)=>{ESSUIE(t,1);K(CH+.06,1.06,-.4,1.95,u,{f:41})});
P(11,'ses larmes',(t,u,s)=>{ESSUIE(t,1);em(sam,'surpris',{open:.3,ly:-.2});K(CH+.06,1.14,-.4,1.45,u,{f:39,av:.15})});
P(12,'',(t,u)=>{PLIT(t);K(CH+1.12,1.0,-1.3,2.1,u,{f:42,dx:-.12})});
P(12,'depuis le',(t,u)=>{GT();const q=st(bruno,X-.25,.35,.0,'joie',{happy:0,mouth:'sourire',lx:.3});mainL(bruno,1,.16,.50,.28);K(X-.22,1.10,.4,2.8,u,{f:43})});
P(12,'une petite',(t,u)=>{GT();st(bruno,X+.35,.10,PI-.4,'neutre');LILI(X-.35,.85,.05);bras(bruno,1,.05,.14);K(X-.05,.92,.6,3.4,u,{f:45,av:.14})});
P(13,'',(t,u)=>{rue('nuit',t);court(sam,t,Q-.05,lerp(2.6,.6,u),PI,'inquiet');K(Q-.02,1.10,1.4,3.9,u,{f:46,av:.2})});
P(13,'il ma dit',(t,u)=>{GT();DISP(t);K(X-.20,1.05,.4,3.5,u,{f:45})});
P(14,'',(t,u)=>{GT();DISP(t);em(bruno,'colere',{brow:-.5});K(X+.15,1.12,.4,2.3,u,{f:42})});
P(14,'elle est',(t,u)=>{GT();DISP(t);em(bruno,'neutre',{mouth:'plat',lx:.6,brow:-.2});croise(bruno);K(X+.18,1.16,.4,1.85,u,{f:41})});
P(15,'',(t,u)=>{GT();DISP(t);st(bruno,X-.42,1.0,-.15,'colere',{brow:-.3});croise(bruno);sam.g.visible=false;LILI(X+.24,.45,-.20,{open:.4,mouth:'moue'});K(X-.10,.98,.7,3.5,u,{f:44})});
P(16,'',(t,u)=>{rue('nuit',t);as(sam,Q+2.42,5.2,-PI/2+.55,'triste');vers(sam,Q-.5,7,.4,.15);K(Q+1.9,.90,5.3,3.6,u,{f:45,dx:-.10})});
P(16,'on ne peut',(t,u)=>{rue('nuit',t);as(sam,Q+2.42,5.2,-PI/2+.75,'triste',{wet:.5});pleureM(sam);K(Q+2.1,.92,5.3,2.4,u,{f:42,dx:-.12})});
P(16,'mais lili',(t,u)=>{GT();st(lili,X-.35,.75,.08,'neutre',{wet:.8,brow:-.3,bang:0,mouth:'plat'});poings(lili);K(X-.33,.86,.7,1.9,u,{f:42,av:.15})});
P(17,'',(t,u)=>{int('cui','s');st(lili,CU+.55,.45,-.55,'doux',{wet:.8});st(sam,CU-.30,.35,.75,'perplexe');versP(sam,lili,.4,.2);versP(lili,sam,.4,-.2);const p=loc(sam,.06,.40,.34);met(BOC,p.x,p.y-.10,p.z);BOC.niv(0);corps(sam,q=>[q*.14+.03,sam.tl*.36,.33]);K(CU+.10,.98,.4,3.3,u,{f:45})});
P(17,'et pendant',(t,u)=>{PLIT(t);TIENS(t,u*.5);K(CH+1.0,.90,-1.2,2.4,u,{f:43,dx:-.10})});
P(17,'elle na rien',(t,u)=>{PLIT(t);TIENS(t,.5+.5*u);K(CH+.98,.86,-1.1,1.7,u,{f:41,dx:-.10})});
P(18,'',(t,u)=>{GT();va(lili,t,X+lerp(.65,-.05,u),lerp(1.2,.55,u),-1.05,'neutre',{wet:.8,mouth:'plat',ly:-.4},.9,.18);PORTB(t);st(bruno,X-1.05,-.85,PI-.25,'neutre');mainL(bruno,1,.12,.44,.30);bras(bruno,-1,.05,.14);K(X-.25,.92,.2,4.3,u,{f:46})});
P(18,'avec son',(t,u)=>{GT();va(lili,t,X-.10,lerp(.75,.62,u),-.55,'neutre',{wet:.8,mouth:'plat',ly:-.5},.9,.14);PORTB(t);K(X-.18,.72,.7,1.7,u,{f:41,dy:.10})});
P(18,'elle la posé',(t,u)=>{ETA(t,1,'perplexe');mainL(lili,1,.06,.58,.42);mainL(lili,-1,-.10,.58,.40);K(X-.90,.98,-.4,3.5,u,{f:44})});
P(19,'',(t,u)=>{ETA(t,1,'perplexe',{},{wet:1,tear:.6});K(X-1.36,.88,-.3,2.0,u,{f:41})});
P(20,'',(t,u)=>{ETA(t,1,'perplexe');K(X-.62,1.08,-.4,2.7,u,{f:43})});
P(21,'',(t,u)=>{ETA(t,1,'inquiet',{ly:-.5});K(X-.42,1.16,-.4,2.1,u,{f:42})});
P(22,'',(t,u)=>{ETA(t,1,'inquiet',{ly:-.5},{wet:1,tear:.6});K(X-1.38,.88,-.3,1.75,u,{f:41})});
P(23,'',(t,u)=>{ETA(t,1,'triste',{ly:-.6,mouth:'plat'});K(X-.88,.98,-.4,3.2,u,{f:42,av:.18})});
P(23,'et là lili',(t,u,s)=>{ETA(t,1,'triste',{ly:-.4},{wet:1-e01(s,.8,1.6)*.8,tear:1-e01(s,.6,1.5)});K(X-1.42,.88,-.3,1.65,u,{f:40})});
P(23,'pour la première',(t,u)=>{ETA(t,1,'triste',{ly:-.4},{wet:0,tear:0});em(lili,'surpris',{open:.15,ly:.3});joues(lili);K(X-1.42,.88,-.3,1.5,u,{f:41})});
P(24,'',(t,u,s)=>{ETA(t,1,'triste',{wet:e01(s,.2,1),mouth:'vague',ly:-.2});K(X-.38,1.18,-.4,2.2,u,{f:42,av:.18})});
P(25,'',(t,u,s)=>{ETA(t,1,'triste',{wet:1,tear:e01(s,.1,.9),mouth:'vague'});ventre(bruno,.55,.05);K(X-.36,1.26,-.4,1.65,u,{f:40,av:.14})});
P(26,'',(t,u)=>{CAL(t);K(X-.90,.78,-.6,2.3,u,{f:43})});
P(26,'mais moi',(t,u)=>{CAL(t);K(X-.92,.78,-.6,2.1,u,{f:41})});
P(27,'',(t,u)=>{PLEURD(t);K(X-.55,.72,.4,3.9,u,{f:46,dy:.12,av:.12})});
P(27,'chacun',(t,u)=>{PLEURD(t);K(X-.55,.76,.4,2.3,u,{f:43,dy:.08})});
P(28,'',(t,u)=>{boul();BO3(t);em(sam,'doux');K(BO+.05,1.05,-.8,4.4,u,{f:47})});
P(28,'jai pleuré',(t,u,s)=>{boul();BO3(t);em(sam,'surpris',{wet:1,tear:e01(s,.0,.5),open:.3});sam.g.rotation.y=.35;mainL(sam,-1,-.15,.95,.28);K(BO-.52,1.14,-.6,2.0,u,{f:42})});
P(28,'mes larmes',(t,u,s)=>{boul();BO3(t);em(sam,'perplexe',{wet:1,tear:1,lx:.4});sam.g.rotation.y=.35;mainL(sam,1,.10,.98,.28);K(BO-.50,1.18,-.6,1.5,u,{f:40})});
P(29,'',(t,u)=>{boul();BO3(t);dis(sam,t,29,'jai demandé','idée');K(BO+.02,1.06,-.8,3.5,u,{f:45})});
P(29,'elle ma dit',(t,u)=>{boul();BO3(t);em(inesT,'surpris',{open:.1,mouth:'plat',blush:1.7,lx:.5});K(BO+.45,1.10,-1.2,2.0,u,{f:41})});
P(30,'',(t,u,s)=>{boul();BO3(t);em(inesT,'inquiet',{mouth:'sourire',lx:s>.75?.7:-.35,blush:1.9,brow:.7});K(BO+.45,1.14,-1.2,1.55,u,{f:39})});
function TRIB(t){ext('st','jour',t);[[mere2,-1.15,0],[maman,-.38,0],[lina,.42,0],[lea,1.18,0],[ines,-.75,1],[yv,.05,1],[mairesse,.85,1]].forEach(([c,x,r],i)=>{as(c,ST+x,-1.62-r*.95,0,'triste',LR,.44*(r+1)+.10);c.fantome=1;if(r<1){mainL(c,1,.27,1.0,.20);const p=dMain(c,1);met(PAR[i%4],p.x-.02,p.y+.44,p.z-.12,i)}})}
function objV(){return VAL_}
function QUI(t){ch(0,'n',{hem:1.12,pts:[[CH+.2,1.5,1.2,1.8,0xffd0a0,4]]});auSol(sam,CH-.42,.35,.62,'inquiet');versP(sam,lili,.0);auSol(lili,CH+.40,.40,-.42,'triste',LR);versP(sam,lili,.4,.05);versP(lili,sam,.4,-.05)}
function SOUSV(t){dort(bruno,X-.30,.08,1.05,{mouth:'plat'},1);bruno.g.rotation.set(-PI/2,PI/2,0);bruno.g.position.set(X+1.0,.10,.92);bruno.fantome=1;em(bruno,'doux');bruno.clin=1;vise(bruno,1,X+.6,.75,.8);}
function BRS(t){st(bruno,X+.20,.45,-.30,'joie',{happy:0,mouth:'sourire'});mainL(bruno,1,.18,.60,.32);st(sam,X-.72,.55,.95,'inquiet');versP(sam,bruno,.4);versP(bruno,sam,.35)}
function DISP(t){st(bruno,X+.18,.30,-.60,'colere',{brow:-.3});st(sam,X-.68,.50,.85,'inquiet',{wet:.4});versP(sam,bruno,.4);versP(bruno,sam,.4);poings(bruno);ouvre(sam,.3)}
function ESSUIE(t,k=0){PLIT(t,{},LZ);st(sam,CH+.02,-.42,1.15,'inquiet');sam.fantome=1;if(!k){vers(sam,CH+LX+.4,-1.3,.5,.12);const p=lili.tete.localToWorld(V(-.16,-.04,.14));vise(sam,1,p.x,p.y,p.z,1)}else{sam.g.rotation.y=.35;mainL(sam,1,.09,1.10,.30);tete(sam,.10,.1)}}
function TIENS(t,k){lili.g.updateMatrixWorld(true);const p=loc(lili,0,.30,.34);met(BOC,p.x,p.y-.02,p.z,0,0,0,.8);BOC.niv(cl(k));corps(lili,q=>[q*.13,lili.tl*.48,.34]);tete(lili,.18,.55);met(GOUT,p.x,p.y+.42,p.z);GOUT.anim(t,.22,.30)}
function PORTB(t){const p=loc(lili,0,.50,.26);met(BOC,p.x,p.y-.16,p.z);BOC.niv(1);corps(lili,q=>[q*.15,lili.tl*.42,.26]);tete(lili,.12,0)}
function CAL(t){GT({pts:[[X-1.2,1.9,-.2,2.2,0xffb868,5]]});met(BOC,X-1.22,.81,-1.55);BOC.niv(1);auSol(bruno,X-.62,-.62,-.85,'triste',LR);st(lili,X-1.24,-.42,.95,'emu',{wet:1,tear:0});versP(lili,bruno,.5,.05);versP(bruno,lili,.5,-.1);lili.fantome=bruno.fantome=1;const p=bruno.tete.localToWorld(V(.10,-.06,.20));vise(lili,1,p.x,p.y,p.z,1)}
function PLEURD(t){GT({pts:[[X-.5,1.9,.9,2.4,0xffb868,5]]});auSol(bruno,X-.20,.30,-.18,'triste',LR);auSol(lili,X-.90,.38,.22,'triste',LR);versP(bruno,lili,.4,.1);versP(lili,bruno,.4,-.1);lili.fantome=bruno.fantome=1;met(FL[0],X-.15,0,1.05,0,0,0,1);FL[0].scale.set(.42,1,.22);met(FL[1],X-.95,.002,1.10,1,0,0,1);FL[1].scale.set(.34,1,.20)}
function BO3(t){st(sam,BO-.55,-.62,1.15,'doux');vers(sam,BO+.5,-1.4,.5);st(inesT,BO+.52,-1.38,-.42,'doux');vers(inesT,BO-.5,-.6,.45);em(inesT,'doux',{lx:-.35,blush:1.6});corps(inesT,q=>[q*.12,inesT.tl*.40,.21])}
mini(t=>{GT({hem:1.5,pts:[[X-.2,1.9,1.2,2.4,0xffd0a0,5]]});st(bruno,X+.30,.10,-.12,'joie',{happy:0,mouth:'sourire'});bras(bruno,1,.05,.16);st(lili,X-.22,.95,.05,'triste',{...LR,mouth:'ouvert',open:.4});const p=loc(lili,0,.44,.30);met(BOC,p.x,p.y-.16,p.z,0,0,0,1.1);BOC.niv(.85);corps(lili,q=>[q*.17,lili.tl*.40,.30]);K(X+.02,1.20,.8,2.75,0,{f:44,dy:.02})});
