import { Kit } from './kit'
export type PropKind = 'stop' | 'signal'
import * as THREE from 'three'
export function propGeometry(kind: PropKind) {
  const k = new Kit()
  switch (kind) {
    case 'stop': k.box(3.6, .12, 1.5, '#b8b2a4', 0, 0, 0).box(3.9, .1, 1.9, '#1f5f8f', 0, 2.5, 0).box(3.9, .28, .06, '#e8c33a', 0, 2.42, .95).box(3.3, 1.3, .05, '#d9e2e2', 0, .85, -.65).box(2.8, .08, .4, '#8a5a36', 0, .55, -.38); for (const x of [-1.6, 1.6]) for (const z of [-.65, .6]) k.box(.09, 2.45, .09, '#55585a', x, .1, z); return k.box(.06, 2.7, .06, '#55585a', 2.3, 0, .6).box(.5, .5, .05, '#1f5f8f', 2.3, 2.5, .6).box(.3, .22, .06, '#f5f3ea', 2.3, 2.64, .61).geo()
    case 'signal': return k.cyl(.08, .06, 4.2, '#d8b62c', 0, 0, 0, 8).box(.3, .95, .3, '#1b1b1b', 0, 3.4, 0).add(new THREE.SphereGeometry(.09, 8, 6), '#e23a2e', [-.13, 4.15, 0]).add(new THREE.SphereGeometry(.09, 8, 6), '#6a5315', [-.13, 3.87, 0]).add(new THREE.SphereGeometry(.09, 8, 6), '#174d28', [-.13, 3.6, 0]).geo()
  }
}
