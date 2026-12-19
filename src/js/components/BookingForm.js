// ============================================================================
// MUPLTEC — Appointment Booking Form (WhatsApp)
// Validates the booking form, builds a formatted WhatsApp message and opens
// https://wa.me/<number>?text=<encoded message> in a new tab.
// No email is sent and no backend is required.
// ============================================================================

import { trackEvent } from './Tracking.js';

// ── Editable settings ──
export const WHATSAPP_NUMBER = '97466433809'; // Country code + number, digits only
export const MESSAGE_TITLE = 'New Appointment Request 📅';
export const WEBSITE_NAME = 'Mupltec';
const MESSAGE_DIVIDER = '━━━━━━━━━━━━━━';
const PHONE_PATTERN = /^\+?\d{7,15}$/;
const SUBMIT_COOLDOWN_MS = 2500;

export class BookingForm {
  constructor(options = {}) {
    this.form = document.getElementById(options.formId ?? 'booking-form');
    if (!this.form) return;

    this.status = document.getElementById(options.statusMsgId ?? 'booking-status');
    this.submitBtn = this.form.querySelector('#booking-submit') || this.form.querySelector('[type="submit"]');
    this.honeypot = this.form.querySelector('[data-honeypot]');
    this._submitTimer = null;
    this._isSubmitting = false;

    this.fields = {
      name: this.form.querySelector('#booking-name'),
      phone: this.form.querySelector('#booking-phone'),
      service: this.form.querySelector('#booking-service'),
      date: this.form.querySelector('#booking-date'),
      time: this.form.querySelector('#booking-time'),
      notes: this.form.querySelector('#booking-notes'),
    };

    this.errors = {
      name: document.getElementById('booking-error-name'),
      phone: document.getElementById('booking-error-phone'),
      service: document.getElementById('booking-error-service'),
      date: document.getElementById('booking-error-date'),
      time: document.getElementById('booking-error-time'),
      notes: document.getElementById('booking-error-notes'),
    };

    this._setMinDate();
    this._bind();
  }

  _isAr() {
    return document.documentElement.lang === 'ar';
  }

  _t(en, ar) {
    return this._isAr() ? ar : en;
  }

  // Prevent past dates in the native date picker
  _setMinDate() {
    if (!this.fields.date) return;
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    this.fields.date.min = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  _bind() {
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this._handleSubmit();
    });

