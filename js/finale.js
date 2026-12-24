(function () {
  'use strict';

  const form = document.getElementById('final-form');
  const input = document.getElementById('final-answer');
  const feedback = document.getElementById('final-feedback');
  const riddleView = document.getElementById('riddle-view');
  const giftReveal = document.getElementById('gift-reveal');
  giftReveal.setAttribute('tabindex', '-1');

  function normalizeAnswer(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase()
      .replace(/[^\p{L}\p{N}]/gu, '');
  }

  document.querySelectorAll('.riddle-reveal').forEach(function (element, index) {
    window.setTimeout(function () {
      element.classList.add('is-visible');
    }, 650 + index * 900);
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (normalizeAnswer(input.value) === normalizeAnswer('Marshall')) {
      input.setAttribute('aria-invalid', 'false');
      riddleView.hidden = true;
      giftReveal.hidden = false;
      giftReveal.focus();
      document.title = 'Marshall\'s Gift Card';
    } else {
      input.setAttribute('aria-invalid', 'true');
      feedback.textContent = 'That is not the answer.';
      feedback.className = 'trivia-feedback has-errors';
    }
  });
}());
