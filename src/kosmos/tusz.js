// Tusz: jeden materiał, który na każdej ścianie rysuje krawędzie, panele, okna, kratownice, szkło i otarcia.
import * as THREE from 'three';
export const SUN = new THREE.Vector3(-.6, .9, .42).normalize(), INK = '#05070f', C = h => new THREE.Color(h), END = '\n#include <colorspace_fragment>\n}', TAU = Math.PI * 2;
const MAT4 = 'mat4 M=modelMatrix;\n#ifdef USE_INSTANCING\nM=modelMatrix*instanceMatrix;\n#endif\n';
// rodzaje powierzchni
export const R = { gladka: 0, kadlub: 1, okna: 2, solar: 3, kontener: 4, szklo: 5, maszyny: 6, ogrod: 7, krata: 8, ladowisko: 9, wolne: 10 };
const F = `varying vec3 n,c,w;varying vec4 f;flat varying vec2 kd;uniform vec3 s,k;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1.,0.)),q.x),mix(h(i+vec2(0.,1.)),h(i+1.),q.x),q.y);}
float px;float L(float d,float W){return 1.-smoothstep(W,W+px*1.15,d);}float P(float d){return 1.-smoothstep(-px*.6,px*.6,d);}
float ram(vec2 p,vec2 b){vec2 q=abs(p)-b;return max(q.x,q.y);}
vec3 lampa(float r){return r<.42?vec3(1.5,.82,.28):r<.74?vec3(.2,1.15,1.35):vec3(1.55,.28,.3);}
void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;int K=int(kd.x+.5);float sd=kd.y;vec2 u=f.xy,S=f.zw;px=clamp(length(fwidth(u))*.62,.0001,1.);float det=smoothstep(.13,.04,px),I=0.,em=0.;vec3 o=c,E=vec3(0.);
 float e=S.x>0.?min(min(u.x,S.x-u.x),min(u.y,S.y-u.y)):S.x<0.?-S.x-length(u):9.;
 if(K==1||K==2){vec2 cs=vec2(.66,.37);float rw=floor(u.y/cs.y);vec2 q=vec2(u.x/cs.x+h(vec2(rw,sd))*3.,u.y/cs.y),ci=floor(q),cf=fract(q)*cs;float r=h(ci+sd),z=min(min(cf.x,cs.x-cf.x),min(cf.y,cs.y-cf.y));
  o*=.88+.22*r;I=max(I,L(z,.007)*.62*det);float b=length(abs(cf-cs*.5)-(cs*.5-.052))-.013;I=max(I,P(b)*.6*det);
  if(K==1&&z>0.){vec2 m=cf-cs*.5;if(r<.13){float i=P(ram(m,vec2(.23,.1)));o*=1.-.3*i*det;I=max(I,i*step(.5,fract(cf.y*17.))*.75*det);}else if(r<.27){float d=ram(m,vec2(.21,.034));em=P(d);E=lampa(h(ci+sd+7.));I=max(I,L(abs(d),.012)*.9*det);}else if(r>.9){float d=ram(m,vec2(.2,.11));I=max(I,L(abs(d),.008)*.7*det);o*=1.-.12*P(d);}}
  if(K==2&&S.y>.22){float nr=max(1.,floor(S.y/.46)),H=S.y/nr;vec2 g=vec2(u.x/.27,u.y/H),gi=floor(g),gf=(fract(g)-.5)*vec2(.27,H);float gr=h(vec2(floor(gi.x/5.),gi.y+sd)),r2=h(gi+sd*1.7);float on=step(.18,gr)*step(.14,u.x)*step(u.x,S.x-.14);float d=ram(gf,vec2(.088,min(.115,H*.27)));float m=P(d)*on;vec3 sz=r2<.66?mix(vec3(1.5,.86,.3),vec3(1.35,.62,.2),r2):r2<.8?vec3(.25,1.05,1.25):vec3(.05,.08,.15);sz*=.8+.35*smoothstep(-.1,.1,gf.y);E=mix(E,sz,m);em=max(em,m);I=max(I*(1.-m),L(abs(d),.015)*on*mix(.5,1.,det));}
  float sc=vn(vec2(u.x*2.6+sd,u.y*26.));o*=1.-.16*smoothstep(.68,.84,sc)*det;o*=.9+.2*vn(u*1.6+sd);}
 else if(K==3){vec2 g=u/.27,a=abs(fract(g)-.5);float d=(.5-max(a.x,a.y))*.27;vec2 G=fract(u/1.08);float gg=(.5-max(abs(G.x-.5),abs(G.y-.5)))*1.08;float t=(u.x/S.x+u.y/S.y)*.5;o*=mix(.55,1.5,smoothstep(.05,.95,t))*(.9+.2*h(floor(g)+sd));o+=.2*c*smoothstep(.07,.05,abs(fract((u.x+u.y)*.23+sd)-.5));o=mix(o,o*.32,max(L(d,.008)*det,L(gg,.018)));}
 else if(K==4){float r=abs(fract(u.x/.15)-.5);o*=mix(.66,1.12,smoothstep(.17,.27,r));I=max(I,L(abs(r-.22)*.15,.004)*.55*det);float m=abs(u.y-S.y*.5);o*=1.-.16*step(m,.03);o*=.9+.2*vn(u*4.+sd);}
 else if(K==5){vec2 p=u*3.1,r=vec2(1.,1.732),a=mod(p,r)-r*.5,b=mod(p-r*.5,r)-r*.5,g=dot(a,a)<dot(b,b)?a:b,id=p-g;g=abs(g);float d=(.5-max(g.x,dot(g,vec2(.5,.866))))/3.1;o*=.82+.4*h(floor(id*7.+.5)+sd);o=mix(o,o*.36,L(d,.013)*max(det,.5));vec3 v=normalize(cameraPosition-w),hv=normalize(v+s);float z=dot(N,hv),fr=1.-max(dot(N,v),0.);o=mix(o,o*1.7+.12,smoothstep(.45,.95,fr)*.6);o=mix(o,vec3(1.3),smoothstep(.955,.965,z)*.85);E=o*1.12;em=.5;}
 else if(K==6){vec2 g=u/vec2(.19,.16),gi=floor(g),gf=(fract(g)-.5)*vec2(.19,.16);float r=h(gi+sd),m=P(ram(gf,vec2(.076,.06)));o=vec3(.018,.024,.05);o=mix(o,mix(vec3(.1,.13,.21),vec3(.24,.28,.38),h(gi+3.+sd)),m*step(.42,r));if(r<.09){E=lampa(h(gi+9.+sd))*.95;em=m;}float pi=abs(u.y-S.y*(.5+.22*sin(u.x*2.1+sd)))-.028;vec3 pc=h(vec2(sd,2.))<.5?vec3(.85,.32,.12):vec3(.1,.55,.62);o=mix(o,pc,P(pi));em*=1.-P(pi);I=max(I,L(abs(pi),.011)*.9);o*=mix(1.,.45,smoothstep(S.y-.16,S.y,u.y));}
 else if(K==7){float a=vn(u*5.+sd)*.6+vn(u*12.+sd)*.4;o=mix(c*.5,c,smoothstep(.4,.43,a));o=mix(o,c*1.55+vec3(.04,.05,0.),smoothstep(.57,.6,a));I=max(L(abs(a-.415)*.12,.005),L(abs(a-.585)*.12,.003))*.75*det;}
 else if(K==8){float nn=max(1.,floor(S.x/S.y+.5)),cx=S.x/nn,hy=length(vec2(cx,S.y)),qx=mod(u.x,cx);float d1=abs(qx*S.y-u.y*cx)/hy,d2=abs((cx-qx)*S.y-u.y*cx)/hy,v=min(qx,cx-qx),bd=min(min(u.y,S.y-u.y)-.035,min(min(d1,d2),v)-.018);float B=.02+px*.35;if(bd>B)discard;I=smoothstep(B-.018-px,B-.004,bd);e=9.;}
 else if(K==9){float r=length(u),Q=max(-S.x,.01);o=mix(o,c*.42,P(r-Q*.72));float a=atan(u.y,u.x);o=mix(o,vec3(.95,.95,.9),P(abs(r-Q*.56)-Q*.045)*step(.2,fract(a*1.2732)));o=mix(o,vec3(.95,.95,.9),P(min(ram(abs(u)-vec2(Q*.17,0.),vec2(Q*.045,Q*.27)),ram(u,vec2(Q*.17,Q*.045)))));I=max(I,L(abs(r-Q*.72),.012));float z=step(Q*.8,r)*step(.5,fract(a*2.546));o=mix(o,o*.28,z*.75);}
 else if(K==10){vec2 m=abs(u-S*.5);float b=min(S.x*.5-m.x,S.y*.5-m.y);o=vec3(.03,.04,.075);o=mix(o,vec3(.055,.075,.13),step(.5,fract(u.y/.18))*.6);float st=step(.5,fract((u.x+u.y)/.22));o=mix(o,mix(vec3(.02,.025,.05),vec3(.78,.5,.16),st),P(b-.14)*step(.03,b));I=max(I,L(abs(b-.15),.012));float d=min(ram(m,vec2(.035,.17)),ram(m,vec2(.17,.035)));o=mix(o,vec3(.5,.62,.8),P(d));}
 if(e<8.&&K!=3){float hi=smoothstep(.085,.06,e)*step(vn(u*5.+sd),.6)*det;o=mix(o,o*1.32+.015,hi*.75);}
 if(N.y<.5&&S.x>0.&&K!=3)o*=mix(.7,1.,smoothstep(0.,min(S.y,.6),u.y));
 float l=dot(N,s)+(vn(w.xz*1.3+w.y)-.5)*.1;float A=smoothstep(.5,.54,l),B2=smoothstep(.1,.14,l);vec3 li=mix(vec3(.34,.34,.56),mix(vec3(.7,.72,.88),vec3(1.06,1.03,.97),A),B2);o*=k*li;o+=c*vec3(.07,.02,.15)*(1.-B2)*(.6-.4*N.y);
 float q=(w.x*1.1+w.y*1.5-w.z*.7)*8.,a=fwidth(q);I=max(I,smoothstep(.33-a,.33+a,abs(fract(q)-.5))*(1.-B2)*.42*smoothstep(.5,.2,a)*(K==3||K==6?0.:1.));
 o=mix(o,E,em);if(e<8.)I=max(I,L(e,.013)*.92);gl_FragColor=vec4(mix(o,vec3(.004,.006,.016),I),1.);${END}`;
