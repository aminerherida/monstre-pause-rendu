// film : les plans sont dans plans.js (lus comme du texte, tous les outils de scene.js sont disponibles)
import * as K from './scene.js';
const src=await (await fetch(new URL('./plans.js',import.meta.url))).text();
try{new Function(...Object.keys(K),'{'+src+'\n}')(...Object.values(K));K.lance()}catch(e){console.error('PLANS ERR '+e.stack);throw e}
