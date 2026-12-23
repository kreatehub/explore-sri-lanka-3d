// Plays a round the way a person would, using only the same inputs: a direction, and the two action buttons. Injected into the page by play-levels.mjs and promo.mjs.
window.makeBot = () => {
  const g = window.__game, G = g.round, P = g.player, L = G.level, ANG = a => Math.atan2(Math.sin(a), Math.cos(a)), near = (a, b, r) => Math.hypot(a.x - b.x, a.z - b.z) < r, by = (l, o) => [...l].sort((a, b) => Math.hypot(a.x - o.x, a.z - o.z) - Math.hypot(b.x - o.x, b.z - o.z))[0]
  let stuck = 0, bx = P.x, bz = P.z, n = 0, side = 1, away = 0, back = 0; const bot = { stuck: 0 }
  const walk = (t, dt) => { const a = Math.atan2(t.x - P.x, t.z - P.z) + (away > 0 ? 1.25 * side : 0); away -= dt; g.rig.yaw = G.id === 'dansala' ? g.rig.yaw : a; return { a, go: !near(P, t, .35) } }
  const watch = moving => { if (++n % 30 === 0) { if (moving && Math.hypot(P.x - bx, P.z - bz) < .5) { bot.stuck++; stuck++; side = -side; away = 1; back = .9 } else stuck = 0; bx = P.x; bz = P.z } }
  /** advance one frame */
  bot.step = dt => {
    let dir = null; const id = G.id
    if (id === 'santa' || id === 'taxi') {
      const q = G.path.project(P.x, P.z), v = Math.abs(G.tuk.v), t = G.path.at(q.s + 6 + v * .75), left = G.path.total - q.s, d = ANG(Math.atan2(t.x - P.x, t.z - P.z) - P.heading); let y = 1, x = Math.max(-1, Math.min(1, -d * 2.2)); const bend = Math.abs(d); if (bend > .8 && v > 6) y = -1; else if (bend > .45 && v > 8) y = 0
      if (id === 'taxi' && left < v * v / 26 + 2.5) y = v > 1 ? -1 : left > 5.5 ? .3 : 0; if (back > 0) { back -= dt; y = -1; x = -x } watch(y > 0); const m = y === 0 ? { x: 0, y: 0 } : { x: x * (y < 0 && back <= 0 ? .6 : 1), y }; for (let k = 0; k < 2; k++) G.steer(dt / 2, m)
      if (id === 'santa') { const h = by(G.homes.filter(h => !h.done && h.placed), P); if (h && near(h, P, 15)) G.act2(); if (G.charge >= 1 && bend < .2) G.act1() } else if (G.charge >= 1 && bend < .15 && left > 150) G.act1(); dir = null
    } else if (id === 'poya') {
      const f = by(G.flowers.filter(f => !f.on && f.placed && !f.skip), P), q = G.path.project(P.x, P.z), r = by(G.rests.filter(r => !r.on && r.placed), P), nx = G.lamps.find(l => !l.on); g.input.touchHold = g.input.held = G.gust > 0 && G.gust < 2.6
      let t = G.path.at(q.s + 3); if (G.stage === 'round' && nx) { const a = Math.atan2(P.z - G.tree.z, P.x - G.tree.x), b = Math.atan2(nx.z - G.tree.z, nx.x - G.tree.x), w = ANG(b - a); t = Math.abs(w) > .5 ? { x: G.tree.x + Math.cos(a + Math.sign(w) * .5) * 4.7, z: G.tree.z + Math.sin(a + Math.sign(w) * .5) * 4.7 } : nx } else if (f && (near(f, P, 7) || q.s > G.path.total - 9)) t = f; else if (r && near(r, P, 6)) t = r; if (stuck > 3 && f) { f.skip = true; stuck = 0 } dir = walk(t, dt)
    } else if (id === 'dansala') {
      const want = G.guests.filter(q => q.st === 'wait').sort((a, b) => a.t - b.t), hit = by(want.filter(q => G.tray.includes(q.food)), P), need = want.filter((q, i) => i < L.tray).map(q => q.food); let t = null; for (const f of G.tray) { const i = need.indexOf(f); if (i >= 0) need.splice(i, 1) } if (G.tray.length && !hit && want.length) G.act2()
      if (hit && (G.tray.length >= L.tray || !need.length)) t = hit; else if (need.length) { t = G.world(G.bar(need[0]), -3.6) } if (t) dir = walk(t, dt)
    }
    if (dir) { const yaw = g.rig.yaw, r = ANG(dir.a - yaw); for (let k = 0; k < 2; k++) { P.boost = G.pace; P.step(dt / 2, dir.go ? { x: Math.sin(r), y: Math.cos(r), run: true, jump: false } : { x: 0, y: 0, run: true, jump: false }, yaw) } watch(dir.go && G.gust === undefined || dir.go && G.gust < 0) } else if (id === 'dansala') P.step(dt, { x: 0, y: 0, run: true, jump: false }, g.rig.yaw)
  }
  return bot
}
