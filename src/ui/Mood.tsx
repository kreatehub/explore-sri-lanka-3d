import { useEffect, useRef, useState } from 'react'
import type { Game } from '../engine/Game'
import { DAY, isNight, NIGHT, resolve, seasonInfo, SEASONS, type SeasonId } from '../engine/season/season'
import type { Settings } from '../engine/settings'
const chip = 'min-h-11 rounded-lg px-3.5 text-[15px] font-semibold transition-colors aria-pressed:bg-sand aria-pressed:text-ink bg-sand/12 hover:bg-sand/22'
/** season and time of day, the two choices that change the whole city */
export function Mood({ s, onChange, about = true }: { s: Settings; onChange(s: Settings): void; about?: boolean }) {
  const now = resolve(s.season), night = isNight(s.hour)
  return <div className="text-left"><div role="group" aria-label="Season" className="flex flex-wrap gap-1.5">{SEASONS.map(q => <button key={q.id} className={chip} aria-pressed={now === q.id} onClick={() => onChange({ ...s, season: q.id })}>{q.name}</button>)}</div>
    <div role="group" aria-label="Time of day" className="mt-1.5 flex gap-1.5"><button className={chip} aria-pressed={!night} onClick={() => onChange({ ...s, hour: DAY, cycle: false })}>Day</button><button className={chip} aria-pressed={night} onClick={() => onChange({ ...s, hour: NIGHT, cycle: false })}>Night</button></div>
    {about && <p className="mt-2 max-w-xs text-[14px] leading-snug text-sand/85">{seasonInfo(now).about}</p>}</div>
}
/** a string of lights along the top of the page */
export function Garland({ season }: { season: SeasonId }) {
  if (season === 'everyday' || season === 'poya') return null
  const C = season === 'christmas' ? ['#ff4d4d', '#ffc84a', '#46e07a', '#58b0ff', '#ff7ab8'] : ['#ffb347', '#ff6f5e', '#ffe08a', '#6fd9bd'], n = 40, W = 1600, seg = 200, y = (x: number) => { const t = (x % seg) / seg; return 6 + 92 * t * (1 - t) }
  return <svg aria-hidden viewBox={`0 0 ${W} 48`} preserveAspectRatio="xMidYMin slice" className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-12 w-full"><path d={Array.from({ length: W / seg }, (_, i) => `${i ? '' : 'M0 6'}Q${i * seg + seg / 2} 52 ${(i + 1) * seg} 6`).join('')} fill="none" stroke="#0a2a22" strokeWidth="2" />
    {Array.from({ length: n }, (_, i) => { const x = (i + .5) * W / n, q = y(x), c = C[i % C.length]; return <g key={i} className="twinkle" style={{ animationDelay: `${(i * 37) % 24 / 10}s` }}><circle cx={x} cy={q + 8} r="11" fill={c} opacity=".28" />{season === 'christmas' ? <ellipse cx={x} cy={q + 8} rx="4" ry="6" fill={c} /> : <path d={`M${x} ${q + 1}l6 7-6 7-6-7Z`} fill={c} />}</g> })}</svg>
}
const URL_ = 'kreatehub.github.io/explore-sri-lanka-3d'
async function compose(g: Game, w: number, h: number, greet: string) {
  const c = g.still(w, h), x = c.getContext('2d')!, k = Math.min(w, h) / 1080; await document.fonts?.ready; const top = x.createLinearGradient(0, 0, 0, h * .3); top.addColorStop(0, 'rgba(4,20,28,.78)'); top.addColorStop(1, 'rgba(4,20,28,0)'); x.fillStyle = top; x.fillRect(0, 0, w, h * .3); const bot = x.createLinearGradient(0, h * .86, 0, h); bot.addColorStop(0, 'rgba(4,20,28,0)'); bot.addColorStop(1, 'rgba(4,20,28,.8)'); x.fillStyle = bot; x.fillRect(0, h * .86, w, h * .14)
  x.fillStyle = '#fbf1dc'; x.textAlign = 'center'; x.textBaseline = 'top'; let f = 112 * k; const set = (q: number) => { x.font = `600 ${q}px "Gemunu Libre","Trebuchet MS",sans-serif` }, [a, b] = greet.split(/ (?=(?:from|in) Colombo)/); set(f); while (x.measureText(a).width > w * .88) set(f *= .94); x.fillText(a, w / 2, 58 * k); set(f * .56); x.fillText(b ?? '', w / 2, 58 * k + f * 1.02); x.textBaseline = 'bottom'; x.font = `600 ${30 * k}px "Anek Latin Variable",sans-serif`; x.fillText(URL_, w / 2, h - 34 * k); return c
}
/** turn the view on screen into a card to save or share */
export function Postcard({ game, season, onClose }: { game: Game; season: SeasonId; onClose(): void }) {
  const [wide, setWide] = useState(false), [url, setUrl] = useState(''), blob = useRef<Blob | null>(null), greet = seasonInfo(season).greet, name = `colombo-${season}.jpg`
  useEffect(() => { let off = false, u = ''; void compose(game, wide ? 1920 : 1080, wide ? 1080 : 1350, greet).then(c => c.toBlob(b => { if (off || !b) return; blob.current = b; setUrl(u = URL.createObjectURL(b)) }, 'image/jpeg', .93)); return () => { off = true; if (u) URL.revokeObjectURL(u) } }, [game, wide, greet])
  const file = () => new File([blob.current!], name, { type: 'image/jpeg' }), can = typeof navigator.canShare === 'function' && !!blob.current && navigator.canShare({ files: [file()] })
  return <div className="absolute inset-0 z-20 grid place-items-center bg-deep/80 p-4" onClick={onClose}><div role="dialog" aria-label="Postcard" className="rise flex max-h-full w-full max-w-lg flex-col gap-3 rounded-2xl bg-sea p-4" onClick={e => e.stopPropagation()}>
    <div className="grid min-h-0 place-items-center" style={{ height: '62vh' }}>{url && <img src={url} alt={`Postcard: ${greet}`} className="max-h-full max-w-full rounded-lg object-contain" style={{ maxHeight: '62vh' }} />}</div>
    <div className="flex flex-wrap gap-2"><button className="pick" aria-pressed={!wide} onClick={() => setWide(false)}>Tall</button><button className="pick" aria-pressed={wide} onClick={() => setWide(true)}>Wide</button><span className="flex-1" />{can && <button className="btn btn-main" onClick={() => void navigator.share({ files: [file()], text: greet, url: `https://${URL_}/?season=${season}` }).catch(() => {})}>Share</button>}<a className={`btn grid place-items-center ${can ? 'btn-soft' : 'btn-main'}`} href={url || undefined} download={name}>Save picture</a><button className="btn btn-soft" onClick={onClose}>Close</button></div></div></div>
}
