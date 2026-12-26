import { clock, type Level, type PlayState } from '../engine/games/Round'
import type { Info } from '../engine/games/info'
export const Stars = ({ n, big = false }: { n: number; big?: boolean }) => <span role="img" aria-label={`${n} of 3 stars`} className={`flex-none tracking-wider ${big ? 'text-6xl' : 'text-lg'}`}>{[0, 1, 2].map(i => <span key={i} className={i < n ? 'text-[#ffc255]' : 'text-sand/20'}>★</span>)}</span>

export function RoundHud({ s, info, touch }: { s: PlayState; info: Info; touch: boolean }) {
  const low = s.meter.v < 25, ready = s.have >= s.need
  return <>
    <div className="pointer-events-none absolute inset-0" style={{ boxShadow: `inset 0 0 ${90 + s.hurt * 130}px rgb(${s.hurt > .05 ? '90 60 220' : '0 0 0'} / ${.25 + s.hurt * .5})` }} />
    <div className="absolute top-3 left-3 w-[min(48vw,316px)] rounded-xl bg-deep/55 p-2.5 sm:top-5 sm:left-5">
      <p className="flex justify-between text-[15px] font-semibold"><span>{s.meter.name}</span><span className="tabular-nums">{s.meter.text}</span></p>
      <div role="meter" aria-label={s.meter.name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(s.meter.v)} aria-valuetext={s.meter.text} className={`mt-1 h-4 overflow-hidden rounded-full bg-deep/80 ring-2 ${low ? 'ring-lotus' : 'ring-sand/40'}`}><div className="h-full rounded-full transition-[width] duration-150" style={{ width: `${s.meter.v}%`, background: low ? '#ff5d5d' : 'linear-gradient(90deg,#ff8a3c,#ffd76b)' }} /></div>
      <p className="mt-2 font-display text-3xl leading-none font-semibold sm:text-4xl"><span className={ready ? 'text-[#8fe3d0]' : ''}>{s.have}/{s.need}</span> <span className="text-xl sm:text-2xl">{s.what}</span></p>
      <p className="mt-1 text-[15px] text-sand/90">{s.note}</p>
    </div>
    {s.phase === 'run' && <div className={`absolute left-1/2 flex -translate-x-1/2 flex-col items-center shade ${touch ? 'top-40' : 'top-6'}`}>
      <svg viewBox="-20 -20 40 40" className="h-12 w-12" style={{ transform: `rotate(${s.bearing}rad)` }} aria-hidden><path d="M0-17 13 13 0 6-13 13Z" fill={ready ? '#8fe3d0' : '#ffc255'} stroke="#04232b" strokeWidth="2" /></svg>
      <p className="w-max max-w-[60vw] rounded-lg bg-deep/60 px-2.5 py-0.5 text-center text-[15px] font-semibold">{s.goal}{s.dist !== null && `, ${Math.round(s.dist)} m`}</p></div>}
    {s.toast && <p key={s.toastN} role="status" className={`toast absolute left-1/2 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl bg-deep/80 px-5 py-2.5 text-center text-[17px] font-semibold ${touch ? 'top-60' : 'bottom-24'}`}>{s.toast}</p>}
    {!touch && s.phase === 'run' && s.time < 30 && <p className="absolute bottom-6 left-1/2 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 text-center text-[15px] shade">{info.keys}</p>}
  </>
}
const Panel = ({ label, children }: { label: string; children: React.ReactNode }) => <div className="absolute inset-0 z-20 grid place-items-center bg-deep/55 p-4"><div role="dialog" aria-label={label} className="scroll rise max-h-full w-full max-w-md rounded-2xl bg-sea p-6 text-center">{children}</div></div>

export function Result({ s, info, level, best, next, onNext, onAgain, onLevels, onExplore }: { s: PlayState; info: Info; level: Level; best: number; next: Level | null; onNext(): void; onAgain(): void; onLevels(): void; onExplore(): void }) {
  const won = s.phase === 'won'
  return <div className={`absolute inset-0 z-20 grid p-4 ${won ? 'place-items-end sm:place-items-center sm:justify-items-end sm:pr-10' : 'place-items-center bg-deep/60'}`}><div role="dialog" aria-label={won ? 'You won' : 'Try again'} className="scroll rise max-h-full w-full max-w-md rounded-2xl bg-sea/92 p-6 text-center">
    <h2 className="font-display text-4xl leading-none font-semibold">{won ? info.won(level.name) : info.lost}</h2>
    {won ? <><p className="mt-3 grid place-items-center"><Stars n={s.stars} big /></p><ul className="mx-auto mt-2 w-max text-left text-[16px]">{s.goals.map(([t, ok]) => <li key={t} className={ok ? '' : 'text-sand/55'}><span aria-hidden className="mr-2">{ok ? '★' : '☆'}</span>{t}<span className="sr-only">{ok ? ', done' : ', not done'}</span></li>)}</ul></> : <p className="mt-3 leading-snug text-sand/85">{info.tip}</p>}
    <dl className="mt-4 grid grid-cols-3 gap-2 text-[14px]">{[['Score', s.score.toLocaleString('en')], ['Best', best.toLocaleString('en')], ['Time', clock(s.time)]].map(([k, v]) => <div key={k} className="rounded-xl bg-deep/60 py-2"><dt className="text-dune">{k}</dt><dd className="font-display text-2xl leading-tight font-semibold tabular-nums">{v}</dd></div>)}</dl>
    <div className="mt-5 grid gap-2.5">{won && next && <button autoFocus className="btn btn-main" onClick={onNext}>Next: {next.title}</button>}<button autoFocus={!won} className={`btn ${won && next ? 'btn-soft' : 'btn-main'}`} onClick={onAgain}>{won ? 'Play again' : 'Try again'}</button><div className="grid grid-cols-2 gap-2.5"><button className="btn btn-soft" onClick={onLevels}>All games</button><button className="btn btn-soft" onClick={onExplore}>Explore freely</button></div></div>
  </div></div>
}
export const Pause = ({ onResume, onAgain, onLevels, onSettings, onExplore, onExit }: Record<'onResume' | 'onAgain' | 'onLevels' | 'onSettings' | 'onExplore' | 'onExit', () => void>) => <Panel label="Paused"><h2 className="font-display text-4xl font-semibold">Paused</h2><div className="mt-5 grid gap-2.5"><button autoFocus className="btn btn-main" onClick={onResume}>Keep playing</button><button className="btn btn-soft" onClick={onAgain}>Start this level again</button><button className="btn btn-soft" onClick={onLevels}>All games</button><button className="btn btn-soft" onClick={onSettings}>Settings</button><button className="btn btn-soft" onClick={onExplore}>Explore freely</button><button className="btn btn-soft" onClick={onExit}>City selection</button></div></Panel>

