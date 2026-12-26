import * as THREE from 'three'
import type { LightState } from '../world/sky'

/** What each quality level can afford. Effects switch off one at a time on slow devices, before the picture gets blurry. */
export interface Effects { samples: number; ao: boolean; mirror: boolean; rays: boolean; mips: number }
export interface Mood { light: LightState; exposure: number; /** 0 dry, 1 raining */ wet: number; glow: THREE.Color; dens: number }

const VS = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }'
const COMMON = /* glsl */`
precision highp float; varying vec2 v; uniform sampler2D tDepth; uniform mat4 uInv; uniform vec2 uPx; uniform float uFar,uNear;
float raw(vec2 p){ return textureLod(tDepth,p,0.).x; }
vec3 at(vec2 p,float d){ vec4 q=uInv*vec4(vec3(p,d)*2.-1.,1.); return q.xyz/q.w; }
vec3 pos(vec2 p){ return at(p,raw(p)); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
/* surface direction from the nearer of the two neighbours on each side, so edges stay clean */
vec3 nor(vec2 p,vec3 c){ vec3 l=c-pos(p-vec2(uPx.x,0.)),r=pos(p+vec2(uPx.x,0.))-c,d=c-pos(p-vec2(0.,uPx.y)),u=pos(p+vec2(0.,uPx.y))-c; vec3 x=abs(l.z)<abs(r.z)?l:r,y=abs(d.z)<abs(u.z)?d:u; return normalize(cross(x,y)); }`
/** r: how open each point is to the sky and its surroundings */
const AO = COMMON + /* glsl */`
uniform float uProj; void main(){ float d=raw(v); if(d>=.99999){ gl_FragColor=vec4(1.,1.,0.,1.); return; } vec3 P=at(v,d); float z=-P.z; float fade=1.-smoothstep(70.,150.,z); if(fade<=0.){ gl_FragColor=vec4(1.,1.,0.,1.); return; }
  vec3 N=nor(v,P); float a0=ign(gl_FragCoord.xy)*6.2832,occ=0.,j=ign(gl_FragCoord.yx+17.); const int K=12; for(int i=0;i<K;i++){ float t=(float(i)+j)/float(K); float R=mix(.12,2.6,t*t); float a=a0+float(i)*2.39996; vec2 q=v+vec2(cos(a),sin(a))*min(R*uProj/z,.22)*vec2(uPx.x/uPx.y,1.); if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) continue; vec3 D=pos(q)-P; float l=dot(D,D); float w=max(0.,dot(D,N)-.02-.0012*z)/(l+.02*R+.001); occ+=w*mix(.32,1.5,t)*smoothstep(R*R*5.,R*R,l); }
  gl_FragColor=vec4(mix(1.,clamp(1.-occ/float(K)*1.75,0.,1.),fade),1.,0.,1.); }`
const BLUR = COMMON + /* glsl */`
uniform sampler2D tA; uniform vec2 uDir; float lz(vec2 p){ float d=raw(p); return uNear*uFar/(uFar-d*(uFar-uNear)); }
void main(){ float z=lz(v),s=0.,w=0.; for(int i=-3;i<=3;i++){ vec2 q=v+uDir*float(i); float k=exp(-float(i*i)*.16)*max(0.,1.-abs(lz(q)-z)/(.05*z+.05)); s+=textureLod(tA,q,0.).x*k; w+=k; } gl_FragColor=vec4(s/max(w,1e-4),1.,0.,1.); }`
/** what smooth streets reflect: march along the mirrored ray through the depth picture */
const MIRROR = COMMON + /* glsl */`
uniform sampler2D tC,tB; uniform mat4 uProjM; uniform vec3 uUp; uniform float uWetness; void main(){ gl_FragColor=vec4(0.); float g=clamp((1.-textureLod(tC,v,0.).a)*2.,0.,1.); if(g<.02) return; float d=raw(v); vec3 P=at(v,d); if(-P.z>140.) return; vec3 V=normalize(P),N=normalize(uUp),R=reflect(V,N); float F=.05+.95*pow(1.-max(0.,-dot(V,N)),4.); float j=ign(gl_FragCoord.xy); float s=.12+.02*-P.z,s0=0.; vec3 Q=P; float hit=0.; vec2 uvh=v; 
  R=normalize(R+(j-.5)*mix(.05,.012,uWetness)*vec3(1.,0.,0.)); for(int i=0;i<26;i++){ Q=P+R*s*(.6+.4*j); vec4 c=uProjM*vec4(Q,1.); if(c.w<=0.) break; vec2 q=c.xy/c.w*.5+.5; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) break; float dz=pos(q).z-Q.z; if(dz>0.&&dz<s*.5+.6){ hit=1.; float a=s0,b=s; for(int k=0;k<5;k++){ float m=(a+b)*.5; Q=P+R*m; vec4 e=uProjM*vec4(Q,1.); q=e.xy/e.w*.5+.5; if(pos(q).z>Q.z) b=m; else a=m; } uvh=q; break; } s0=s*(.6+.4*j); s*=1.22; }
  if(hit>0.){ vec2 e=smoothstep(vec2(0.),vec2(.08),uvh)*smoothstep(vec2(0.),vec2(.08),1.-uvh); vec3 c=min(mix(textureLod(tC,uvh,0.).rgb,textureLod(tB,uvh,0.).rgb*2.,.45),vec3(6.)); float k=g*F*e.x*e.y*smoothstep(140.,70.,-P.z); gl_FragColor=vec4(c*k,k); } }`
