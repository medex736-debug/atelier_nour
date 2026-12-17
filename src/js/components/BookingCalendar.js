// ============================================================================
// ATELIER NOUR — Booking Calendar Component
// Calendar widget, time slots, multi-step booking flow
// ============================================================================

export class BookingCalendar {
  constructor(options = {}) {
    this.calTitle = document.getElementById(options.calTitleId ?? 'cal-month-year');
    this.calDays = document.getElementById(options.calDaysId ?? 'cal-days');
    this.prevBtn = document.getElementById(options.prevBtnId ?? 'cal-prev');
    this.nextBtn = document.getElementById(options.nextBtnId ?? 'cal-next');
    this.timeSlotsEl = document.getElementById(options.timeSlotsId ?? 'time-slots');
    this.stepDate = document.getElementById(options.stepDateId ?? 'step-date');
    this.stepForm = document.getElementById(options.stepFormId ?? 'step-form');
    this.stepConfirm = document.getElementById(options.stepConfirmId ?? 'step-confirm');
    this.bookingForm = document.getElementById(options.bookingFormId ?? 'booking-form');
    this.bookAnotherBtn = document.getElementById(options.bookAnotherId ?? 'book-another');
    this.confirmDetailsEl = document.getElementById(options.confirmDetailsId ?? 'confirm-details');

    if (!this.calDays) return;

    this.today = new Date();
    this.currentMonth = this.today.getMonth();
    this.currentYear = this.today.getFullYear();
    this.selectedDate = null;
    this.selectedTime = null;

    this.MONTHS = [
      'January','February','March','April','May','June',
      'July','August','September','October','November','December'
    ];
    this.TIME_SLOTS = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];

    this._bindNav();
    this._bindForm();
    this._bindBookAnother();
    this.renderCalendar();
    this.showStep(this.stepDate);
  }

  isUnavailable(year, month, day) {
    const date = new Date(year, month, day);
    const todayStart = new Date(this.today.getFullYear(), this.today.getMonth(), this.today.getDate());
    if (date < todayStart) return true;
    const dow = date.getDay();
    if (dow === 0 || dow === 6) return true;
    return false;
  }

  renderCalendar() {
    this.calTitle.textContent = `${this.MONTHS[this.currentMonth]} ${this.currentYear}`;

    const firstDay = new Date(this.currentYear, this.currentMonth, 1).getDay();
    const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();

    let html = '';

    for (let i = 0; i < firstDay; i++) {
      html += '<button class="calendar__day empty" disabled aria-hidden="true"></button>';
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const unavailable = this.isUnavailable(this.currentYear, this.currentMonth, d);
      const dateObj = new Date(this.currentYear, this.currentMonth, d);
      const isSelected = this.selectedDate &&
        dateObj.getFullYear() === this.selectedDate.getFullYear() &&
        dateObj.getMonth() === this.selectedDate.getMonth() &&
        dateObj.getDate() === this.selectedDate.getDate();

      let classes = 'calendar__day';
      if (unavailable) classes += ' disabled';
      if (isSelected) classes += ' selected';

      const ariaLabel = `${this.MONTHS[this.currentMonth]} ${d}, ${this.currentYear}` + (unavailable ? ' (unavailable)' : '');

      html += `<button class="${classes}" data-day="${d}"${unavailable ? ' disabled' : ''} aria-label="${ariaLabel}">${d}</button>`;
    }

    this.calDays.innerHTML = html;

    this.calDays.querySelectorAll('.calendar__day:not(.disabled):not(.empty)').forEach((btn) => {
      btn.addEventListener('click', () => {
        const day = parseInt(btn.dataset.day, 10);
        this.selectedDate = new Date(this.currentYear, this.currentMonth, day);
        this.selectedTime = null;
        this.renderCalendar();
        this.renderTimeSlots();
      });
    });
  }

  renderTimeSlots() {
    if (!this.selectedDate) {
      this.timeSlotsEl.innerHTML = '';
      this.timeSlotsEl.style.display = 'none';
      return;
    }

    this.timeSlotsEl.style.display = '';
    let html = `<p class="booking-step__title" style="font-size:var(--fs-body); margin-bottom:var(--sp-2);">Available Times</p><div class="time-slots">`;

    this.TIME_SLOTS.forEach((slot) => {
      const isSelected = this.selectedTime === slot;
      html += `<button type="button" class="time-slot${isSelected ? ' selected' : ''}" data-time="${slot}">${slot}</button>`;
    });

    html += '</div>';
    this.timeSlotsEl.innerHTML = html;

    this.timeSlotsEl.querySelectorAll('.time-slot').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedTime = btn.dataset.time;
        this.renderTimeSlots();
        this.showStep(this.stepForm);
      });
    });
  }

  showStep(step) {
    [this.stepDate, this.stepForm, this.stepConfirm].forEach((s) => {
      if (s) s.classList.remove('active');
    });
    if (step) step.classList.add('active');
  }

  _bindForm() {
    if (!this.bookingForm) return;

    this.bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = this.bookingForm.querySelector('#book-name');
      const email = this.bookingForm.querySelector('#book-email');
      const phone = this.bookingForm.querySelector('#book-phone');
      let valid = true;

      [name, email, phone].forEach((f) => {
        f.classList.remove('error');
        const errEl = f.parentElement?.querySelector('.form-error');
        if (errEl) errEl.classList.remove('visible');
      });

      if (!name.value.trim()) { this._markError(name, 'Please enter your name'); valid = false; }
      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        this._markError(email, 'Please enter a valid email'); valid = false;
      }
      if (!phone.value.trim() || !/^[\d\s\-\+\(\)]{7,}$/.test(phone.value)) {
        this._markError(phone, 'Please enter a valid phone number'); valid = false;
      }

      if (!valid) return;

      const dateStr = this.selectedDate
        ? this.selectedDate.toLocaleDateString('en-US', {
          weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        })
        : 'Not selected';

      if (this.confirmDetailsEl) {
        this.confirmDetailsEl.innerHTML =
          `<strong>${dateStr}</strong> at <strong>${this.selectedTime || 'N/A'}</strong><br>` +
          `Name: ${name.value}<br>` +
          `Email: ${email.value}`;
      }

      this.showStep(this.stepConfirm);
    });
  }

  _markError(field, msg) {
    field.classList.add('error');
    const errEl = field.parentElement?.querySelector('.form-error');
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.add('visible');
    }
  }

  _bindNav() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => {
        this.currentMonth--;
        if (this.currentMonth < 0) { this.currentMonth = 11; this.currentYear--; }
        this.renderCalendar();
      });
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => {
        this.currentMonth++;
        if (this.currentMonth > 11) { this.currentMonth = 0; this.currentYear++; }
        this.renderCalendar();
      });
    }
  }

  _bindBookAnother() {
    if (!this.bookAnotherBtn) return;
    this.bookAnotherBtn.addEventListener('click', () => {
      this.selectedDate = null;
      this.selectedTime = null;
      this.renderCalendar();
      this.renderTimeSlots();
      if (this.bookingForm) this.bookingForm.reset();
      this.showStep(this.stepDate);
    });
  }
}
