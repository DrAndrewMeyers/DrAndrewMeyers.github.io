// Goal thermometer on index.html.
// Reads the numbers from the data- attributes on .thermo-card, so the
// numbers only need to be changed in one place (index.html).
// data-invested is the TOTAL; data-raised is the part of it raised since Jan 1, 2026.
(function () {
  var card = document.querySelector('.thermo-card');
  if (!card) return;

  var invested = Number(card.dataset.invested) || 0;
  var raised = Number(card.dataset.raised) || 0;
  var goal = Number(card.dataset.goal) || 1;

  function money(n) {
    return '$' + Math.round(n).toLocaleString('en-US');
  }
  function millions(n) {
    return '$' + (n / 1e6).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' Million';
  }
  function pct(n) {
    return Math.max(0, Math.min(100, (n / goal) * 100));
  }

  // "raised" is already part of "invested", so the dark fill shows the
  // earlier money and the light fill on top shows what was raised since Jan 1.
  raised = Math.min(raised, invested);
  var earlierPct = pct(invested - raised);
  var raisedPct = pct(invested) - earlierPct;

  var fInv = document.getElementById('fill-invested');
  var fRaised = document.getElementById('fill-raised');
  fInv.style.height = earlierPct + '%';
  fRaised.style.bottom = earlierPct + '%';
  fRaised.style.height = raisedPct + '%';

  document.getElementById('n-goal').textContent = money(goal);
  document.getElementById('n-invested').textContent = money(invested);
  document.getElementById('n-raised').textContent = money(raised);
  document.getElementById('n-left').textContent = money(Math.max(0, goal - invested));

  document.getElementById('thermo').setAttribute('aria-label',
    'Goal thermometer: ' + money(invested) + ' invested, including ' +
    money(raised) + ' raised since January 1, 2026, of a ' + millions(goal) + ' goal.');
})();
