/** Synthesised ambience: no recordings, so nothing to license. */
export class Ambience {
  private c: AudioContext | null = null; private m!: GainNode; private g: Record<string, GainNode> = {}; private bird = 0; private noise!: AudioBuffer
  start() {
    if (this.c) { void this.c.resume(); return }
    try { this.c = new AudioContext() } catch { return }
    const c = this.c; this.m = c.createGain(); this.m.gain.value = 0; this.m.connect(c.destination); const n = this.noise = c.createBuffer(1, c.sampleRate * 4, c.sampleRate), d = n.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { b = b * .97 + (Math.random() * 2 - 1) * .03; d[i] = b * 6 + (Math.random() * 2 - 1) * .12 }
    const bed = (k: string, type: BiquadFilterType, f: number, q: number, lfo = 0) => { const s = c.createBufferSource(); s.buffer = n; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = this.g[k] = c.createGain(); g.gain.value = 0; let out: AudioNode = fl; if (lfo) { const w = c.createGain(); w.gain.value = .6; const o = c.createOscillator(); o.frequency.value = lfo; const a = c.createGain(); a.gain.value = .4; o.connect(a).connect(w.gain); o.start(); fl.connect(w); out = w } s.connect(fl); out.connect(g).connect(this.m); s.start(0, Math.random() * 3) }
    bed('sea', 'lowpass', 620, .3, .11); bed('city', 'lowpass', 190, .6); bed('wind', 'bandpass', 420, .5, .07); bed('rain', 'highpass', 1500, .2)
  }
  set(k: string, v: number) { if (this.c && this.g[k]) this.g[k].gain.setTargetAtTime(v, this.c.currentTime, .6) }
  volume(v: number) { if (this.c) this.m.gain.setTargetAtTime(v, this.c.currentTime, .15) }
  step(cls: string, run: boolean) { const c = this.c; if (!c) return; const s = c.createBufferSource(); s.buffer = this.noise; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = cls === 'grass' || cls === 'pitch' ? 700 : cls === 'sand' ? 420 : 1300 + Math.random() * 500; f.Q.value = .8; const g = c.createGain(), t = c.currentTime, v = (run ? .3 : .16) * (cls === 'sand' ? .7 : 1); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .11); s.connect(f).connect(g).connect(this.m); s.start(t, Math.random() * 3, .13) }
  birds(dt: number, amount: number) { const c = this.c; if (!c || amount <= 0) return; this.bird -= dt; if (this.bird > 0) return; this.bird = 1.5 + Math.random() * 6 / amount; const n = 2 + Math.floor(Math.random() * 4), f0 = 1900 + Math.random() * 1900, p = c.createStereoPanner(); p.pan.value = Math.random() * 1.6 - .8; p.connect(this.m); for (let i = 0; i < n; i++) { const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * .15; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * (1.15 + Math.random() * .35), t + .07); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.022 * amount, t + .02); g.gain.linearRampToValueAtTime(0, t + .11); o.connect(g).connect(p); o.start(t); o.stop(t + .13) } }
  pause() { void this.c?.suspend() } dispose() { void this.c?.close(); this.c = null }
}
