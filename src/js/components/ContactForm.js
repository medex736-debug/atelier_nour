// ============================================================================
// MUPLTEC — Contact Form Component
// Validates the contact form and sends the collected details to WhatsApp.
// No email is sent and no backend/API endpoint is used.
// ============================================================================

import { trackEvent } from './Tracking.js';

const WHATSAPP_NUMBER = '97466433809';
const WHATSAPP_HEADER = 'New Project Inquiry — Mupltec';

export class ContactForm {
  constructor(options = {}) {
    this.form = document.getElementById(options.formId ?? 'contact-form');
    if (!this.form) return;

    this.status = document.getElementById(options.statusMsgId ?? 'contact-status');
    this.whatsappBtn = this.form.querySelector('#contact-whatsapp');

    this.fields = {
      name: this.form.querySelector('#contact-name'),
      email: this.form.querySelector('#contact-email'),
      phone: this.form.querySelector('#contact-phone'),
      category: this.form.querySelector('#contact-category'),
      location: this.form.querySelector('#contact-location'),
      service: this.form.querySelector('#contact-service'),
      budget: this.form.querySelector('#contact-budget'),
      message: this.form.querySelector('#contact-message'),
    };

    this._bind();
  }

  _isAr() {
    return document.documentElement.lang === 'ar';
  }

  _t(en, ar) {
    return this._isAr() ? ar : en;
  }

  _errorEl(field) {
    if (!field) return null;
    return document.getElementById('error-' + field.id.replace('contact-', ''));
  }

  _clearFieldError(field) {
    if (!field) return;
    field.classList.remove('error');
    field.removeAttribute('aria-invalid');
    const err = this._errorEl(field);
    if (err) {
      err.textContent = '';
      err.classList.remove('visible');
    }
  }

  _setError(field, message) {
    if (!field) return;
    field.classList.add('error');
    field.setAttribute('aria-invalid', 'true');
    const err = this._errorEl(field);
    if (err) {
      err.textContent = message;
      err.classList.add('visible');
    }
  }

