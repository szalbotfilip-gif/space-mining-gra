// Rysuje obcą planetę tym samym tuszem i światłem co Ziemię w Komiksie.
import * as THREE from 'three';
import { rng, stand, scatter, GLSL_NOISE } from './kit.js';

export const FRAG = GLSL_NOISE + `
varying vec3 vP;uniform vec3 uSun,c0,c1,c2,c3,snow,glow,ink,sh1,sh2,uFreq,uCr;uniform float uSeed,uCap,uCanyon,uVein,uPools,uPx,uHatch,uT,uDark;
float pl(float d,float w){return 1.-smoothstep(w*uPx-.6,w*uPx+.7,abs(d)/max(fwidth(d),1e-5));}
float n3(vec3 p){return vn(p)*.56+vn(p*2.07+3.1)*.29+vn(p*4.3+7.7)*.15;}
void main(){
  vec3 P=normalize(vP),S=P+uSeed;float wob=vn(P*24.+uSeed)-.5,n=n3(S*uFreq)+(vn(S*1.1+20.)-.5)*.22;
  vec3 o=c1;o=mix(o,c0,step(n,.39));o=mix(o,c2,step(.53,n));o=mix(o,c3,step(.65,n));
  float I=max(pl(n-.39,.75),max(pl(n-.53,.55),pl(n-.65,.75))),em=0.;vec3 G=glow*1.45;
  // kanion jak Valles Marineris
  if(uCanyon>.5){float lo=atan(-P.z,P.x),y=P.y+.1*sin(lo*2.3+1.)+.05*(vn(P*9.)-.5)-.02,w=.05*smoothstep(-2.4,-1.6,lo)*smoothstep(.5,-.4,lo)*(.5+vn(P*7.+3.));float d=abs(y)-w;if(w>.004){o=mix(o,c0*.62,step(d,0.));I=max(I,pl(d,1.1)*step(.006,w));}}
  // kratery
  vec3 q=P*uCr.x,ci=floor(q-.5);vec3 st=normalize(uSun-P*dot(uSun,P)+1e-4);
  for(int x=0;x<=1;x++)for(int y=0;y<=1;y++)for(int z=0;z<=1;z++){vec3 c=ci+vec3(x,y,z);float r1=h31(c+uSeed),r2=h31(c+uSeed+17.3);if(r1>uCr.y*1.5)continue;
    vec3 k=(c+.2+.6*vec3(h31(c+3.1),h31(c+5.7),h31(c+9.9)))/uCr.x;if(abs(length(k)-1.)>.3/uCr.x)continue;k=normalize(k);float R=(.14+.2*r2*r2)/uCr.x,d=distance(P,k)+wob*.018;
    if(d<R*1.1){float In=step(d,R);o=mix(o,c0*.86,In);o=mix(o,c0*.55,In*step(R*.86,distance(P,k-st*R*.36)));I=max(I*(1.-In),pl(d-R,1.2));
      if(uCr.z>.5){float L=step(d,R*.66);o=mix(o,mix(c0,glow,.45),In*(1.-L));o=mix(o,mix(G,G*1.25+.12,step(d,R*.36)),L);em=max(em,L);I=max(I,pl(d-R*.66,.9));}}}
  // świecące jeziora i żyły
  if(uPools>.5){float m=n3(S*1.75+vec3(0.,uT*.004,0.)+40.);o=mix(o,mix(o,glow,.3),step(.585,m)*(1.-em));float L=step(.63,m);o=mix(o,mix(G,G*1.2+.15,step(.69,m)),L);I=mix(I,0.,L);I=max(I,pl(m-.63,1.3));em=max(em,L);}
  if(uVein>.5){float m=abs(n3(S*2.3+70.)-.5),k=.011*smoothstep(.5,.62,vn(S*2.1+9.));float L=step(m,k);o=mix(o,G,L);em=max(em,L);I=max(I*(1.-L),pl(m-k,.8)*step(.002,k));}
  float cap=abs(P.y)+wob*.05+(vn(P*5.)-.5)*.05-uCap;o=mix(o,snow,step(0.,cap));I=max(I*(1.-step(0.,cap)),pl(cap,1.1));
  // światło i kreskowanie
  float l=dot(P,uSun)+(vn(P*9.)-.5)*.14,A=1.-em;o=mix(o,o*sh1,step(l,.3)*A);o=mix(o,o*sh2,step(l,-.08)*A);
  float k=dot(P,normalize(vec3(.6,1.,.35)))*uHatch+wob*.7,f=abs(fract(k)-.5),aw=fwidth(k),th=.2*smoothstep(.4,-.35,l);I=max(I,smoothstep(.5-th-aw,.5-th+aw*.2,f)*step(l,.4)*step(.004,th)*.9*A);
  float k2=dot(P,normalize(vec3(-.8,.7,.5)))*uHatch+wob*.7,f2=abs(fract(k2)-.5),a2=fwidth(k2),t2=.17*smoothstep(-.08,-.5,l);I=max(I,smoothstep(.5-t2-a2,.5-t2+a2*.2,f2)*step(l,-.08)*step(.004,t2)*.9*A);
  o=mix(o,ink,clamp(I,0.,1.));float gr=dot(min(o,1.),vec3(.3,.5,.2));o=mix(o,vec3(.012,.02,.04)+gr*vec3(.05,.08,.13),uDark);gl_FragColor=vec4(o,1.);
  #include <colorspace_fragment>
}`;
export function makePlanet(d, pal, { toon: rawToon, inkMat, rimMat }) {
  const sunW = { value: new THREE.Vector3(0, 0, 1) }, toon = (a, b) => rawToon(a, b, sunW);
  const C = h => ({ value: new THREE.Color(h) }), N = v => ({ value: v }), root = new THREE.Group(), r = rng(Math.round(d.seed * 10));
  const u = { uSun: N(new THREE.Vector3(0, 0, 1)), c0: C(d.c[0]), c1: C(d.c[1]), c2: C(d.c[2]), c3: C(d.c[3]), snow: C(d.snow), glow: C(d.glow || '#000'), ink: C(pal.ink), sh1: C(pal.sh1), sh2: C(pal.sh2), uFreq: N(new THREE.Vector3(...d.freq)), uCr: N(new THREE.Vector3(...d.crater)), uSeed: N(d.seed), uCap: N(d.cap || 2), uCanyon: N(d.canyon || 0), uVein: N(d.vein || 0), uPools: N(d.pools || 0), uPx: N(1), uHatch: N(30 + d.r * 22), uT: N(0), uDark: N(0) };
  root.add(new THREE.Mesh(new THREE.SphereGeometry(1, d.seg || 96, (d.seg || 96) * 2 / 3), new THREE.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: FRAG })));
  const rim = new THREE.Mesh(new THREE.SphereGeometry(1, d.seg || 96, (d.seg || 96) * 2 / 3), rimMat.clone()), extra = new THREE.Group(); root.add(rim, extra);
  const dir = () => { const y = (r() - .5) * 1.8, a = r() * 6.283, q = Math.sqrt(1 - y * y); return new THREE.Vector3(q * Math.cos(a), y, q * Math.sin(a)); };
  const both = (geo, mat, list, fat) => { extra.add(scatter(geo, mat, list.map(q => q.m), null, false), scatter(geo, inkMat, list.map(q => q.m.clone().scale(new THREE.Vector3(1 + fat / q.s, 1 + fat / q.h, 1 + fat / q.s))), null, false)); };
  const hot = (a, b, k) => { const m = toon(a, b); if (k) { m.uniforms.a.value.multiplyScalar(1 + k); m.uniforms.b.value.multiplyScalar(1 + k * .5); } return m; };
  const fat = .009 / d.r;
  if (d.gems) { const L = [], g = d.gems; for (let i = 0; i < g.n; i++) { const q = dir(), m = 3 + Math.floor(r() * 3); for (let k = 0; k < m; k++) { const s = g.s[0] * (.55 + r() * .6), h = g.s[1] * (k ? .5 + r() * .4 : 1) * (.7 + r() * .5); L.push({ s, h, m: stand(q, 1 + h * .25, r() * 6, new THREE.Vector3(s, h, s), k ? (r() - .5) * .17 : 0, k ? (r() - .5) * .17 : 0) }); } } both(new THREE.OctahedronGeometry(1, 0), hot(g.a, g.b, g.glow), L, fat); }
  if (d.spires) { const L = [], g = new THREE.CylinderGeometry(.22, 1, 1, 6, 1); g.translate(0, .5, 0); for (let i = 0; i < d.spires.n; i++) { const q = dir(); for (let k = 0; k < 5; k++) { const h = k ? .07 + r() * .13 : .24 + r() * .14, s = k ? .05 + r() * .04 : .1 + r() * .03; L.push({ s, h, m: stand(q, .985, r() * 6, new THREE.Vector3(s, h, s), k ? (r() - .5) * .3 : 0, k ? (r() - .5) * .3 : 0) }); } } both(g, toon(d.spires.a, d.spires.b), L, fat); }
  if (d.drops) { const L = []; for (let i = 0; i < d.drops.n; i++) { const s = .014 + r() * .024; L.push({ s, h: s, m: stand(dir(), 1.0 + s * .5, 0, s) }); } both(new THREE.IcosahedronGeometry(1, 3), hot(d.drops.a, d.drops.b, .4), L, fat); }
  const q = new THREE.Quaternion();
  return { root, rim, dark(k) { u.uDark.value = k; extra.visible = k < .98; extra.scale.setScalar(1 - .12 * k); rim.material.color.copy(rimMat.color).multiplyScalar(1 - .62 * k); }, update(t, sun, px) { u.uT.value = t; u.uPx.value = px; sunW.value.copy(sun); u.uSun.value.copy(sun).applyQuaternion(root.getWorldQuaternion(q).invert()); } };
}
