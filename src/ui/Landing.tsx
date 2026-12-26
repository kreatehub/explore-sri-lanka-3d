import { useState } from 'react'
import type { City } from '../data/cities'
import { About } from './About'
import { Garland, Mood } from './Mood'
import { loadSettings, loadTrophies, saveSettings } from '../services/progress'
import { freshPlace, GAMES, useGames, type Pick } from '../services/games'
import { GameCard, Games } from './Games'
import { isNight, resolve } from '../engine/season/season'
import { gameFor, info, type GameId } from '../engine/games/info'
import { BASE } from '../App'
interface P { cities: City[]; active: City | null; leaving: boolean; globe: string; onChoose(c: City): void; onPlay(p: Pick): void; onHome(): void }
export function Landing({ cities, active, leaving, globe, onChoose, onPlay, onHome }: P) {
  const [about, setAbout] = useState(false), [s, setS] = useState(loadSettings), season = resolve(s.season), night = isNight(s.hour), gid = gameFor(season, s.hour), game = info(gid, night), sets = useGames(BASE, 'colombo'), [cups] = useState(loadTrophies), [open, setOpen] = useState<GameId | null>(null), away = active && active.available_status === 'aerial'
  return <main className={`pointer-events-none absolute inset-0 flex flex-col justify-between transition-opacity duration-700 ${leaving ? 'opacity-0' : ''}`}>
    <div className="absolute inset-0 -z-0" style={{ background: 'linear-gradient(180deg, rgb(4 35 43 / .62), transparent 34%, transparent 58%, rgb(4 35 43 / .8))' }} />
    <Garland season={season} />
    <header className="relative px-5 pt-6 sm:px-10 sm:pt-9">
      {away ? <div className="rise max-w-md shade" key={active.id}>
        <h1 className="font-display text-5xl leading-none font-semibold sm:text-7xl">{active.name}</h1>
        <p className="mt-3 text-[17px] leading-snug">{active.about}</p>
        <p className="mt-2 text-[15px] text-dune">{globe === 'failed' ? 'The fly-over needs WebGL, which is not available here.' : 'Drag to look around. Streets here are not built yet.'}</p>
        <button className="btn btn-soft pointer-events-auto mt-4 backdrop-blur-sm" onClick={onHome}>Back to the island</button>
      </div> : <div className="shade">
        <h1 className="font-display text-[clamp(3rem,min(10.5vw,14vh),8.2rem)] leading-[.84] font-semibold uppercase">Explore<br />Sri Lanka</h1>
        <p className="mt-3 max-w-xs text-lg leading-snug sm:mt-4 sm:max-w-md sm:text-xl">{season === 'christmas' ? 'Christmas in Colombo is open.' : season === 'vesak' ? 'Vesak in Colombo, among the lanterns.' : season === 'poya' ? 'Colombo under a full moon.' : 'Discover the island. One street at a time.'}</p>
        <button className="btn btn-main pointer-events-auto mt-4 !min-h-14 !px-7 !text-xl sm:mt-6" disabled={leaving || !sets[gid]?.length} onClick={() => onPlay({ game: gid, place: freshPlace(sets[gid]!, cups).id, night })}>Play {game.title}</button>
        <p className="mt-2 max-w-xs text-[15px] leading-snug sm:max-w-md">{game.short}</p>
        <div className="pointer-events-auto hidden w-max max-w-full sm:absolute sm:top-16 sm:right-10 sm:block"><Mood s={s} about={false} onChange={q => { setS(q); saveSettings(q) }} /></div>
      </div>}
    </header>
    <section className="relative pb-3">
      {!away && <div className="rail pointer-events-auto flex gap-3 overflow-x-auto px-5 pt-2 pb-1 sm:px-10" role="group" aria-label="All games">{GAMES.map(g => <GameCard key={g.id} id={g.id} onPick={() => setOpen(g.id)} className="h-44 w-38 sm:h-[232px] sm:w-[184px] lg:w-auto lg:flex-1" />)}</div>}
      <div className="rail pointer-events-auto mt-2 flex items-center gap-2 overflow-x-auto px-5 pb-3 sm:px-10" role="group" aria-label="Explore a city"><span className="flex-none pr-1 text-[15px] font-semibold shade">Or just explore</span>
        {cities.map(c => { const play = c.available_status === 'playable'; return <button key={c.id} disabled={leaving} onClick={() => onChoose(c)} aria-label={play ? `Explore ${c.name}` : `Fly over ${c.name}`} className={`flex min-h-12 flex-none items-center gap-2.5 rounded-full bg-deep/75 py-1 pr-4 pl-1.5 text-[15px] font-semibold backdrop-blur-sm hover:bg-deep ${active?.id === c.id ? 'ring-3 ring-lotus' : ''}`}><img src={BASE + c.thumbnail} alt="" draggable={false} className="h-9 w-9 rounded-full object-cover" />{c.name}</button> })}</div>
      <footer className="pointer-events-auto flex flex-wrap items-center gap-x-4 px-5 text-[13px] text-sand/80 sm:px-10"><span>Map data © OpenStreetMap contributors, Overture Maps. Contains modified Copernicus Sentinel data.</span><button className="min-h-8 underline underline-offset-4" onClick={() => setAbout(true)}>What is real here</button></footer>
    </section>
    {open && <Games sets={sets} t={cups} start={open} closeLabel="Back" onPlay={p => { setOpen(null); onPlay(p) }} onClose={() => setOpen(null)} />}
    {about && <div className="pointer-events-auto fixed inset-0 z-10 grid place-items-center bg-deep/70 p-4" onClick={() => setAbout(false)}><div role="dialog" aria-modal="true" aria-label="What is real here" className="scroll max-h-full w-full max-w-2xl rounded-2xl bg-sea p-6 sm:p-8" onClick={e => e.stopPropagation()}><About /><button autoFocus className="btn btn-main mt-6" onClick={() => setAbout(false)}>Close</button></div></div>}
  </main>
}
