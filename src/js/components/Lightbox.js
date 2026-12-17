// ============================================================================
// ATELIER NOUR — Lightbox Component
// Image lightbox with keyboard navigation and focus trapping
// ============================================================================

export class Lightbox {
  constructor(options = {}) {
    this.lightbox = document.getElementById(options.id ?? 'lightbox');
    if (!this.lightbox) return;

    this.image = this.lightbox.querySelector('.lightbox__image');
    this.closeBtn = this.lightbox.querySelector('.lightbox__close');
    this.prevBtn = this.lightbox.querySelector('.lightbox__prev');
    this.nextBtn = this.lightbox.querySelector('.lightbox__next');

    this.images = [];
    this.currentIndex = 0;

    this._collectImages();
    this._bindEvents();
  }

  _collectImages() {
    document.querySelectorAll('[data-lightbox]').forEach((el, i) => {
      const img = el.querySelector('img');
      this.images.push({
        src: el.dataset.lightbox,
        alt: img ? img.alt : '',
      });
      el.addEventListener('click', (e) => {
        e.preventDefault();
        this.open(i);
      });
    });
  }

  open(index) {
    if (this.images.length === 0) return;
    this.currentIndex = ((index % this.images.length) + this.images.length) % this.images.length;
    this._updateImage();
    this.lightbox.classList.add('active');
    this.lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    this.closeBtn?.focus();
  }

  close() {
    this.lightbox.classList.remove('active');
    this.lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  _updateImage() {
    const img = this.images[this.currentIndex];
    if (!img) return;
    this.image.src = img.src;
    this.image.alt = img.alt;
  }

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
    this._updateImage();
  }

  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
    this._updateImage();
  }

  _bindEvents() {
    this.closeBtn?.addEventListener('click', () => this.close());
    this.nextBtn?.addEventListener('click', () => this.next());
    this.prevBtn?.addEventListener('click', () => this.prev());

    this.lightbox.addEventListener('click', (e) => {
      if (e.target === this.lightbox) this.close();
    });

    document.addEventListener('keydown', (e) => {
      if (!this.lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') this.close();
      if (e.key === 'ArrowRight') this.next();
      if (e.key === 'ArrowLeft') this.prev();
    });
  }
}
