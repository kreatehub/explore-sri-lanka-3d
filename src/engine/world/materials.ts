import * as THREE from 'three'
import { facadeArray, foliageAtlas, groundArray } from './textures'

export interface Shared { /** sun colour times strength, and its direction seen from the camera */ uSunC: { value: THREE.Color }; uSunV: { value: THREE.Vector3 }; uTime: { value: number }; uNight: { value: number }; uWet: { value: number }; /** sky colours, for reflections in glass */ uHor: { value: THREE.Color }; uZen: { value: THREE.Color }; /** 1 during a power cut */ uBlack: { value: number }; /** x, z, radius of places with power */ uZones: { value: THREE.Vector4[] } }
export const shared: Shared = { uSunC: { value: new THREE.Color() }, uSunV: { value: new THREE.Vector3() }, uTime: { value: 0 }, uNight: { value: 0 }, uWet: { value: 0 }, uBlack: { value: 0 }, uHor: { value: new THREE.Color() }, uZen: { value: new THREE.Color() }, uZones: { value: Array.from({ length: 16 }, () => new THREE.Vector4()) } }
/** how much power reaches a point: everything, unless the city is blacked out */
const POWER = `uniform float uBlack; uniform vec4 uZones[16]; vec2 pw(vec2 p){ if(uBlack<.5) return vec2(1.,0.); vec2 v=vec2(0.); for(int i=0;i<16;i++){ vec4 z=uZones[i]; if(z.z<=.5) continue; float d=distance(p,z.xy); v.x=max(v.x,1.-smoothstep(z.z*.82,z.z,d)); if(i==0) v.y=smoothstep(z.z-60.,z.z,d)*step(d,z.z); } return v; }`

/** relief from a height function H(uv), in metres: walls, frames, paving and asphalt catch the light */
const BUMP = `vec3 relief(vec3 n,vec3 p,float h0,float hx,float hy){ vec3 sx=dFdx(p),sy=dFdy(p); vec3 a=cross(sy,n),b=cross(n,sx); float d=dot(sx,a); vec3 g=sign(d)*((hx-h0)*a+(hy-h0)*b); float m=length(g); g*=min(1.,.75*abs(d)/max(m,1e-9)); return normalize(abs(d)*n-g); }`
/** a room behind every pane: walls, floor, ceiling lamp and curtains found by following the view into the building */
const ROOM = `vec3 room(vec2 uv,vec3 T,vec3 B,vec3 N,vec3 V,float seed,float lit,out float cloth){ vec2 id=floor(uv); vec3 p=vec3(fract(uv),0.); vec3 d=vec3(dot(V,T)/dot(T,T),dot(V,B)/dot(B,B),max(.05,-dot(V,N))/4.2); float r1=h21(id+seed*31.),r2=h21(id*1.7+seed*77.+3.),r3=h21(id*2.3+seed*13.+9.);
      vec3 inv=1./(abs(d)+1e-4),e=mix(p,1.-p,step(0.,d)); vec3 t3=e*inv; t3.z=inv.z; float t=min(t3.x,min(t3.y,t3.z)); vec3 h=p+d*t; vec3 wall=mix(vec3(.86,.78,.62),mix(vec3(.62,.76,.72),vec3(.84,.66,.6),step(.5,r2)),step(.45,r1)*.6);
      vec3 c=wall; if(t==t3.y) c=d.y>0.?vec3(.9,.88,.82):vec3(.34,.24,.17); else if(t==t3.z){ vec2 q=h.xy; float pic=step(abs(q.x-.3-.35*r3),.11)*step(abs(q.y-.56),.1); c=mix(c,mix(vec3(.25,.35,.42),vec3(.6,.3,.2),r1),pic*step(.35,r2)); float cup=step(q.y,.2+.24*r3)*step(abs(q.x-.72+.4*r2),.2); c=mix(c,vec3(.3,.2,.13),cup); } else { c*=.82; }
      vec2 lp=vec2(h.x-.5,h.z-.45); float glow=1./(1.+3.2*dot(lp,lp)+2.2*(1.-h.y)*(1.-h.y)); c*=mix(vec3(.05,.065,.075)*(1.2-.9*h.z),mix(vec3(1.,.74,.42),vec3(.86,.94,1.),step(.8,r3))*glow*(.75+.8*r2),lit);
      float w=.1+.3*r2*step(.3,r3); float x=p.x; cloth=step(.4,r1)*(1.-smoothstep(w-.015,w,min(x,1.-x))); float fold=.72+.28*sin(x*110.+r1*9.); vec3 cc=mix(mix(vec3(.9,.86,.76),vec3(.72,.36,.26),step(.6,r3)),vec3(.35,.55,.52),step(.82,r2))*fold; return mix(c,cc*mix(vec3(.13),vec3(1.,.78,.5)*.62,lit),cloth*.92); }`
