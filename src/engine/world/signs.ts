import * as THREE from 'three'
import type { TileMeta } from './format'
/** Shop boards carrying real place names from open data, packed into one canvas per tile. */
const COL: [RegExp, string, string][] = [[/bank|atm|financ|insur/, '#0f4c81', '#fff'], [/restaurant|cafe|food|bakery|coffee|bar|tea/, '#b3271e', '#fff2d0'], [/pharm|health|hospital|clinic|dent|medic/, '#0b7a4b', '#fff'], [/hotel|resort|accom|hostel/, '#2b2a28', '#ecc779'], [/school|college|educ|univers|train/, '#17467e', '#ffe28a'], [/jewel|cloth|fashion|textile|shoe/, '#7a1f4d', '#ffe9c9'], [/super|grocer|market|conven/, '#e08a12', '#201a10'], [/temple|church|mosque|relig/, '#f3ecd8', '#6c2a1a']]
const ALT = [['#f4c51c', '#1c1a17'], ['#1a6a8c', '#fff'], ['#c8361f', '#fff'], ['#f6f2e6', '#1a3f78'], ['#1e7a4c', '#fff6d6'], ['#33302c', '#ffd35a'], ['#e9e4d6', '#a3261b']]
export function signMesh(signs: TileMeta['signs'], hi: boolean) {
  const list = signs.slice(0, 64); if (!list.length) return null
  const rows = Math.ceil(list.length / 2), W = hi ? 1024 : 512, h = W / 16, H = Math.max(h, rows * h), c = document.createElement('canvas'); c.width = W; c.height = H
  const x = c.getContext('2d')!, pos: number[] = [], uv: number[] = [], nor: number[] = [], idx: number[] = []
  list.forEach((s, i) => {
    const [px, py, pz, nx, nz, w, text, cat, bh] = s, cw = W / 2, cx = (i % 2) * cw, cy = Math.floor(i / 2) * h, m = COL.find(q => q[0].test(cat)), a = ALT[(text.length * 7 + text.charCodeAt(0)) % ALT.length], [bg, fg] = m ? [m[1], m[2]] : a
    x.fillStyle = bg; x.fillRect(cx, cy, cw, h); x.strokeStyle = fg; x.globalAlpha = .5; x.lineWidth = 2; x.strokeRect(cx + 4, cy + 4, cw - 8, h - 8); x.globalAlpha = 1
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; let f = h * .56; x.font = `600 ${f}px "Gemunu Libre", sans-serif`; const tw = x.measureText(text).width; if (tw > cw - 26) { f *= (cw - 26) / tw; x.font = `600 ${f}px "Gemunu Libre", sans-serif` } x.fillText(text, cx + cw / 2, cy + h / 2 + 2)
    const sh = Math.min(.95, w / 5), y0 = py + Math.min(2.72, Math.max(2.1, bh - sh - .2)), tx = nz, tz = -nx, o = .72, b = pos.length / 3
    for (const [u, v] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { pos.push(px + nx * o + tx * u * w / 2, y0 + v * sh, pz + nz * o + tz * u * w / 2); nor.push(nx, 0, nz); uv.push((cx + (u + 1) / 2 * cw) / W, 1 - (cy + (1 - v) * h) / H) }
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3, b, b + 2, b + 1, b, b + 3, b + 2)
  })
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4
  const mat = new THREE.MeshStandardMaterial({ map: t, roughness: .5, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: 0 }); return new THREE.Mesh(g, mat)
}
