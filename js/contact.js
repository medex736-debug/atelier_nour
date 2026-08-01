/* ============================================
   ATELIER NOUR — Contact
   Form validation
   ============================================ */

(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) return;

  var successMsg = document.getElementById('contact-success');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = form.querySelector('#contact-name');
    var email = form.querySelector('#contact-email');
    var subject = form.querySelector('#contact-subject');
    var message = form.querySelector('#contact-message');
    var valid = true;

    // Reset
    [name, email, subject, message].forEach(function (f) {
      f.classList.remove('error');
      var errEl = f.parentElement.querySelector('.form-error');
      if (errEl) errEl.classList.remove('visible');
    });

    // Validate name
    if (!name.value.trim()) {
      markError(name, 'Please enter your name');
      valid = false;
    }

    // Validate email
    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      markError(email, 'Please enter a valid email address');
      valid = false;
    }

    // Validate subject
    if (!subject.value.trim()) {
      markError(subject, 'Please enter a subject');
      valid = false;
    }

    // Validate message
    if (!message.value.trim()) {
      markError(message, 'Please enter a message');
      valid = false;
    }

    if (!valid) return;

    // Show success (no backend — just client-side)
    form.style.display = 'none';
    if (successMsg) {
      successMsg.style.display = 'block';
    }
  });

  function markError(field, msg) {
    field.classList.add('error');
    var errEl = field.parentElement.querySelector('.form-error');
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.add('visible');
    }
  }
})();
