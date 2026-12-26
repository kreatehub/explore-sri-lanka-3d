import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { CITIES, type City } from './data/cities'
import { loadCities } from './services/catalog'
import { moodFor, type Pick } from './services/games'
import { loadSettings, saveSettings } from './services/progress'
import type { IslandView } from './globe/IslandView'
import { Landing } from './ui/Landing'
const GameView = lazy(() => import('./ui/GameView'))
export const BASE = import.meta.env.BASE_URL

export function App() {
  const [cities, setCities] = useState(CITIES), [active, setActive] = useState<City | null>(null), [playing, setPlaying] = useState<City | null>(null), [pick, setPick] = useState<Pick | null>(null), [leaving, setLeaving] = useState(false), [globe, setGlobe] = useState<'loading' | 'ready' | 'failed'>('loading')
  const host = useRef<HTMLDivElement>(null), view = useRef<IslandView | null>(null)
  useEffect(() => { void loadCities().then(setCities) }, [])
  // the globe is only alive on the selection screen, so it never competes with the game for the GPU
  useEffect(() => {
    if (playing) return; let off = false; setGlobe('loading')
    import('./globe/IslandView').then(m => { if (off || !host.current) throw new Error('closed'); return m.IslandView.create(host.current, CITIES, BASE) }).then(v => { if (off) v.dispose(); else { view.current = v; if (import.meta.env.DEV) (window as unknown as { __island: unknown }).__island = v; setGlobe('ready') } }).catch(e => { if (!off) { console.warn('Island view unavailable', e); setGlobe('failed') } })
    return () => { off = true; view.current?.dispose(); view.current = null }
  }, [playing])
  const choose = useCallback(async (c: City, play: Pick | null = null) => { setPick(play); if (play) saveSettings(moodFor(loadSettings(), play))
    if (c.available_status === 'playable') { setLeaving(true); setActive(c); void import('./ui/GameView'); await Promise.race([view.current?.flyTo(c, true, 3) ?? Promise.resolve(), new Promise(r => setTimeout(r, 3600))]); setPlaying(c); setLeaving(false); setActive(null) }
    else { setActive(c); void view.current?.flyTo(c) }
  }, [])
  if (playing) return <Suspense fallback={<div className="grid h-full place-items-center font-display text-3xl">Opening {playing.name}</div>}><GameView city={playing} pick={pick} onExit={() => setPlaying(null)} /></Suspense>
  return <div className="relative h-full">
    {globe !== 'ready' && <picture><source media="(max-aspect-ratio: 1.15)" srcSet={`${BASE}island/poster-tall.webp`} /><img src={`${BASE}island/poster.webp`} alt="" className="absolute inset-0 h-full w-full object-cover" /></picture>}
    <div ref={host} className={`absolute inset-0 transition-opacity duration-700 ${globe === 'ready' ? 'opacity-100' : 'opacity-0'}`} />
    <Landing cities={cities} active={active} leaving={leaving} globe={globe} onChoose={c => void choose(c)} onPlay={p => { const c = cities.find(q => q.available_status === 'playable'); if (c) void choose(c, p) }} onHome={() => { setActive(null); view.current?.home() }} />
  </div>
}
