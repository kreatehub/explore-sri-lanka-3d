import * as THREE from 'three'
import { F, F_COUNT, GROUND } from './layers'

/** All surface textures are painted at start-up, so no third-party image licences are involved.
 *  Alpha is a material mask: 255 = tintable wall, 128 = keeps its own colour, 0 = glass. */
type Ctx = CanvasRenderingContext2D
interface P { c: Ctx; m: Ctx; s: number; r: () => number }
const mk = (s: number) => { const c = document.createElement('canvas'); c.width = c.height = s; return c.getContext('2d', { willReadFrequently: true })! }
const rng = (seed: number) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 }
const grey = (v: number) => `rgb(${v},${v},${v})`

function grain(p: P, n: number, a: number, size = 2) { for (let i = 0; i < n; i++) { p.c.fillStyle = p.r() < .5 ? `rgba(0,0,0,${a * p.r()})` : `rgba(255,255,255,${a * p.r()})`; const q = 1 + p.r() * size; p.c.fillRect(p.r() * p.s, p.r() * p.s, q, q) } }
function blot(p: P, n: number, col: string, a: number, rad: number) {
  for (let i = 0; i < n; i++) {
    const x = p.r() * p.s, y = p.r() * p.s, r = rad * (.4 + p.r()) * p.s
    for (const ox of [-p.s, 0, p.s]) for (const oy of [-p.s, 0, p.s]) { if (x + ox + r < 0 || x + ox - r > p.s || y + oy + r < 0 || y + oy - r > p.s) continue; const g = p.c.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); g.addColorStop(0, col.replace('A', String(a))); g.addColorStop(1, col.replace('A', '0')); p.c.fillStyle = g; p.c.fillRect(x + ox - r, y + oy - r, 2 * r, 2 * r) }
  }
}
/** rect in 0..1 units, y measured from the floor up */
const R = (p: P, x: number, y: number, w: number, h: number, col: string, mask = 128) => { const s = p.s; for (const [c, f] of [[p.c, col], [p.m, grey(mask)]] as [Ctx, string][]) { c.fillStyle = f; c.fillRect(x * s, (1 - y - h) * s, w * s, h * s) } }
function wall(p: P, stain = .5) {
  R(p, 0, 0, 1, 1, '#f4f4f4', 255); blot(p, 7, 'rgba(90,80,64,A)', .1 * stain, .3); grain(p, 1800, .05)
  const g = p.c.createLinearGradient(0, 0, 0, p.s); g.addColorStop(0, `rgba(60,58,50,${.2 * stain})`); g.addColorStop(.16, 'rgba(60,58,50,0)'); g.addColorStop(.86, 'rgba(70,56,40,0)'); g.addColorStop(1, `rgba(70,56,40,${.22 * stain})`); p.c.fillStyle = g; p.c.fillRect(0, 0, p.s, p.s)
}
function glass(p: P, x: number, y: number, w: number, h: number, top = '#5d7480', bot = '#263740') { const s = p.s, g = p.c.createLinearGradient(0, (1 - y - h) * s, 0, (1 - y) * s); g.addColorStop(0, top); g.addColorStop(1, bot); R(p, x, y, w, h, '#000', 0); p.c.fillStyle = g; p.c.fillRect(x * s, (1 - y - h) * s, w * s, h * s) }
function win(p: P, x: number, y: number, w: number, h: number, frame = '#5a3d28', n = 2, grille = true, shade = true) {
  R(p, x - .025, y - .035, w + .05, h + .06, '#d9d4c6'); R(p, x, y, w, h, frame); const g = .016
  for (let i = 0; i < n; i++) glass(p, x + g + i * (w / n), y + g, w / n - g * 1.6, h - 2 * g)
  if (grille) for (let k = 1; k < 7; k++) R(p, x + g, y + h * k / 7, w - 2 * g, .005, '#2c2c2a')
  if (shade) { R(p, x - .05, y + h + .035, w + .1, .035, '#e9e5da'); R(p, x - .05, y + h - .02, w + .1, .055, 'rgba(20,18,14,.42)') }
}
const paint: Record<number, (p: P) => void> = {
  [F.houseWin]: p => { wall(p); win(p, .24, .3, .5, .42, '#6a452b', 3) },
  [F.houseDoor]: p => { wall(p); R(p, .27, 0, .36, .73, '#cfc7b4'); R(p, .3, 0, .3, .7, '#6b4024'); for (const x of [.33, .47]) for (const y of [.08, .38]) R(p, x, y, .1, .24, '#7d4d2d'); R(p, .56, .33, .02, .04, '#d9b45a'); R(p, .22, .76, .46, .04, '#e9e5da'); R(p, .22, .7, .46, .06, 'rgba(20,18,14,.35)'); R(p, .24, 0, .42, .02, '#8a4a38') },
  [F.plain]: p => { wall(p, .8) },
  [F.shopUp]: p => { wall(p, .9); win(p, .1, .3, .8, .42, '#ece8dd', 4, false) },
  [F.shopUpB]: p => { wall(p, 1); win(p, .12, .3, .36, .44, '#6c7d86', 2, true); win(p, .62, .42, .26, .3, '#6c7d86', 1, true); R(p, .6, .12, .28, .18, '#dcdcd6'); R(p, .62, .135, .17, .15, '#8d918f'); for (let k = 0; k < 6; k++) R(p, .62, .14 + k * .024, .17, .008, '#5f6361'); R(p, .7, 0, .012, .12, '#d0d0c8') },
  [F.shutter]: p => { wall(p, 1.1); const c = ['#4c7f9a', '#3f8a6f', '#9aa1a3', '#b8563c'][Math.floor(p.r() * 4)]; R(p, .05, 0, .9, .8, '#4a4a48'); R(p, .07, 0, .86, .78, c); for (let k = 0; k < 26; k++) { R(p, .07, k * .03, .86, .008, 'rgba(0,0,0,.32)'); R(p, .07, k * .03 + .012, .86, .006, 'rgba(255,255,255,.2)') } R(p, .46, .04, .08, .02, '#22221f') },
  [F.shopGlass]: p => { wall(p, .9); R(p, .04, 0, .92, .82, '#2c2a27'); glass(p, .06, .1, .4, .7, '#7f9298', '#33413f'); glass(p, .54, .02, .4, .78, '#74878d', '#2b3836'); R(p, .47, 0, .06, .82, '#8d8a82') },
  [F.balcony]: p => { wall(p, .7); R(p, .06, .02, .88, .8, '#b9b2a4'); R(p, .06, .02, .88, .8, 'rgba(30,28,26,.35)'); glass(p, .16, .04, .32, .68); glass(p, .5, .04, .32, .68); R(p, .48, .04, .02, .7, '#e8e4da'); for (let k = 0; k < 15; k++) R(p, .06 + k * .062, .02, .012, .32, '#e6e2d8'); R(p, .04, .33, .92, .03, '#f2efe6') },
  [F.balconyB]: p => { wall(p, .8); win(p, .08, .3, .3, .42, '#d9d5ca', 2, false); R(p, .48, .02, .48, .8, 'rgba(40,36,32,.55)'); glass(p, .55, .04, .34, .66); R(p, .46, .02, .52, .3, '#f0ede4', 255); R(p, .46, .31, .52, .025, '#8d8a82') },
  [F.ribbon]: p => { wall(p, .5); glass(p, 0, .32, 1, .46, '#7d97a3', '#33505e'); for (const x of [0, .25, .5, .75]) R(p, x, .32, .014, .46, '#d5d8d8'); R(p, 0, .78, 1, .02, '#9ba1a2'); R(p, 0, .3, 1, .02, '#9ba1a2') },
  [F.curtain]: p => { R(p, 0, 0, 1, 1, '#97a7ae'); glass(p, .012, .27, .48, .71, '#9dbcc8', '#4a7083'); glass(p, .508, .27, .48, .71, '#93b3c0', '#446a7c'); glass(p, .012, .02, .48, .23, '#5d8091', '#486877'); glass(p, .508, .02, .48, .23, '#5d8091', '#486877') },
  [F.colonialUp]: p => { wall(p, .7); for (const x of [.27]) { const w = .46, y = .16, h = .5, s = p.s; R(p, x - .05, y - .05, w + .1, .05, '#fbf8ee'); for (const [c, f, g] of [[p.c, '#fbf8ee', .05], [p.m, grey(128), .05], [p.c, '#4a5a4c', 0], [p.m, grey(128), 0]] as [Ctx, string, number][]) { c.fillStyle = f; c.beginPath(); c.arc((x + w / 2) * s, (1 - y - h) * s, (w / 2 + g) * s, Math.PI, 0); c.lineTo((x + w + g) * s, (1 - y) * s); c.lineTo((x - g) * s, (1 - y) * s); c.fill() } for (let k = 0; k < 17; k++) R(p, x + .02, y + .02 + k * .029, w - .04, .008, 'rgba(10,16,10,.55)'); R(p, x + w / 2 - .008, y, .016, h + .2, '#2f3d31') } R(p, 0, .93, 1, .07, '#fbf8ee', 255); R(p, 0, .915, 1, .015, 'rgba(60,50,40,.35)') },
  [F.arcade]: p => { wall(p, .7); const s = p.s; for (const [c, f, g] of [[p.c, '#fbf8ee', .05], [p.m, grey(128), .05], [p.c, '#3a332b', 0], [p.m, grey(128), 0]] as [Ctx, string, number][]) { c.fillStyle = f; c.beginPath(); c.arc(.5 * s, .44 * s, (.33 + g) * s, Math.PI, 0); c.lineTo((.83 + g) * s, s); c.lineTo((.17 - g) * s, s); c.fill() } R(p, .28, 0, .44, .5, '#5b4632'); glass(p, .32, .06, .17, .4, '#8c7d62', '#3e362b'); glass(p, .51, .06, .17, .4, '#8c7d62', '#3e362b'); R(p, 0, .93, 1, .07, '#fbf8ee', 255) },
  [F.corrugated]: p => { R(p, 0, 0, 1, 1, '#efefef', 255); for (let k = 0; k < 24; k++) { R(p, k / 24, 0, .014, 1, 'rgba(0,0,0,.26)', 255); R(p, k / 24 + .02, 0, .01, 1, 'rgba(255,255,255,.4)', 255) } blot(p, 5, 'rgba(120,60,30,A)', .16, .22) },
  [F.publicWin]: p => { wall(p, .7); win(p, .12, .28, .76, .46, '#8a9aa0', 4, false); R(p, 0, 0, .05, 1, '#e4dfd2', 255) },
  [F.lobby]: p => { R(p, 0, 0, 1, 1, '#b9b6ae'); glass(p, .04, .02, .44, .8, '#6d8088', '#2c3a40'); glass(p, .52, .02, .44, .8, '#6d8088', '#2c3a40'); R(p, 0, .84, 1, .16, '#d8d5cc', 255) },
  [F.tiles]: p => { R(p, 0, 0, 1, 1, '#e9e9e9', 255); const n = 12; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = .82 + p.r() * .2, g = p.c.createLinearGradient(x / n * p.s, 0, (x + 1) / n * p.s, 0); g.addColorStop(0, `rgba(0,0,0,${.5 * v})`); g.addColorStop(.45, `rgba(255,255,255,${.25 * v})`); g.addColorStop(1, `rgba(0,0,0,${.34 * v})`); p.c.fillStyle = g; p.c.fillRect(x / n * p.s, y / n * p.s, p.s / n, p.s / n); p.c.fillStyle = 'rgba(0,0,0,.36)'; p.c.fillRect(x / n * p.s, (y + .87) / n * p.s, p.s / n, p.s / n * .13) } blot(p, 8, 'rgba(40,44,30,A)', .28, .2) },
  [F.sheet]: p => { R(p, 0, 0, 1, 1, '#eeeeee', 255); for (let k = 0; k < 18; k++) { const g = p.c.createLinearGradient(k / 18 * p.s, 0, (k + 1) / 18 * p.s, 0); g.addColorStop(0, 'rgba(0,0,0,.3)'); g.addColorStop(.5, 'rgba(255,255,255,.3)'); g.addColorStop(1, 'rgba(0,0,0,.3)'); p.c.fillStyle = g; p.c.fillRect(k / 18 * p.s, 0, p.s / 18 + 1, p.s) } blot(p, 7, 'rgba(120,64,34,A)', .3, .18); R(p, 0, .49, 1, .012, 'rgba(0,0,0,.3)', 255) },
  [F.slab]: p => { R(p, 0, 0, 1, 1, '#ececec', 255); blot(p, 14, 'rgba(50,50,42,A)', .24, .22); blot(p, 6, 'rgba(255,255,255,A)', .2, .2); grain(p, 3000, .1) },
  [F.trim]: p => { R(p, 0, 0, 1, 1, '#f6f6f6', 255); blot(p, 4, 'rgba(70,66,56,A)', .1, .3); grain(p, 900, .04) },
}
const ground: Record<string, (p: P) => void> = {
  road: p => { R(p, 0, 0, 1, 1, '#55544f'); blot(p, 14, 'rgba(24,24,22,A)', .22, .24); blot(p, 10, 'rgba(150,144,128,A)', .16, .22); grain(p, 9000, .16, 2); p.c.strokeStyle = 'rgba(20,20,18,.3)'; for (let k = 0; k < 4; k++) { p.c.beginPath(); let x = p.r() * p.s, y = p.r() * p.s; p.c.moveTo(x, y); for (let q = 0; q < 9; q++) p.c.lineTo(x += (p.r() - .5) * 60, y += (p.r() - .5) * 60); p.c.stroke() } },
  walk: p => { R(p, 0, 0, 1, 1, '#a39a8b'); const n = 6; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = p.r(); R(p, x / n + .004, y / n + .004, 1 / n - .009, 1 / n - .009, v < .24 ? '#a9785f' : v < .6 ? '#b7ae9d' : '#c1b8a6') } grain(p, 4500, .1); blot(p, 8, 'rgba(60,52,40,A)', .16, .22) },
  rail: p => { R(p, 0, 0, 1, 1, '#6e665b'); for (let k = 0; k < 2600; k++) { const v = 70 + p.r() * 110; p.c.fillStyle = `rgb(${v},${v * .93},${v * .84})`; p.c.beginPath(); p.c.ellipse(p.r() * p.s, p.r() * p.s, 2 + p.r() * 6, 2 + p.r() * 4, p.r() * 3, 0, 7); p.c.fill() } },
  sand: p => { R(p, 0, 0, 1, 1, '#e3c990'); blot(p, 16, 'rgba(178,140,84,A)', .2, .2); blot(p, 12, 'rgba(255,240,205,A)', .3, .16); grain(p, 9000, .1) },
  grass: p => { R(p, 0, 0, 1, 1, '#6d8f3c'); blot(p, 18, 'rgba(58,96,36,A)', .4, .2); blot(p, 10, 'rgba(176,170,84,A)', .3, .18); for (let k = 0; k < 9000; k++) { const v = p.r(); p.c.strokeStyle = v < .5 ? `rgba(48,84,28,${.2 + v * .4})` : `rgba(168,190,90,${(v - .4) * .5})`; const x = p.r() * p.s, y = p.r() * p.s; p.c.beginPath(); p.c.moveTo(x, y); p.c.lineTo(x + (p.r() - .5) * 5, y - 3 - p.r() * 6); p.c.stroke() } },
  paved: p => { R(p, 0, 0, 1, 1, '#aaa598'); const n = 4; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) R(p, x / n + .003, y / n + .003, 1 / n - .006, 1 / n - .006, ['#b7b2a4', '#bfb9aa', '#b0ab9d'][Math.floor(p.r() * 3)]); grain(p, 5000, .09); blot(p, 9, 'rgba(66,60,48,A)', .15, .25) },
  urban: p => { R(p, 0, 0, 1, 1, '#a2937b'); blot(p, 18, 'rgba(126,104,76,A)', .34, .24); blot(p, 12, 'rgba(196,186,166,A)', .38, .2); blot(p, 9, 'rgba(98,118,60,A)', .34, .13); grain(p, 9000, .13, 3) },
  path: p => { R(p, 0, 0, 1, 1, '#b5a68e'); for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) R(p, (x + (y % 2) / 2) / 4 % 1 + .003, y / 8 + .004, .244, .117, ['#bfae93', '#b39d82', '#c6b89f'][Math.floor(p.r() * 3)]); grain(p, 4000, .1) },
  pitch: p => { R(p, 0, 0, 1, 1, '#799a44'); R(p, 0, 0, .5, 1, 'rgba(255,255,200,.07)'); blot(p, 10, 'rgba(172,154,96,A)', .22, .2); grain(p, 8000, .12) },
  bare: p => { R(p, 0, 0, 1, 1, '#b2926a'); blot(p, 14, 'rgba(136,98,62,A)', .35, .22); grain(p, 9000, .14, 3) },
  pool: p => { R(p, 0, 0, 1, 1, '#49b6c6'); for (let k = 0; k < 70; k++) { p.c.strokeStyle = 'rgba(220,250,255,.25)'; p.c.beginPath(); p.c.ellipse(p.r() * p.s, p.r() * p.s, 14 + p.r() * 24, 7 + p.r() * 12, p.r() * 3, 0, 7); p.c.stroke() } },
}
function toArray(size: number, painters: ((p: P) => void)[], aniso: number) {
  const data = new Uint8Array(size * size * 4 * painters.length)
  painters.forEach((f, l) => {
    const p: P = { c: mk(size), m: mk(size), s: size, r: rng(l * 7919 + 13) }; f(p)
    const a = p.c.getImageData(0, 0, size, size).data, m = p.m.getImageData(0, 0, size, size).data
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const s = ((size - 1 - y) * size + x) * 4, d = (l * size * size + y * size + x) * 4; data[d] = a[s]; data[d + 1] = a[s + 1]; data[d + 2] = a[s + 2]; data[d + 3] = m[s] }
  })
  const t = new THREE.DataArrayTexture(data, size, size, painters.length)
  Object.assign(t, { format: THREE.RGBAFormat, colorSpace: THREE.SRGBColorSpace, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, anisotropy: aniso, needsUpdate: true })
  return t
}
export const facadeArray = (size: number, aniso: number) => toArray(size, Array.from({ length: F_COUNT }, (_, i) => paint[i]), aniso)
export const groundArray = (size: number, aniso: number) => toArray(size, GROUND.map(g => ground[g]), aniso)