const SOFT = COMMON + 'uniform sampler2D tA; void main(){ vec4 c=vec4(0.); float w=0.; vec2 p=uPx*2.; for(int i=-1;i<=1;i++) for(int j=-2;j<=2;j++){ float k=(i==0?2.:1.)*(3.-abs(float(j))); c+=textureLod(tA,v+p*vec2(float(i),float(j)*1.4),0.)*k; w+=k; } gl_FragColor=c/w; }'
const PRE = 'varying vec2 v; uniform sampler2D tC; uniform vec2 uPx; uniform float uT; vec3 f(vec2 o){ vec3 c=min(texture2D(tC,v+o*uPx).rgb,vec3(14.)); float l=max(c.r,max(c.g,c.b)); float s=clamp(l-uT+.35,0.,.7); s=s*s/1.4; return c*max(s,l-uT)/max(l,1e-4)/(1.+l*.25); } void main(){ gl_FragColor=vec4((f(vec2(-1.,-1.))+f(vec2(1.,-1.))+f(vec2(-1.,1.))+f(vec2(1.,1.)))*.25*1.5,1.); }'
const DOWN = 'varying vec2 v; uniform sampler2D tC; uniform vec2 uPx; void main(){ vec3 c=texture2D(tC,v).rgb*4.; c+=texture2D(tC,v+uPx*vec2(1.,1.)).rgb+texture2D(tC,v+uPx*vec2(-1.,1.)).rgb+texture2D(tC,v+uPx*vec2(1.,-1.)).rgb+texture2D(tC,v+uPx*vec2(-1.,-1.)).rgb; gl_FragColor=vec4(c/8.,1.); }'
const UP = 'varying vec2 v; uniform sampler2D tC,tN; uniform vec2 uPx; uniform float uK; void main(){ vec3 c=vec3(0.); for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) c+=texture2D(tC,v+uPx*vec2(float(i),float(j))).rgb*(i==0?2.:1.)*(j==0?2.:1.); gl_FragColor=vec4(c/16.*uK+texture2D(tN,v).rgb,1.); }'
const RAYS = COMMON + 'uniform sampler2D tC; uniform vec2 uSunP; void main(){ vec2 s=(uSunP-v)/20.*.85; vec2 p=v+s*ign(gl_FragCoord.xy); vec3 c=vec3(0.); float w=1.; for(int i=0;i<20;i++){ float o=step(.99999,raw(p)); vec3 q=min(textureLod(tC,p,0.).rgb,vec3(5.)); c+=q*o*w*smoothstep(.65,0.,distance(p,uSunP)); w*=.95; p+=s; } gl_FragColor=vec4(c/20.,1.); }'
/** everything together: light, air, glow, then the film look */
const FINAL = COMMON + /* glsl */`
uniform sampler2D tC,tAO,tB,tR,tM; uniform float uExp,uAO,uBloom,uRay,uNight,uMir,uTime,uDens; uniform vec3 uSunV,uGlow,uTint;
vec3 aces(vec3 c){ const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); c=A*c; c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081); return clamp(B*c,0.,1.); }
void main(){ vec3 c=textureLod(tC,v,0.).rgb; float d=raw(v); float sky=step(.99999,d); vec3 P=at(v,d); float D=length(P); vec3 V=P/max(D,1e-3);
  float l=dot(c,vec3(.3,.6,.1)); if(uAO>0.){ float a=textureLod(tAO,v,0.).x; a=mix(a,1.,max(sky,smoothstep(.9,2.4,l))); c*=mix(vec3(1.),mix(vec3(a),vec3(a,pow(a,1.06),pow(a,1.1)),.6),uAO); }
  if(uMir>0.){ vec4 m=textureLod(tM,v,0.); c=c*(1.-m.a*.5)+m.rgb*uMir; }
  /* sunlight caught in humid air, only over distance */ float s=max(dot(V,uSunV),0.); c+=(1.-sky)*uGlow*(1.-exp(-D*uDens))*(.05+.5*pow(s,6.));
  if(uRay>0.) c+=textureLod(tR,v,0.).rgb*uGlow*uRay; c+=textureLod(tB,v,0.).rgb*uBloom;
  vec2 q=v-.5; c*=1.-dot(q,q)*mix(.42,.6,uNight); c=aces(c*uExp*uTint/.6);
  c=pow(c,vec3(1./2.2)); float y=dot(c,vec3(.3,.59,.11)); c=mix(vec3(y),c,mix(1.16,1.12,uNight)*(1.-.12*smoothstep(.75,1.,y))); c=mix(c,c*c*(3.-2.*c),mix(.26,.2,uNight)); c+=vec3(-.006,.0,.012)*(1.-y)*(1.-y);
  c+=(ign(gl_FragCoord.xy+fract(uTime)*61.)-.5)/200.; gl_FragColor=vec4(c,1.); }`
