import { useEffect, useRef, useState } from 'react'
import { info, type GameId } from '../engine/games/info'
import { GAMES, gameOf, type Pick, type Sets } from '../services/games'
import type { Trophies } from '../services/progress'
import { BASE } from '../App'
import { Stars } from './Rounds'
export const art = (id: GameId) => `${BASE}cards/game-${id}.webp`
/** a picture card for one game */
export function GameCard({ id, on, onPick, className = '' }: { id: GameId; on?: boolean; onPick(): void; className?: string }) {
  const g = gameOf(id), t = info(id, g.first === 'night').title
  return <button onClick={onPick} aria-pressed={on} aria-label={`${t}, ${g.when}`} className={`group relative flex-none overflow-hidden rounded-2xl bg-deep text-left ring-inset transition-shadow ${on ? 'shadow-[0_0_0_3px_var(--color-lotus)]' : ''} ${className}`}>
    <img src={art(id)} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
    <span className="absolute inset-x-0 bottom-0 block px-3.5 pt-9 pb-3" style={{ background: 'linear-gradient(transparent, rgb(4 35 43 / .82) 58%)' }}><span className="block font-display text-[25px] leading-[.95] font-semibold">{t.split(' ').map((w, i) => <span key={i}>{i ? ' ' : ''}<span className="whitespace-nowrap">{w}</span></span>)}</span><span className="mt-1 block text-[14px] text-sand/85">{g.when}</span></span></button>
}
/** every game and every place on one screen, all open from the start */
export function Games({ sets, t, start, night, onPlay, onClose, closeLabel }: { sets: Sets; t: Trophies; start: GameId; night?: boolean; onPlay(p: Pick): void; onClose(): void; closeLabel: string }) {
  const [id, setId] = useState(start), g = gameOf(id), [dark, setDark] = useState(night ?? g.first === 'night'), n = g.day && g.night ? dark : g.night, d = info(id, n), ls = sets[id] ?? [], chip = 'min-h-11 rounded-lg bg-sand/12 px-4 text-[15px] font-semibold transition-colors hover:bg-sand/22 aria-pressed:bg-sand aria-pressed:text-ink', rail = useRef<HTMLDivElement>(null)
  useEffect(() => { rail.current?.querySelector('[aria-pressed=true]')?.scrollIntoView({ inline: 'center', block: 'nearest' }) }, [id])
  return <div className="scroll pointer-events-auto absolute inset-0 z-20 bg-deep p-4 sm:p-8"><div role="dialog" aria-label="Choose a game" className="mx-auto max-w-5xl">
    <div className="flex items-center justify-between gap-4"><h2 className="font-display text-4xl leading-none font-semibold sm:text-5xl">Choose a game</h2><button className="btn btn-soft" onClick={onClose}>{closeLabel}</button></div>
    <div ref={rail} className="rail -mx-4 mt-4 flex gap-3 overflow-x-auto px-4 py-1 sm:mx-0 sm:px-1">{GAMES.map(q => <GameCard key={q.id} id={q.id} on={q.id === id} onPick={() => { setId(q.id); setDark(q.first === 'night') }} className="h-40 w-36 sm:h-48 sm:w-auto sm:flex-1" />)}</div>
    <div key={id} className="rise"><div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-3"><div><h3 className="font-display text-4xl leading-none font-semibold">{d.title}</h3><p className="mt-2 max-w-xl text-[17px] leading-snug">{d.about}</p></div>
      {g.day && g.night && <div role="group" aria-label="Time of day" className="flex gap-1.5"><button className={chip} aria-pressed={!n} onClick={() => setDark(false)}>Day</button><button className={chip} aria-pressed={n} onClick={() => setDark(true)}>Night</button></div>}</div>
      <ul aria-label="Places" className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">{ls.map(l => <li key={l.id}><button onClick={() => onPlay({ game: id, place: l.id, night: n })} aria-label={`Play ${l.title}`} className="flex h-full min-h-16 w-full items-center gap-3 rounded-xl bg-sand/12 px-4 py-2.5 text-left transition-colors hover:bg-sand/24"><span className="flex-1"><span className="block text-[17px] leading-tight font-semibold">{l.title}</span><span className="block text-[14px] leading-snug text-sand/80">{l.name === l.title ? '' : `${l.name}. `}{d.row(l)}</span></span>{!!t.stars[l.id] && <Stars n={t.stars[l.id]} />}</button></li>)}</ul></div>
    <p className="mt-5 text-[14px] text-sand/75">Streets, buildings, landmarks, temples and churches come from the real map. The people, decorations and game pieces are made for the game.</p></div></div>
}
