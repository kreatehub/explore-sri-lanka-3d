import * as THREE from 'three'
import type { Materials } from './materials'
import type { SinkData } from './buildings'
export function arrayGeometry(d: { pos: Float32Array; nor: Float32Array; uv: Float32Array; tint: Float32Array; lay: Float32Array; idx: Uint32Array }) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(d.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(d.nor, 3)); g.setAttribute('aUv', new THREE.BufferAttribute(d.uv, 2)); g.setAttribute('aTint', new THREE.BufferAttribute(d.tint, 3)); g.setAttribute('aLay', new THREE.BufferAttribute(d.lay, 2)); g.setIndex(new THREE.BufferAttribute(d.idx, 1)); return g
}
export const facadeMesh = (d: SinkData, m: Materials) => new THREE.Mesh(arrayGeometry(d), m.facade)
