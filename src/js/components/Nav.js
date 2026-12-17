// ============================================================================
// ATELIER NOUR — Navigation Component
// Sticky nav, mobile menu, scroll behavior, active states
// ============================================================================

export class Nav {
  constructor(options = {}) {
    this.nav = document.querySelector(options.navSelector || '.nav');
    if (!this.nav) return;

    this.toggle = this.nav.querySelector('.nav__toggle');
    this.mobile = document.querySelector('.nav__mobile');
    this.mobileLinks = this.mobile ? this.mobile.querySelectorAll('.nav__link') : [];
    this.isHome = document.body.classList.contains('page-home');
    this.scrollThreshold = options.scrollThreshold ?? 80;

    this._initScroll();
    this._initMobileMenu();
    this._initActiveLink();
  }

  _initScroll() {
    const update = () => {
      if (this.isHome) {
        const scrolled = window.scrollY > this.scrollThreshold;
        this.nav.classList.toggle('nav--solid', scrolled);
        this.nav.classList.toggle('nav--transparent', !scrolled);
      } else {
        this.nav.classList.add('nav--solid');
        this.nav.classList.remove('nav--transparent');
      }
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  _initMobileMenu() {
    if (!this.toggle || !this.mobile) return;

    this.toggle.addEventListener('click', () => {
      const isOpen = this.toggle.classList.toggle('active');
      this.mobile.classList.toggle('active', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
      this.toggle.setAttribute('aria-expanded', String(isOpen));
    });

    this.mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        this.toggle.classList.remove('active');
        this.mobile.classList.remove('active');
        document.body.style.overflow = '';
        this.toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  _initActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav__link').forEach((link) => {
      if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
      }
    });
  }
}
