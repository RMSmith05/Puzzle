(function () {
  'use strict';

  const content = window.PUZZLE_CONTENT;
  const stage = content && Array.isArray(content.stages)
    ? content.stages.find(function (item) { return item.type === 'trivia'; })
    : null;
  const list = document.getElementById('trivia-list');
  const submitButton = document.getElementById('submit-trivia');
  const feedback = document.getElementById('trivia-feedback');

  if (!stage || !list) {
    if (list) list.innerHTML = '<p class="notice">Stage 3 content could not be loaded.</p>';
    return;
  }

  function normalizeAnswer(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase()
      .replace(/[^\p{L}\p{N}]/gu, '');
  }

  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&#39;' }[char];
    });
  }

  function isAccepted(item, value) {
    const candidates = [item.answer].concat(Array.isArray(item.acceptedAnswers) ? item.acceptedAnswers : []);
    const normalizedValue = normalizeAnswer(value);
    return candidates.some(function (candidate) { return normalizeAnswer(candidate) === normalizedValue; });
  }

  function renderPrompt(prompt, blankText) {
    if (!blankText) return escapeHTML(prompt);
    const index = prompt.indexOf(blankText);
    if (index === -1) return escapeHTML(prompt);
    return escapeHTML(prompt.slice(0, index)) +
      '<span class="trivia-blank">' + escapeHTML(blankText) + '</span>' +
      escapeHTML(prompt.slice(index + blankText.length));
  }

  function shuffle(items) {
    const shuffled = items.slice();
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      const swap = shuffled[index];
      shuffled[index] = shuffled[swapIndex];
      shuffled[swapIndex] = swap;
    }
    return shuffled;
  }

  const shuffledItems = shuffle(stage.items);
  list.innerHTML = shuffledItems.map(function (item) {
    return '<article class="trivia-card" data-trivia-item="' + escapeHTML(item.id) + '">' +
      '<div class="trivia-card-heading">' +
      '<span class="item-number">' + escapeHTML(item.number) + '</span>' +
      '<label for="answer-' + escapeHTML(item.id) + '">' + renderPrompt(item.prompt, item.blankText) + '</label>' +
      '</div>' +
      '<input id="answer-' + escapeHTML(item.id) + '" class="trivia-answer" type="text" autocomplete="off"' +
      ' data-trivia-answer="' + escapeHTML(item.id) + '" aria-label="Answer to question ' + escapeHTML(item.number) + '">' +
      '</article>';
  }).join('');

  function allFilled() {
    return shuffledItems.every(function (item) {
      const input = list.querySelector('[data-trivia-answer="' + CSS.escape(item.id) + '"]');
      return input && input.value.trim().length > 0;
    });
  }

  function updateSubmitAvailability() {
    submitButton.hidden = !allFilled();
  }

  function updateResults() {
    let complete = true;
    shuffledItems.forEach(function (item) {
      const card = list.querySelector('[data-trivia-item="' + CSS.escape(item.id) + '"]');
      const input = list.querySelector('[data-trivia-answer="' + CSS.escape(item.id) + '"]');
      const correct = isAccepted(item, input.value);
      complete = complete && correct;
      card.classList.toggle('is-correct', correct);
      card.classList.toggle('is-incorrect', !correct);
      input.setAttribute('aria-invalid', String(!correct));
    });
    return complete;
  }

  function clearResults() {
    shuffledItems.forEach(function (item) {
      const card = list.querySelector('[data-trivia-item="' + CSS.escape(item.id) + '"]');
      const input = list.querySelector('[data-trivia-answer="' + CSS.escape(item.id) + '"]');
      card.classList.remove('is-correct', 'is-incorrect');
      input.removeAttribute('aria-invalid');
    });
    feedback.textContent = '';
  }

  function showSuccessModal() {
    if (document.querySelector('.success-modal')) return;
    const modal = document.createElement('div');
    modal.className = 'success-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'trivia-success-title');
    modal.innerHTML =
      '<div class="success-modal-backdrop"></div>' +
      '<div class="success-modal-card">' +
      '<div class="success-check" aria-hidden="true">✓</div>' +
      '<h2 id="trivia-success-title">Stage 3 complete!</h2>' +
      '<p>Every answer is correct.</p>' +
      '<a class="begin-link" href="./final-riddle.html">Continue to the final riddle</a>' +
      '</div>';
    document.body.appendChild(modal);
    modal.querySelector('.begin-link').focus();
  }

  list.addEventListener('input', function () {
    clearResults();
    updateSubmitAvailability();
  });

  submitButton.addEventListener('click', function () {
    if (!allFilled()) return;
    const complete = updateResults();
    if (complete) {
      feedback.textContent = 'Every answer is correct.';
      feedback.className = 'trivia-feedback is-complete';
      showSuccessModal();
    } else {
      feedback.textContent = 'Correct answers are green; incorrect answers are red.';
      feedback.className = 'trivia-feedback has-errors';
    }
  });

  updateSubmitAvailability();
}());
