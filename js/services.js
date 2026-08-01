/* ============================================
   ATELIER NOUR — Services
   Price Estimator
   ============================================ */

(function () {
  'use strict';

  var form = document.getElementById('estimator-form');
  if (!form) return;

  var spaceType = form.querySelector('input[name="space-type"]');
  var sqmInput = form.querySelector('#sqm-input');
  var sqmRange = form.querySelector('#sqm-range');
  var finishInputs = form.querySelectorAll('input[name="finish"]');
  var resultPrice = document.getElementById('estimator-price');
  var resultLabel = document.getElementById('estimator-label');

  var BASE_RATES = {
    residential: 150,
    commercial: 200
  };

  var FINISH_MULTIPLIERS = {
    standard: 1.0,
    premium: 1.5,
    signature: 2.2
  };

  function getSelectedSpace() {
    var checked = form.querySelector('input[name="space-type"]:checked');
    return checked ? checked.value : 'residential';
  }

  function getSelectedFinish() {
    var checked = form.querySelector('input[name="finish"]:checked');
    return checked ? checked.value : 'standard';
  }

  function formatPrice(n) {
    return '$' + Math.round(n).toLocaleString('en-US');
  }

  function calculate() {
    var type = getSelectedSpace();
    var sqm = parseInt(sqmInput.value, 10) || 100;
    var finish = getSelectedFinish();

    var base = BASE_RATES[type] * sqm;
    var multiplier = FINISH_MULTIPLIERS[finish];
    var low = base * multiplier;
    var high = low * 1.2;

    resultPrice.textContent = formatPrice(low) + ' — ' + formatPrice(high);
    resultLabel.textContent = 'Estimated range for ' + sqm + ' sqm ' + type + ' space (' + finish + ' finish)';
  }

  // Sync range ↔ number input
  if (sqmRange && sqmInput) {
    sqmRange.addEventListener('input', function () {
      sqmInput.value = this.value;
      calculate();
    });
    sqmInput.addEventListener('input', function () {
      var val = Math.max(20, Math.min(1000, parseInt(this.value, 10) || 20));
      sqmRange.value = val;
      calculate();
    });
  }

  // Recalculate on any radio change
  form.querySelectorAll('input[type="radio"]').forEach(function (radio) {
    radio.addEventListener('change', calculate);
  });

  // Initial calculation
  calculate();
})();
