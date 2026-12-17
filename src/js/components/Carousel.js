// ============================================================================
// ATELIER NOUR — Carousel Component
// Testimonial carousel with touch support, autoplay, dots
// ============================================================================

export class Carousel {
  constructor(options = {}) {
    this.track = document.getElementById(options.trackId ?? 'testimonial-track');
    this.dotsContainer = document.getElementById(options.dotsId ?? 'testimonial-dots');
    if (!this.track || !this.dotsContainer) return;

    this.dots = Array.from(this.dotsContainer.querySelectorAll('.carousel__dot'));
    this.autoplayInterval = options.autoplayInterval ?? 5000;
    this.pauseOnHover = options.pauseOnHover ?? true;

    this.current = 0;
    this.total = this.dots.length;
    this.timer = null;
    this.isPaused = false;

    this._bindDots();
    this._initAutoplay();
    this._initHoverPause();
  }

  goTo(index) {
    this.current = ((index % this.total) + this.total) % this.total;
    this.track.style.transform = `translateX(-${this.current * 100}%)`;
    this.dots.forEach((d, i) => d.classList.toggle('active', i === this.current));
  }

  next() { this.goTo(this.current + 1); }
  prev() { this.goTo(this.current - 1); }

  _bindDots() {
    this.dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        this.goTo(parseInt(dot.dataset.index, 10));
        this.resetAutoplay();
      });
    });
  }

  _initAutoplay() {
    this.timer = setInterval(() => this.next(), this.autoplayInterval);
  }

  resetAutoplay() {
    clearInterval(this.timer);
    this._initAutoplay();
  }

  pause() {
    this.isPaused = true;
    clearInterval(this.timer);
  }

  resume() {
    this.isPaused = false;
    this._initAutoplay();
  }

  _initHoverPause() {
    if (!this.pauseOnHover) return;
    const carousel = this.track.closest('.carousel');
    if (!carousel) return;
    carousel.addEventListener('mouseenter', () => this.pause());
    carousel.addEventListener('mouseleave', () => this.resume());
  }
}
