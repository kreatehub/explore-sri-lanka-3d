// Landmark data validation: every entry must be complete and must sit on its mapped source feature.
import { readFileSync } from 'node:fs'
const src = JSON.parse(readFileSync('data/landmarks.json')), need = ['id', 'name', 'city_id', 'category', 'osm', 'description', 'history', 'accuracy_status', 'model_note', 'radius'], bad = [], seen = new Set(), world = {}
for (const l of src) {
  for (const k of need) if (!l[k]) bad.push(`${l.id}: missing ${k}`)
  if (seen.has(l.id)) bad.push(`${l.id}: duplicate id`); seen.add(l.id)
  const m = world[l.city_id] ??= JSON.parse(readFileSync(`public/world/${l.city_id}/city.json`)), b = m.landmarks.find(q => q.id === l.id)
  if (!b) { bad.push(`${l.id}: not in the world build`); continue }
  const [w, s, e, n] = m.bbox; if (b.longitude < w || b.longitude > e || b.latitude < s || b.latitude > n) bad.push(`${l.id}: outside the city bounds`)
  const x = (b.longitude - m.origin.lon) * m.origin.mPerLon, z = (m.origin.lat - b.latitude) * m.origin.mPerLat; if (Math.hypot(x - b.x, z - b.z) > .5) bad.push(`${l.id}: geographic and world positions disagree`)
  if (l.model) { const f = Object.values(b.footprints)[0]; const d = Math.hypot(f.obb[0] - b.x, f.obb[1] - b.z); if (d > 6) bad.push(`${l.id}: ${d.toFixed(1)} m from its footprint`) }
  console.log(`${bad.length ? '?' : 'ok'}  ${l.id.padEnd(20)} ${b.latitude}, ${b.longitude}  ${l.accuracy_status}  ${l.osm}`)
}
if (bad.length) { console.error('\n' + bad.join('\n')); process.exit(1) } console.log(`${src.length} landmarks valid`)
