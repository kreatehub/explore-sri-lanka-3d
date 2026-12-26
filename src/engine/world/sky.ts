import * as THREE from 'three'
import { shared } from './materials'
/** Analytic tropical sky with procedural clouds, plus a sea/lake shader that reflects the same sky. */
const SKY = /* glsl */`
uniform vec3 uSun,uZen,uHor,uGlow; uniform float uCloud,uTime,uNight;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+17.1;a*=.5;}return s;}
vec3 skyBase(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uZen,pow(smoothstep(0.,.62,h),.62));float s=max(dot(d,uSun),0.);c+=uGlow*(pow(s,5.)*.32+pow(s,40.)*.5)*(1.-h*.5);return c;}
vec3 sky(vec3 d){vec3 cl0=vec3(0.);vec3 c=skyBase(d);
  if(d.y>.015){vec2 p=d.xz/(d.y+.12)*1.15+vec2(uTime*.004,uTime*.002);float q=fbm(p),e=fbm(p+uSun.xz*.22);float a=smoothstep(.72-uCloud*.55,1.02-uCloud*.42,q+.25*fbm(p*3.1))*smoothstep(.015,.2,d.y);
    float lit=clamp(.6+(q-e)*3.4,0.,1.);float edge=1.-smoothstep(.0,.55,a);cl0=uGlow*edge*a*pow(max(dot(d,uSun),0.),7.)*1.6*(1.-uNight*.7);vec3 cl=mix(uZen*.42+uHor*.32,uHor*.5+uGlow*.36+vec3(.36)*(1.-uNight),lit)*mix(1.,.62,uCloud*uCloud);c=mix(c,cl,a*.92)+cl0;}
  return c;}`
const uniforms = { uSun: { value: new THREE.Vector3(0, 1, 0) }, uZen: shared.uZen, uHor: shared.uHor, uGlow: { value: new THREE.Color() }, uCloud: { value: .3 }, uTime: shared.uTime, uNight: shared.uNight, uMoon: { value: 0 } }
export interface LightState { sun: THREE.Vector3; sunColor: THREE.Color; sunPower: number; hemiSky: THREE.Color; hemiGround: THREE.Color; hemiPower: number; horizon: THREE.Color; night: number; env: number }

const K = (h: number, zen: string, hor: string, glow: string, sun: string, p: number, hemi: number, night: number) => ({ h, zen: new THREE.Color(zen), hor: new THREE.Color(hor), glow: new THREE.Color(glow), sun: new THREE.Color(sun), p, hemi, night })
const KEYS = [K(0, '#0a1430', '#24345a', '#0a1020', '#a9bdf0', 1.1, 1.9, 1), K(5.2, '#0c1836', '#33344f', '#40303a', '#a9bdf0', 1, 1.8, 1), K(6.2, '#3a5c94', '#f0a878', '#ff9a50', '#ffb070', 1.5, .6, .35), K(7.6, '#3f82c4', '#d3e0e4', '#ffd9a0', '#ffe2b4', 3, .9, 0), K(12, '#2a72c0', '#bcdcea', '#fff0cc', '#fff3dc', 3.7, 1.05, 0),
  K(16, '#3078c0', '#cfe0e2', '#ffe2ac', '#ffe6ba', 3.4, 1, 0), K(17.5, '#46709f', '#f4bd84', '#ffa04a', '#ffb468', 2.7, 1, .08), K(18.3, '#36456f', '#ee8052', '#ff6a2a', '#ff8648', 1.5, 1.25, .55), K(19.1, '#131c40', '#4c3a56', '#5a2c30', '#a9b8ea', .9, 1.8, 1), K(24, '#0a1430', '#24345a', '#0a1020', '#a9bdf0', 1.1, 1.9, 1)]

