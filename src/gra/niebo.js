// Słońce, gwiazdy i kreski orbit rysowane tuszem.
import * as THREE from 'three';
import { rng, GLSL_NOISE } from '../kit.js';

export const RES = { value: new THREE.Vector2(1, 1) };
// wstążka o stałej grubości w pikselach, z lekko nierówną kreską
export function ribbon(n, { color, width = 2, opacity = 1, dash = 0, wob = .3 }) {
  const P = new Float32Array(n * 6), T = new Float32Array(n * 6), K = new Float32Array(n * 4), I = [];
  for (let i = 0; i < n; i++) { K.set([-1, i / (n - 1), 1, i / (n - 1)], i * 4); if (i < n - 1) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('tn', new THREE.BufferAttribute(T, 3)); g.setAttribute('k', new THREE.BufferAttribute(K, 2)); g.setIndex(I);
  const u = { uRes: RES, uW: { value: width }, uC: { value: new THREE.Color(color) }, uA: { value: opacity }, uD: { value: dash }, uB: { value: wob }, uM: { value: 0 } };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'attribute vec3 tn;attribute vec2 k;uniform vec2 uRes;uniform float uW,uB;varying float vU;void main(){vU=k.y;mat4 M=projectionMatrix*modelViewMatrix;vec4 a=M*vec4(position,1.),b=M*vec4(position+tn*.02,1.);vec2 d=(b.xy/b.w-a.xy/a.w)*uRes;d/=max(length(d),1e-6);float w=uW*(1.+uB*sin(k.y*47.)*sin(k.y*19.+2.));a.xy+=vec2(-d.y,d.x)*k.x*w/uRes*abs(a.w);gl_Position=a;}',
    fragmentShader: 'uniform vec3 uC;uniform float uA,uD,uM;varying float vU;void main(){if(uD>.5&&fract(vU*uD-uM)>.58)discard;gl_FragColor=vec4(uC,uA);\n#include <colorspace_fragment>\n}' })); m.frustumCulled = false;
  return { mesh: m, u, set(f) { const a = new THREE.Vector3(), b = new THREE.Vector3(); for (let i = 0; i < n; i++) { const q = i / (n - 1); f(q, a); f(q + .002, b); b.sub(a).normalize(); P.set([a.x, a.y, a.z, a.x, a.y, a.z], i * 6); T.set([b.x, b.y, b.z, b.x, b.y, b.z], i * 6); } g.attributes.position.needsUpdate = g.attributes.tn.needsUpdate = true; } };
}

export function stars(color, n = 3200) {
  const r = rng(9), P = new Float32Array(n * 3), K = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const y = r() * 2 - 1, a = r() * 6.283, q = Math.sqrt(1 - y * y); P.set([q * Math.cos(a) * 180, y * 180, q * Math.sin(a) * 180], i * 3); const x = r() < .14; K.set([x ? 11 + r() * 10 : 1.8 + r() ** 4 * 5, x ? 1 : 0], i * 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('k', new THREE.BufferAttribute(K, 2)); const pr = { value: 1 };
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { c: { value: new THREE.Color(color) }, pr }, transparent: true, depthWrite: false, vertexShader: 'attribute vec2 k;uniform float pr;varying vec2 q;void main(){q=vec2(k.x*pr,k.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=k.x*pr+2.;}', fragmentShader: 'uniform vec3 c;varying vec2 q;void main(){vec2 p=(gl_PointCoord-.5)*(q.x+2.);float r=q.x*.5,a=q.y>.5?max(step(abs(p.x),.9)*step(abs(p.y),r),step(abs(p.y),.9)*step(abs(p.x),r)):1.-smoothstep(r-.7,r+.5,length(p));gl_FragColor=vec4(c,a*.8);\n#include <colorspace_fragment>\n}' })); m.frustumCulled = false; m.renderOrder = -5; m.userData.pr = pr; return m;
}
export function backdrop(bg) { const c = document.createElement('canvas'); c.width = 4; c.height = 512; const g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 512); bg.forEach((x, i) => q.addColorStop([0, .45, 1][i], x)); g.fillStyle = q; g.fillRect(0, 0, 4, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }

