import { useCallback, useEffect, useRef, useState } from 'react'
import type { City } from '../data/cities'
import { Game, type Hud } from '../engine/Game'
import { formatGeo } from '../engine/geo'
import type { CityManifest, Landmark } from '../engine/world/format'
import type { Settings } from '../engine/settings'
import { enrichLandmarks } from '../services/catalog'
import { loadProgress, loadSettings, saveProgress, saveSettings, type Progress } from '../services/progress'
import { BASE } from '../App'
import { Minimap } from './Minimap'
import { Menu, type Tab } from './Menu'
import { Touch } from './Touch'

const touch = matchMedia('(pointer: coarse)').matches
export default function GameView({ city, onExit }: { city: City; onExit(): void }) {
  const host = useRef<HTMLDivElement>(null), game = useRef<Game | null>(null), [settings, setS] = useState(loadSettings), [prog, setP] = useState(loadProgress), [load, setLoad] = useState<{ p: number; m: string } | null>({ p: 0, m: 'Reading the city plan' })
  const [hud, setHud] = useState<Hud | null>(null), [m, setM] = useState<CityManifest | null>(null), [menu, setMenu] = useState<Tab | null>(null), [info, setInfo] = useState<{ l: Landmark; shot: string } | null>(null), [err, setErr] = useState<string | null>(null), [hint, setHint] = useState(true), [small, setSmall] = useState(innerWidth < 640)
  const pos = useRef<{ x: number; z: number; yaw: number } | null>(null), hudRef = useRef<Hud | null>(null), st = useRef({ settings, menu, info, load }), resume = useRef(false); st.current = { settings, menu, info, load }
  const update = useCallback((f: (p: Progress) => Progress) => setP(p => { const q = f(p); saveProgress(q); return q }), [])
  const openInfo = useCallback(() => { const g = game.current, h = hudRef.current; if (!g || !h?.near || st.current.load) return; const l = h.near; setInfo({ l, shot: g.snapshot(l) }); update(p => p.visited.includes(l.id) ? p : { ...p, visited: [...p.visited, l.id] }) }, [update])

  // a new graphics quality needs new textures, so the engine restarts in place
  useEffect(() => {
    let off = false, g: Game; setLoad({ p: 0, m: 'Reading the city plan' })
    try {
      g = new Game(host.current!, st.current.settings, { hud: h => { hudRef.current = h; pos.current = { x: h.x, z: h.z, yaw: h.yaw }; setHud(h) }, error: setErr, action: a => {
        const c = st.current; if (c.load) return
        if (a === 'interact') { if (c.info) setInfo(null); else if (!c.menu) openInfo() } else if (a === 'map') setMenu('map'); else if (a === 'menu') { if (c.info) setInfo(null); else setMenu(v => v ? null : 'map') }
      } }, BASE)
    } catch (e) { setErr('This browser could not start WebGL 2, which the 3D world needs.'); console.error(e); return }
    game.current = g; (window as unknown as { __game?: Game }).__game = g
    g.load(city.id, pos.current ?? city.spawn ?? { x: 0, z: 0, yaw: 0 }, (p, t) => { if (!off) setLoad({ p, m: t }) }).then(() => { if (off) return; setM(g.world.manifest); void enrichLandmarks(city.id, g.world.manifest.landmarks); g.emit(); g.start(); setTimeout(() => { if (!off) { setLoad(null); if (resume.current) { resume.current = false } } }, 350) }).catch(e => { if (!off) { setErr(String(e.message ?? e)); console.error(e) } })
    return () => { off = true; g.dispose(); if (game.current === g) game.current = null }
  }, [settings.quality, city, openInfo])
  const busy = !!(load || menu || info || err)
  useEffect(() => { game.current?.setPaused(busy) }, [busy])
  useEffect(() => { const f = () => { setSmall(innerWidth < 640) }; addEventListener('resize', f); return () => removeEventListener('resize', f) }, [])
  useEffect(() => { if (busy) return; const t = setTimeout(() => setHint(false), 14000); return () => clearTimeout(t) }, [busy])
  useEffect(() => { const t = setInterval(() => { if (pos.current && !st.current.load) update(p => ({ ...p, last_city: city.id, last_location: pos.current })) }, 5000); return () => clearInterval(t) }, [city, update])
  // panels own the keyboard while open
  useEffect(() => { if (!info) return; const f = (e: KeyboardEvent) => { if (e.code === 'KeyE') setInfo(null) }; const t = setTimeout(() => addEventListener('keydown', f), 50); return () => { clearTimeout(t); removeEventListener('keydown', f) } }, [info])
  const onSettings = (s: Settings) => { setS(s); saveSettings(s); if (s.quality === settings.quality) game.current?.apply(s) }
  const go = async (f: (g: Game, p: (p: number, m: string) => void) => Promise<unknown>) => { const g = game.current; if (!g) return; setMenu(null); setLoad({ p: .3, m: 'On the way' }); try { await f(g, (p, t) => setLoad({ p, m: t })); setLoad(null) } catch (e) { setErr(String((e as Error).message)) } }
  const near = hud?.near, tip = touch ? 'Left stick to walk, drag to look' : 'WASD to walk, Shift to run, mouse to look, F for first person, Esc for the menu'
  return <div className="relative h-full overflow-hidden bg-deep">
    <div ref={host} className="absolute inset-0" />
    {hud && m && !load && <div className={`pointer-events-none absolute inset-0 transition-opacity ${menu ? 'opacity-0' : ''}`}>
      <div className="absolute top-4 left-4 shade sm:top-6 sm:left-6"><p className="font-display text-3xl leading-none font-semibold sm:text-5xl">{city.name}</p><p className="mt-1 text-[17px] sm:text-xl" aria-live="polite">{hud.street ?? (near ? near.name : 'Off the road')}</p><p className="text-[13px] text-sand/85 tabular-nums">{formatGeo(hud.lat, hud.lon)}</p></div>
      <div className="absolute top-4 right-4 flex flex-col items-center gap-2 sm:top-6 sm:right-6"><Minimap m={m} hud={hud} size={small ? 104 : 168} onOpen={() => setMenu('map')} />
        <div className="flex gap-2">{!touch && <button className="btn btn-hud pointer-events-auto" onClick={() => game.current?.toggleCamera()}>{hud.first ? 'Third person' : 'First person'}</button>}<button className="btn btn-hud pointer-events-auto" onClick={() => setMenu('settings')}>Menu</button></div>{hud.streaming && <p className="text-[13px] shade">Loading streets</p>}</div>
      {near && !info && <div key={near.id} className={`rise absolute left-1/2 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 ${touch ? 'top-48' : 'bottom-9'}`}><button className="pointer-events-auto flex items-center gap-4 rounded-2xl bg-deep/80 py-2.5 pr-3 pl-5 text-left backdrop-blur-sm" onClick={openInfo}><span><span className="block font-display text-2xl leading-tight font-semibold uppercase">{near.name}</span><span className="block text-[14px] text-dune">{city.name}, Sri Lanka</span></span><kbd className="grid h-11 min-w-11 place-items-center rounded-lg bg-lotus px-2 font-display text-xl font-semibold text-ink">{touch ? 'Info' : 'E'}</kbd></button></div>}
      {hint && !near && !busy && <p className={`rise absolute left-1/2 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl bg-deep/70 px-4 py-2 text-center text-[15px] ${touch ? 'top-48' : 'bottom-9'}`}>{tip}</p>}
      {touch && !busy && game.current && <Touch input={game.current.input} canInteract={!!near} onInteract={openInfo} onCamera={() => game.current?.toggleCamera()} onWave={() => game.current?.emote('wave')} />}
    </div>}
    {info && <div className="absolute inset-0 z-10 flex items-end justify-end sm:items-stretch" onClick={() => setInfo(null)}><aside ref={e => { if (e && !e.contains(document.activeElement)) e.focus({ preventScroll: true }) }} tabIndex={-1} role="dialog" aria-label={info.l.name} className="scroll rise max-h-[82%] w-full bg-sea sm:max-h-none sm:w-[440px]" onClick={e => e.stopPropagation()}>
      <figure className="relative"><img src={info.l.image_url || info.shot} alt={info.l.image_url ? info.l.name : `${info.l.name} as it appears in the game`} className="aspect-video w-full object-cover" /><figcaption className="absolute right-2 bottom-2 rounded bg-deep/75 px-2 py-0.5 text-[13px]">{info.l.image_url ? info.l.image_credit ?? 'Reference image' : 'In-game view, not a photograph'}</figcaption></figure>
      <div className="space-y-4 p-6 select-text"><header><h2 className="font-display text-4xl leading-none font-semibold uppercase">{info.l.name}</h2><p className="mt-1.5 text-dune">{info.l.local_name}, {city.name}, Sri Lanka</p></header><p className="text-[17px] leading-relaxed">{info.l.description}</p><p className="leading-relaxed text-sand/85">{info.l.history}</p>
        <dl className="space-y-2.5 rounded-xl bg-deep/55 p-4 text-[15px]"><div><dt className="text-dune">Location</dt><dd className="tabular-nums">{formatGeo(info.l.latitude, info.l.longitude)}</dd></div>{info.l.height_m && <div><dt className="text-dune">Model height</dt><dd>{info.l.height_m} m</dd></div>}<div><dt className="text-dune">Position</dt><dd>{info.l.accuracy_status === 'boundary-verified' ? 'Matches the mapped boundary' : 'Matches the mapped building footprint'}</dd></div><div><dt className="text-dune">Model</dt><dd>{info.l.model_note}</dd></div><div><dt className="text-dune">Source</dt><dd>{info.l.source}</dd></div></dl>
        <button className="btn btn-main w-full" onClick={() => setInfo(null)}>Keep exploring</button></div></aside></div>}
    {menu && m && !load && <Menu tab={menu} setTab={setMenu} m={m} hud={hud} city={city.name} settings={settings} onSettings={onSettings} progress={prog} onResume={() => setMenu(null)} onExit={onExit} onTravel={l => void go((g, p) => g.travel(l, p))} onSpot={s => void go((g, p) => g.goTo(s.x, s.z, s.yaw, p))} onForget={id => update(p => ({ ...p, saved_locations: p.saved_locations.filter(q => q.id !== id) }))}
      onSave={() => { const h = hudRef.current; if (h) update(p => ({ ...p, saved_locations: [...p.saved_locations, { id: `${Date.now()}`, label: h.near?.name ?? h.street ?? formatGeo(h.lat, h.lon), x: h.x, z: h.z, yaw: h.yaw }] })) }} />}
    {load && !err && <div className="absolute inset-0 z-30 flex flex-col justify-end bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgb(4 35 43 / .35), rgb(4 35 43 / .92)), url(${BASE}cards/colombo.webp)` }}><div className="p-6 sm:p-12"><p className="font-display text-6xl leading-none font-semibold sm:text-8xl">{city.name}</p><p className="mt-3 text-lg" role="status">{load.m}</p><div className="mt-3 h-2 max-w-md overflow-hidden rounded-full bg-sand/20"><div className="h-full rounded-full bg-lotus transition-[width] duration-200" style={{ width: `${Math.round(load.p * 100)}%` }} /></div><p className="mt-5 text-sand/80">{tip}</p></div></div>}
    {err && <div role="alert" className="absolute inset-0 z-40 grid place-items-center bg-deep p-6"><div className="max-w-md"><h2 className="font-display text-4xl">The city did not load</h2><p className="mt-3 leading-relaxed select-text">{err}</p><div className="mt-5 flex gap-3"><button className="btn btn-main" onClick={() => location.reload()}>Reload</button><button className="btn btn-soft" onClick={onExit}>City selection</button></div></div></div>}
  </div>
}
