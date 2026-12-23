// Plays every level of one seasonal game to the end with a bot, faster than real time. node scripts/play-games.mjs <santa|dansala|poya|taxi> <hour> [levels, e.g. 1,2] [shotdir] [url]
import { createRequire } from 'node:module'; import { readFileSync } from 'node:fs'; const { chromium } = createRequire('/')('playwright'), [id, hour = '20.6', only, shots, url = 'http://localhost:5199/'] = process.argv.slice(2), S = { santa: 'christmas', dansala: 'vesak', poya: 'poya', taxi: 'everyday' }[id]
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 960, height: 540 } }); let bad = 0; p.on('pageerror', e => { bad++; console.log('ERROR', e.message) })
await p.addInitScript(s => localStorage.setItem('esl3d.settings', JSON.stringify({ quality: 'medium', sound: false, season: s[0], hour: +s[1] })), [S, hour]); await p.goto(url); await p.getByRole('button', { name: /^Play / }).dispatchEvent('click'); await p.waitForFunction(() => window.__game?.round && !window.__game.paused, null, { timeout: 60000 }); await p.evaluate(readFileSync(new URL('bot.js', import.meta.url), 'utf8'))
const list = only && only !== 'all' ? only.split(',').map(n => n - 1) : [0, 1, 2, 3, 4, 5]
for (const i of list) {
  const r = await p.evaluate(async ([id, i]) => {
    const g = window.__game, w = g.world, all = await (await fetch('world/colombo/games.json')).json(); g.stop(); await g.begin({ ...all[id][i], game: id }); let T = performance.now(); g.last = T; const bot = makeBot(), dt = 1 / 24, rn = g.renderer.render, poll = g.input.poll, idle = () => {}, G = g.round, lost = []; let gone = 0
    g.input.poll = () => { g.input.move.x = g.input.move.y = 0 }; g.renderer.render = idle; const t0 = performance.now(); let n = 0
    for (; n < 24 * 900 && (G.phase === 'run' || G.phase === 'ending'); n++) {
      const P = g.player, h = P.heading; if (G.drives) for (let k = 0; k < 200 && !w.groundAt(P.x + Math.sin(h) * 40, P.z + Math.cos(h) * 40); k++) { w.update?.(P.x, P.z); await new Promise(r => setTimeout(r, 10)); if (k > 60) break }
      if (G.phase === 'run') bot.step(dt); const st = G.steer; if (st) G.steer = idle; const ps = P.step; P.step = idle; T += dt * 1000; g.frame(T); if (st) delete G.steer; delete P.step; if (n % 12 === 0) await new Promise(r => setTimeout(r, 0)); if (G.phase === 'ending' && G.endT > 5) break
    }
    g.renderer.render = rn; g.input.poll = poll; T += 40; g.last = T; const s = G.state(0); g.emit(); G.camera(); g.renderer.render(g.scene, g.cam)
    return { level: G.level.id, phase: G.phase, stars: s.stars, have: `${s.have}/${s.need}`, meter: s.meter.text, secs: Math.round(s.time), score: s.score, stuck: bot.stuck, goals: s.goals.map(g => +g[1]).join(''), low: G.low && Math.round(G.low), missed: G.missed, left: G.flowers?.filter(f => !f.on).map(f => [G.flowers.indexOf(f), Math.round(f.x), Math.round(f.z), +G.path.project(f.x, f.z).d.toFixed(1), Math.round(G.path.project(f.x, f.z).s)].join()).join(' '), wall: Math.round((performance.now() - t0) / 1000) } }, [id, i])
  if (r.phase === 'lost') bad++; console.log(JSON.stringify(r)); if (shots) { await p.waitForTimeout(100); await p.screenshot({ path: `${shots}/${id}_${+hour > 18 ? 'n' : 'd'}_end${i + 1}.png` }) }
}
await b.close(); process.exit(bad ? 1 : 0)
