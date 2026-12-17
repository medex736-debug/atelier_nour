// ============================================================================
// ATELIER NOUR — Before/After Slider Component
// Mouse + touch + click, clip-path based comparison
// ============================================================================

export class BeforeAfterSlider {
  constructor(options = {}) {
    this.slider = document.querySelector(options.selector ?? '.ba-slider');
    if (!this.slider) return;

    this.beforeImg = this.slider.querySelector('.ba-slider__before');
    this.handle = this.slider.querySelector('.ba-slider__handle');
    if (!this.beforeImg || !this.handle) return;

    this.isDragging = false;
    this._bind();
    this.updatePosition(50);
  }

  getPercent(clientX) {
    const rect = this.slider.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = (x / rect.width) * 100;
    return Math.max(0, Math.min(100, pct));
  }

  updatePosition(percent) {
    this.beforeImg.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
    this.handle.style.left = `${percent}%`;
  }

  _startDrag(e) {
    this.isDragging = true;
    this.slider.style.cursor = 'ew-resize';
    e.preventDefault();
  }

  _onDrag(e) {
    if (!this.isDragging) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    this.updatePosition(this.getPercent(clientX));
  }

  _endDrag() {
    this.isDragging = false;
    this.slider.style.cursor = '';
  }

  _bind() {
    this.slider.addEventListener('mousedown', this._startDrag.bind(this));
    document.addEventListener('mousemove', this._onDrag.bind(this));
    document.addEventListener('mouseup', this._endDrag.bind(this));

    this.slider.addEventListener('touchstart', this._startDrag.bind(this), { passive: false });
    document.addEventListener('touchmove', this._onDrag.bind(this), { passive: true });
    document.addEventListener('touchend', this._endDrag.bind(this));

    this.slider.addEventListener('click', (e) => {
      if (this.isDragging) return;
      this.updatePosition(this.getPercent(e.clientX));
    });
  }
}
