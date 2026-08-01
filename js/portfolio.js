/* ============================================
   ATELIER NOUR — Portfolio
   Filter + Lightbox
   ============================================ */

(function () {
  'use strict';

  /* ── Filter ── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card[data-category]');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = this.dataset.filter;

      // Update active button
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');

      // Filter cards with transition
      cards.forEach(function (card) {
        var match = filter === 'all' || card.dataset.category === filter;
        if (match) {
          card.classList.remove('hidden');
          card.style.position = '';
          card.style.visibility = '';
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(function () {
            card.classList.add('hidden');
          }, 400);
        }
      });

      // Restore matched cards after filter transition
      setTimeout(function () {
        cards.forEach(function (card) {
          if (!card.classList.contains('hidden')) {
            card.style.opacity = '';
            card.style.transform = '';
          }
        });
      }, 50);
    });
  });

  /* ── Lightbox ── */
  var lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  var lbImage = lightbox.querySelector('.lightbox__image');
  var lbClose = lightbox.querySelector('.lightbox__close');
  var lbPrev = lightbox.querySelector('.lightbox__prev');
  var lbNext = lightbox.querySelector('.lightbox__next');
  var allImages = [];
  var currentIndex = 0;

  // Collect all lightbox-trigger images
  document.querySelectorAll('[data-lightbox]').forEach(function (el, i) {
    allImages.push({
      src: el.dataset.lightbox,
      alt: el.querySelector('img') ? el.querySelector('img').alt : ''
    });
    el.addEventListener('click', function (e) {
      e.preventDefault();
      openLightbox(i);
    });
  });

  function openLightbox(index) {
    currentIndex = index;
    updateImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    lightbox.setAttribute('aria-hidden', 'true');
  }

  function updateImage() {
    if (allImages[currentIndex]) {
      lbImage.src = allImages[currentIndex].src;
      lbImage.alt = allImages[currentIndex].alt;
    }
  }

  function next() {
    currentIndex = (currentIndex + 1) % allImages.length;
    updateImage();
  }

  function prev() {
    currentIndex = (currentIndex - 1 + allImages.length) % allImages.length;
    updateImage();
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbNext) lbNext.addEventListener('click', next);
  if (lbPrev) lbPrev.addEventListener('click', prev);

  // Click outside image to close
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });
})();