const V = `attribute vec3 color;attribute vec4 pf;attribute vec2 kr;varying vec3 n,c,w;varying vec4 f;flat varying vec2 kd;void main(){${MAT4}n=mat3(M)*normal;c=color;f=pf;kd=kr;vec4 q=M*vec4(position,1.);w=q.xyz;\n#ifdef USE_INSTANCING_COLOR\nc*=instanceColor;\n#endif\ngl_Position=projectionMatrix*viewMatrix*q;}`;
export const toonMat = (kol = '#fff') => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { s: { value: SUN }, k: { value: C(kol) } }, vertexShader: V, fragmentShader: F });
export const toon = toonMat(), inkMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide }), rimMat = new THREE.MeshBasicMaterial({ color: '#8fa8e8', side: THREE.BackSide });
export const toon2 = (a, b, sun = { value: SUN }) => new THREE.ShaderMaterial({ uniforms: { uS: sun, a: { value: C(a) }, b: { value: C(b) } }, vertexShader: `varying vec3 n;void main(){${MAT4}n=mat3(M)*normal;gl_Position=projectionMatrix*viewMatrix*M*vec4(position,1.);}`, fragmentShader: `varying vec3 n;uniform vec3 uS,a,b;void main(){float l=dot(normalize(n),uS);gl_FragColor=vec4(mix(b,a,smoothstep(.1,.14,l))*(l>.75?1.12:1.),1.);${END}` });
export const swiatlo = new THREE.MeshBasicMaterial({ vertexColors: true });
