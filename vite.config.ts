/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { cpSync, createReadStream, existsSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

/** Cesium loads its workers and lookup tables by URL at run time, so ship just those folders. */
function cesiumStatic(): Plugin {
  const src = resolve('node_modules/cesium/Build/Cesium'), skip = /Textures[\\/](NaturalEarthII|SkyBox|maki|moonSmall|LensFlare)|Images[\\/](?!ion-credit)|Widgets|ThirdParty[\\/](google|draco|basis|wasm)/
  return {
    name: 'cesium-static',
    configureServer(s) { s.middlewares.use('/cesium', (q, r, next) => { const f = join(src, decodeURIComponent((q.url ?? '').split('?')[0])); if (f.startsWith(src) && existsSync(f) && statSync(f).isFile()) { r.setHeader('Content-Type', f.endsWith('.js') ? 'text/javascript' : f.endsWith('.json') ? 'application/json' : 'application/octet-stream'); createReadStream(f).pipe(r) } else next() }) },
    writeBundle(o) { for (const d of ['Workers', 'Assets', 'ThirdParty']) cpSync(join(src, d), join(o.dir!, 'cesium', d), { recursive: true, filter: f => !skip.test(f) }) },
  }
}
export default defineConfig({
  base: './', plugins: [react(), tailwind(), cesiumStatic()],
  worker: { format: 'es' }, build: { target: 'es2022', chunkSizeWarningLimit: 6000 },
  test: { include: ['tests/**/*.test.ts'], environment: 'node' },
})
