type Note = [midi: number, beats: number]
const N = (s: string): Note[] => s.trim().split(/\s+/).map(q => { const [a, b] = q.split(':'), m = /^([A-G])(#|b)?(\d)$/.exec(a); return [m ? 12 * (+m[3] + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1] as 'C'] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) : 0, +b] })
/** Jingle Bells (Pierpont, 1857), Silent Night (Gruber, 1818), Deck the Halls and We Wish You (traditional) */
const JINGLE = N('E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 G4:1 G4:1 F4:1 D4:1 C4:4')
const CAROLS = [{ beat: .36, notes: JINGLE }, { beat: .62, notes: N('G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:5') },
  { beat: .34, notes: N('C5:1.5 Bb4:.5 A4:1 G4:1 F4:1 G4:1 A4:1 F4:1 G4:.5 A4:.5 Bb4:.5 G4:.5 A4:1.5 G4:.5 F4:1 E4:1 F4:2 C5:1.5 Bb4:.5 A4:1 G4:1 F4:1 G4:1 A4:1 F4:1 G4:.5 A4:.5 Bb4:.5 G4:.5 A4:1.5 G4:.5 F4:1 E4:1 F4:2') }, { beat: .36, notes: N('D4:1 G4:1 G4:.5 A4:.5 G4:.5 F#4:.5 E4:1 E4:1 E4:1 A4:1 A4:.5 B4:.5 A4:.5 G4:.5 F#4:1 D4:1 D4:1 B4:1 B4:.5 C5:.5 B4:.5 A4:.5 G4:1 E4:1 D4:.5 D4:.5 E4:1 A4:1 F#4:1 G4:3') }]
/** the chorus laid over the drum band: three drum steps to a beat, with the off-beats swung */
const JSTEP = (() => { const m = new Map<number, number>(); let t = 0; for (const [p, d] of JINGLE) { m.set(Math.round(Math.floor(t) * 3 + (t % 1 ? 2 : 0)), 440 * 2 ** ((p - 57) / 12)); t += d } return { m, len: t * 3 } })()
const jingle = (n: number) => { const f = JSTEP.m.get(n % JSTEP.len); return f ? { [n % 24]: f } : {} as Record<number, number> }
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
  private tone(f: number, f2: number, d: number, v: number, type: OscillatorType = 'sine', at = 0) { const c = this.c; if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + Math.min(.012, d / 4)); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(this.m); o.start(t); o.stop(t + d + .02) }
  private hiss(f: number, q: number, d: number, v: number, at = 0, f2 = f) { const c = this.c; if (!c) return; const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + at; s.buffer = this.noise; b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b).connect(g).connect(this.m); s.start(t, Math.random() * 3, d + .05) }
  chime(n: number) { const S = [523, 587, 659, 784, 880], k = Math.max(0, n - 1), f = S[k % 5] * 2 ** Math.min(2, Math.floor(k / 5)); this.tone(f, f, .7, .16); this.tone(f * 2.01, f * 2.01, .4, .06, 'sine', .02); this.tone(f * 1.5, f * 1.5, .6, .08, 'sine', .09) }
  call() { this.tone(620, 990, .16, .14, 'triangle'); this.tone(990, 780, .28, .14, 'triangle', .17) }
  whoosh() { this.hiss(500, .8, .5, .9, 0, 4200); this.tone(180, 60, .4, .3) }
  puff() { this.hiss(2400, 1.2, .3, .5, 0, 500); this.tone(900, 1700, .2, .06, 'triangle') }
  dread() { this.tone(92, 58, 1.1, .2, 'sawtooth'); this.tone(98, 61, 1.1, .14, 'sawtooth') }
  fail() { for (let i = 0; i < 4; i++) this.tone([440, 392, 330, 262][i], [430, 380, 320, 250][i], .5, .14, 'triangle', i * .22) }
  boom() { this.tone(120, 32, 1.4, .7); this.hiss(300, .5, 1.3, .8, 0, 90); [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, f, 1.6, .12, 'triangle', .1 + i * .11)) }
  pop(v = 1) { this.tone(150, 50, .5, .22 * v); this.hiss(1600, .6, .7, .3 * v, .03, 400) }
  templeBell(v: number) { [220, 440.5, 607, 880, 1190].forEach((f, i) => this.tone(f, f * .998, 5 - i * .7, .09 * v / (1 + i * .7))) }
  gust() { this.hiss(260, .5, 3.4, 1.1, 0, 760) }
  pour() { this.hiss(1400, 1.6, .8, .35, 0, 2600) }
  horn() { this.tone(392, 392, .22, .16, 'square'); this.tone(494, 494, .22, .1, 'square') }
  private motor: { o: OscillatorNode; p: OscillatorNode; g: GainNode } | null = null
  /** a small two-stroke engine; null switches it off */
  engine(v: number | null) {
    const c = this.c; if (!c) return; if (v === null) { if (this.motor) { const m = this.motor; this.motor = null; m.g.gain.setTargetAtTime(0, c.currentTime, .1); m.o.stop(c.currentTime + .6); m.p.stop(c.currentTime + .6) } return }
    if (!this.motor) { const o = c.createOscillator(), p = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; p.type = 'square'; f.type = 'lowpass'; f.frequency.value = 420; g.gain.value = 0; o.connect(f); p.connect(f); f.connect(g).connect(this.m); o.start(); p.start(); this.motor = { o, p, g } }
    const t = c.currentTime, m = this.motor; m.o.frequency.setTargetAtTime(38 + v * 5.4, t, .12); m.p.frequency.setTargetAtTime(19 + v * 2.7, t, .12); m.g.gain.setTargetAtTime(.045 + Math.min(.05, v * .004), t, .15)
  }
  carols = false; private song = 0; private noteI = 0; private noteT = 2
  /** music box carols, all long in the public domain */
  carol(dt: number, v = 1) {
    if (!this.c || !this.carols) return; this.noteT -= dt; while (this.noteT <= 0) { const s = CAROLS[this.song], n = s.notes[this.noteI]; if (!n) { this.song = (this.song + 1) % CAROLS.length; this.noteI = 0; this.noteT = 3.5; return } const [p, d] = n, f = 440 * 2 ** ((p - 69) / 12), at = Math.max(0, this.noteT); if (p) { this.tone(f * 2, f * 2, 1.5, .05 * v, 'sine', at); this.tone(f * 4, f * 4, .5, .016 * v, 'sine', at); if (this.noteI % 2 === 0) this.tone(f / 2, f / 2, 1.1, .022 * v, 'triangle', at) } this.noteT += d * s.beat; this.noteI++ }
  }
  private beatT = 0; private beatN = 0
  /** a street drum band that fills out as the parade grows: 0 is silence, 1.35 is everyone */
  rhythm(level: number, dt: number) {
    if (!this.c || level <= 0) { this.beatT = 0; return } this.beatT -= dt; if (this.beatT > 0) return; const step = 60 / 128 / 3 * 1.02; this.beatT = Math.max(-step, this.beatT) + step; const n = this.beatN++ % 24, v = Math.min(1, level), low = (f: number, a: number) => this.tone(f, f * .5, .2, a * v), tak = (a: number) => { this.hiss(1900, 2.5, .06, a * v); this.tone(420, 260, .06, a * .3 * v, 'triangle') }
    if (n % 12 === 0) low(105, .42); if (n % 12 === 7) low(88, .3); if (n === 21) low(120, .28); if (level > .5 && [3, 5, 9, 11, 15, 17, 20, 22, 23].includes(n)) tak(.32); if (level > .8 && n % 6 === 3) this.hiss(6800, 1.4, .13, .2)
    if (level > (this.carols ? .3 : 1)) { const m: Record<number, number> = this.carols ? jingle(this.beatN - 1) : { 0: 659, 3: 784, 5: 880, 6: 784, 9: 659, 12: 587, 15: 659, 17: 784, 18: 659, 21: 523 }, f = m[n]; if (f) { this.tone(f / 2, f / 2, .24, .05, 'sawtooth'); this.tone(f, f, .2, .025, 'square') } }
  }
  pause() { void this.c?.suspend() } dispose() { void this.c?.close(); this.c = null }
}
