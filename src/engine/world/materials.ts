import * as THREE from 'three'
import { facadeArray, foliageAtlas, groundArray } from './textures'

export interface Shared { uTime: { value: number }; uNight: { value: number }; uWet: { value: number }; /** 1 during a power cut */ uBlack: { value: number }; /** x, z, radius of places with power */ uZones: { value: THREE.Vector4[] } }
export const shared: Shared = { uTime: { value: 0 }, uNight: { value: 0 }, uWet: { value: 0 }, uBlack: { value: 0 }, uZones: { value: Array.from({ length: 16 }, () => new THREE.Vector4()) } }
/** how much power reaches a point: everything, unless the city is blacked out */
const POWER = `uniform float uBlack; uniform vec4 uZones[16]; vec2 pw(vec2 p){ if(uBlack<.5) return vec2(1.,0.); vec2 v=vec2(0.); for(int i=0;i<16;i++){ vec4 z=uZones[i]; if(z.z<=.5) continue; float d=distance(p,z.xy); v.x=max(v.x,1.-smoothstep(z.z*.82,z.z,d)); if(i==0) v.y=smoothstep(z.z-60.,z.z,d)*step(d,z.z); } return v; }`

/** MeshStandardMaterial that samples a texture array, so a whole tile is a single draw call. */
function arrayMaterial(tex: THREE.DataArrayTexture, kind: 'facade' | 'ground', o: THREE.MeshStandardMaterialParameters = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: .92, metalness: 0, ...o })
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared, { uArr: { value: tex } })
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec2 aLay; attribute vec3 aTint; attribute vec2 aUv; varying vec2 vA; flat varying float vL; flat varying float vSeed; varying vec3 vT; varying vec3 vWP;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n vA=aUv; vL=aLay.x; vSeed=aLay.y; vT=aTint; vWP=(modelMatrix*vec4(position,1.)).xyz;`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      precision highp sampler2DArray; uniform sampler2DArray uArr; uniform float uNight,uWet; varying vec2 vA; flat varying float vL; flat varying float vSeed; varying vec3 vT; varying vec3 vWP; float gGlass=0.; float gLit=0.; ${POWER}
      float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`)
      .replace('#include <map_fragment>', kind === 'facade' ? `
        vec4 tx=texture(uArr,vec3(vA,vL)); vec3 col=mix(tx.rgb,tx.rgb*vT,smoothstep(.6,.9,tx.a)); gGlass=1.-smoothstep(.1,.32,tx.a);
        vec2 bay=floor(vA); float hh=h21(bay+vSeed*917.); gLit=step(.52,hh)*gGlass; col*=mix(1.,.72+.5*hh,gGlass); col*=.93+.14*vn(vWP.xz*.21+vWP.y*.3);
        diffuseColor.rgb*=col;` : `
        vec4 tx=texture(uArr,vec3(vA,vL)); vec4 t2=texture(uArr,vec3(vA*.23+.37,vL)); float n=vn(vWP.xz*.045)*.6+vn(vWP.xz*.21)*.4;
        vec3 col=mix(tx.rgb,t2.rgb,.32)*(.8+.4*n); if(vL==4.||vL==8.) col*=mix(vec3(1.12,1.02,.72),vec3(.86,1.,.86),n);
        col*=1.-.38*uWet; diffuseColor.rgb*=col*vT;`)
      .replace('#include <roughnessmap_fragment>', kind === 'facade' ? `float roughnessFactor=mix(roughness,.1,gGlass);` : `float roughnessFactor=mix(roughness,.28+.4*vn(vWP.xz*.35),uWet*(vL==0.||vL==5.||vL==1.?1.:.35));`)
      .replace('#include <emissivemap_fragment>', kind === 'facade' ? `vec2 pq=pw(vWP.xz); totalEmissiveRadiance+=pq.y*vec3(1.,.55,.25)*.5*diffuseColor.rgb; totalEmissiveRadiance+=pq.x*uNight*gLit*mix(vec3(1.,.66,.3),vec3(.8,.9,1.),step(.86,fract(vSeed*53.)))*.85;` : '')
  }
  m.customProgramCacheKey = () => 'arr-' + kind
  return m
}
export interface Materials { facade: THREE.MeshStandardMaterial; ground: THREE.MeshStandardMaterial; quads: THREE.MeshStandardMaterial; leaves: THREE.MeshStandardMaterial; far: THREE.MeshStandardMaterial; farGround: THREE.MeshStandardMaterial; wire: THREE.LineBasicMaterial; flat: THREE.MeshStandardMaterial }

export function swayMaterial() {
  const m = new THREE.MeshStandardMaterial({ map: foliageAtlas(), vertexColors: true, alphaTest: .42, side: THREE.DoubleSide, roughness: .85 })
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
      { vec3 o=instanceMatrix[3].xyz; float k=max(0.,position.y-1.5)*.012; float w=sin(uTime*1.3+o.x*.13+o.z*.17)+.4*sin(uTime*3.1+o.x+position.x*1.5); transformed.x+=w*k*position.y*.25; transformed.z+=w*k*position.y*.13; }
      #endif`)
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
      .replace('#include <emissivemap_fragment>', 'vec2 pq=pw(vWP.xz); totalEmissiveRadiance+=pq.y*vec3(1.,.55,.25)*.5*diffuseColor.rgb+pq.x*uNight*gW*vec3(1.,.68,.34)*.7;')
  }
  return {
    facade: arrayMaterial(facadeArray(texSize, aniso), 'facade'), ground: arrayMaterial(groundArray(Math.min(512, texSize), aniso), 'ground'),
    quads: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    leaves: swayMaterial(), far, farGround: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }), wire: new THREE.LineBasicMaterial({ color: '#1c1b1a', transparent: true, opacity: .75 }),
    flat: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .75 }),
  }
}
