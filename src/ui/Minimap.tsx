import { useEffect, useRef, useState } from 'react'
import type { CityManifest, Landmark } from '../engine/world/format'
import type { Hud } from '../engine/Game'
import type { Mark } from '../engine/lantern/LanternGame'
const MARK: Record<Mark['k'], [string, number]> = { lamp: ['#ffb020', 7], lit: ['#fff3c4', 5], folk: ['#19b89a', 7], shadow: ['#5a35d6', 9], goal: ['#e63e6d', 12] }
import { BASE } from '../App'
const cache = new Map<string, HTMLImageElement>()
export function useMap(city: string) { const [im, set] = useState<HTMLImageElement | null>(cache.get(city) ?? null); useEffect(() => { if (im) return; const i = new Image(); i.src = `${BASE}world/${city}/minimap.webp`; i.onload = () => { cache.set(city, i); set(i) } }, [city, im]); return im }
/** heading-up radar cut from the same map data as the world */
export function Minimap({ m, hud, onOpen, size, marks }: { marks?: Mark[]; m: CityManifest; hud: Hud; onOpen(): void; size: number }) {
  const ref = useRef<HTMLCanvasElement>(null), im = useMap(m.id)
  useEffect(() => {
    const c = ref.current; if (!c || !im) return; const d = Math.min(2, devicePixelRatio || 1), S = size * d; if (c.width !== S) c.width = c.height = S; const x = c.getContext('2d')!, W = m.nx * m.tile, k = im.width / W, R = 190, z = S / 2 / R, rot = hud.yaw + Math.PI
    x.save(); x.fillStyle = '#5fa8b8'; x.fillRect(0, 0, S, S); x.translate(S / 2, S / 2); x.rotate(rot); x.scale(z, z); const q = R * 1.45, sx = hud.x - m.x0 - q, sz = hud.z - m.z0 - q; x.drawImage(im, sx * k, sz * k, 2 * q * k, 2 * q * k, -q, -q, 2 * q, 2 * q)
    for (const q of marks ?? []) { let dx = q.x - hud.x, dz = q.z - hud.z; const D = Math.hypot(dx, dz), lim = R - 13; if (D > lim) { if (q.k !== 'goal') continue; dx *= lim / D; dz *= lim / D } x.fillStyle = MARK[q.k][0]; x.strokeStyle = q.k === 'shadow' ? '#fff' : '#10262b'; x.lineWidth = 2; x.beginPath(); x.arc(dx, dz, MARK[q.k][1], 0, 7); x.fill(); x.stroke() }
    if (!marks) for (const l of m.landmarks) { let dx = l.x - hud.x, dz = l.z - hud.z; const D = Math.hypot(dx, dz), lim = R - 13; if (D > 1500) continue; const far = D > lim; if (far) { dx *= lim / D; dz *= lim / D } x.fillStyle = '#e63e6d'; x.strokeStyle = '#fff'; x.lineWidth = 2.5; x.beginPath(); x.arc(dx, dz, far ? 7 : 10, 0, 7); x.fill(); x.stroke() }
    x.restore(); x.save(); x.translate(S / 2, S / 2); const nx = Math.sin(rot) * (S / 2 - 11 * d), ny = -Math.cos(rot) * (S / 2 - 11 * d); x.fillStyle = '#10262b'; x.beginPath(); x.arc(nx, ny, 9 * d, 0, 7); x.fill(); x.fillStyle = '#fbf1dc'; x.font = `700 ${12 * d}px "Anek Latin Variable",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('N', nx, ny + d * .6)
    x.rotate(hud.yaw - hud.heading); x.fillStyle = '#10262b'; x.strokeStyle = '#fff'; x.lineWidth = 2 * d; x.beginPath(); x.moveTo(0, -10 * d); x.lineTo(7 * d, 8 * d); x.lineTo(0, 4 * d); x.lineTo(-7 * d, 8 * d); x.closePath(); x.fill(); x.stroke(); x.restore()
  }, [hud, im, m, size, marks])
  return <button onClick={onOpen} aria-label="Open the map" className="pointer-events-auto block overflow-hidden rounded-full border-[3px] border-sand/90 shadow-lg" style={{ width: size, height: size }}><canvas ref={ref} style={{ width: '100%', height: '100%' }} /></button>
}
export function CityMap({ m, hud, onTravel }: { m: CityManifest; hud: Hud | null; onTravel(l: Landmark): void }) {
  const W = m.nx * m.tile, H = m.nz * m.tile, at = (x: number, z: number) => ({ left: `${(x - m.x0) / W * 100}%`, top: `${(z - m.z0) / H * 100}%` })
  return <div><h2 className="font-display text-3xl">Map and travel</h2><p className="mt-1 mb-4 text-sand/80">Pick a landmark to go straight there.</p>
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"><div className="relative self-start overflow-hidden rounded-xl"><img src={`${BASE}world/${m.id}/minimap.webp`} alt={`Map of the playable area of ${m.id}`} className="block w-full" draggable={false} />
      {m.landmarks.map((l, i) => <button key={l.id} title={l.name} aria-label={`Travel to ${l.name}`} onClick={() => onTravel(l)} className="absolute grid h-7 w-7 -translate-1/2 place-items-center rounded-full border-2 border-white bg-[#c72655] text-[13px] font-bold text-white hover:z-10 hover:scale-125" style={at(l.x, l.z)}>{i + 1}</button>)}
      {hud && <span className="pointer-events-none absolute h-4 w-4 -translate-1/2 rounded-full border-[3px] border-white bg-ink" style={at(hud.x, hud.z)} />}</div>
      <ol className="space-y-1.5">{m.landmarks.map((l, i) => <li key={l.id}><button className="flex min-h-11 w-full items-center gap-3 rounded-lg bg-sand/8 px-3 py-1.5 text-left hover:bg-sand/18" onClick={() => onTravel(l)}><span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-[#c72655] text-[13px] font-bold">{i + 1}</span><span className="flex-1 leading-tight">{l.name}</span><span className="text-[14px] text-dune tabular-nums">{hud ? `${(Math.hypot(l.x - hud.x, l.z - hud.z) / 1000).toFixed(1)} km` : ''}</span></button></li>)}</ol></div></div>
}
