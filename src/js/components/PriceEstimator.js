// ============================================================================
// ATELIER NOUR — Price Estimator Component
// Live investment estimate calculator
// ============================================================================

export class PriceEstimator {
  constructor(options = {}) {
    this.form = document.getElementById(options.formId ?? 'estimator-form');
    if (!this.form) return;

    this.spaceTypeInput = this.form.querySelector('input[name="space-type"]');
    this.sqmInput = this.form.querySelector('#sqm-input');
    this.sqmRange = this.form.querySelector('#sqm-range');
    this.finishInputs = this.form.querySelectorAll('input[name="finish"]');
    this.resultPrice = document.getElementById(options.resultPriceId ?? 'estimator-price');
    this.resultLabel = document.getElementById(options.resultLabelId ?? 'estimator-label');

    if (!this.resultPrice || !this.resultLabel) return;

    this.BASE_RATES = { residential: 150, commercial: 200 };
    this.FINISH_MULTIPLIERS = { standard: 1.0, premium: 1.5, signature: 2.2 };

    this._bind();
    this.calculate();
  }

  getSelectedSpace() {
    const checked = this.form.querySelector('input[name="space-type"]:checked');
    return checked ? checked.value : 'residential';
  }

  getSelectedFinish() {
    const checked = this.form.querySelector('input[name="finish"]:checked');
    return checked ? checked.value : 'standard';
  }

  formatPrice(n) {
    return '$' + Math.round(n).toLocaleString('en-US');
  }

  calculate() {
    const type = this.getSelectedSpace();
    const sqm = parseInt(this.sqmInput.value, 10) || 100;
    const finish = this.getSelectedFinish();

    const base = this.BASE_RATES[type] * sqm;
    const multiplier = this.FINISH_MULTIPLIERS[finish];
    const low = base * multiplier;
    const high = low * 1.2;

    this.resultPrice.textContent = `${this.formatPrice(low)} — ${this.formatPrice(high)}`;
    this.resultLabel.textContent = `Estimated range for ${sqm} sqm ${type} space (${finish} finish)`;
  }

  _bind() {
    if (this.sqmRange && this.sqmInput) {
      this.sqmRange.addEventListener('input', () => {
        this.sqmInput.value = this.sqmRange.value;
        this.calculate();
      });
      this.sqmInput.addEventListener('input', () => {
        const val = Math.max(20, Math.min(1000, parseInt(this.sqmInput.value, 10) || 20));
        this.sqmInput.value = val;
        this.sqmRange.value = val;
        this.calculate();
      });
    }

    this.form.querySelectorAll('input[type="radio"]').forEach((radio) => {
      radio.addEventListener('change', () => this.calculate());
    });
  }
}