/** MeshStandardMaterial that samples a texture array, so a whole tile is a single draw call. */
function arrayMaterial(tex: THREE.DataArrayTexture, kind: 'facade' | 'ground', o: THREE.MeshStandardMaterialParameters = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: .92, metalness: 0, ...o })
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared, { uArr: { value: tex } })
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec2 aLay; attribute vec3 aTint; attribute vec2 aUv; varying vec2 vA; flat varying float vL; flat varying float vSeed; varying vec3 vT; varying vec3 vWP;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n vA=aUv; vL=aLay.x; vSeed=aLay.y; vT=aTint; vWP=(modelMatrix*vec4(position,1.)).xyz;`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      precision highp sampler2DArray; uniform sampler2DArray uArr; uniform float uNight,uWet; varying vec2 vA; flat varying float vL; flat varying float vSeed; varying vec3 vT; varying vec3 vWP; float gGlass=0.; float gLit=0.; float gH=0.; vec3 gRoom=vec3(0.); float gPud=0.; uniform vec3 uHor,uZen; ${POWER} ${BUMP}
      float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);} ${kind === 'facade' ? ROOM : ''}`)
      .replace('#include <map_fragment>', kind === 'facade' ? `
        vec4 tx=texture(uArr,vec3(vA,vL)); vec3 col=mix(tx.rgb,tx.rgb*vT,smoothstep(.6,.9,tx.a)); gGlass=1.-smoothstep(.1,.32,tx.a);
        vec2 bay=floor(vA); float hh=h21(bay+vSeed*917.); bool wall=vL==7.||vL==6.; gLit=step(wall?.7:.52,hh)*gGlass*(wall?.55:1.); float D=length(vViewPosition); float streak=vn(vec2((vWP.x+vWP.z)*1.9,vWP.y*.12))*vn(vWP.xz*.21+vWP.y*.3); col*=mix(1.05-.2*streak,1.,gGlass);
        gH=mix(-.11,smoothstep(.45,.75,tx.a)*.035,1.-gGlass)+dot(tx.rgb,vec3(.33))*.02;
        if(gGlass>.02){ vec3 p1=dFdx(vWP),p2=dFdy(vWP); vec2 u1=dFdx(vA),u2=dFdy(vA); float dt=u1.x*u2.y-u2.x*u1.y; vec3 V=normalize(vWP-cameraPosition),N=normalize(cross(p1,p2)); if(dot(N,V)>0.) N=-N; vec3 flatc=mix(vec3(.03,.045,.055),vec3(1.,.72,.4)*.55*(.6+.8*fract(hh*7.3)),gLit*uNight);
          float near=1.-smoothstep(45.,95.,D); vec3 rm=flatc; if(near>0.&&abs(dt)>1e-12){ float cl; vec3 T=(p1*u2.y-p2*u1.y)/dt,B=(p2*u1.x-p1*u2.x)/dt; rm=mix(flatc,room(vA,T,B,N,V,vSeed,gLit*uNight,cl),near); }
          float F=.07+.93*pow(1.-max(0.,-dot(N,V)),4.); vec3 R=reflect(V,N); float sk=smoothstep(.02,.16,R.y+.07*vn(vec2(atan(R.x,R.z)*9.,1.))); vec3 rf=mix(mix(uHor*.22,vec3(.2,.21,.18)*(1.-uNight*.9),.5),mix(uHor,uZen,smoothstep(0.,.7,R.y)),sk); gRoom=rm*(1.-F)+rf*F*mix(1.35,.6,uNight); col=mix(col,vec3(.02),gGlass); }
        diffuseColor.rgb*=col;` : `
        vec4 tx=texture(uArr,vec3(vA,vL)); vec4 t2=texture(uArr,vec3(vA*.23+.37,vL)); float n=vn(vWP.xz*.045)*.6+vn(vWP.xz*.21)*.4;
        vec3 col=mix(tx.rgb,t2.rgb,.32)*(.8+.4*n); if(vL==4.||vL==8.) col*=mix(vec3(1.12,1.02,.72),vec3(.86,1.,.86),n);
        gH=dot(tx.rgb,vec3(.33))*(vL==0.?.03:vL==4.||vL==8.?.07:.045); if(vL!=0.&&vL!=1.&&vL!=5.) gH+=vn(vWP.xz*1.7)*.05+vn(vWP.xz*6.)*.015; if(vL==6.||vL==9.) col*=.84+.3*vn(vWP.xz*.9)*vn(vWP.xz*4.3+3.)+.08*vn(vWP.xz*17.); if(vL==0.) col*=.86+.2*vn(vWP.xz*vec2(.5,.5)+7.);
        gPud=uWet*smoothstep(.52,.72,vn(vWP.xz*.16)*.65+vn(vWP.xz*.7)*.35); col*=1.-.42*uWet-.2*gPud; diffuseColor.rgb*=col*vT;`)
      .replace('#include <roughnessmap_fragment>', kind === 'facade' ? `float roughnessFactor=mix(roughness,.1,gGlass);` : `float roughnessFactor=mix(roughness,mix(.45,.04,gPud),uWet*(vL==0.||vL==5.||vL==1.?1.:.35));`)
      .replace('#include <emissivemap_fragment>', kind === 'ground' ? `/* street lighting: a soft warm wash on roads and pavements */ if(vL<1.5||vL==5.||vL==7.) totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.66,.36)*uNight*pw(vWP.xz).x*(.1+.32*smoothstep(.35,.8,vn(vWP.xz*.055)));` : `vec2 pq=pw(vWP.xz); totalEmissiveRadiance+=pq.y*vec3(1.,.55,.25)*.5*diffuseColor.rgb; totalEmissiveRadiance+=pq.x*uNight*gLit*vec3(1.,.7,.38)*.12; totalEmissiveRadiance+=gGlass*gRoom*mix(1.,1.75*pq.x,uNight*gLit);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n { float D2=length(vViewPosition); float k=1.-smoothstep(28.,85.,D2); if(k>0.){ float hx=gH+dFdx(gH),hy=gH+dFdy(gH); normal=normalize(mix(normal,relief(normal,-vViewPosition,gH,hx,hy),k*${kind === 'facade' ? '.8' : '(1.-gPud)*.75'})); } }`)
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>\n ${kind === 'ground' ? 'float gl=(vL==0.?.5:vL==1.||vL==5.||vL==7.?.42:vL==6.||vL==9.?.12:.0)*(.65+.5*vn(vWP.xz*.8)); gl_FragColor.a=1.-.5*clamp(max(gl,uWet*mix(.45,1.,gPud)),0.,1.);' : ''}`)
  }
  m.customProgramCacheKey = () => 'arr2-' + kind
  return m
}
/** Traffic wear, multiplied over the asphalt: wheel paths, oil, dusty gutters, cracks and square repairs. Texture only; the road's line and width come from the map. */
function wearMaterial() {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: THREE.DoubleSide, toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, uniforms: { uWet: shared.uWet },
    vertexShader: 'attribute vec3 aAt; varying vec3 v; varying float vD; varying vec2 vW; void main(){ v=aAt; vW=(modelMatrix*vec4(position,1.)).xz; vec4 m=modelViewMatrix*vec4(position,1.); vD=-m.z; gl_Position=projectionMatrix*m; }',
    fragmentShader: `varying vec3 v; varying float vD; varying vec2 vW; uniform float uWet; float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float x=v.x,s=v.y,W=v.z,two=step(2.6,W),e=W-abs(x); float lc=two>.5?abs(abs(x)-W*.5):abs(x); float wob=(n(vec2(s*.07,3.))-.5)*.5; vec3 m=vec3(1.); float tr=exp(-pow((lc+wob*.4-.78)/.27,2.)); m*=1.-.2*tr*(.6+.6*n(vec2(s*.12,floor(x))));
        m*=1.+.1*smoothstep(.5,.0,abs(lc-1.5)); m*=1.-.24*exp(-lc*lc*9.)*n(vec2(s*.35,x*1.5+9.))*n(vec2(s*1.7,x*4.));
        float g=smoothstep(1.1,.0,e+(n(vec2(s*.6,x*.7))-.5)*.9); m=mix(m,vec3(1.5,1.32,1.02),g*.42*(1.-.7*uWet));
        float f=1.-smoothstep(25.,60.,vD); float zone=smoothstep(.6,.8,n(vW*.11+31.)*.75+n(vW*.8)*.3); if(f*zone>.01){ vec2 q=vW*.8+vec2(n(vW*2.6),n(vW*2.6+7.))*.45+vec2(n(vW*11.),n(vW*11.+5.))*.09,i=floor(q); float a=9.,b=9.; for(int y=-1;y<=1;y++) for(int z=-1;z<=1;z++){ vec2 c=i+vec2(float(z),float(y)); vec2 o=c+.15+.7*vec2(h(c+.7),h(c+4.3))-q; float d=dot(o,o); if(d<a){ b=a; a=d; } else if(d<b) b=d; } float r=sqrt(b)-sqrt(a),w=.012+.0016*vD; m*=1.-.42*f*zone*(1.-smoothstep(w*.3,w,r))*min(1.,.014/w*1.3); }
        /* square repairs where someone dug and filled */ float c=floor(s/11.),sd=x>0.?1.:0.; vec2 k=vec2(c,sd+floor(vW.x/400.)); if(h(k)>.74){ vec2 z=vec2(.7+h(k+3.)*1.6,.4+h(k+5.)*.6),o=vec2(3.+h(k+7.)*5.,W*(.25+.5*h(k+9.))); vec2 d=abs(vec2(mod(s,11.)-o.x,abs(x)-o.y))-z; float b=max(d.x,d.y); float a=1.-smoothstep(-.02,.02+vD*.002,b); m*=mix(vec3(1.),vec3(.7,.7,.72)*(.92+.16*n(vW*9.)),a); m*=1.-.35*f*(1.-smoothstep(.02,.06,abs(b))); }
        m=mix(m,vec3(1.),smoothstep(120.,260.,vD)*.7); gl_FragColor=vec4(m*.5*2.,1.); }` })
}
export interface Materials { facade: THREE.MeshStandardMaterial; ground: THREE.MeshStandardMaterial; quads: THREE.MeshStandardMaterial; wear: THREE.ShaderMaterial; leaves: THREE.MeshStandardMaterial; far: THREE.MeshStandardMaterial; farGround: THREE.MeshStandardMaterial; wire: THREE.LineBasicMaterial; flat: THREE.MeshStandardMaterial }

export function swayMaterial() {
  const m = new THREE.MeshStandardMaterial({ map: foliageAtlas(), vertexColors: true, alphaTest: .42, side: THREE.DoubleSide, roughness: .85 })
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
      { vec3 o=instanceMatrix[3].xyz; float k=max(0.,position.y-1.5)*.012; float w=sin(uTime*1.3+o.x*.13+o.z*.17)+.4*sin(uTime*3.1+o.x+position.x*1.5); transformed.x+=w*k*position.y*.25; transformed.z+=w*k*position.y*.13; }
      #endif`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uSunC,uSunV;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n { vec3 v=normalize(vViewPosition); float b=pow(max(0.,dot(-v,uSunV)),3.)*.75+.16; totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.1,1.25,.45)*uSunC*b*.16*smoothstep(.0,.05,diffuseColor.g-diffuseColor.r); }`)
    // light passes through leaves: soften the back-lit side
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal=normalize(vNormal);')
  }
  return m
}
export function createMaterials(texSize: number, aniso: number): Materials {
  const far = new THREE.MeshStandardMaterial({ roughness: .85 })
  far.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vON; varying vec3 vOP;').replace('#include <begin_vertex>', `#include <begin_vertex>\n vWP=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz; vON=normal; vOP=vec3(length(instanceMatrix[0].xyz)*position.x,0.,length(instanceMatrix[2].xyz)*position.z)+instanceMatrix[3].xyz*.37;`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vON; varying vec3 vOP; uniform float uNight; float fh(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float gW=0.; ' + POWER)
      .replace('#include <color_fragment>', `#include <color_fragment>
        if(vON.y<.5){ float u=abs(vON.x)>.5?vOP.z:vOP.x; vec2 g=vec2(u/3.4,vWP.y/3.3); vec2 f=fract(g); float d=length(vViewPosition); float fade=1.-smoothstep(350.,1900.,d); float w=step(.2,f.x)*step(f.x,.8)*step(.3,f.y)*step(f.y,.78); gW=w*step(.5,fh(floor(g)+floor(vOP.xz*.01))); diffuseColor.rgb=mix(diffuseColor.rgb*.82,mix(diffuseColor.rgb,vec3(.2,.27,.31),w*.8),fade);} else diffuseColor.rgb*=vec3(.8,.76,.7);`)
      .replace('#include <emissivemap_fragment>', 'vec2 pq=pw(vWP.xz); totalEmissiveRadiance+=pq.y*vec3(1.,.55,.25)*.5*diffuseColor.rgb+pq.x*uNight*gW*vec3(1.,.66,.32)*(.5+.9*fh(floor(vOP.xz*.3)+floor(vWP.y/3.3)));')
  }
  return {
    facade: arrayMaterial(facadeArray(texSize, aniso), 'facade'), ground: arrayMaterial(groundArray(Math.min(512, texSize), aniso), 'ground'),
    wear: wearMaterial(),
    quads: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    leaves: swayMaterial(), far, farGround: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }), wire: new THREE.LineBasicMaterial({ color: '#1c1b1a', transparent: true, opacity: .75 }),
    flat: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .75 }),
  }
}
