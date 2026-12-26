import * as THREE from 'three'
import { World } from './world/World'
import { Sky } from './world/sky'
import { shared } from './world/materials'
import { Post } from './render/Post'
import { grassTuft } from './world/vegetation'
import { Avatar, type Emote } from './player/Avatar'
import { Walkers } from './people/Walkers'
import { Library } from './people/library'
import { Crowd } from './people/Crowd'
import { PlayerController } from './player/PlayerController'
import { CameraRig } from './player/CameraRig'
import { Input } from './player/Input'
import { Ambience } from './audio'
import { QUALITY, type Quality, type Settings, type Weather } from './settings'
import { toGeo } from './geo'
import { Festive } from './season/Festive'
import { resolve as seasonOf } from './season/season'
import type { Landmark } from './world/format'
import { LanternGame, type Level as LanternLevel } from './lantern/LanternGame'
import { gameFor, type GameId } from './games/info'
import type { Level, PlayState, Round } from './games/Round'
import { SantaGame, TaxiGame, type SantaLevel, type TaxiLevel } from './games/Rides'
import { DansalaGame, type DansalaLevel } from './games/Dansala'
import { TempleGame, type TempleLevel } from './games/Temple'
import { isNight } from './season/season'
export type AnyRound = LanternGame | Round

export interface Hud { x: number; z: number; yaw: number; heading: number; lat: number; lon: number; street: string | null; near: Landmark | null; dist: number; first: boolean; fps: number; hour: number; streaming: boolean }
export interface GameEvents { play?(s: PlayState): void; hud(h: Hud): void; action(a: 'interact' | 'camera' | 'menu' | 'map'): void; error(m: string): void }
const WX: Record<Weather, { cloud: number; fog: number; rain: number }> = { clear: { cloud: .34, fog: .00016, rain: 0 }, cloudy: { cloud: .8, fog: .00026, rain: 0 }, rain: { cloud: 1, fog: .0011, rain: 1 }, haze: { cloud: .5, fog: .0008, rain: 0 } }

