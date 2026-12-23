// Dev helper: open the app, run steps, save screenshots. node scripts/shot.mjs <outdir> <scenario>
import { createRequire } from 'node:module'; const { chromium } = createRequire('/')('playwright')
const [out, name = 'street', url = 'http://localhost:5199/'] = process.argv.slice(2), mobile = name === 'mobile'
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const p = await b.newPage(mobile ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: +process.env.VW || 960, height: +process.env.VH || 540 } })
p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text())) console.log(m.type(), m.text().slice(0, 600)) }); p.on('pageerror', e => console.log('PAGEERROR', e.message, e.stack?.slice(0, 400)))
await p.addInitScript(q => { if (!localStorage.getItem('esl3d.settings')) localStorage.setItem('esl3d.settings', JSON.stringify({ quality: q, sound: false })) }, process.env.Q ?? 'medium')
const S = n => p.screenshot({ path: `${out}/${n}.png` })
await p.goto(url)
if (name === 'landing') { await p.waitForTimeout(+process.env.W || 25000); await S('landing'); await b.close(); process.exit() }
const t0 = Date.now(); await p.getByRole('button', { name: 'Explore Colombo' }).click()
await p.waitForFunction(() => window.__game && window.__game.world.manifest && !document.querySelector('[role=status]'), null, { timeout: 100000, polling: 500 }); console.log('playable after', ((Date.now() - t0) / 1000).toFixed(1), 's')
const views = JSON.parse(process.env.VIEWS ?? '[]') // [name,x,z,yaw,pitch,dist,hour]
for (const [n, x, z, yaw, pitch = 0, dist = 4.4, hour] of views) {
  const r = await p.evaluate(async ([x, z, yaw, pitch, dist, hour]) => { const g = window.__game; if (hour) g.apply({ ...g.settings, hour }); g.stop(); await g.goTo(x, z, yaw); g.rig.pitch = pitch; g.rig.dist = dist; g.rig.snap(); g.start(); const i = g.renderer.info; await new Promise(r => setTimeout(r, 1500)); return { at: [g.player.x, g.player.z, g.player.y].map(v => +v.toFixed(1)), calls: i.render.calls, tris: i.render.triangles, fps: +g.fps.toFixed(1), surf: g.player.surface } }, [x, z, yaw, pitch, dist, hour])
  console.log(n, JSON.stringify(r)); await S(n)
}
for (const id of (process.env.LM ?? '').split(',').filter(Boolean)) { // portraits of landmark models
  const u = await p.evaluate(async id => { const g = window.__game, l = g.world.manifest.landmarks.find(q => q.id === id); g.stop(); await g.travel(l); g.start(); await new Promise(r => setTimeout(r, 800)); return g.snapshot(l, 960, 540) }, id)
  ;(await import('node:fs')).writeFileSync(`${out}/lm_${id}.png`, Buffer.from(u.split(',')[1], 'base64')); console.log(id)
}
if (!views.length && !process.env.LM) await S(name)
await b.close()
