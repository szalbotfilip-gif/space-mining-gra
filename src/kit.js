// Wspólne klocki: matematyka, szum, lot rakiety, księżyc, tło.
import * as THREE from 'three';
export const rad = Math.PI / 180;
export const ll = (lon, lat, r = 1) => { const a = lat * rad, b = lon * rad; return new THREE.Vector3(Math.cos(a) * Math.cos(b) * r, Math.sin(a) * r, -Math.cos(a) * Math.sin(b) * r); };
export const toLL = v => [Math.atan2(-v.z, v.x) / rad, Math.asin(Math.max(-1, Math.min(1, v.y / v.length()))) / rad];
export const rng = (s = 7) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash = (x, y, z) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 2147483647 ^ 0x5bd1e995) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export const noise = (x, y, z) => {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), s = t => t * t * (3 - 2 * t), u = s(x - X), v = s(y - Y), w = s(z - Z), m = (a, b, t) => a + (b - a) * t;
  return m(m(m(hash(X, Y, Z), hash(X + 1, Y, Z), u), m(hash(X, Y + 1, Z), hash(X + 1, Y + 1, Z), u), v), m(m(hash(X, Y, Z + 1), hash(X + 1, Y, Z + 1), u), m(hash(X, Y + 1, Z + 1), hash(X + 1, Y + 1, Z + 1), u), v), w);
};
export const fbm = (x, y, z, o = 4) => { let a = .5, s = 0, n = 0; for (let i = 0; i < o; i++) { s += a * noise(x, y, z); n += a; a *= .5; x = x * 2.03 + 7.1; y = y * 2.03 + 3.7; z = z * 2.03 + 1.3; } return s / n; };
export const GLSL_NOISE = `
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec3(7.1,3.7,1.3);a*=.5;}return s/.97;}`;

const Y = new THREE.Vector3(0, 1, 0);
// ustawia obiekt na powierzchni: pozycja, pion wzdłuż normalnej, obrót i skala
export function stand(dir, r, spin, scale, ox = 0, oz = 0) {
  const basis = d => { const e = new THREE.Vector3().crossVectors(Y, d); if (e.lengthSq() < 1e-6) e.set(0, 0, 1); e.normalize(); return [e, new THREE.Vector3().crossVectors(e, d)]; };
  const [e, n] = basis(dir), p = dir.clone().addScaledVector(e, ox).addScaledVector(n, oz).normalize();
  const s = typeof scale === 'number' ? new THREE.Vector3(scale, scale, scale) : scale;
  const [pe, pn] = basis(p), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(pe, p, pn));
  return new THREE.Matrix4().compose(p.clone().multiplyScalar(r), q.multiply(new THREE.Quaternion().setFromAxisAngle(Y, spin)), s);
}
export function scatter(geo, mat, matrices, colors, shadow = true) {
  const m = new THREE.InstancedMesh(geo, mat, Math.max(1, matrices.length)); m.count = matrices.length;
  matrices.forEach((x, i) => { m.setMatrixAt(i, x); if (colors) m.setColorAt(i, colors[i]); });
  m.castShadow = m.receiveShadow = shadow; m.frustumCulled = false; return m;
}

export function gradientBackground({ inner, outer, stars, starColor = '#fff', cx = .5, cy = .46, seed = 3 }) {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 1280; const g = c.getContext('2d'), r = rng(seed);
  const gr = g.createRadialGradient(2048 * cx, 1280 * cy, 60, 2048 * cx, 1280 * cy, 1350); gr.addColorStop(0, inner); gr.addColorStop(1, outer); g.fillStyle = gr; g.fillRect(0, 0, 2048, 1280);
  g.fillStyle = starColor;
  for (let i = 0; i < stars; i++) { g.globalAlpha = .15 + r() * .75; const s = r() ** 6 * 2.2 + .5, x = r() * 2048, y = r() * 1280; if (y > 960 && x < 760) continue; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function softEnv(renderer, sky, ground, glow) {
  const s = new THREE.Scene(), p = new THREE.PMREMGenerator(renderer);
  s.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { a: { value: new THREE.Color(sky) }, b: { value: new THREE.Color(ground) } }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.5,.7,normalize(p).y)),1.);}' })));
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(5, 3, .2), new THREE.MeshBasicMaterial({ color: new THREE.Color(glow).multiplyScalar(9) })); lamp.position.set(-5, 6, 5); lamp.lookAt(0, 0, 0); s.add(lamp);
  const t = p.fromScene(s, .03).texture; p.dispose(); return t;
}

