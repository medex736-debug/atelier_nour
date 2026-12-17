// ============================================================================
// ATELIER NOUR — Contact Form Component
// Client-side validation with accessible error messaging
// ============================================================================

export class ContactForm {
  constructor(options = {}) {
    this.form = document.getElementById(options.formId ?? 'contact-form');
    if (!this.form) return;

    this.successMsg = document.getElementById(options.successMsgId ?? 'contact-success');
    this.fields = {
      name: this.form.querySelector('#contact-name'),
      email: this.form.querySelector('#contact-email'),
      subject: this.form.querySelector('#contact-subject'),
      message: this.form.querySelector('#contact-message'),
    };

    this._bind();
  }

  _bind() {
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();

      Object.values(this.fields).forEach((f) => {
        if (!f) return;
        f.classList.remove('error');
        const errEl = f.parentElement?.querySelector('.form-error');
        if (errEl) errEl.classList.remove('visible');
      });

      let valid = true;

      if (!this.fields.name.value.trim()) {
        this._markError(this.fields.name, 'Please enter your name'); valid = false;
      }
      if (!this.fields.email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.fields.email.value)) {
        this._markError(this.fields.email, 'Please enter a valid email address'); valid = false;
      }
      if (!this.fields.subject.value.trim()) {
        this._markError(this.fields.subject, 'Please enter a subject'); valid = false;
      }
      if (!this.fields.message.value.trim()) {
        this._markError(this.fields.message, 'Please enter a message'); valid = false;
      }

      if (!valid) return;

      this.form.style.display = 'none';
      if (this.successMsg) this.successMsg.style.display = 'block';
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
}