  _bind() {
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this._handleSubmit(e.submitter);
    });

    Object.values(this.fields).forEach((field) => {
      if (!field) return;
      const evt = field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(evt, () => this._clearFieldError(field));
    });
  }

  _validate() {
    const f = this.fields;
    let firstInvalid = null;

    const fail = (field, msg) => {
      if (!field) return;
      this._setError(field, msg);
      if (!firstInvalid) firstInvalid = field;
    };

    if (f.name && !f.name.value.trim()) {
      fail(f.name, this._t('Please enter your name.', 'الرجاء إدخال اسمك.'));
    }

    const email = f.email ? f.email.value.trim() : '';
    if (!email) {
      fail(f.email, this._t('Please enter your email address.', 'الرجاء إدخال بريدك الإلكتروني.'));
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fail(f.email, this._t('Please enter a valid email address.', 'الرجاء إدخال بريد إلكتروني صحيح.'));
    }

    const phone = f.phone ? f.phone.value.trim() : '';
    if (phone && !/^\+?[\d\s().-]{6,}$/.test(phone)) {
      fail(f.phone, this._t('Please enter a valid phone number.', 'الرجاء إدخال رقم هاتف صحيح.'));
    }

    if (f.category && !f.category.value) {
      fail(f.category, this._t('Please select a project category.', 'الرجاء اختيار فئة المشروع.'));
    }

    if (f.service && !f.service.value) {
      fail(f.service, this._t('Please select a service.', 'الرجاء اختيار الخدمة.'));
    }

    if (f.message && !f.message.value.trim()) {
      fail(f.message, this._t('Please describe your project.', 'الرجاء وصف مشروعك.'));
    }

    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  _collect() {
    const f = this.fields;
    const value = (field) => (field ? field.value.trim() : '');
    return {
      name: value(f.name),
      email: value(f.email),
      phone: value(f.phone),
      category: value(f.category),
      location: value(f.location),
      service: value(f.service),
      budget: value(f.budget),
      description: value(f.message),
    };
  }

  _labelFor(field) {
    const group = field.closest('.form-group');
    const label = group ? group.querySelector('.form-label') : null;
    return label ? label.textContent.replace(/\s*\*$/, '').trim() : field.name;
  }

  _whatsapp(payload) {
    const f = this.fields;
    const lines = [
      WHATSAPP_HEADER,
      this._labelFor(f.name) + ': ' + payload.name,
      this._labelFor(f.email) + ': ' + payload.email,
    ];
    if (payload.phone) lines.push(this._labelFor(f.phone) + ': ' + payload.phone);
    if (payload.category) {
      lines.push(this._labelFor(f.category) + ': ' + (f.category.selectedOptions[0]?.textContent.trim() || payload.category));
    }
    if (payload.location) lines.push(this._labelFor(f.location) + ': ' + payload.location);
    if (payload.service) {
      lines.push(this._labelFor(f.service) + ': ' + (f.service.selectedOptions[0]?.textContent.trim() || payload.service));
    }
    if (payload.budget) {
      lines.push(this._labelFor(f.budget) + ': ' + (f.budget.selectedOptions[0]?.textContent.trim() || payload.budget));
    }
    lines.push('', this._labelFor(f.message) + ':', payload.description);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  _hideStatus() {
    if (!this.status) return;
    this.status.classList.remove('visible', 'form-status--error');
    this.status.innerHTML = '';
  }

  _showStatus({ title, text, actions = [], hideForm = false, error = false }) {
    if (!this.status) return;

    this.status.innerHTML = '';
    this.status.classList.toggle('form-status--error', error);

    const titleEl = document.createElement('p');
    titleEl.className = 'form-status__title';
    titleEl.textContent = title;

    const textEl = document.createElement('p');
    textEl.className = 'form-status__text';
    textEl.textContent = text;

    this.status.append(titleEl, textEl);

    const actionWrap = document.createElement('div');
    actionWrap.className = 'form-status__actions';

    actions.forEach((action) => {
      const link = document.createElement('a');
      link.href = action.href;
      link.className = 'btn btn--sm ' + (action.primary ? 'btn--primary' : 'btn--outline');
      link.textContent = action.label;
      if (/^https?:/i.test(action.href)) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      actionWrap.appendChild(link);
    });

    if (hideForm) {
      const reset = document.createElement('button');
      reset.type = 'button';
      reset.className = 'btn btn--ghost btn--sm';
      reset.textContent = this._t('Send another message', 'إرسال رسالة أخرى');
      reset.addEventListener('click', () => this._reset());
      actionWrap.appendChild(reset);
      this.form.hidden = true;
    }

    if (actionWrap.childElementCount) this.status.appendChild(actionWrap);

    this.status.classList.add('visible');
    if (typeof this.status.scrollIntoView === 'function') {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.status.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    }
  }

  _reset() {
    this._hideStatus();
    this.form.hidden = false;
    this.form.reset();
    Object.values(this.fields).forEach((field) => this._clearFieldError(field));
    const first = this.fields.name || this.form.querySelector('input, select, textarea');
    if (first) first.focus();
  }

  _handleSubmit(submitter) {
    this._hideStatus();
    Object.values(this.fields).forEach((field) => this._clearFieldError(field));

    if (!this._validate()) return;

    const payload = this._collect();
    const waUrl = this._whatsapp(payload);
    const channel = submitter === this.whatsappBtn ? 'whatsapp_secondary' : 'whatsapp_primary';

    trackEvent('contact_form_submit', { channel });

    // Open WhatsApp in a new tab; the success state also shows an "Open
    // WhatsApp" fallback link in case the browser blocks the popup.
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    this._showStatus({
      title: this._t('Your WhatsApp message is ready', 'رسالة واتساب جاهزة للإرسال'),
      text: this._t(
        'WhatsApp has opened in a new tab with your project details filled in. Press send there to deliver it to us. If it did not open, use the button below.',
        'فُتح واتساب في تبويب جديد مع تعبئة تفاصيل مشروعك. اضغط إرسال هناك لإيصالها إلينا. إذا لم يُفتح، استخدم الزر أدناه.'
      ),
      actions: [{ label: this._t('Open WhatsApp', 'فتح واتساب'), href: waUrl, primary: true }],
      hideForm: true,
    });
  }
}
