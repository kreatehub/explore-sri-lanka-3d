// Renders the city card art and the fallback poster from the live Cesium view (satellite + terrain).
import { createRequire } from 'node:module'; const { chromium } = createRequire('/')('playwright')
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), only = process.argv[2]?.split(',')
await Promise.all((only ?? ['galle', 'kandy', 'nuwara-eliya', 'jaffna', 'trincomalee', 'poster']).map(async id => {
  const P = id === 'poster', p = await b.newPage({ viewport: P ? { width: 1440, height: 810 } : { width: 560, height: 560 } }); await p.goto('http://localhost:5199/'); await p.waitForFunction(() => document.querySelector('.cesium-widget canvas') && window.__island, null, { timeout: 60000 }); await p.waitForTimeout(3000)
  if (!P) { await p.evaluate(async id => { const { CITIES } = await import('/src/data/cities.ts'); const c = CITIES.find(q => q.id === id); await window.__island.flyTo({ ...c, range: c.range * .8 }, false, .01) }, id); await p.waitForTimeout(14000) }
  await p.addStyleTag({ content: 'main{display:none!important}' }); await p.screenshot({ path: `${process.env.OUT}/card_${id}.png` }); console.log(id)
})); await b.close()
