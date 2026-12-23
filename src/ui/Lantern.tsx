import type { Level, PlayState } from '../engine/lantern/LanternGame'
import type { Settings } from '../engine/settings'
import { resolve, SEASONS } from '../engine/season/season'
import type { Trophies } from '../services/progress'
export const unlocked = (ls: Level[], t: Trophies, i: number) => i === 0 || !!t.stars[ls[i - 1].id]
export const nextLevel = (ls: Level[], t: Trophies) => ls.find((l, i) => unlocked(ls, t, i) && !t.stars[l.id]) ?? ls[0]
const Stars = ({ n, big = false }: { n: number; big?: boolean }) => <span role="img" aria-label={`${n} of 3 stars`} className={`tracking-wider ${big ? 'text-6xl' : 'text-lg'}`}>{[0, 1, 2].map(i => <span key={i} className={i < n ? 'text-[#ffc255]' : 'text-sand/20'}>★</span>)}</span>
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export function LanternHud({ s, name, touch }: { s: PlayState; name: string; touch: boolean }) {
  const low = s.flame < 25, ready = s.parade >= s.need
  return <>
    <div className="pointer-events-none absolute inset-0" style={{ boxShadow: `inset 0 0 ${120 + s.hurt * 120}px rgb(${s.hurt > .05 ? '90 60 220' : '0 0 0'} / ${.35 + s.hurt * .5})` }} />
    <div className="absolute top-4 left-4 w-[min(46vw,300px)] shade sm:top-6 sm:left-6">
      <p className="flex justify-between text-[15px] font-semibold"><span>Flame</span><span className="tabular-nums">{Math.ceil(s.flame)}</span></p>
      <div role="meter" aria-label="Flame" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.ceil(s.flame)} className={`mt-1 h-4 overflow-hidden rounded-full bg-deep/80 ring-2 ${low ? 'ring-lotus' : 'ring-sand/40'}`}><div className="h-full rounded-full transition-[width] duration-150" style={{ width: `${s.flame}%`, background: low ? '#ff5d5d' : 'linear-gradient(90deg,#ff8a3c,#ffd76b)' }} /></div>
      <p className="mt-2 font-display text-3xl leading-none font-semibold sm:text-4xl"><span className={ready ? 'text-[#8fe3d0]' : ''}>{s.parade}/{s.need}</span> <span className="text-xl sm:text-2xl">in your parade</span></p>
      <p className="mt-1 text-[15px] text-sand/90">{s.lit}/{s.lamps} lanterns lit</p>
    </div>
    {s.phase === 'run' && <div className={`absolute left-1/2 flex -translate-x-1/2 flex-col items-center shade ${touch ? 'top-40' : 'top-6'}`}>
      <svg viewBox="-20 -20 40 40" className="h-12 w-12" style={{ transform: `rotate(${s.bearing}rad)` }} aria-hidden><path d="M0-17 13 13 0 6-13 13Z" fill={ready ? '#8fe3d0' : '#ffc255'} stroke="#04232b" strokeWidth="2" /></svg>
      <p className="w-max max-w-[60vw] text-center text-[15px] font-semibold">{name}, {Math.round(s.dist)} m</p></div>}
    {s.toast && <p key={s.toastN} role="status" className={`toast absolute left-1/2 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl bg-deep/80 px-5 py-2.5 text-center text-[17px] font-semibold ${touch ? 'top-60' : 'bottom-24'}`}>{s.toast}</p>}
    {!touch && s.phase === 'run' && s.time < 30 && <p className="absolute bottom-6 left-1/2 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 text-[15px] shade"><b>WASD</b> run, <b>Q</b> call people, <b>E</b> flash shadows, <b>Space</b> jump</p>}
  </>
}
const Panel = ({ label, children }: { label: string; children: React.ReactNode }) => <div className="absolute inset-0 z-20 grid place-items-center bg-deep/55 p-4"><div role="dialog" aria-label={label} className="scroll rise max-h-full w-full max-w-md rounded-2xl bg-sea p-6 text-center">{children}</div></div>