export class Sky {
  readonly mesh: THREE.Mesh; readonly water: THREE.ShaderMaterial; readonly lake: THREE.ShaderMaterial
  readonly light: LightState = { sun: new THREE.Vector3(), sunColor: new THREE.Color(), sunPower: 3, hemiSky: new THREE.Color(), hemiGround: new THREE.Color(), hemiPower: 1, horizon: new THREE.Color(), night: 0, env: 1 }
  private fog = { uFog: { value: new THREE.Color() }, uDens: { value: .0002 } }
  constructor() {
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), new THREE.ShaderMaterial({ uniforms, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
      vertexShader: 'varying vec3 vD; void main(){vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww;}',
      fragmentShader: SKY + `varying vec3 vD; uniform float uMoon; void main(){vec3 d=normalize(vD);vec3 c=sky(d);float s=dot(d,uSun);c+=uGlow*smoothstep(.99955,.9998,s)*7.*(1.-uCloud*.8);
        if(uNight>.3){vec3 g=d*150.,q=floor(g);float st=fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);float r=length(fract(g)-.5);c+=step(.9965,st)*smoothstep(.34,.0,r)*(uNight-.3)*smoothstep(.02,.4,d.y)*(1.-uCloud)*mix(vec3(1.,.86,.7),vec3(.75,.86,1.),fract(st*991.))*(1.2+2.6*fract(st*7919.))*(.8+.2*sin(uTime*2.+st*9e3));}
        if(uMoon>.5&&uNight>.4){vec3 X=normalize(cross(vec3(0.,1.,0.),uSun)),Y=cross(uSun,X);vec2 m=vec2(dot(d,X),dot(d,Y))/.034;float r=length(m);float k=(uNight-.4)/.6*step(0.,s);c+=vec3(.5,.55,.68)*k*(.34*exp(-r*.42)+.12*exp(-r*.09));
          float disc=1.-smoothstep(.96,1.02,r);float sea=smoothstep(.42,.68,fbm(m*1.35+3.7));float cr=smoothstep(.55,.8,ns(m*7.));vec3 mc=mix(vec3(1.55,1.5,1.34),vec3(.86,.87,.86),sea*.75)*(1.-.1*cr)*(.86+.14*sqrt(max(0.,1.-r*r)));c=mix(c,mc*1.35,disc*k);}
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }))
    this.mesh.frustumCulled = false; this.mesh.renderOrder = -10
    const mk = (deep: string, shallow: string, amp: number) => new THREE.ShaderMaterial({ uniforms: { ...uniforms, ...this.fog, uDeep: { value: new THREE.Color(deep) }, uShal: { value: new THREE.Color(shallow) }, uAmp: { value: amp }, uLight: { value: 1 } },
      vertexShader: 'varying vec3 vP; void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader: SKY + `varying vec3 vP; uniform vec3 uDeep,uShal,uFog; uniform float uDens,uAmp,uLight;
        float wv(vec2 p){float t=uTime;return ns(p*.09+t*.12)*1.1+ns(p*.31+vec2(t*.4,-t*.25))*.5+ns(p*1.1-vec2(t*.7,t*.5))*.2+ns(p*3.3+t*1.1)*.07;}
        void main(){vec3 V=cameraPosition-vP;float D=length(V);V/=D;vec2 p=vP.xz;float f=uAmp/(1.+D*.012);float e=.35+D*.004;float a=wv(p);vec3 N=normalize(vec3((a-wv(p+vec2(e,0)))*f/e,1.,(a-wv(p+vec2(0,e)))*f/e));
        vec3 Rr=reflect(-V,N);Rr.y=abs(Rr.y);float F=.03+.97*pow(1.-max(dot(V,N),0.),5.);vec3 body=mix(uDeep,uShal,clamp(a*.75-.25+.35*pow(max(dot(V,N),0.),2.),0.,1.))*uLight;
        vec3 c=mix(body,skyBase(normalize(Rr+vec3(0,.03,0))),clamp(F,0.,.85));float g=max(dot(Rr,uSun),0.);c+=uGlow*(pow(g,260.)*3.+pow(g,40.)*.16)*(1.-uCloud*.7);
        float cr=smoothstep(1.27,1.5,a)*uAmp*exp(-D*.004);c=mix(c,vec3(.9)*uLight,cr*.5);
        c=mix(uFog,c,exp(-pow(D*uDens,2.)));gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })
    this.water = mk('#0a4a5e', '#1f8c94', 1); this.lake = mk('#2c4a3c', '#5b7a56', .42)
  }
  readonly glow = uniforms.uGlow.value
  /** 1 shows a full moon at night */
  moon(v: number) { uniforms.uMoon.value = v }
  /** hour 0-24, clouds 0-1 */
  set(hour: number, cloud: number, fogDensity: number) {
    let i = 0; while (i < KEYS.length - 2 && KEYS[i + 1].h <= hour) i++
    const a = KEYS[i], b = KEYS[i + 1], t = THREE.MathUtils.smoothstep(hour, a.h, b.h), L = this.light, mix = (o: THREE.Color, k: 'zen' | 'hor' | 'glow' | 'sun') => o.copy(a[k]).lerp(b[k], t)
    mix(uniforms.uZen.value, 'zen'); mix(uniforms.uHor.value, 'hor'); mix(uniforms.uGlow.value, 'glow'); mix(L.sunColor, 'sun')
    const g = new THREE.Color(), lum = uniforms.uHor.value.r * .3 + uniforms.uHor.value.g * .5 + uniforms.uHor.value.b * .2, dull = THREE.MathUtils.smoothstep(cloud, .55, 1) * .8
    g.setRGB(lum * .82, lum * .87, lum * .92); uniforms.uHor.value.lerp(g, dull); uniforms.uZen.value.lerp(g.clone().multiplyScalar(.62), dull); uniforms.uGlow.value.multiplyScalar(1 - dull * .9)
    L.night = a.night + (b.night - a.night) * t
    // sun rises in the east (+x), passes slightly south near noon at 7 deg N, sets over the sea (-x); the moon takes over at night
    const day = hour > 5.6 && hour < 18.9, w = day ? (hour - 5.9) / 12.5 * Math.PI : ((hour < 12 ? hour + 24 : hour) - 18.9) / 10.7 * Math.PI
    uniforms.uSun.value.set(Math.cos(w), Math.max(.05, Math.sin(w)) * .96, .34).normalize(); L.sun.copy(uniforms.uSun.value)
    L.sunPower = (a.p + (b.p - a.p) * t) * (1 - dull * .86); L.hemiPower = (a.hemi + (b.hemi - a.hemi) * t) * (1 + dull * .3)
    const wh = new THREE.Color('#fff4e2'), day2 = 1 - L.night; L.hemiSky.copy(uniforms.uZen.value).lerp(uniforms.uHor.value, .55).lerp(wh, .42 * day2 * (1 - dull)).lerp(new THREE.Color('#5f76a8'), .5 * L.night); L.hemiGround.set('#b99a6c').lerp(new THREE.Color('#5a4a52'), L.night).multiplyScalar(.5 + .5 * day2); L.horizon.copy(uniforms.uHor.value); L.env = 1 - L.night * .5
    uniforms.uCloud.value = cloud; shared.uNight.value = L.night; this.fog.uFog.value.copy(L.horizon); this.fog.uDens.value = fogDensity
    for (const m of [this.water, this.lake]) m.uniforms.uLight.value = .12 + .88 * (1 - L.night) * (1 - dull * .35)
  }
}
