// ============================================================================
// MUPLTEC — Theme Switcher
// Toggles light/dark via .theme-dark on <html>; the palette lives in tokens.scss.
// Initial theme is applied pre-paint by an inline script in each page's <head>
// (reads localStorage, falls back to prefers-color-scheme). This class only
// wires the toggle button and keeps ARIA state in sync.
// Keys: localStorage "mupltec-theme" = "light" | "dark"
// ============================================================================

export class ThemeSwitcher {
  constructor(options = {}) {
    this.storageKey = options.storageKey ?? 'mupltec-theme'
    this.btn = document.getElementById('theme-toggle')
    this._syncA11y()

    if (this.btn) {
      this.btn.addEventListener('click', () => this.toggle())
    }
  }

  _current() {
    return document.documentElement.classList.contains('theme-dark') ? 'dark' : 'light'
  }

  _syncA11y() {
    if (!this.btn) return
    const isDark = this._current() === 'dark'
    this.btn.setAttribute('aria-pressed', String(isDark))
    this.btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode')
  }

  toggle() {
    const next = this._current() === 'dark' ? 'light' : 'dark'
    document.documentElement.classList.toggle('theme-dark', next === 'dark')
    document.documentElement.classList.toggle('theme-light', next === 'light')
    try {
      localStorage.setItem(this.storageKey, next)
    } catch {
      // Private mode — theme still applies for this session
    }
    this._syncA11y()
  }
}
