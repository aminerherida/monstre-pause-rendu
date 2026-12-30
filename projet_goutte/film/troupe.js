// LA TROUPE — les personnages réutilisables des prochaines histoires (importer celui qu'on veut : const moi=T('tom'))
import {perso} from './persos.js';
const P=0xffd9c0,F=0xffe2d0;
export const TROUPE={
 tom:{style:'homme',hair:0x5a3420,sourcil:'#3a2014',skin:P,haut:'hoodie',top:0xf2b632,pant:0x3c5484,shoe:0xe8e2d6,yeux:'#6a4326',ph:1.7},
 ines:{style:'chignon',fem:1,hair:0xa04c24,sourcil:'#6e3016',skin:F,taches:1,haut:'robe',top:0x2f9a8a,col:0xfaf4e6,boutons:0xfaf4e6,ceinture:0x1f6a60,shoe:0x8a4a2a,yeux:'#3f8a5a',boucles:0xf0c050,h:.97,ph:2.9},
 hugo:{style:'court',hair:0xe0b25a,sourcil:'#9a7430',skin:P,haut:'veste',top:0xb83444,des:0xf6f0e2,pant:0x2c3044,shoe:0x3a2a30,yeux:'#3f78a8',h:1.05,ph:5.1},
 lina:{style:'long',fem:1,hair:0xe6bd62,sourcil:'#9a7430',skin:F,haut:'pull',top:0x8a5ab8,col:0xf6ecf6,jupe:0x3a3458,collants:0x2c2a40,shoe:0x4a2a38,yeux:'#4a84b8',collier:0xfaf4ea,ph:3.7},
 lea:{style:'carre',fem:1,hair:0x2e2024,sourcil:'#2e2024',skin:F,haut:'chemise',top:0xe8839c,pant:0x46608e,shoe:0xf4eee2,yeux:'#5a3a22',lunettes:0x3a2430,h:.98,ph:.4},
 sam:{style:'boucles',hair:0x3a241c,sourcil:'#2a1812',skin:P,haut:'pull',top:0x4f9a62,rayures:0xf4ecd6,pant:0x4a4e66,shoe:0xc8503c,yeux:'#4a3020',ph:4.1},
 papa:{style:'court',hair:0x4a3226,sourcil:'#33211a',skin:P,barbe:0x4a3226,moust:'#4a3226',haut:'chemise',top:0x5a86b8,pant:0x5a4a3c,shoe:0x4a3024,gros:1.10,h:1.06,yeux:'#5a4a2a',ph:2.2},
 maman:{style:'femme',fem:1,hair:0x6a3a24,sourcil:'#43241a',skin:F,haut:'robe',top:0xc85068,col:0xfaeedc,shoe:0x5a2c30,yeux:'#6a4a2a',boucles:0xfaf4ea,h:.98,ph:3.1},
 papy:{style:'court',hair:0xc4c0b8,sourcil:'#97928a',skin:P,age:1,moust:'#d8d3c8',chapeau:0x5a4638,haut:'veste',top:0x6e7a58,des:0xf0e6d2,pant:0x4a403c,shoe:0x3a2a24,lunettes:0x6a5030,h:.96,ph:.7},
 mamie:{style:'mamie',fem:1,hair:0xd4d0cc,sourcil:'#a09a94',skin:F,age:1,haut:'robe',top:0x7a6ab0,col:0xf6eede,collier:0xfaf4ea,shoe:0x4a3040,h:.90,gros:1.08,ph:5.6},
 petite:{style:'couettes',kid:1,fem:1,fard:0,hair:0x8a4a28,sourcil:'#5a2e1a',skin:F,haut:'robe',top:0xf08a4a,col:0xfaf4e6,shoe:0xd84a50,levres:'#c8686a',yeux:'#5a7a3a',taches:1,ph:1.2},
 gamin:{style:'gosse',kid:1,hair:0x6a4026,sourcil:'#3d2416',skin:P,haut:'pull',top:0x3f86c0,rayures:0xf6f0e2,pant:0x5a4a3c,shoe:0xe8523c,yeux:'#6a4326',ph:4.8}};
export const T=(n,o={})=>{const c=perso({...TROUPE[n],...o});c.nom=n;return c};