export class Game {
  readonly renderer: THREE.WebGLRenderer; readonly scene = new THREE.Scene(); readonly cam = new THREE.PerspectiveCamera(62, 1, .2, 16000)
  readonly sky = new Sky(); readonly world: World; readonly player: PlayerController; readonly rig: CameraRig; readonly input: Input; readonly avatar: Avatar; readonly crowd: Crowd; readonly walkers: Walkers; readonly lib: Library; readonly festive: Festive; round: AnyRound | null = null; /** 0 in a blackout, 1 with the lights on */ power = 1; readonly audio = new Ambience()
  private sun = new THREE.DirectionalLight('#fff', 3); private hemi = new THREE.HemisphereLight('#fff', '#888', 1); private q: Quality; private raf = 0; private last = 0; private acc = 0; private hudT = 0; private fps = 60; private slow = 0; private dpr = 1; private pmrem: THREE.PMREMGenerator; private env: THREE.WebGLRenderTarget | null = null; private envKey = ''
  private post: Post | null = null; private rain!: THREE.LineSegments; private wx = { ...WX.clear }; private hour: number; private grass: Grass | null = null; private missing = 1; private slowT = 0; paused = true; private lost = false
  constructor(private host: HTMLElement, public settings: Settings, private ev: GameEvents, base: string) {
    const q = this.q = QUALITY[settings.quality]; this.hour = settings.hour; this.wx = { ...WX[settings.weather] }
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: q.antialias && !q.fx, powerPreference: 'high-performance' }); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = .82; r.shadowMap.enabled = q.shadow > 0; r.shadowMap.type = THREE.PCFShadowMap
    this.post = q.fx ? new Post(r, { ...q.fx }) : null; this.dpr = Math.min(q.dpr, devicePixelRatio || 1); r.setPixelRatio(this.dpr); host.appendChild(r.domElement); r.domElement.tabIndex = 0; r.domElement.setAttribute('aria-label', '3D view'); r.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;outline:none'
    r.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); if (this.lost) return; this.lost = true; this.ev.error('The graphics device was reset. Reload the page to continue.') })
    this.pmrem = new THREE.PMREMGenerator(r); this.world = new World(q, this.sky, base); this.scene.add(this.sky.mesh, this.world.root, this.sun, this.sun.target, this.hemi)
    if (q.shadow) { const s = this.sun.shadow; this.sun.castShadow = true; s.mapSize.set(q.shadow, q.shadow); s.bias = -.00007; s.normalBias = .07; const c = s.camera, e = q.shadow > 2048 ? 120 : q.shadow > 1024 ? 75 : 38; c.left = c.bottom = -e; c.right = c.top = e; c.near = 1; c.far = 900 }
    this.scene.fog = new THREE.FogExp2('#fff', .0002); this.player = new PlayerController(this.world); this.rig = new CameraRig(this.cam, this.world); this.input = new Input(r.domElement); this.input.onAction = a => { if (this.round && (a === 'call' || a === 'wave')) this.round.act1(); else if (this.round && a === 'interact') this.round.act2(); else if (this.round && a !== 'menu' && a !== 'map') return; else if (a === 'call') this.emote('wave'); else if (a === 'camera') this.toggleCamera(); else if (a === 'wave' || a === 'photo' || a === 'dance' || a === 'phone') this.emote(a); else this.ev.action(a) }
    this.lib = new Library(base); this.avatar = new Avatar(this.lib); this.crowd = new Crowd(this.lib, this.world, q.people); this.walkers = new Walkers(this.lib, this.world, ...q.walkers); this.festive = new Festive(this, base, settings.quality); this.scene.add(this.avatar.root, this.crowd.root, this.walkers.root, this.festive.root); this.makeRain(); addEventListener('resize', this.resize); this.resize()
  }
  /** every picture goes through here: the screen, landmark panels and postcards */
  draw(s: THREE.Scene, c: THREE.PerspectiveCamera) { const L = this.sky.light; c.updateMatrixWorld(); shared.uSunC.value.copy(L.sunColor).multiplyScalar(L.sunPower * (1 - .85 * L.night)); shared.uSunV.value.copy(L.sun).transformDirection(c.matrixWorldInverse); if (this.post) this.post.render(s, c, { light: L, exposure: this.renderer.toneMappingExposure, wet: this.wx.rain, glow: this.sky.glow, dens: this.wx.fog * 1.6 + .00035 }, shared.uTime.value % 100); else this.renderer.render(s, c) }
  /** slower device: give up effects one at a time before the picture loses sharpness */
  private ease() { const f = this.post?.fx; if (f?.mirror) f.mirror = false; else if (f?.ao) f.ao = false; else if (f?.rays) f.rays = false; else if (this.q.fx && this.sun.castShadow && this.settings.quality === 'low') this.sun.castShadow = false; else if (this.dpr > .6) { this.dpr = Math.max(.6, this.dpr * .82); this.renderer.setPixelRatio(this.dpr); this.resize() } }
  resize = () => { const w = this.host.clientWidth || innerWidth, h = this.host.clientHeight || innerHeight; this.renderer.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix() }
  private makeRain() { const n = 2600, p = new Float32Array(n * 6), e = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const x = Math.random() * 40, y = Math.random() * 24, z = Math.random() * 40; p.set([x, y, z, x, y, z], i * 6); e[i * 2 + 1] = 1 } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('e', new THREE.BufferAttribute(e, 1))
    this.rain = new THREE.LineSegments(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: shared.uTime, uC: { value: new THREE.Vector3() }, uCol: { value: new THREE.Color() } }, vertexShader: 'attribute float e; uniform float uTime; uniform vec3 uC; void main(){ vec3 b=vec3(40.,24.,40.); vec3 q=position-vec3(uTime*2.,uTime*17.,0.); q=mod(q-uC,b)-b*.5+uC; q+=e*vec3(.06,.62,0.); gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }', fragmentShader: 'uniform vec3 uCol; void main(){ gl_FragColor=vec4(uCol,.33); }' })); this.rain.frustumCulled = false; this.rain.visible = false; this.scene.add(this.rain) }
  async load(city: string, spawn: { x: number; z: number; yaw: number; pitch?: number } | null, progress: (p: number, m: string) => void) {
    const body = this.avatar.wear(this.settings.person); await this.world.load(city, progress); await body; if (this.q.grass) { this.grass = new Grass(this.q.grass, this.world); this.scene.add(this.grass.mesh) }
    if (spawn) await this.goTo(spawn.x, spawn.z, spawn.yaw, progress); if (spawn?.pitch) this.rig.pitch = spawn.pitch; this.season(); this.applyTime(true)
  }
  private season() { const s = seasonOf(this.settings.season); this.festive.set(s); this.audio.carols = s === 'christmas'; this.sky.moon(s === 'everyday' ? 0 : 1) }
  /** stream the destination first, then move the player there */
  /** while set, tiles stream around the destination, not the player; two centres would evict each other's tiles */
  private bound: { x: number; z: number } | null = null
  async goTo(x: number, z: number, yaw: number | null, progress: (p: number, m: string) => void = () => {}, clear = 0, sight?: { y: number; r: number; max: number }) {
    const to = this.bound = { x, z }; try { await this.jump(x, z, yaw, progress, clear, sight) } finally { if (this.bound === to) this.bound = null }
  }
  private async jump(x: number, z: number, yaw: number | null, progress: (p: number, m: string) => void, clear: number, sight?: { y: number; r: number; max: number }) {
    this.jumpId++; const id = this.jumpId, t0 = performance.now(); let first = -1
    while (true) { this.missing = this.world.update(x, z); if (first < 0) first = Math.max(1, this.missing); progress(.35 + .63 * (1 - this.missing / first), 'Building the streets around you'); if (!this.missing || this.world.loadedAt(x, z) && performance.now() - t0 > 25000) break; if (performance.now() - t0 > 45000) throw new Error('The map tiles did not arrive. Check your connection and try again.'); await new Promise(r => setTimeout(r, 12)); if (id !== this.jumpId) return }
    const g = this.world.groundAt(x, z), p = { x, z }; const blocked = !g || this.world.indoors(x, z) || this.world.resolve(p, .5, g.y, g.y + 1.8), s = clear || blocked ? (sight && this.world.freeSpot(x, z, clear, -Math.PI / 2, sight)) || this.world.freeSpot(x, z, clear, -Math.PI / 2) : { x, z, y: g!.y }
    const q = s ?? { x: p.x, z: p.z, y: g?.y ?? 2 }; this.player.place(q.x, q.z, q.y); const f = yaw ?? Math.atan2(x - q.x, z - q.z); this.player.heading = this.rig.yaw = f; this.rig.pitch = .04; this.rig.snap(); this.grass?.reset(); this.crowd.clear(); this.walkers.reset()
  }
  private jumpId = 0
  travel(l: Landmark, progress?: (p: number, m: string) => void) { const f = Object.values(l.footprints)[0], r = f ? Math.hypot(f.obb[2], f.obb[3]) + (l.height_m ?? 8) * ((l.height_m ?? 0) > 20 ? .5 : .18) + 6 : 2; return this.goTo(l.x, l.z, f ? null : 0, progress, r, f && { y: l.y + (l.height_m ?? 10) * ((l.height_m ?? 0) > 60 ? .4 : .8), r: Math.min(r * .55, Math.hypot(f.obb[2], f.obb[3]) * 1.1), max: Math.max(r + 40, reach(l)) }).then(() => { if (l.height_m && l.height_m > 60) this.rig.pitch = .5 }) }
  emote(e: Emote) { if (this.player.grounded && this.player.speed < .3) { if (this.rig.first) this.toggleCamera(); this.avatar.emote(e) } }
  private plain: Settings | null = null
  /** a round keeps the season and hour it began with; other settings still apply */
  private staged(s: Settings, l: Level, from: Settings): Settings { return { ...s, season: from.season, hour: l.game === 'lantern' ? 21.2 : from.hour, cycle: false, weather: l.weather, people: false } }
  private make(l: Level): AnyRound {
    const s = this.settings, rich = s.quality !== 'low', night = isNight(s.hour), id: GameId = l.game ?? gameFor(seasonOf(s.season), s.hour)
    return id === 'santa' ? new SantaGame(this, l as SantaLevel, rich, night) : id === 'dansala' ? new DansalaGame(this, l as DansalaLevel, rich) : id === 'poya' ? new TempleGame(this, l as TempleLevel, rich, night) : id === 'taxi' ? new TaxiGame(this, l as TaxiLevel, rich) : new LanternGame(this, l as LanternLevel, { low: 11, medium: 16, high: 20 }[s.quality], rich)
  }
  /** start a level of the season's game on its real streets */
  async begin(l: Level, progress?: (p: number, m: string) => void) {
    this.finish(); this.plain = this.settings; const site = (l as DansalaLevel).site, dark = l.game === 'lantern', drives = l.game === 'santa' || l.game === 'taxi'; let [a, b] = l.route; if (site) { const [x, z, y] = site; a = [x, z]; b = [x - Math.sin(y), z - Math.cos(y)] }
    await this.goTo(a[0], a[1], Math.atan2(b[0] - a[0], b[1] - a[1]), progress); this.settings = this.staged(this.plain, l, this.plain); this.season(); this.crowd.root.visible = false; if (this.rig.first) this.toggleCamera(); this.rig.pitch = site ? -.42 : drives ? this.cam.aspect < 1 ? -.36 : -.24 : dark ? -.27 : -.2; this.rig.dist = site ? 9 : drives ? this.cam.aspect < 1 ? 9.5 : 6.4 : dark ? 6 : 5; this.rig.snap()
    this.hour = this.settings.hour; this.wx = { ...WX[l.weather] }; this.power = dark ? 0 : 1; this.round = this.make(l); this.scene.add(this.round.root); this.applyTime(true); this.ev.play?.(this.round.state(this.rig.yaw))
  }
  /** back to the ordinary, honest city */
  finish() { if (!this.round) return; this.round.dispose(); this.round = null; this.power = 1; this.player.boost = 1; this.rig.dist = 4.4; if (this.plain) { this.settings = this.plain; this.plain = null } this.season(); this.hour = this.settings.hour; this.crowd.root.visible = this.settings.people; this.audio.rhythm(0, 0); this.input.setEnabled(!this.paused); this.applyTime(true) }
  toggleCamera() { this.rig.first = !this.rig.first; this.avatar.root.visible = !this.rig.first; this.rig.snap() }
  start() { if (this.raf) return; this.last = performance.now(); const f = (t: number) => { this.raf = requestAnimationFrame(f); this.frame(t) }; this.raf = requestAnimationFrame(f) }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0 }
  setPaused(p: boolean) { this.paused = p; this.input.setEnabled(!p); if (!p) { if (this.settings.sound) this.audio.start(); this.audio.volume(this.settings.sound ? this.settings.volume : 0); this.renderer.domElement.focus({ preventScroll: true }) } else this.audio.volume(this.settings.sound ? this.settings.volume * .25 : 0) }
  apply(s: Settings) { const o = this.settings; if (this.round) { this.plain = s; s = this.staged(s, this.round.level, o) } this.settings = s; if (s.season !== o.season) { this.season(); this.applyTime(true) } if (s.hour !== o.hour) { this.hour = s.hour; this.applyTime(true) } if (s.person !== o.person) void this.avatar.wear(s.person).catch(() => this.ev.error('That character did not load. Check your connection and try again.')); this.crowd.root.visible = s.people && !this.round; if (s.sound && !o.sound) this.audio.start(); this.audio.volume(s.sound ? s.volume : 0) }
  private applyTime(env = false) {
    const L = this.sky.light, f = this.scene.fog as THREE.FogExp2; this.sky.set(this.hour, this.wx.cloud, this.wx.fog); f.color.copy(L.horizon); f.density = this.wx.fog; this.sun.color.copy(L.sunColor); this.sun.intensity = L.sunPower; this.hemi.color.copy(L.hemiSky); this.hemi.groundColor.copy(L.hemiGround); if (this.festive.season === 'poya') { this.sun.intensity *= 1 + .9 * L.night }  this.hemi.intensity = L.hemiPower * (.8 + .75 * L.night) * (.5 + .5 * this.power) * (this.festive.season === 'everyday' ? 1 : 1 + .15 * L.night * this.power); shared.uWet.value = this.wx.rain; this.world.setNight(L.night * this.power)
    this.rain.visible = this.wx.rain > .05; (this.rain.material as THREE.ShaderMaterial).uniforms.uCol.value.copy(L.horizon).lerp(new THREE.Color('#dfe8ee'), .4 * (1 - L.night)); this.scene.environmentIntensity = .42 - .12 * L.night
    const k = `${Math.round(this.hour * 5)}_${Math.round(this.wx.cloud * 6)}`; if (env || k !== this.envKey) { this.envKey = k; const s = new THREE.Scene(), m = this.sky.mesh.clone(); s.add(m); const e = this.pmrem.fromScene(s, 0, .1, 10); this.scene.environment = e.texture; this.env?.dispose(); this.env = e }
  }
  private frame(now: number) {
    if (this.lost) return; const dt = Math.min(.1, (now - this.last) / 1000); this.last = now; if (dt <= 0) return; this.fps += (1 / dt - this.fps) * .05; shared.uTime.value += dt
    const s = this.settings, inp = this.input, pl = this.player; inp.poll()
    if (!this.paused) {
      this.rig.look(inp.lookX, inp.lookY, s.sensitivity, s.invertY); if (inp.zoom) this.rig.zoom(inp.zoom); if (this.round) { pl.boost = this.round.pace; inp.run = true; if (this.round.id !== 'lantern' && inp.takeJump() && this.round.drives) this.round.act2(); if (this.round.phase !== 'run') { inp.move.x = inp.move.y = 0; inp.takeJump() } } let jump = inp.takeJump(); this.acc = Math.min(.12, this.acc + dt); const H = 1 / 60
      while (this.acc >= H) { const rd = this.round as Round | null; if (rd?.steer) rd.steer(H, inp.move); else pl.step(H, { x: -inp.move.x, y: inp.move.y, run: inp.run, jump }, this.rig.yaw); jump = false; this.acc -= H }
    }
    inp.lookX = inp.lookY = inp.zoom = 0; const sp = this.paused ? 0 : pl.speed, d = Math.atan2(Math.sin(this.rig.yaw - pl.heading), Math.cos(this.rig.yaw - pl.heading))
    this.avatar.root.position.set(pl.x, pl.y, pl.z); this.avatar.root.rotation.y = pl.heading; this.avatar.update({ speed: this.round?.drives ? 0 : sp, grounded: pl.grounded, vy: pl.vy, dt, turn: d, pitch: this.rig.pitch, heading: pl.heading, ground: (x, z) => this.world.groundAt(x, z)?.y ?? null }); if (this.avatar.stepped && !this.round?.drives) this.audio.step(pl.surface, sp > 3)
    this.rig.update(pl, dt, sp, s.fov)
    if (this.round) { if (!this.paused) { const was = this.power; this.round.update(dt); if (was !== this.power) this.applyTime() } this.round.camera(); this.audio.rhythm(this.paused || this.round.phase === 'lost' ? 0 : this.round.band, dt); if (this.paused && this.round.drives) this.audio.engine(null) }
    if (!this.paused && s.people) this.crowd.update(dt, pl.x, pl.z, pl.y, this.cam, this.avatar.emoting === 'wave')
    const folk = (this.plain ?? s).people; if (!this.paused && folk) { this.walkers.root.visible = this.round?.id !== 'lantern'; const z = this.round && (this.round.level as DansalaLevel).site; this.walkers.clear = z ? { x: z[0], z: z[1], r: 13 } : null; this.walkers.update(dt, pl.x, pl.z, this.round?.drives ? sp : Math.min(sp, 3), this.cam) } else if (!folk) this.walkers.root.visible = false
    if (!this.paused) { this.festive.update(dt); if (!this.round) this.audio.carol(dt, .75) }
    // time and weather ease towards their targets
    const w = WX[s.weather], e = 1 - Math.exp(-.7 * dt), ch = Math.abs(w.cloud - this.wx.cloud) + Math.abs(w.rain - this.wx.rain) > .004; if (ch) { this.wx.cloud += (w.cloud - this.wx.cloud) * e; this.wx.fog += (w.fog - this.wx.fog) * e; this.wx.rain += (w.rain - this.wx.rain) * e } if (s.cycle && !this.paused) this.hour = (this.hour + dt / 60) % 24; if (ch || s.cycle && !this.paused) this.applyTime()
    const L = this.sky.light, snap = 2; this.sun.target.position.set(Math.round(pl.x / snap) * snap, pl.y, Math.round(pl.z / snap) * snap); this.sun.position.copy(this.sun.target.position).addScaledVector(L.sun, 420); (this.rain.material as THREE.ShaderMaterial).uniforms.uC.value.copy(this.cam.position)
    if ((this.slowT += dt) > .22) {
      this.slowT = 0; this.missing = this.world.update(this.bound?.x ?? pl.x, this.bound?.z ?? pl.z); this.world.setNight(L.night * this.power); this.crowd.setTime(L.night, this.wx.rain); this.walkers.setTime(L.night, this.wx.rain); this.grass?.update(pl.x, pl.z)
      const seaD = pl.x < 0 ? .5 : .06, onGreen = pl.surface === 'grass' || pl.surface === 'path'; let sea = 0; for (const r of [15, 45, 100, 190]) { for (let a = 0; a < 6; a++) { const x = pl.x + Math.cos(a * 1.05) * r, z = pl.z + Math.sin(a * 1.05) * r; if (this.world.loadedAt(x, z) && !this.world.groundAt(x, z)) sea = Math.max(sea, 1 - r / 220) } } this.audio.set('sea', sea * seaD); this.audio.set('city', .3 * (1 - L.night * .6)); this.audio.set('wind', .12 + sea * .1); this.audio.set('rain', this.wx.rain * .5); this.audio.birds(.22, (1 - L.night) * (1 - this.wx.rain) * (onGreen ? 1.2 : .45))
      // drop resolution before frame rate
      if (!document.hidden && !this.paused) { if (this.fps < 26) { if ((this.slow += this.fps < 17 ? 2.5 : 1) > 14) { this.ease(); this.slow = 0 } } else this.slow = 0 }
    }
    if ((this.hudT += dt) > .1) { this.hudT = 0; this.emit() }
    this.draw(this.scene, this.cam)
  }
  emit() {
    if (this.round) this.ev.play?.(this.round.state(this.rig.yaw))
    const pl = this.player, g = toGeo(this.world.manifest.origin, pl.x, pl.z); let near: Landmark | null = null, best = Infinity
    for (const l of this.world.manifest.landmarks) { const d = Math.hypot(l.x - pl.x, l.z - pl.z); if (d < reach(l) && d < best) { best = d; near = l } }
    this.ev.hud({ x: pl.x, z: pl.z, yaw: this.rig.yaw, heading: pl.heading, ...g, street: this.world.streetAt(pl.x, pl.z), near, dist: best, first: this.rig.first, fps: this.fps, hour: this.hour, streaming: this.missing > 0 })
  }
  /** render one still, used for landmark panels */
  snapshot(l: Landmark, w = 640, h = 360) {
    const c = new THREE.PerspectiveCamera(42, w / h, .5, 16000), H = l.height_m ?? 10, f = Object.values(l.footprints)[0], R = Math.max(f ? Math.max(f.obb[2], f.obb[3]) * 2.6 : 90, H * 1.35), a0 = Math.atan2(this.player.z - l.z, this.player.x - l.x), ty = l.y + H * .46, cy = l.y + Math.max(9, H * .42), inner = 1 - (f ? Math.max(f.obb[2], f.obb[3]) * 1.5 : 5) / R
    // walk round the landmark until nothing solid blocks the view
    let a = a0; for (let k = 0; k < 16; k++) { const q = a0 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI / 8, X = l.x + Math.cos(q) * R, Z = l.z + Math.sin(q) * R; if (this.world.castFrom(X, cy, Z, l.x, ty, l.z) > inner) { a = q; break } } c.position.set(l.x + Math.cos(a) * R, cy, l.z + Math.sin(a) * R); c.lookAt(l.x, ty, l.z)
    const old = this.renderer.getPixelRatio(), v = this.avatar.root.visible; this.renderer.setPixelRatio(1); this.renderer.setSize(w, h, false); this.avatar.root.visible = false; const cv = this.crowd.root.visible, wv = this.walkers.root.visible; this.crowd.root.visible = this.walkers.root.visible = false; this.draw(this.scene, c); this.crowd.root.visible = cv; this.walkers.root.visible = wv; const u = this.renderer.domElement.toDataURL('image/jpeg', .86); this.avatar.root.visible = v; this.renderer.setPixelRatio(old); this.resize(); this.draw(this.scene, this.cam); return u
  }
  /** the current view as a picture of any shape */
  still(w: number, h: number) { const c = this.cam, a = c.aspect, f = c.fov, old = this.renderer.getPixelRatio(); this.renderer.setPixelRatio(1); this.renderer.setSize(w, h, false); c.aspect = w / h; if (w < h) c.fov = Math.min(82, f * 1.18); c.updateProjectionMatrix(); this.festive.update(0); this.draw(this.scene, c); const o = document.createElement('canvas'); o.width = w; o.height = h; o.getContext('2d')!.drawImage(this.renderer.domElement, 0, 0); c.aspect = a; c.fov = f; this.renderer.setPixelRatio(old); this.resize(); this.draw(this.scene, c); return o }
  dispose() { this.jumpId++; this.round?.dispose(); this.round = null; this.festive.dispose(); cancelAnimationFrame(this.raf); removeEventListener('resize', this.resize); this.input.dispose(); this.audio.dispose(); this.crowd.dispose(); this.walkers.dispose(); this.avatar.dispose(); this.lib.dispose(); this.world.dispose(); this.env?.dispose(); this.pmrem.dispose(); this.post?.dispose(); this.lost = true; this.renderer.dispose(); this.renderer.domElement.remove(); this.renderer.forceContextLoss() }
}
/** how far away a landmark still counts as nearby: tall ones carry further */
const reach = (l: Landmark) => l.radius + 25 + ((l.height_m ?? 0) > 60 ? l.height_m! * .6 : 0)
/** grass blades on mapped lawns only, recycled around the player */
class Grass {
  readonly mesh: THREE.InstancedMesh; private n = 22; private s = 2.2; private cells: string[]; private M = new THREE.Matrix4()
  constructor(private per: number, private w: World) { const m = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .9 }); this.mesh = new THREE.InstancedMesh(grassTuft(), m, this.n * this.n * per); this.mesh.frustumCulled = false; this.mesh.receiveShadow = true; this.cells = new Array(this.n * this.n).fill('') }
  reset() { this.cells.fill('') }
  update(x: number, z: number) {
    const { n, s, per } = this, ci = Math.floor(x / s), cj = Math.floor(z / s); let ch = false
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { const i = ci - n / 2 + a, j = cj - n / 2 + b, slot = ((i % n) + n) % n * n + ((j % n) + n) % n, k = `${i},${j}`; if (this.cells[slot] === k) continue; this.cells[slot] = k; ch = true
      for (let q = 0; q < per; q++) { const h = Math.sin(i * 127.1 + j * 311.7 + q * 74.7) * 43758.5453, u = h - Math.floor(h), v = (h * 7.13) % 1, px = (i + u) * s, pz = (j + Math.abs(v)) * s, g = this.w.groundAt(px, pz), on = g && g.cls === 'grass', k2 = on ? .8 + u * .6 : 0; this.M.makeRotationY(u * 6.28).scale(new THREE.Vector3(k2, k2, k2)).setPosition(px, on ? g.y : -50, pz); this.mesh.setMatrixAt(slot * per + q, this.M) } }
    if (ch) this.mesh.instanceMatrix.needsUpdate = true
  }
}
