/** Keyboard, mouse and touch merged into one intent. Knows nothing about the world. */
export class Input {
  move = { x: 0, y: 0 }; stick = { x: 0, y: 0 }; lookX = 0; lookY = 0; zoom = 0; run = false; touchRun = false; /** the second action button is being held */ held = false; enabled = false; locked = false
  private keys = new Set<string>(); private jumpQ = false; private drag: number | null = null; private off: (() => void)[] = []
  onAction: (a: 'interact' | 'camera' | 'menu' | 'map' | 'wave' | 'photo' | 'dance' | 'phone' | 'call') => void = () => {}
  constructor(private el: HTMLElement) {
    const on = <K extends keyof WindowEventMap>(t: EventTarget, k: K, f: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { t.addEventListener(k, f as EventListener, o); this.off.push(() => t.removeEventListener(k, f as EventListener, o)) }
    on(window, 'keydown', e => {
      if ((e.target as HTMLElement)?.closest?.('input,select,textarea')) return
      if (e.code === 'Escape') { if (!this.locked) this.onAction('menu'); return }
      if (!this.enabled) return; if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault(); if (e.repeat) return
      this.keys.add(e.code); if (e.code === 'Space') this.jumpQ = true; if (e.code === 'KeyE') this.onAction('interact'); if (e.code === 'KeyF') this.onAction('camera'); if (e.code === 'KeyQ') this.onAction('call'); if (e.code === 'KeyM') this.onAction('map'); const em = ({ Digit1: 'wave', Digit2: 'photo', Digit3: 'phone', Digit4: 'dance' } as const)[e.code as 'Digit1']; if (em) this.onAction(em)
    })
    on(window, 'keyup', e => { this.keys.delete(e.code) }); on(window, 'blur', () => this.clear())
    on(el, 'pointerdown', e => { if (!this.enabled) return; if (e.pointerType === 'mouse' && !this.locked) { try { const r = el.requestPointerLock?.() as unknown as Promise<void> | undefined; r?.catch?.(() => {}) } catch { /* dragging still works */ } } if (this.drag === null) { this.drag = e.pointerId; try { el.setPointerCapture(e.pointerId) } catch { /* pointer already gone */ } } })
    on(el, 'pointermove', e => { if (!this.enabled) return; if (this.locked || this.drag === e.pointerId) { const k = e.pointerType === 'touch' ? 2.1 : 1; this.lookX += Math.max(-200, Math.min(200, e.movementX || 0)) * k; this.lookY += Math.max(-200, Math.min(200, e.movementY || 0)) * k } })
    const up = (e: PointerEvent) => { if (this.drag === e.pointerId) this.drag = null }; on(el, 'pointerup', up); on(el, 'pointercancel', up)
    on(el, 'wheel', e => { if (this.enabled) { this.zoom += Math.sign(e.deltaY); e.preventDefault() } }, { passive: false }); on(el, 'contextmenu', e => e.preventDefault())
    const lock = () => { const was = this.locked; this.locked = document.pointerLockElement === el; if (was && !this.locked && this.enabled) this.onAction('menu') }; document.addEventListener('pointerlockchange', lock); this.off.push(() => document.removeEventListener('pointerlockchange', lock))
  }
  setEnabled(v: boolean) { this.enabled = v; if (!v) { this.clear(); if (document.pointerLockElement === this.el) document.exitPointerLock() } }
  jump() { this.jumpQ = true } takeJump() { const j = this.jumpQ; this.jumpQ = false; return j }
  clear() { this.keys.clear(); this.stick.x = this.stick.y = 0; this.drag = null; this.jumpQ = false; this.touchRun = this.touchHold = this.held = false }
  poll() { const k = (...c: string[]) => c.some(q => this.keys.has(q)) ? 1 : 0; let x = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft') + this.stick.x, y = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown') + this.stick.y; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l } this.move.x = x; this.move.y = y; this.run = !!k('ShiftLeft', 'ShiftRight') || this.touchRun; if (this.keys.has('KeyE')) this.held = true; else if (!this.touchHold) this.held = false }
  touchHold = false; press(v: boolean) { this.touchHold = v; this.held = v }
  dispose() { this.off.forEach(f => f()) }
}
