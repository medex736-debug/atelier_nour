// ============================================================================
// MUPLTEC — Project Strip Component
// Edge-to-edge drifting project photos: seamless loop, pause on hover/focus,
// respects prefers-reduced-motion, mobile swipeable with scroll-snap.
// ~60s per full cycle.
// ============================================================================

export class ProjectStrip {
  constructor(options = {}) {
    this.strip = document.querySelector(options.selector ?? '.project-strip')
    if (!this.strip) return

    this.track = this.strip.querySelector('.project-strip__track')
    this.items = this.strip.querySelectorAll('.project-strip__item')
    this.speed = parseFloat(this.strip.dataset.driftSpeed) ?? 60 // seconds per full cycle
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (this.items.length <= 1 || this.reducedMotion) {
      this._setupReducedMotionFallback()
      return
    }

    this._init()
  }

  _setupReducedMotionFallback() {
    // On reduced motion, the CSS handles scroll-snap layout
    // Ensure track is focusable for keyboard nav
    this.track.setAttribute('tabindex', '0')
    this.track.setAttribute('role', 'region')
    this.track.setAttribute('aria-label', 'Project showcase (scroll to explore)')
  }

  _init() {
    // Clone items for seamless loop
    this._cloneForLoop()

    // Calculate and set animation duration
    this._startDrift()

    // Pause on hover/focus
    this.strip.addEventListener('mouseenter', () => this._pause())
    this.strip.addEventListener('mouseleave', () => this._resume())
    this.strip.addEventListener('focusin', () => this._pause())
    this.strip.addEventListener('focusout', (e) => {
      if (!this.strip.contains(e.relatedTarget)) this._resume()
    })

    // Pause when tab hidden
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this._pause()
      else this._resume()
    })

    // Keep strip LTR-stable; captions adapt via CSS. No restart needed on dir change.

    // Make originals focusable; clones are aria-hidden.
    this.items.forEach((item) => {
      item.setAttribute('tabindex', '0')
      item.setAttribute('role', 'button')
      const isAr = document.documentElement.dir === 'rtl'
      const city = isAr ? (item.dataset.cityAr || item.dataset.city) : item.dataset.city
      const name = item.querySelector('.project-strip__name')?.textContent?.trim() || item.dataset.project
      item.setAttribute('aria-label', `${name}, ${city}`)
    })
  }

  _cloneForLoop() {
    const fragment = document.createDocumentFragment()
    this.items.forEach((item) => {
      const clone = item.cloneNode(true)
      clone.setAttribute('aria-hidden', 'true')
      clone.removeAttribute('tabindex')
      clone.removeAttribute('role')
      clone.removeAttribute('aria-label')
      fragment.appendChild(clone)
    })
    this.track.appendChild(fragment)
    this.allItems = this.track.querySelectorAll('.project-strip__item')
  }

  _startDrift() {
    // Total width of one set of items
    const itemWidth = this.items[0].offsetWidth
    const gap = 0 // no gap, border creates visual separation
    const singleSetWidth = this.items.length * (itemWidth + gap)

    // Distance to travel = one full set width (since we cloned once)
    // Animation: translateX(0) -> translateX(-singleSetWidth)
    // Duration based on speed setting (seconds per cycle)
    const duration = this.speed

    this.track.style.animation = `drift ${duration}s linear infinite`
    this.track.style.transform = 'translateX(0)'

    // Inject keyframes if not already present
    this._injectKeyframes(singleSetWidth)
  }

  _injectKeyframes(distance) {
    if (document.getElementById('project-strip-keyframes')) return

    const style = document.createElement('style')
    style.id = 'project-strip-keyframes'
    // Strip is forced LTR for stable marquee math; captions handle RTL text.
    style.textContent = `
      @keyframes drift {
        from { transform: translateX(0); }
        to { transform: translateX(-${distance}px); }
      }
    `
    document.head.appendChild(style)
  }

  _pause() {
    this.track.style.animationPlayState = 'paused'
  }

  _resume() {
    if (!this.reducedMotion) {
      this.track.style.animationPlayState = 'running'
    }
  }

  _restart() {
    // Re-inject keyframes with new direction
    const existing = document.getElementById('project-strip-keyframes')
    if (existing) existing.remove()

    // Force reflow
    this.track.style.animation = 'none'
    this.track.offsetHeight // trigger reflow
    this._startDrift()
  }
}