// Rakieta startuje z Polski, robi łuk nad Atlantykiem i znika w stronę Księżyca.
export function makeFlight({ body, accent, puff, flame, size = .07, puffs = 46, puffSize = .03, outline, path, period = 13, progress }) {
  const g = new THREE.Group(), ship = new THREE.Group();
  const hull = new THREE.LatheGeometry([[0, 0], [.2, 0], [.26, .12], [.3, .5], [.27, .9], [.16, 1.25], [0, 1.5]].map(p => new THREE.Vector2(...p)), 12);
  const part = (geo, mat, f) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; f && f(m); ship.add(m); if (outline) { const o = new THREE.Mesh(geo, outline); o.position.copy(m.position); o.rotation.copy(m.rotation); o.scale.copy(m.scale).multiplyScalar(1.22); ship.add(o); } return m; };
  part(hull, body);
  part(new THREE.ConeGeometry(.205, .46, 12), accent, m => m.position.y = 1.36);
  for (let i = 0; i < 3; i++) part(new THREE.BoxGeometry(.34, .42, .06), accent, m => { const a = i / 3 * 6.283; m.position.set(Math.cos(a) * .36, .16, Math.sin(a) * .36); m.rotation.y = -a; });
  part(new THREE.SphereGeometry(.12, 12, 8), accent, m => m.position.set(0, .82, .22));
  const fl = new THREE.Mesh(new THREE.ConeGeometry(.17, .9, 10), flame); fl.rotation.x = Math.PI; fl.position.y = -.45; ship.add(fl);
  const trail = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), puff, puffs); trail.frustumCulled = false;
  g.add(ship, trail);
  const S = ll(21, 52), axis = new THREE.Vector3().crossVectors(S, ll(-62, 22)).normalize();
  let leg = 0; const at = path ? p => path(Math.max(0, Math.min(1.02, p)), leg) : p => { p = Math.max(0, p); return S.clone().applyAxisAngle(axis, 1.75 * Math.pow(p, 1.9)).multiplyScalar(1.03 + .72 * Math.pow(p, 1.15)); };
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion();
  g.userData.update = t => {
    const T = period; let p = ((t + 5) % (T + 2.5)) / T; leg = Math.floor((t + 5) / (T + 2.5)) % 2;
    if (progress) { const q = progress(); g.visible = !!q; if (!q) return; p = q.p; leg = q.leg; }
    const out = p > .86 ? Math.max(0, 1 - (p - .86) / .14) : 1, a = at(p), b = at(p + .004);
    ship.visible = p < 1; ship.position.copy(a); ship.quaternion.setFromUnitVectors(Y, b.sub(a).normalize()); ship.scale.setScalar(size * out * Math.min(1, .6 + p * 8));
    fl.scale.y = .8 + .3 * Math.sin(t * 43) * Math.sin(t * 29);
    for (let i = 0; i < puffs; i++) {
      const age = (i + .6 + (p * puffs * 2.2) % 1) / puffs, q = p - age * .34, k = q > 0 && p < 1.12 ? Math.min(1, age * 5 + .25) * (1 - age) * out : 0, j = Math.sin(i * 12.9) * .35;
      const v = at(q); M.compose(v.multiplyScalar(1 + j * .008 * age), Q, new THREE.Vector3().setScalar(Math.max(1e-5, puffSize * k * (1 + j)))); trail.setMatrixAt(i, M);
    }
    trail.instanceMatrix.needsUpdate = true;
  };
  return g;
}

// Księżyc z kryształami, ukłon w stronę renderów Tryptyna i Kryptona
export function makeMoon(rock, crystal, { size = .2, outline, smooth, gem = 1 } = {}) {
  const g = new THREE.Group(), geo = new THREE.IcosahedronGeometry(1, smooth ? 24 : 4), p = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(.9 + .22 * fbm(v.x * 2 + 5, v.y * 2, v.z * 2, 3)); p.setXYZ(i, v.x, v.y, v.z); }
  geo.computeVertexNormals(); if (smooth) for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); geo.attributes.normal.setXYZ(i, v.x, v.y, v.z); } const m = new THREE.Mesh(geo, rock); m.castShadow = m.receiveShadow = true; g.add(m);
  if (outline) { const o = new THREE.Mesh(geo, outline); o.scale.setScalar(1.07); g.add(o); }
  const r = rng(11), ms = [];
  for (let i = 0; i < 16; i++) { const d = new THREE.Vector3(r() - .5, r() - .5, r() - .5).normalize(); for (let k = 0; k < 3; k++) ms.push(stand(d, .98, r() * 6, new THREE.Vector3(.055 * gem, (.13 + r() * .14) * gem, .055 * gem), (r() - .5) * .16, (r() - .5) * .16)); }
  g.add(scatter(new THREE.OctahedronGeometry(1, 0), crystal, ms)); if (outline) g.add(scatter(new THREE.OctahedronGeometry(1.28, 0), outline, ms, null, false)); g.scale.setScalar(size);
  g.userData.update = t => { const a = t * .02 + 2.45; g.position.set(Math.sin(a) * 1.3 - .95, 1.0 + Math.sin(a) * .06, Math.cos(a) * 1.72); g.rotation.y = t * .16; };
  return g;
}