export function Result({ s, level, best, next, onNext, onAgain, onLevels, onExplore }: { s: PlayState; level: Level; best: number; next: Level | null; onNext(): void; onAgain(): void; onLevels(): void; onExplore(): void }) {
  const won = s.phase === 'won', G = [['Reached the landmark', s.goals.reach], ['Lit 8 in 10 lanterns', s.goals.lamps], ['Gathered 3 in 4 people', s.goals.crowd]] as const
  return <div className={`absolute inset-0 z-20 grid p-4 ${won ? 'place-items-end sm:place-items-center sm:justify-items-end sm:pr-10' : 'place-items-center bg-deep/60'}`}><div role="dialog" aria-label={won ? 'Level complete' : 'Level failed'} className="scroll rise max-h-full w-full max-w-md rounded-2xl bg-sea/92 p-6 text-center">
    <h2 className="font-display text-4xl leading-none font-semibold">{won ? `${level.name} is lit` : 'Your flame went out'}</h2>
    {won ? <><p className="mt-3"><Stars n={s.stars} big /></p><ul className="mx-auto mt-2 w-max text-left text-[16px]">{G.map(([t, ok]) => <li key={t} className={ok ? '' : 'text-sand/55'}><span aria-hidden className="mr-2">{ok ? '★' : '☆'}</span>{t}<span className="sr-only">{ok ? ', done' : ', not done'}</span></li>)}</ul></> : <p className="mt-3 leading-snug text-sand/85">Every lantern you light feeds your flame. Go from one to the next, and flash only when a shadow is close.</p>}
    <dl className="mt-4 grid grid-cols-3 gap-2 text-[14px]">{[['Score', s.score.toLocaleString('en')], ['Best', best.toLocaleString('en')], ['Time', clock(s.time)]].map(([k, v]) => <div key={k} className="rounded-xl bg-deep/60 py-2"><dt className="text-dune">{k}</dt><dd className="font-display text-2xl leading-tight font-semibold tabular-nums">{v}</dd></div>)}</dl>
    <div className="mt-5 grid gap-2.5">{won && next && <button autoFocus className="btn btn-main" onClick={onNext}>Next: {next.name}</button>}<button autoFocus={!won} className={`btn ${won && next ? 'btn-soft' : 'btn-main'}`} onClick={onAgain}>{won ? 'Play again' : 'Try again'}</button><div className="grid grid-cols-2 gap-2.5"><button className="btn btn-soft" onClick={onLevels}>Levels</button><button className="btn btn-soft" onClick={onExplore}>Explore freely</button></div></div>
  </div></div>
}
export const Pause = ({ onResume, onAgain, onLevels, onSettings, onExplore, onExit }: Record<'onResume' | 'onAgain' | 'onLevels' | 'onSettings' | 'onExplore' | 'onExit', () => void>) => <Panel label="Paused"><h2 className="font-display text-4xl font-semibold">Paused</h2><div className="mt-5 grid gap-2.5"><button autoFocus className="btn btn-main" onClick={onResume}>Keep playing</button><button className="btn btn-soft" onClick={onAgain}>Start this level again</button><button className="btn btn-soft" onClick={onLevels}>Levels</button><button className="btn btn-soft" onClick={onSettings}>Settings</button><button className="btn btn-soft" onClick={onExplore}>Explore freely</button><button className="btn btn-soft" onClick={onExit}>City selection</button></div></Panel>

export function Levels({ levels, t, s, onSettings, onPick, onClose }: { s: Settings; onSettings(s: Settings): void; levels: Level[]; t: Trophies; onPick(l: Level): void; onClose(): void }) {
  return <div className="scroll absolute inset-0 z-20 bg-deep/85 p-4 sm:p-8"><div role="dialog" aria-label="Lights of Colombo" className="rise mx-auto max-w-3xl">
    <h2 className="font-display text-5xl leading-none font-semibold sm:text-6xl">Lights of Colombo</h2><p className="mt-3 max-w-xl text-[17px] leading-snug">The power is out. Run the real streets with your lantern, light the way, gather a parade and switch each landmark back on.</p>
    <div role="group" aria-label="Season" className="mt-4 flex flex-wrap gap-1.5">{SEASONS.map(q => <button key={q.id} className="pick" aria-pressed={resolve(s.season) === q.id} onClick={() => onSettings({ ...s, season: q.id })}>{q.name}</button>)}</div>
    <ol className="mt-5 grid gap-2.5 sm:grid-cols-2">{levels.map((l, i) => { const open = unlocked(levels, t, i); return <li key={l.id}><button disabled={!open} onClick={() => onPick(l)} aria-label={`Level ${i + 1}, ${l.name}${open ? '' : ', locked'}`} className={`flex min-h-16 w-full items-center gap-4 rounded-xl px-4 py-2.5 text-left ${open ? 'bg-sand/12 hover:bg-sand/22' : 'bg-sand/5 text-sand/45'}`}><span className="font-display text-4xl font-semibold tabular-nums">{i + 1}</span><span className="flex-1"><span className="block text-[17px] leading-tight font-semibold">{l.name}</span><span className="block text-[14px] opacity-80">{open ? `${l.length} m, bring ${l.need} people` : `Light ${levels[i - 1].name} first`}</span></span>{open && <Stars n={t.stars[l.id] ?? 0} />}</button></li> })}</ol>
    <button className="btn btn-soft mt-5" onClick={onClose}>Explore freely instead</button>
    <p className="mt-4 text-[14px] text-sand/75">Streets, buildings and landmarks come from the real map. The power cut, decorations, people, lanterns and shadows are part of the game.</p></div></div>
}
