// ============================================================================
// MUPLTEC — Hero Slider Component
// Full-bleed editorial hero carousel: touch support, autoplay, counter.
// Direction-aware (LTR / RTL) and respects prefers-reduced-motion.
// ============================================================================

export class HeroSlider {
  constructor(options = {}) {
    this.slider = document.querySelector(options.sliderSelector || '.hero-slider')
    if (!this.slider) return

    this.track = this.slider.querySelector('.hero-slider__track')
    this.slides = this.slider.querySelectorAll('.hero-slider__slide')
    this.dots = this.slider.querySelectorAll('.hero-slider__dot')
    this.pauseBtn = this.slider.querySelector('.hero-slider__pause')
    this.counter = this.slider.querySelector('.hero-slider__counter')

    this.current = 0
    this.total = this.slides.length
    this.isAnimating = false
    this.autoplayInterval = null
    this.autoplayDelay = options.autoplayDelay ?? 6000
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (this.total <= 1) {
      this._updateCounter()
      return
    }

    this._init()
  }

  _isRtl() {
    return document.documentElement.dir === 'rtl'
  }

  _init() {
    this._update()

    this.dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-index'), 10)
        this._goTo(index)
      })
    })

    // Keyboard navigation — only while the hero is in view
    document.addEventListener('keydown', (e) => {
      const rect = this.slider.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      if (e.key === 'ArrowLeft') this._goTo(this.current - 1)
      if (e.key === 'ArrowRight') this._goTo(this.current + 1)
    })

    // Re-position the track when the page direction flips (EN <-> AR):
    // slides are laid out in flow direction, so the offset sign must follow.
    const dirObserver = new MutationObserver(() => {
      if (!this.track) return
      this.track.style.transition = 'none'
      this._update()
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (this.track) this.track.style.transition = ''
      }))
    })
    dirObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['dir'] })

    // Pause autoplay on hover, keyboard focus and when tab is hidden
    this.slider.addEventListener('mouseenter', () => this._stopAutoplay())
    this.slider.addEventListener('mouseleave', () => this._startAutoplay())
    this.slider.addEventListener('focusin', () => this._stopAutoplay())
    this.slider.addEventListener('focusout', (e) => {
      if (!this.slider.contains(e.relatedTarget)) this._startAutoplay()
    })
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this._stopAutoplay()
      else this._startAutoplay()
    })

    // Pause/play toggle button
    if (this.pauseBtn) {
      this.pauseBtn.addEventListener('click', () => {
        if (this.autoplayInterval) {
          this._stopAutoplay()
          this.pauseBtn.setAttribute('aria-pressed', 'true')
          this.pauseBtn.textContent = '▶'
        } else {
          this._startAutoplay()
          this.pauseBtn.setAttribute('aria-pressed', 'false')
          this.pauseBtn.textContent = '❚❚'
        }
      })
      // Initial state reflects autoplay being active
      this.pauseBtn.setAttribute('aria-pressed', 'false')
      this.pauseBtn.textContent = '❚❚'
    }

    // Touch support — direction-aware
    let startX = 0
    let isDown = false
    this.slider.addEventListener('touchstart', (e) => {
      isDown = true
      startX = e.touches[0].clientX
      this._stopAutoplay()
    }, { passive: true })
    this.slider.addEventListener('touchend', (e) => {
      if (!isDown) return
      const endX = e.changedTouches[0].clientX
      const diff = startX - endX
      if (Math.abs(diff) > 50) {
        const goNext = this._isRtl() ? diff < 0 : diff > 0
        this._goTo(goNext ? this.current + 1 : this.current - 1)
      }
      isDown = false
      this._startAutoplay()
    }, { passive: true })

    // Render dot pagination dots
    const dotsContainer = document.createElement('div')
    dotsContainer.className = 'hero-slider__dots'
    dotsContainer.setAttribute('role', 'group')
    dotsContainer.setAttribute('aria-label', 'Slides')
    for (let i = 0; i < this.total; i++) {
      const dot = document.createElement('button')
      dot.type = 'button'
      dot.classList.add('hero-slider__dot')
      dot.setAttribute('data-index', i)
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`)
      if (i === 0) dot.classList.add('active')
      dotsContainer.append(dot)
    }
    this.slider.insertBefore(dotsContainer, this.track)

    // Render current/total counter
    if (this.counter) {
      this._updateCounter()
    }

    // Dot pagination
    this.slider.querySelectorAll('.hero-slider__dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-index'), 10)
        this._goTo(index)
        this._updateDots()
        this._stopAutoplay() // pause after manual dot click
      })
    })

    // Keyboard nav — only while the hero is in view
    document.addEventListener('keydown', (e) => {
      const rect = this.slider.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      if (e.key === 'ArrowLeft') this._goTo(this.current - 1)
      if (e.key === 'ArrowRight') this._goTo(this.current + 1)
    })

    // Auto-play / pause on interaction
    this.slider.addEventListener('mouseenter', () => this._stopAutoplay())
    this.slider.addEventListener('mouseleave', () => this._startAutoplay())
    this.slider.addEventListener('focusin', () => this._stopAutoplay())
    this.slider.addEventListener('focusout', (e) => {
      if (!this.slider.contains(e.relatedTarget)) this._startAutoplay()
    })
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this._stopAutoplay()
      else this._startAutoplay()
    })

    this._updateDots()
    this._startAutoplay()
  }

  _goTo(index) {
    if (this.isAnimating) return
    this.isAnimating = true

    let next = index
    if (next < 0) next = this.total - 1
    if (next >= this.total) next = 0

    this.current = next
    this._update()

    setTimeout(() => {
      this.isAnimating = false
    }, this.reducedMotion ? 0 : 900)
  }

  _update() {
    if (this.track) {
      // In RTL the track lays out right-to-left, so advance positively
      const sign = this._isRtl() ? 1 : -1
      this.track.style.transform = `translateX(${sign * this.current * 100}%)`
    }
    this._updateDots()
    this._updateCounter()
  }

  _updateCounter() {
    if (this.counter) {
      this.counter.textContent = String(this.current + 1).padStart(2, '0')
    }
  }

  _updateDots() {
    this.dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === this.current)
    })
  }

  _startAutoplay() {
    this._stopAutoplay()
    if (this.total <= 1 || this.reducedMotion) return
    this.autoplayInterval = setInterval(() => this._goTo(this.current + 1), this.autoplayDelay)
  }

  _stopAutoplay() {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval)
      this.autoplayInterval = null
    }
  }
}