export function makeSun(R, ink) {
  const g = new THREE.Group(), u = { uT: { value: 0 }, uPx: { value: 1 }, ink: { value: new THREE.Color(ink) }, a: { value: new THREE.Color('#ffd34f') }, b: { value: new THREE.Color('#ffe99a') }, c: { value: new THREE.Color('#f79a2c') }, d: { value: new THREE.Color('#d9591f') } };
  const ball = new THREE.Mesh(new THREE.SphereGeometry(R, 96, 64), new THREE.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec3 vP,vN,vV;void main(){vP=normalize(position);vec4 q=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-q.xyz;gl_Position=projectionMatrix*q;}', fragmentShader: GLSL_NOISE + `
    varying vec3 vP,vN,vV;uniform vec3 ink,a,b,c,d;uniform float uT,uPx;float pl(float x,float w){return 1.-smoothstep(w*uPx-.6,w*uPx+.7,abs(x)/max(fwidth(x),1e-5));}
    void main(){vec3 P=normalize(vP);vec3 w=P*2.3+vec3(vn(P*3.+uT*.05),vn(P*3.+9.-uT*.04),vn(P*3.+20.))*1.1;float n=vn(w+uT*.03)*.65+vn(w*2.3-uT*.05)*.35;float f=dot(normalize(vN),normalize(vV));
      vec3 o=a;o=mix(o,b,step(.6,n));o=mix(o,c,step(n,.4));o=mix(o,d,step(n,.27));float e=f+(vn(P*9.)-.5)*.1;o=mix(o,mix(o,c,.75),step(e,.44));o=mix(o,d,step(e,.2));
      float I=max(pl(n-.4,.6),max(pl(n-.27,.8),pl(n-.6,.4)*.6));float k=dot(P,normalize(vec3(.6,1.,.35)))*34.,q=abs(fract(k)-.5),aw=fwidth(k),th=.16*smoothstep(.55,.1,f);I=max(I,smoothstep(.5-th-aw,.5-th,q)*step(.01,th)*.8);
      o=mix(o*1.12,mix(ink,d*.35,.5),clamp(I,0.,1.));gl_FragColor=vec4(o,1.);
      #include <colorspace_fragment>
    }` })); g.add(ball);
  const r = rng(5), N = 22, jag = (lo, hi) => { const s = new THREE.Shape(); for (let i = 0; i < N * 2; i++) { const a = (i + (i % 2 ? (r() - .5) * .5 : 0)) / (N * 2) * Math.PI * 2, q = R * (i % 2 ? hi * (.86 + r() * .28) : lo); s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); return new THREE.ShapeGeometry(s); };
  const flat = new THREE.Group(), A = jag(1.1, 1.42), B = jag(1.07, 1.23), mk = (geo, color, z, k = 1) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) })); m.position.z = z; return m; };
  const big = mk(A, '#c9481c', -.06), bigInk = mk(A, ink, -.09), mid = mk(B, '#ff9f2e', 0, 1.05), midInk = mk(B, ink, -.03); bigInk.scale.setScalar(1.035); midInk.scale.setScalar(1.03); const one = new THREE.Group(), two = new THREE.Group(); one.add(big, bigInk); two.add(mid, midInk); flat.add(one, two); g.add(flat);
  return { group: g, update(t, cam, px) { u.uT.value = t; u.uPx.value = px; ball.rotation.y = t * .03; flat.quaternion.copy(cam.quaternion); one.rotation.z = t * .02; two.rotation.z = -t * .03; one.scale.setScalar(1 + Math.sin(t * .9) * .018); two.scale.setScalar(1 + Math.sin(t * 1.3 + 1) * .014); } };
}
