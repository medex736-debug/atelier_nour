// ============================================================================
// MUPLTEC — Portfolio Filter Component
// Category filtering with animation + lightbox integration
// ============================================================================

import { trackEvent } from './Tracking.js';

export class PortfolioFilter {
  constructor(options = {}) {
    this.btns = Array.from(document.querySelectorAll(options.btnSelector ?? '.filter-btn'));
    this.cards = Array.from(document.querySelectorAll(options.cardSelector ?? '.project-card[data-category]'));
    if (!this.btns.length || !this.cards.length) return;

    this._bind();
  }

  _bind() {
    this.btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        this._setActive(btn);
        this._filter(filter);
        trackEvent('portfolio_filter', { filter });
      });
    });
  }

  _setActive(activeBtn) {
    this.btns.forEach((b) => b.classList.remove('active'));
    activeBtn.classList.add('active');
  }

  _filter(filter) {
    // Exit animation
    this.cards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      if (!match) {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        setTimeout(() => {
          card.classList.add('hidden');
          card.style.position = 'absolute';
          card.style.visibility = 'hidden';
        }, 350);
      } else {
        card.classList.remove('hidden');
        card.style.position = '';
        card.style.visibility = '';
      }
    });

    // Enter animation for matched cards
    setTimeout(() => {
      this.cards.forEach((card) => {
        if (!card.classList.contains('hidden')) {
          card.style.opacity = '';
          card.style.transform = '';
          card.style.transition = '';
        }
      });
    }, 400);
  }
}