/** foliage atlas, 2x2: leaf cluster | palm frond / banana leaf | bark */
export function foliageAtlas() {
  const s = 1024, h = s / 2, x = mk(s), r = rng(5); x.clearRect(0, 0, s, s)
  const leaf = (cx: number, cy: number, l: number, w: number, a: number, col: string) => { x.save(); x.translate(cx, cy); x.rotate(a); x.fillStyle = col; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(l / 2, -w, l, 0); x.quadraticCurveTo(l / 2, w, 0, 0); x.fill(); x.restore() }
  for (let k = 0; k < 520; k++) { const a = r() * 6.28, d = Math.sqrt(r()) * h * .4, g = 120 + r() * 100; leaf(h / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d, 26 + r() * 22, 7 + r() * 5, a + (r() - .5) * 2, `rgb(${g * .78},${g},${g * .5})`) }
  // palm frond: midrib along x, leaflets hanging both sides
  x.strokeStyle = '#a8a860'; x.lineWidth = 7; x.beginPath(); x.moveTo(h, h / 2); x.lineTo(s - 12, h / 2); x.stroke()
  for (let k = 0; k < 62; k++) { const t = k / 62, L = h * .47 * Math.sin(Math.PI * Math.min(1, .16 + t * .86)) ** .7; for (const q of [-1, 1]) { const g = 130 + r() * 80; leaf(h + 8 + t * (h - 24), h / 2, L, 5.2, q * (1.12 - t * .55) + (r() - .5) * .1, `rgb(${g * .76},${g},${g * .42})`) } }
  // banana leaf
  const g2 = x.createLinearGradient(0, h, 0, s); g2.addColorStop(0, '#7fae4a'); g2.addColorStop(.5, '#b6d27c'); g2.addColorStop(1, '#7fae4a'); x.fillStyle = g2; x.beginPath(); x.ellipse(h / 2, h * 1.5, h * .47, h * .2, 0, 0, 7); x.fill(); x.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 16; k++) { x.lineWidth = 2 + r() * 4; const px = 40 + r() * (h - 90), q = r() < .5 ? -1 : 1; x.beginPath(); x.moveTo(px, h * 1.5 + q * h * .05); x.lineTo(px + 14, h * 1.5 + q * h * .24); x.stroke() } x.globalCompositeOperation = 'source-over'
  x.fillStyle = '#b3a288'; x.fillRect(h, h, h, h); for (let k = 0; k < 900; k++) { x.fillStyle = `rgba(${r() < .5 ? '50,40,28' : '226,214,190'},${r() * .3})`; x.fillRect(h + r() * h, h + r() * h, 2 + r() * 40, 1 + r() * 4) }
  // bleed colour under transparent texels so mip edges do not go black
  const im = x.getImageData(0, 0, s, s), d = im.data; for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 8) { d[i] = 120; d[i + 1] = 150; d[i + 2] = 70 } 
  const t = new THREE.DataTexture(new Uint8Array(d), s, s, THREE.RGBAFormat); Object.assign(t, { colorSpace: THREE.SRGBColorSpace, flipY: false, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, anisotropy: 4, needsUpdate: true }); return t
}
