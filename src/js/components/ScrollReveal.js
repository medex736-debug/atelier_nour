// ============================================================================
// ATELIER NOUR — Scroll Reveal Component
// IntersectionObserver-driven animations with reduced-motion support
// ============================================================================

import { prefersReducedMotion } from '../utils/breakpoints.js';

export class ScrollReveal {
  constructor(options = {}) {
    this.selector = options.selector ?? '.reveal';
    this.threshold = options.threshold ?? 0.1;
    this.rootMargin = options.rootMargin ?? '0px 0px -60px 0px';
    this.once = options.once ?? true;

    if (prefersReducedMotion()) {
      this._revealAll();
      return;
    }

    this._init();
  }

  _revealAll() {
    document.querySelectorAll(this.selector).forEach((el) => {
      el.classList.add('revealed');
    });
  }

  _init() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            if (this.once) observer.unobserve(entry.target);
          }
        });
      },
      { threshold: this.threshold, rootMargin: this.rootMargin }
    );

    document.querySelectorAll(this.selector).forEach((el) => observer.observe(el));
  }
}
