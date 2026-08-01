/* ============================================
   ATELIER NOUR — Case Study
   Before/After Slider (mouse + touch, clip-path)
   ============================================ */

(function () {
  'use strict';

  var slider = document.querySelector('.ba-slider');
  if (!slider) return;

  var beforeImg = slider.querySelector('.ba-slider__before');
  var handle = slider.querySelector('.ba-slider__handle');
  var isDragging = false;

  function getPercent(clientX) {
    var rect = slider.getBoundingClientRect();
    var x = clientX - rect.left;
    var pct = (x / rect.width) * 100;
    return Math.max(0, Math.min(100, pct));
  }

  function updatePosition(percent) {
    beforeImg.style.clipPath = 'inset(0 ' + (100 - percent) + '% 0 0)';
    handle.style.left = percent + '%';
  }

  function startDrag(e) {
    isDragging = true;
    slider.style.cursor = 'ew-resize';
    e.preventDefault();
  }

  function onDrag(e) {
    if (!isDragging) return;
    var clientX = e.touches ? e.touches[0].clientX : e.clientX;
    var pct = getPercent(clientX);
    updatePosition(pct);
  }

  function endDrag() {
    isDragging = false;
    slider.style.cursor = '';
  }

  // Mouse events
  slider.addEventListener('mousedown', startDrag);
  document.addEventListener('mousemove', onDrag);
  document.addEventListener('mouseup', endDrag);

  // Touch events
  slider.addEventListener('touchstart', startDrag, { passive: false });
  document.addEventListener('touchmove', onDrag, { passive: true });
  document.addEventListener('touchend', endDrag);

  // Click to jump
  slider.addEventListener('click', function (e) {
    if (isDragging) return;
    var pct = getPercent(e.clientX);
    updatePosition(pct);
  });

  // Initialize at 50%
  updatePosition(50);
})();
