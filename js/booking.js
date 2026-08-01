/* ============================================
   ATELIER NOUR — Booking
   Calendar widget + booking flow
   ============================================ */

(function () {
  'use strict';

  /* ── State ── */
  var today = new Date();
  var currentMonth = today.getMonth();
  var currentYear = today.getFullYear();
  var selectedDate = null;
  var selectedTime = null;

  /* ── Elements ── */
  var calTitle = document.getElementById('cal-month-year');
  var calDays = document.getElementById('cal-days');
  var prevBtn = document.getElementById('cal-prev');
  var nextBtn = document.getElementById('cal-next');
  var timeSlotsEl = document.getElementById('time-slots');
  var stepDate = document.getElementById('step-date');
  var stepForm = document.getElementById('step-form');
  var stepConfirm = document.getElementById('step-confirm');
  var bookingForm = document.getElementById('booking-form');

  if (!calDays) return;

  var MONTHS = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];

  var TIME_SLOTS = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];

  /* ── Unavailable days logic ── */
  function isUnavailable(year, month, day) {
    var date = new Date(year, month, day);
    // Past dates
    if (date < new Date(today.getFullYear(), today.getMonth(), today.getDate())) return true;
    // Weekends
    var dow = date.getDay();
    if (dow === 0 || dow === 6) return true;
    // "Random" weekdays: use day % 7 === 0 to make ~15% unavailable
    if (day % 7 === 0) return true;
    return false;
  }

  /* ── Render Calendar ── */
  function renderCalendar() {
    calTitle.textContent = MONTHS[currentMonth] + ' ' + currentYear;

    var firstDay = new Date(currentYear, currentMonth, 1).getDay();
    var daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    var html = '';

    // Empty cells before first day
    for (var i = 0; i < firstDay; i++) {
      html += '<button class="calendar__day empty" disabled aria-hidden="true"></button>';
    }

    // Day cells
    for (var d = 1; d <= daysInMonth; d++) {
      var unavailable = isUnavailable(currentYear, currentMonth, d);
      var dateObj = new Date(currentYear, currentMonth, d);
      var isSelected = selectedDate &&
        dateObj.getFullYear() === selectedDate.getFullYear() &&
        dateObj.getMonth() === selectedDate.getMonth() &&
        dateObj.getDate() === selectedDate.getDate();

      var classes = 'calendar__day';
      if (unavailable) classes += ' disabled';
      if (isSelected) classes += ' selected';

      var ariaLabel = MONTHS[currentMonth] + ' ' + d + ', ' + currentYear;
      if (unavailable) ariaLabel += ' (unavailable)';

      html += '<button class="' + classes + '" data-day="' + d + '"' +
        (unavailable ? ' disabled' : '') +
        ' aria-label="' + ariaLabel + '">' + d + '</button>';
    }

    calDays.innerHTML = html;

    // Attach click handlers
    calDays.querySelectorAll('.calendar__day:not(.disabled):not(.empty)').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var day = parseInt(this.dataset.day, 10);
        selectedDate = new Date(currentYear, currentMonth, day);
        selectedTime = null;
        renderCalendar();
        renderTimeSlots();
      });
    });
  }

  /* ── Render Time Slots ── */
  function renderTimeSlots() {
    if (!selectedDate) {
      timeSlotsEl.innerHTML = '';
      timeSlotsEl.style.display = 'none';
      return;
    }

    timeSlotsEl.style.display = '';
    var html = '<p class="booking-step__title" style="font-size:var(--fs-body); margin-bottom:var(--sp-2);">Available Times</p><div class="time-slots">';

    TIME_SLOTS.forEach(function (slot) {
      var isSelected = selectedTime === slot;
      html += '<button type="button" class="time-slot' + (isSelected ? ' selected' : '') + '" data-time="' + slot + '">' + slot + '</button>';
    });

    html += '</div>';
    timeSlotsEl.innerHTML = html;

    // Attach handlers
    timeSlotsEl.querySelectorAll('.time-slot').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedTime = this.dataset.time;
        renderTimeSlots();
        showStep(stepForm);
      });
    });
  }

  /* ── Step Navigation ── */
  function showStep(step) {
    [stepDate, stepForm, stepConfirm].forEach(function (s) {
      if (s) s.classList.remove('active');
    });
    if (step) step.classList.add('active');
  }

  /* ── Form Submission ── */
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Validate
      var name = bookingForm.querySelector('#book-name');
      var email = bookingForm.querySelector('#book-email');
      var phone = bookingForm.querySelector('#book-phone');
      var valid = true;

      [name, email, phone].forEach(function (f) {
        f.classList.remove('error');
        var errEl = f.parentElement.querySelector('.form-error');
        if (errEl) errEl.classList.remove('visible');
      });

      if (!name.value.trim()) {
        markError(name, 'Please enter your name');
        valid = false;
      }
      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        markError(email, 'Please enter a valid email');
        valid = false;
      }
      if (!phone.value.trim() || !/^[\d\s\-\+\(\)]{7,}$/.test(phone.value)) {
        markError(phone, 'Please enter a valid phone number');
        valid = false;
      }

      if (!valid) return;

      // Show confirmation
      var confirmDetails = document.getElementById('confirm-details');
      if (confirmDetails) {
        var dateStr = selectedDate ? selectedDate.toLocaleDateString('en-US', {
          weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        }) : 'Not selected';
        confirmDetails.innerHTML =
          '<strong>' + dateStr + '</strong> at <strong>' + (selectedTime || 'N/A') + '</strong><br>' +
          'Name: ' + name.value + '<br>' +
          'Email: ' + email.value;
      }

      showStep(stepConfirm);
    });
  }

  function markError(field, msg) {
    field.classList.add('error');
    var errEl = field.parentElement.querySelector('.form-error');
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.add('visible');
    }
  }

  /* ── Navigation ── */
  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      currentMonth--;
      if (currentMonth < 0) { currentMonth = 11; currentYear--; }
      renderCalendar();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      currentMonth++;
      if (currentMonth > 11) { currentMonth = 0; currentYear++; }
      renderCalendar();
    });
  }

  /* ── Book Another button ── */
  var bookAnother = document.getElementById('book-another');
  if (bookAnother) {
    bookAnother.addEventListener('click', function () {
      selectedDate = null;
      selectedTime = null;
      renderCalendar();
      renderTimeSlots();
      bookingForm.reset();
      showStep(stepDate);
    });
  }

  /* ── Init ── */
  renderCalendar();
  showStep(stepDate);
})();
