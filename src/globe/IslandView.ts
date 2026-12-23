import type { City } from '../data/cities'
/** CesiumJS view of the whole island: Sentinel-2 imagery over real elevation. Needs no API key.
 *  With VITE_CESIUM_ION_TOKEN set it upgrades to Cesium World Terrain and adds Cesium OSM Buildings (3D Tiles). */
type C = typeof import('cesium')
interface Grid { b: [number, number, number, number]; w: number; h: number; o: number }
export class IslandView {
  private w!: InstanceType<C['CesiumWidget']>; private grids: Grid[] = []; private H!: Uint16Array; private dead = false; private spin?: () => void
  private constructor(private C: C, private base: string) {}
  static async create(host: HTMLElement, cities: City[], base: string) {
    const root = new URL(base, document.baseURI).href; (window as unknown as { CESIUM_BASE_URL: string }).CESIUM_BASE_URL = root + 'cesium/'
    const C = await import('cesium'), v = new IslandView(C, root); await v.init(host, cities); return v
  }
  private height(lon: number, lat: number) { // finest grid that contains the point, bilinear
    for (let k = this.grids.length - 1; k >= 0; k--) { const g = this.grids[k], [w, s, e, n] = g.b; if (lon < w || lon > e || lat < s || lat > n) continue; const x = (lon - w) / (e - w) * (g.w - 1), y = (n - lat) / (n - s) * (g.h - 1), i = Math.min(g.w - 2, Math.floor(x)), j = Math.min(g.h - 2, Math.floor(y)), a = x - i, b = y - j, q = (p: number, r: number) => this.H[g.o + (j + r) * g.w + i + p]; return (q(0, 0) * (1 - a) + q(1, 0) * a) * (1 - b) + (q(0, 1) * (1 - a) + q(1, 1) * a) * b }
    return 0
  }
  private async init(host: HTMLElement, cities: City[]) {
    const { C, base } = this, meta = await (await fetch(base + 'island/heights.json')).json(); let buf = await (await fetch(base + 'island/heights.bin')).arrayBuffer(); if (new Uint8Array(buf, 0, 1)[0] === 0x1f) buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
    this.H = new Uint16Array(buf); let o = 0; for (const g of Object.values(meta) as Grid[]) { this.grids.push({ ...g, o }); o += g.w * g.h }
    const token = import.meta.env.VITE_CESIUM_ION_TOKEN as string | undefined, N = 33, tiling = new C.GeographicTilingScheme()
    if (token) C.Ion.defaultAccessToken = token
    const terrain = token ? await C.createWorldTerrainAsync() : new C.CustomHeightmapTerrainProvider({ width: N, height: N, tilingScheme: tiling, callback: (x, y, l) => { const r = tiling.tileXYToRectangle(x, y, l), a = new Float32Array(N * N), d = 180 / Math.PI; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) a[j * N + i] = this.height((r.west + (r.east - r.west) * i / (N - 1)) * d, (r.north - (r.north - r.south) * j / (N - 1)) * d); return a } })
    const layer = async (id: string) => { const img = new Image(); img.src = `${base}island/${id}.webp`; await img.decode(); const b = meta[id].b; return new C.ImageryLayer(new C.SingleTileImageryProvider({ url: img.src, rectangle: C.Rectangle.fromDegrees(...(b as [number, number, number, number])), tileWidth: img.width, tileHeight: img.height })) }
    const main = await layer('island'); if (this.dead || !host.isConnected) throw new Error('closed')
    const w = this.w = new C.CesiumWidget(host, { baseLayer: main, terrainProvider: terrain, skyBox: false, skyAtmosphere: new C.SkyAtmosphere(), contextOptions: { webgl: { alpha: false, antialias: true } }, msaaSamples: 4, useBrowserRecommendedResolution: true, creditContainer: document.createElement('div'), scene3DOnly: true, showRenderLoopErrors: false })
    const s = w.scene, g = s.globe; g.baseColor = C.Color.fromBytes(9, 62, 82); g.enableLighting = false; g.showGroundAtmosphere = true; s.backgroundColor = C.Color.fromCssColorString('#04232b'); s.fog.enabled = true; s.verticalExaggeration = 3.2; if (s.sun) s.sun.show = false; if (s.moon) s.moon.show = false
    const cc = s.screenSpaceCameraController; cc.minimumZoomDistance = 2500; cc.maximumZoomDistance = 1.4e6
    this.home(0); void Promise.all(cities.map(async c => { const l = await layer(c.id).catch(() => null); if (l && !this.dead) { s.imageryLayers.add(l) } }))
    if (token) void C.createOsmBuildingsAsync().then(t => { if (!this.dead) s.primitives.add(t) }).catch(e => console.warn('OSM Buildings', e))
  }
  private exaggerate(to: number, ms: number) { const s = this.w.scene, a = s.verticalExaggeration, t0 = performance.now(), f = () => { if (this.dead) return; const t = Math.min(1, (performance.now() - t0) / Math.max(1, ms)); s.verticalExaggeration = a + (to - a) * t * t * (3 - 2 * t); if (t < 1) requestAnimationFrame(f) }; f() }
  /** whole island, framed to sit clear of the title */
  home(sec = 2.4) { if (!this.w) return; this.stop(); const C = this.C, wide = this.w.container.clientWidth / this.w.container.clientHeight, d = wide > 1.15 ? { lon: 79.4, lat: 3.15, h: 650e3, p: -60 } : { lon: 80.72, lat: 3.3, h: 800e3, p: -66 }; this.w.camera.flyTo({ destination: C.Cartesian3.fromDegrees(d.lon, d.lat, d.h), orientation: { heading: 0, pitch: C.Math.toRadians(d.p), roll: 0 }, duration: sec }); if (sec) this.exaggerate(3.2, sec * 1000) }
  private stop() { this.spin?.(); this.spin = undefined; this.w.camera.cancelFlight(); this.w.camera.lookAtTransform(this.C.Matrix4.IDENTITY) }
  flyTo(c: City, close = false, sec = 3.2) {
    if (!this.w) return Promise.resolve(); this.stop(); const C = this.C, cam = this.w.camera, ex = close ? 1 : 1.7, t = C.Cartesian3.fromDegrees(c.longitude, c.latitude, this.height(c.longitude, c.latitude) * ex), h = C.Math.toRadians(c.heading), p = C.Math.toRadians(close ? -24 : c.pitch), R = close ? 2600 : c.range * 1.5; this.exaggerate(ex, sec * 1000)
    return new Promise<void>(res => cam.flyToBoundingSphere(new C.BoundingSphere(t, 1), { offset: new C.HeadingPitchRange(h, p, R), duration: sec, complete: () => { res(); if (!close && !matchMedia('(prefers-reduced-motion: reduce)').matches) this.orbit() }, cancel: () => res() }))
  }
  private orbit() { const cam = this.w.camera, C = this.C, c = this.w.canvas, hit = cam.pickEllipsoid(new C.Cartesian2(c.clientWidth / 2, c.clientHeight / 2)); if (!hit) return; let on = true, last = performance.now(); const f = () => { const n = performance.now(); if (on) cam.rotate(hit, (n - last) * 2.2e-5); last = n }, off = this.w.scene.preRender.addEventListener(f), stop = () => { on = false }; c.addEventListener('pointerdown', stop, { once: true }); this.spin = () => { off(); c.removeEventListener('pointerdown', stop) } }
  dispose() { this.dead = true; this.spin?.(); if (this.w && !this.w.isDestroyed()) this.w.destroy() }
}
