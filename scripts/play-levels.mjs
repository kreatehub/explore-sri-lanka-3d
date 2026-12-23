// A bot plays every level of Lights of Colombo at real speed through the real collision. node scripts/play-levels.mjs [url] [first] [last]
import { createRequire } from 'node:module'; const { chromium } = createRequire('/')('playwright'), [url = 'http://localhost:5199/', from = '1', to = '9'] = process.argv.slice(2)
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 320, height: 200 } }), errs = []; p.on('pageerror', e => errs.push(e.message)); let bad = 0
await p.addInitScript(() => localStorage.setItem('esl3d.settings', JSON.stringify({ quality: 'low', sound: false, season: 'everyday', hour: 20.6 }))); await p.goto(url); await p.getByRole('button', { name: 'Play Lights of Colombo' }).click(); await p.waitForFunction(() => window.__game?.round && !window.__game.paused, null, { timeout: 90000 })
for (let i = +from - 1; i < +to; i++) {
  const r = await p.evaluate(async i => {
    const g = window.__game, ls = await (await fetch('world/colombo/lantern.json')).json(), l = ls[i]; g.stop(); await g.begin(l); const G = g.round, P = g.player, R = l.route, dt = 1 / 30; let k = 1, stuck = 0, side = 1, low = 100, lost = 0, was = 0, jam = 0, bx = 0, bz = 0, away = 0; G.nag = 1e9
    for (let n = 0; n < 30 * 400 && G.phase === 'run'; n++) {
      if (n % 12 === 0) { g.world.update(P.x, P.z); await new Promise(r => setTimeout(r, 0)) }
      while (k < R.length - 1 && Math.hypot(R[k][0] - P.x, R[k][1] - P.z) < 3) k++
      const near = (o, r) => Math.hypot(o.x - P.x, o.z - P.z) < r, lamp = G.lamps.find(q => !q.on && q.placed && !q.skip && near(q, 14)), last = k === R.length - 1 && near({ x: R[k][0], z: R[k][1] }, 20)
      const missing = G.line.length < l.need && last ? G.folk.filter(f => !f.follow && f.placed).sort((a, b) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(b.x - P.x, b.z - P.z))[0] : null
      const t = missing ?? lamp ?? { x: R[k][0], z: R[k][1] }; if (G.folk.some(f => !f.follow && f.placed && near(f, 15))) G.call(); if (G.shades.some(s => !s.dying && near(s, 7)) && G.flame > 25) G.flash()
      const a = Math.atan2(t.x - P.x, t.z - P.z) + (away > 0 ? 1.3 * side : 0); away -= dt; P.boost = 1.15; P.step(dt / 2, { x: 0, y: 1, run: true, jump: false }, a); P.step(dt / 2, { x: 0, y: 1, run: true, jump: false }, a); G.update(dt)
      if (n % 30 === 29) { if (Math.hypot(P.x - bx, P.z - bz) < 1.5) { stuck++; jam++; side = -side; away = 1.2; if (lamp && jam % 3 === 0) lamp.skip = true } bx = P.x; bz = P.z }
      low = Math.min(low, G.flame); if (G.line.length < was) lost++; was = G.line.length
    }
    const s = G.state(0), y = Math.max(...G.lamps.map(q => Math.abs(q.y - P.y))); return { l: l.name, phase: G.phase, t: Math.round(G.time), flame: Math.round(G.flame), low: Math.round(low), lit: `${s.lit}/${s.lamps}`, parade: `${s.parade}/${l.need} of ${s.folk}`, stars: s.stars, score: s.score, stolen: lost, kills: G.kills, stuck, left: Math.round(s.dist), unplaced: G.lamps.concat(G.folk).filter(q => !q.placed).length, y: +y.toFixed(1) }
  }, i); if (r.phase !== 'ending') bad++; console.log(r.phase === 'ending' ? 'PASS' : 'FAIL', JSON.stringify(r))
}
console.log('errors', errs); await b.close(); process.exit(bad || errs.length ? 1 : 0)
