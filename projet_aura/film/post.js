// finition d'image : halo (bloom), étalonnage (contraste/saturation chaude), vignette, grain léger
import {THREE,R,L,H} from './base.js';
const RT=new THREE.WebGLRenderTarget(L,H,{samples:4,type:THREE.HalfFloatType});RT.texture.colorSpace=THREE.LinearSRGBColorSpace;
const q=4,A=new THREE.WebGLRenderTarget(L/q,H/q,{type:THREE.HalfFloatType}),Bt=new THREE.WebGLRenderTarget(L/q,H/q,{type:THREE.HalfFloatType});
const cam2=new THREE.OrthographicCamera(-1,1,1,-1,0,1),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),sc2=new THREE.Scene();sc2.add(quad);
const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const bright=new THREE.ShaderMaterial({uniforms:{t:{value:null}},vertexShader:VS,fragmentShader:'uniform sampler2D t;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb;float l=dot(c,vec3(.3,.59,.11));gl_FragColor=vec4(c*smoothstep(.85,1.3,l),1.);}'});
const blur=new THREE.ShaderMaterial({uniforms:{t:{value:null},d:{value:new THREE.Vector2()}},vertexShader:VS,fragmentShader:'uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 s=texture2D(t,vUv).rgb*.227;s+=(texture2D(t,vUv+d*1.38).rgb+texture2D(t,vUv-d*1.38).rgb)*.316;s+=(texture2D(t,vUv+d*3.23).rgb+texture2D(t,vUv-d*3.23).rgb)*.07;gl_FragColor=vec4(s,1.);}'});
const comp=new THREE.ShaderMaterial({uniforms:{t:{value:RT.texture},b:{value:Bt.texture},bloom:{value:0.55},sat:{value:1.12},vig:{value:0.32},seed:{value:0}},vertexShader:VS,
 fragmentShader:`uniform sampler2D t,b;uniform float bloom,sat,vig,seed;varying vec2 vUv;
 void main(){vec3 c=texture2D(t,vUv).rgb+texture2D(b,vUv).rgb*bloom;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c*=vec3(1.02,1.0,.97);gl_FragColor=vec4(max(c,0.),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 vec3 o=gl_FragColor.rgb;o=(o-.5)*1.05+.5;vec2 p=vUv-.5;o*=1.-vig*dot(p*vec2(1.,.75),p*vec2(1.,.75))*2.2;float n=fract(sin(dot(vUv*vec2(L_,H_)+seed,vec2(12.9898,78.233)))*43758.5453);o+=(n-.5)*.018;gl_FragColor=vec4(clamp(o,0.,1.),1.);}`.replace('L_',L.toFixed(1)).replace('H_',H.toFixed(1))});
comp.toneMapped=true;
// le rendu de la scène passe en linéaire dans RT ; on applique tonemapping+sRGB dans le composite via renderer : simple = rendre la scène en sRGB dans RT
export function render(S,cam,T,opt={}){const ocs=R.outputColorSpace;R.setRenderTarget(RT);R.render(S,cam);
 quad.material=bright;bright.uniforms.t.value=RT.texture;R.setRenderTarget(A);R.render(sc2,cam2);
 for(let i=0;i<2;i++){quad.material=blur;blur.uniforms.t.value=A.texture;blur.uniforms.d.value.set(1/(L/q),0);R.setRenderTarget(Bt);R.render(sc2,cam2);blur.uniforms.t.value=Bt.texture;blur.uniforms.d.value.set(0,1/(H/q));R.setRenderTarget(A);R.render(sc2,cam2)}
 quad.material=blur;blur.uniforms.t.value=A.texture;blur.uniforms.d.value.set(0,0);R.setRenderTarget(Bt);R.render(sc2,cam2);
 comp.uniforms.bloom.value=opt.bloom??0.4;comp.uniforms.sat.value=opt.sat??1.12;comp.uniforms.seed.value=(T*24)%97;quad.material=comp;R.setRenderTarget(null);R.render(sc2,cam2)}