type U = Record<string, { value: unknown }>

export class Post {
  /** false where the device cannot draw to bright-light buffers; the plain picture is used instead */
  readonly ok: boolean; private hdr!: THREE.WebGLRenderTarget; private half: THREE.WebGLRenderTarget[] = []; private mips: THREE.WebGLRenderTarget[] = []; private ups: THREE.WebGLRenderTarget[] = []; private ray!: THREE.WebGLRenderTarget
  private w = 0; private h = 0; private size = new THREE.Vector2(); private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private scene = new THREE.Scene(); private tri: THREE.Mesh; private black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); private T = new THREE.Vector3(); private M: Record<string, THREE.ShaderMaterial>; private base: U
  constructor(private r: THREE.WebGLRenderer, readonly fx: Effects) {
    this.ok = !!(r.extensions.has('EXT_color_buffer_float') || r.extensions.has('EXT_color_buffer_half_float')); this.black.needsUpdate = true
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2)); this.tri = new THREE.Mesh(g); this.tri.frustumCulled = false; this.scene.add(this.tri)
    const b: U = this.base = { tDepth: { value: null }, uInv: { value: new THREE.Matrix4() }, uPx: { value: new THREE.Vector2() }, uFar: { value: 1 }, uNear: { value: 1 } }, mk = (f: string, u: U, base = true) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: f, uniforms: base ? { ...b, ...u } : u, depthTest: false, depthWrite: false, toneMapped: false })
    const c = () => ({ value: null as unknown }), p = () => ({ value: new THREE.Vector2() })
    this.M = { ao: mk(AO, { uProj: { value: 1 } }), blur: mk(BLUR, { tA: c(), uDir: p() }), mirror: mk(MIRROR, { tC: c(), tB: c(), uProjM: { value: new THREE.Matrix4() }, uUp: { value: new THREE.Vector3() }, uWetness: { value: 0 } }), soft: mk(SOFT, { tA: c() }), pre: mk(PRE, { tC: c(), uPx: p(), uT: { value: 1 } }, false), down: mk(DOWN, { tC: c(), uPx: p() }, false), up: mk(UP, { tC: c(), tN: c(), uPx: p(), uK: { value: 1 } }, false), rays: mk(RAYS, { tC: c(), uSunP: p() }),
      final: mk(FINAL, { tC: c(), tAO: c(), tB: c(), tR: c(), tM: c(), uExp: { value: 1 }, uAO: { value: 0 }, uBloom: { value: 0 }, uRay: { value: 0 }, uNight: { value: 0 }, uMir: { value: 0 }, uTime: { value: 0 }, uDens: { value: 0 }, uSunV: { value: new THREE.Vector3() }, uGlow: { value: new THREE.Color() }, uTint: { value: new THREE.Color() } }) }
  }
  private fit() {
    this.r.getDrawingBufferSize(this.size); const w = this.size.x, h = this.size.y; if (w === this.w && h === this.h) return; this.free(); this.w = w; this.h = h; const o = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter } as const, rt = (s: number) => new THREE.WebGLRenderTarget(Math.max(1, w >> s), Math.max(1, h >> s), o)
    this.hdr = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: this.fx.samples, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) }); this.half = [rt(1), rt(1), rt(1)]; this.ray = rt(2); this.mips = Array.from({ length: this.fx.mips }, (_, i) => rt(i + 1)); this.ups = this.mips.slice(0, -1).map((_, i) => rt(i + 1))
  }
  private free() { if (!this.w) return; this.hdr.depthTexture?.dispose(); for (const t of [this.hdr, this.ray, ...this.half, ...this.mips, ...this.ups]) t.dispose() }
  private pass(m: string, to: THREE.WebGLRenderTarget | null, u: Record<string, unknown>) { const k = this.M[m], q = k.uniforms; for (const n in u) { const v = u[n], o = q[n].value as { copy?(v: unknown): void } | null; if (o?.copy && !(v as THREE.Texture | null)?.isTexture) o.copy(v); else q[n].value = v } this.tri.material = k; this.r.setRenderTarget(to); this.r.render(this.scene, this.cam) }
  render(scene: THREE.Scene, cam: THREE.PerspectiveCamera, m: Mood, time: number) {
    const r = this.r; if (!this.ok) { r.render(scene, cam); return } this.fit(); const fx = this.fx, B = this.base, L = m.light, day = 1 - L.night, auto = r.shadowMap.autoUpdate
    r.setRenderTarget(this.hdr); r.render(scene, cam); r.shadowMap.autoUpdate = false
    const C = this.hdr.texture, px = (t: THREE.WebGLRenderTarget) => new THREE.Vector2(1 / t.width, 1 / t.height); B.tDepth.value = this.hdr.depthTexture; (B.uInv.value as THREE.Matrix4).copy(cam.projectionMatrixInverse); (B.uPx.value as THREE.Vector2).set(1 / this.w, 1 / this.h); B.uFar.value = cam.far; B.uNear.value = cam.near
    // glow
    this.pass('pre', this.mips[0], { tC: C, uPx: (B.uPx.value as THREE.Vector2), uT: 1.15 + .75 * day }); for (let i = 1; i < fx.mips; i++) this.pass('down', this.mips[i], { tC: this.mips[i - 1].texture, uPx: px(this.mips[i - 1]) })
    let top = this.mips[fx.mips - 1]; for (let i = fx.mips - 2; i >= 0; i--) { this.pass('up', this.ups[i], { tC: top.texture, tN: this.mips[i].texture, uPx: px(top), uK: .92 }); top = this.ups[i] }
    if (fx.ao) { this.pass('ao', this.half[0], { uProj: cam.projectionMatrix.elements[5] * .5 }); const p = px(this.half[0]); this.pass('blur', this.half[1], { tA: this.half[0].texture, uDir: new THREE.Vector2(p.x, 0) }); this.pass('blur', this.half[0], { tA: this.half[1].texture, uDir: new THREE.Vector2(0, p.y) }) }
    const gloss = fx.mirror ? Math.max(L.night * .9, m.wet) : 0; if (gloss > .02) this.pass('mirror', this.half[2], { tC: C, tB: this.mips[Math.min(1, fx.mips - 1)].texture, uProjM: cam.projectionMatrix, uUp: this.T.set(0, 1, 0).transformDirection(cam.matrixWorldInverse), uWetness: m.wet }); if (gloss > .02) this.pass('soft', this.half[1], { tA: this.half[2].texture })
    const S = this.T.copy(L.sun).transformDirection(cam.matrixWorldInverse).clone(), front = -S.z; let ray = 0, sp = new THREE.Vector2(); if (fx.rays && front > .15 && day > .1 && m.wet < .5) { const q = L.sun.clone().multiplyScalar(1000).add(cam.position).project(cam); sp = new THREE.Vector2(q.x * .5 + .5, q.y * .5 + .5); const off = Math.max(Math.abs(q.x), Math.abs(q.y)); ray = THREE.MathUtils.smoothstep(front, .15, .5) * (1 - THREE.MathUtils.smoothstep(off, 1.1, 1.9)) * day * .55; if (ray > .01) this.pass('rays', this.ray, { tC: C, uSunP: sp }) }
    this.pass('final', null, { tC: C, tAO: fx.ao ? this.half[0].texture : this.black, tB: top.texture, tR: ray > .01 ? this.ray.texture : this.black, tM: gloss > .02 ? this.half[1].texture : this.black, uExp: m.exposure, uAO: fx.ao ? .95 : 0, uBloom: (fx.mips > 4 ? .2 : .26) * (.5 + 1. * L.night), uRay: ray, uNight: L.night, uMir: gloss > .02 ? 1 : 0, uTime: time, uDens: m.dens, uSunV: S, uGlow: m.glow, uTint: new THREE.Color(1.03, 1, .96).lerp(new THREE.Color(1, .985, 1.02), L.night) }); r.shadowMap.autoUpdate = auto
  }
  dispose() { this.free(); this.w = 0; this.black.dispose(); this.tri.geometry.dispose(); for (const m of Object.values(this.M)) m.dispose() }
}
