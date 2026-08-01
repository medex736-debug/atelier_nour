/* ============================================
   ATELIER NOUR — Navigation
   Sticky nav, mobile menu, scroll behavior
   ============================================ */

(function () {
  'use strict';

  const nav = document.querySelector('.nav');
  if (!nav) return;

  const toggle = nav.querySelector('.nav__toggle');
  const mobile = document.querySelector('.nav__mobile');
  const mobileLinks = mobile ? mobile.querySelectorAll('.nav__link') : [];
  const isHome = document.body.classList.contains('page-home');

  /* ── Scroll: transparent → solid ── */
  function updateNav() {
    if (isHome) {
      const scrolled = window.scrollY > 80;
      nav.classList.toggle('nav--solid', scrolled);
      nav.classList.toggle('nav--transparent', !scrolled);
    } else {
      nav.classList.add('nav--solid');
      nav.classList.remove('nav--transparent');
    }
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ── Mobile Menu ── */
  if (toggle && mobile) {
    toggle.addEventListener('click', function () {
      const isOpen = toggle.classList.toggle('active');
      mobile.classList.toggle('active', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.classList.remove('active');
        mobile.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── Active Page Link ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });
})();
