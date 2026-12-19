// ============================================================================
// MUPLTEC — Language Switcher
// Toggles between English (LTR) and Arabic (RTL), persisting the choice.
// Swaps text content for elements carrying data-en / data-ar attributes,
// plus placeholders carrying data-placeholder-en / data-placeholder-ar.
// ============================================================================

export class LangSwitcher {
  constructor(options = {}) {
    this.selector = options.selector ?? '.lang-switcher';
    this.storageKey = options.storageKey ?? 'mupltec-lang';
    this.defaultLang = options.defaultLang ?? 'en';

    const saved = localStorage.getItem(this.storageKey);
    const lang = saved ?? this.defaultLang;
    this._apply(lang);

    this._init();
  }

  _apply(lang) {
    const isAr = lang === 'ar';
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.documentElement.lang = isAr ? 'ar' : 'en';
    document.body.classList.toggle('lang-ar', isAr);
    localStorage.setItem(this.storageKey, lang);

    // Swap bilingual text content
    document.querySelectorAll('[data-en], [data-ar]').forEach((el) => {
      const en = el.getAttribute('data-en');
      const ar = el.getAttribute('data-ar');
      if (isAr && ar) el.textContent = ar;
      else if (!isAr && en) el.textContent = en;
    });

    // Swap bilingual placeholders
    document.querySelectorAll('[data-placeholder-en]').forEach((el) => {
      const en = el.getAttribute('data-placeholder-en');
      const ar = el.getAttribute('data-placeholder-ar');
      if (isAr && ar) el.setAttribute('placeholder', ar);
      else if (!isAr && en) el.setAttribute('placeholder', en);
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  _init() {
    document.querySelectorAll(this.selector).forEach((switcher) => {
      switcher.addEventListener('click', (e) => {
        const btn = e.target.closest('.lang-btn');
        if (!btn) return;
        const lang = btn.dataset.lang;
        if (lang) this._apply(lang);
      });
    });
  }
}
