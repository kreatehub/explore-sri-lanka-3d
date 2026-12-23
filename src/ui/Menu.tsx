import { useState } from 'react'
import type { Hud } from '../engine/Game'
import type { CityManifest, Landmark } from '../engine/world/format'
import type { Settings, Weather, QualityName } from '../engine/settings'
import type { Progress, Spot } from '../services/progress'
import { PEOPLE, PLAYABLE } from '../engine/people/library'
import { BASE } from '../App'
import { About } from './About'
import { CityMap } from './Minimap'
export type Tab = 'map' | 'settings' | 'character' | 'saved' | 'controls' | 'about'
interface P { tab: Tab; setTab(t: Tab): void; m: CityManifest; hud: Hud | null; settings: Settings; onSettings(s: Settings): void; progress: Progress; onSave(): void; onForget(id: string): void; onSpot(s: Spot): void; onTravel(l: Landmark): void; onResume(): void; onExit(): void; city: string }
const clock = (h: number) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.floor(h % 1 * 60)).padStart(2, '0')}`
function Pick<T extends string | number>({ label, v, opts, on }: { label: string; v: T | null; opts: [T, string][]; on(v: T): void }) { return <fieldset><legend className="mb-1.5 font-semibold">{label}</legend><div className="flex flex-wrap gap-2">{opts.map(([k, t]) => <button key={k} className="pick" aria-pressed={v === k} onClick={() => on(k)}>{t}</button>)}</div></fieldset> }
export function Menu(p: P) {
  const { settings: s, onSettings: set } = p, [saved, setSaved] = useState(false)
  const tabs: [Tab, string][] = [['map', 'Map and travel'], ['saved', 'Saved places'], ['settings', 'Settings'], ['character', 'Character'], ['controls', 'Controls'], ['about', 'What is real here']]
  return <div className="pointer-events-auto absolute inset-0 z-20 flex flex-col bg-deep/60 sm:flex-row" role="dialog" aria-modal="true" aria-label="Pause menu">
    <nav className="flex flex-none flex-col gap-1.5 bg-sea p-4 sm:w-64 sm:p-6"><p className="hidden font-display text-4xl leading-none font-semibold sm:mb-4 sm:block">{p.city}</p>
      <button autoFocus className="btn btn-main text-left" onClick={p.onResume}>Resume</button>
      <div className="rail flex gap-1.5 overflow-x-auto sm:mt-3 sm:flex-col">{tabs.map(([k, t]) => <button key={k} aria-current={p.tab === k} className={`min-h-11 flex-none rounded-lg px-3.5 text-left ${p.tab === k ? 'bg-sand font-semibold text-ink' : 'hover:bg-sand/12'}`} onClick={() => p.setTab(k)}>{t}</button>)}</div>
      <button className="btn btn-soft mt-1 text-left sm:mt-auto" onClick={p.onExit}>Leave for city selection</button></nav>
    <section className="scroll min-h-0 flex-1 bg-sea/92 p-5 sm:p-8 sm:pl-9" key={p.tab}><div className="mx-auto max-w-4xl">
      {p.tab === 'map' && <CityMap m={p.m} hud={p.hud} onTravel={p.onTravel} />}
      {p.tab === 'saved' && <div><h2 className="font-display text-3xl">Saved places</h2><p className="mt-1 mb-4 text-sand/80">Kept in this browser.</p><button className="btn btn-main" disabled={saved} onClick={() => { p.onSave(); setSaved(true) }}>{saved ? 'Saved' : 'Save where I am standing'}</button>
        <ul className="mt-5 max-w-xl space-y-2">{p.progress.saved_locations.map(q => <li key={q.id} className="flex items-center gap-2 rounded-lg bg-sand/8 py-1 pr-1 pl-4"><span className="flex-1">{q.label}</span><button className="btn btn-soft" onClick={() => p.onSpot(q)}>Go there</button><button className="btn hover:bg-sand/12" aria-label={`Remove ${q.label}`} onClick={() => p.onForget(q.id)}>Remove</button></li>)}</ul></div>}
      {p.tab === 'settings' && <div className="space-y-6"><h2 className="font-display text-3xl">Settings</h2>
        <Pick<QualityName> label="Graphics" v={s.quality} opts={[['low', 'Low'], ['medium', 'Medium'], ['high', 'High']]} on={quality => set({ ...s, quality })} />
        <Pick<number> label="Time of day" v={s.cycle ? null : s.hour} opts={[[8.5, 'Morning'], [12.5, 'Midday'], [17.75, 'Sunset'], [21, 'Night']]} on={hour => set({ ...s, hour, cycle: false })} />
        <label className="block max-w-md">Set the clock: {clock(s.hour)}<input type="range" min={0} max={23.9} step={.1} value={s.hour} onChange={e => set({ ...s, hour: +e.target.value })} /></label>
        <label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="h-5 w-5 accent-[var(--color-lotus)]" checked={s.cycle} onChange={e => set({ ...s, cycle: e.target.checked, hour: p.hud?.hour ?? s.hour })} />Let time pass, one hour each minute</label>
        <Pick<Weather> label="Weather (simulated)" v={s.weather} opts={[['clear', 'Clear'], ['cloudy', 'Cloudy'], ['rain', 'Rain'], ['haze', 'Haze']]} on={weather => set({ ...s, weather })} />
        <div className="grid max-w-2xl gap-5 sm:grid-cols-2"><label>Field of view: {s.fov}°<input type="range" min={50} max={85} value={s.fov} onChange={e => set({ ...s, fov: +e.target.value })} /></label><label>Look speed: {s.sensitivity.toFixed(1)}<input type="range" min={.3} max={2.5} step={.1} value={s.sensitivity} onChange={e => set({ ...s, sensitivity: +e.target.value })} /></label><label>Sound: {Math.round(s.volume * 100)}%<input type="range" min={0} max={1} step={.05} value={s.volume} onChange={e => set({ ...s, volume: +e.target.value, sound: +e.target.value > 0 })} /></label><label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="h-5 w-5 accent-[var(--color-lotus)]" checked={s.invertY} onChange={e => set({ ...s, invertY: e.target.checked })} />Invert up and down</label></div>
        <label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="h-5 w-5 accent-[var(--color-lotus)]" checked={s.people} onChange={e => set({ ...s, people: e.target.checked })} />Show people in the streets (simulated, not live)</label></div>}
      {p.tab === 'character' && <div><h2 className="font-display text-3xl">Character</h2><p className="mt-1 mb-4 text-sand/80">Each person moves with real motion capture.</p>
        <div className="grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">{PLAYABLE.map(k => <button key={k} aria-pressed={s.person === k} className={`overflow-hidden rounded-xl bg-dune/90 text-left text-ink ring-inset ${s.person === k ? 'outline-4 outline-lotus' : 'hover:bg-sand'}`} onClick={() => set({ ...s, person: k })}><img src={`${BASE}people/${k}.webp`} alt="" className="mx-auto aspect-[3/4] w-full object-cover object-top" /><span className="block px-3 pt-1.5 pb-2.5 text-[15px] font-semibold">{PEOPLE[k].label}</span></button>)}</div></div>}
      {p.tab === 'controls' && <div><h2 className="mb-4 font-display text-3xl">Controls</h2><dl className="grid max-w-xl grid-cols-[auto_1fr] gap-x-6 gap-y-3">{[['W A S D', 'Walk'], ['Shift', 'Run'], ['Space', 'Jump'], ['Mouse', 'Look around. Click the view to capture the mouse, or just drag.'], ['Wheel', 'Move the camera closer or further'], ['E', 'Read about a landmark'], ['F', 'Switch between third and first person'], ['1 2 3 4', 'Wave, take a photo, phone, dance. People nearby wave back.'], ['M', 'Open the map'], ['Esc', 'Pause']].map(([a, b]) => <div key={a} className="contents"><dt className="font-display text-xl font-semibold text-lotus">{a}</dt><dd className="self-center">{b}</dd></div>)}</dl><p className="mt-5 text-sand/80">On a touch screen, use the left stick to walk and drag anywhere else to look.</p></div>}
      {p.tab === 'about' && <About m={p.m} />}
    </div></section></div>
}
