// Loads FBX in Node with three's own loader; images are handled separately, so the DOM parts are stubbed.
import { readFileSync } from 'node:fs'
const img = () => ({ addEventListener() {}, removeEventListener() {}, set src(_) {} }); globalThis.document ??= { createElementNS: img, createElement: img }; globalThis.window ??= globalThis; globalThis.self ??= globalThis
const { FBXLoader } = await import('three/addons/loaders/FBXLoader.js')
export const loadFbx = p => { const b = readFileSync(p); return new FBXLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), '') }