    Object.values(this.fields).forEach((field) => {
      if (!field) return;
      const evt = field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(evt, () => this._clearError(field));
    });
  }

  _clearError(field) {
    if (!field) return;
    field.classList.remove('error');
    field.removeAttribute('aria-invalid');
    const key = field.id.replace('booking-', '');
    const err = this.errors[key];
    if (err) {
      err.textContent = '';
      err.classList.remove('visible');
    }
  }

  _setError(key, field, message) {
    if (field) {
      field.classList.add('error');
      field.setAttribute('aria-invalid', 'true');
    }
    const err = this.errors[key];
    if (err) {
      err.textContent = message;
      err.classList.add('visible');
    }
  }

  _normalizePhone(value) {
    return value.trim().replace(/[\s().-]/g, '');
  }

  _validate() {
    const f = this.fields;
    let firstInvalid = null;

    const fail = (key, field, msg) => {
      this._setError(key, field, msg);
      if (!firstInvalid && field) firstInvalid = field;
    };

    if (!f.name || !f.name.value.trim()) {
      fail('name', f.name, this._t('Please enter your name.', 'الرجاء إدخال اسمك.'));
    }

    const phone = f.phone ? this._normalizePhone(f.phone.value) : '';
    if (!phone) {
      fail('phone', f.phone, this._t('Please enter your phone number.', 'الرجاء إدخال رقم هاتفك.'));
    } else if (!PHONE_PATTERN.test(phone)) {
      fail(
        'phone',
        f.phone,
        this._t(
          'Please enter a valid phone number (7–15 digits, optional +).',
          'الرجاء إدخال رقم هاتف صحيح (7–15 رقماً، مع + اختياري).'
        )
      );
    }

    if (!f.service || !f.service.value) {
      fail('service', f.service, this._t('Please select a service.', 'الرجاء اختيار الخدمة.'));
    }

    const date = f.date ? f.date.value : '';
    if (!date) {
      fail('date', f.date, this._t('Please choose a preferred date.', 'الرجاء اختيار التاريخ المفضل.'));
    } else if (f.date.min && date < f.date.min) {
      fail('date', f.date, this._t('Please choose today or a future date.', 'الرجاء اختيار تاريخ اليوم أو تاريخ لاحق.'));
    }

    const time = f.time ? f.time.value : '';
    if (!time) {
      fail('time', f.time, this._t('Please choose a preferred time.', 'الرجاء اختيار الوقت المفضل.'));
    } else if (!/^([01]\d|2[0-3]):[0-5]\d/.test(time)) {
      fail('time', f.time, this._t('Please enter a valid time.', 'الرجاء إدخال وقت صحيح.'));
    }

    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  // Input date "YYYY-MM-DD" → "DD/MM/YYYY"
  _formatDate(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return value;
    const [, year, month, day] = match;
    return `${day}/${month}/${year}`;
  }

  // 24-hour format "HH:MM"
  _formatTime(value) {
    const match = /^([01]\d|2[0-3]):([0-5]\d)/.exec(value);
    return match ? `${match[1]}:${match[2]}` : value;
  }

  _collect() {
    const f = this.fields;
    const serviceOption = f.service ? f.service.options[f.service.selectedIndex] : null;
    return {
      name: f.name ? f.name.value.trim() : '',
      phone: f.phone ? f.phone.value.trim() : '',
      service: serviceOption ? serviceOption.textContent.trim() : '',
      date: f.date ? this._formatDate(f.date.value) : '',
      time: f.time ? this._formatTime(f.time.value) : '',
      notes: f.notes ? f.notes.value.trim() : '',
    };
  }

  _buildMessage(data) {
    const lines = [
      MESSAGE_TITLE,
      MESSAGE_DIVIDER,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Service: ${data.service}`,
      `Date: ${data.date}`,
      `Time: ${data.time}`,
    ];

    if (data.notes) lines.push(`Notes: ${data.notes}`);

    lines.push(MESSAGE_DIVIDER);
    return lines.join('\n');
  }

  _buildUrl(data) {
    const message = this._buildMessage(data);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  _lockSubmit() {
    this._isSubmitting = true;
    if (this.submitBtn) {
      this.submitBtn.disabled = true;
      this.submitBtn.setAttribute('aria-busy', 'true');
    }

    window.clearTimeout(this._submitTimer);
    this._submitTimer = window.setTimeout(() => this._releaseSubmit(), SUBMIT_COOLDOWN_MS);
  }

  _releaseSubmit() {
    window.clearTimeout(this._submitTimer);
    this._submitTimer = null;
    this._isSubmitting = false;

    if (this.submitBtn) {
      this.submitBtn.disabled = false;
      this.submitBtn.removeAttribute('aria-busy');
    }
  }

  _handleSubmit() {
    if (!this.form || this._isSubmitting) return;

    // Honeypot: silently reject automated submissions
    if (this.honeypot && this.honeypot.value.trim() !== '') return;

    // Clear previous errors before re-validating
    Object.values(this.fields).forEach((field) => this._clearError(field));
    if (!this._validate()) return;

    const data = this._collect();
    const url = this._buildUrl(data);

    trackEvent('booking_submit', { service: data.service, website: WEBSITE_NAME });

    this._lockSubmit();

    // Open WhatsApp in a new tab; the success state always includes a visible
    // "Open WhatsApp" fallback link in case the browser blocks the popup.
    window.open(url, '_blank', 'noopener,noreferrer');

    // Reset the fields now; the success state restores the empty form on request
    this.form.reset();
    Object.values(this.fields).forEach((field) => this._clearError(field));

    this._showSuccess(url);
  }

  _showSuccess(url) {
    if (!this.status) return;

    this.form.hidden = true;
    this.status.innerHTML = '';

    const title = document.createElement('p');
    title.className = 'form-status__title';
    title.textContent = this._t(
      'Thank you! Please press Send in WhatsApp to confirm your appointment request.',
      'شكراً لك! اضغط إرسال في واتساب لتأكيد طلب الموعد.'
    );

    const text = document.createElement('p');
    text.className = 'form-status__text';
    text.textContent = this._t(
      'WhatsApp has opened in a new tab with your request ready to send. If it did not open, use the button below.',
      'فُتح واتساب في تبويب جديد مع طلبك جاهزاً للإرسال. إذا لم يُفتح، استخدم الزر أدناه.'
    );

    const actions = document.createElement('div');
    actions.className = 'form-status__actions';

    const reopen = document.createElement('a');
    reopen.href = url;
    reopen.target = '_blank';
    reopen.rel = 'noopener noreferrer';
    reopen.className = 'btn btn--primary btn--sm';
    reopen.textContent = this._t('Open WhatsApp', 'فتح واتساب');
    reopen.setAttribute('aria-label', `${this._t('Open WhatsApp', 'فتح واتساب')} — ${WEBSITE_NAME}`);

    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'btn btn--ghost btn--sm';
    reset.textContent = this._t('Book another appointment', 'احجز موعداً آخر');
    reset.addEventListener('click', () => this._reset());

    actions.append(reopen, reset);
    this.status.append(title, text, actions);
    this.status.classList.add('visible');

    if (typeof this.status.scrollIntoView === 'function') {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.status.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    }
  }

  _reset() {
    if (this.status) {
      this.status.classList.remove('visible');
      this.status.innerHTML = '';
    }
    this.form.hidden = false;
    this.form.reset();
    Object.values(this.fields).forEach((field) => this._clearError(field));
    this._releaseSubmit();
    if (this.fields.name) this.fields.name.focus();
  }
}
