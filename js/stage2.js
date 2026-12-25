(function () {
  'use strict';

  const content = window.PUZZLE_CONTENT;
  const stage = content && content.stages.find(function (item) { return item.type === 'picture-challenge'; });
  const card = document.getElementById('stage2-card');
  const roundLabel = document.getElementById('stage2-round-label');
  const progress = document.getElementById('stage2-progress');
  const storageKey = 'christmas-picture-challenge-v1';
  const ROUND_SECONDS = 15;
  let round = 1;
  let queue = [];
  let queueIndex = 0;
  let solved = {};
  let guesses = {};
  let remaining = ROUND_SECONDS;
  let interval = null;
  let scrambled = {};

  if (!stage || !stage.items || stage.items.length !== 6) {
    card.innerHTML = '<p class="notice">Stage 2 content could not be loaded. Check data/puzzles.js.</p>';
    return;
  }

  function normalize(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  }

  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
      solved = saved.solved && typeof saved.solved === 'object' ? saved.solved : {};
      guesses = saved.guesses && typeof saved.guesses === 'object' ? saved.guesses : {};
    } catch (error) { solved = {}; guesses = {}; }
  }

  function saveProgress() {
    try { localStorage.setItem(storageKey, JSON.stringify({ solved: solved, guesses: guesses })); } catch (error) {}
  }

  function accepted(item, value) {
    const answers = [item.answer].concat(Array.isArray(item.acceptedAnswers) ? item.acceptedAnswers : []);
    return answers.some(function (answer) { return normalize(answer) === normalize(value); });
  }

  function makeScramble(item) {
    if (scrambled[item.id]) return scrambled[item.id];
    const letters = Array.from(item.answer.toUpperCase().replace(/[^A-Z0-9]/g, ''));
    if (letters.length > 1) {
      for (let i = letters.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [letters[i], letters[j]] = [letters[j], letters[i]];
      }
      if (letters.join('') === item.answer.toUpperCase().replace(/[^A-Z0-9]/g, '')) letters.push(letters.shift());
    }
    scrambled[item.id] = letters.join(' ');
    return scrambled[item.id];
  }

  function currentItem() { return stage.items[queue[queueIndex]]; }
  function focusWithoutScroll(input) {
    if (input) input.focus({ preventScroll: true });
  }
  function stopTimer() { if (interval) window.clearInterval(interval); interval = null; }

  function updateProgress() {
    const count = Object.keys(solved).filter(function (id) { return solved[id]; }).length;
    progress.innerHTML = '<span>' + count + ' of 6 solved</span><span>' + (6 - count) + ' remaining</span>';
    roundLabel.textContent = 'Round ' + round + ' of 4';
  }

  function beginRound(nextRound) {
    stopTimer();
    round = nextRound;
    queue = stage.items.map(function (_item, index) { return index; }).filter(function (index) { return !solved[stage.items[index].id]; });
    queueIndex = 0;
    if (!queue.length) return finish();
    showPuzzle();
  }

  function finishRound() {
    stopTimer();
    if (Object.keys(solved).filter(function (id) { return solved[id]; }).length === 6) return finish();
    if (round < 4) {
      round += 1;
      beginRound(round);
    } else {
      showPuzzle();
    }
  }

  function showPuzzle() {
    stopTimer();
    if (queueIndex >= queue.length) return finishRound();
    const item = currentItem();
    remaining = ROUND_SECONDS;
    const images = [];
    if (item.imageRound1) images.push('<img src="' + escapeHTML(item.imageRound1) + '" alt="Picture clue for puzzle ' + item.number + '">');
    if (round >= 2 && item.imageRound2) images.push('<img src="' + escapeHTML(item.imageRound2) + '" alt="Additional picture clue for puzzle ' + item.number + '">');
    const crosswordAnswers = Array.isArray(item.crosswordAnswers) && item.crosswordAnswers.length
      ? '<div class="stage2-crossword-hints"><h2>Crossword answers</h2><ul>' + item.crosswordAnswers.map(function (answer) { return '<li>' + escapeHTML(answer) + '</li>'; }).join('') + '</ul></div>'
      : '';
    const hint = round >= 2 && item.secondHint ? '<p class="stage2-text-hint">' + escapeHTML(item.secondHint) + '</p>' : '';
    const scramble = round >= 3 ? '<p class="stage2-scramble-label">Unscramble this:</p><p class="stage2-scramble">' + escapeHTML(makeScramble(item)) + '</p>' : '';
    const timed = round <= 3;
    card.innerHTML =
      '<div class="stage2-puzzle-top"><span class="item-number">' + item.number + '</span><span>Puzzle ' + item.number + ' of 6</span>' +
      (timed ? '<span class="stage2-countdown" id="stage2-countdown">' + remaining + 's</span>' : '<span class="stage2-countdown untimed">No timer</span>') + '</div>' +
      '<div class="stage2-images">' + images.join('') + '</div>' + crosswordAnswers + hint + scramble +
      '<form id="stage2-answer-form" class="stage2-answer-form" autocomplete="off">' +
      '<label for="stage2-answer">Your answer</label><div class="stage2-answer-row"><input id="stage2-answer" type="text" autocomplete="off" required><button class="submit-button" type="submit">Guess</button></div></form>' +
      '<p id="stage2-feedback" class="stage2-feedback" role="status" aria-live="polite"></p>' +
      '<div class="stage2-guess-history"><h2>Previous guesses</h2><ul id="stage2-guess-list"></ul></div>';
    const list = document.getElementById('stage2-guess-list');
    const history = guesses[item.id] || [];
    list.innerHTML = history.length ? history.map(function (guess) { return '<li>' + escapeHTML(guess) + '</li>'; }).join('') : '<li class="empty-guesses">No guesses yet.</li>';
    document.getElementById('stage2-answer-form').addEventListener('submit', function (event) {
      event.preventDefault();
      const input = document.getElementById('stage2-answer');
      const value = input.value.trim();
      if (!value) return;
      if (accepted(item, value)) {
        solved[item.id] = true;
        saveProgress();
        card.classList.add('is-solved');
        document.getElementById('stage2-feedback').textContent = 'Correct!';
        document.getElementById('stage2-feedback').className = 'stage2-feedback is-correct';
        stopTimer();
        window.setTimeout(function () { queueIndex += 1; showPuzzle(); }, 850);
      } else {
        guesses[item.id] = guesses[item.id] || [];
        guesses[item.id].push(value);
        saveProgress();
        const feedback = document.getElementById('stage2-feedback');
        feedback.textContent = 'Not quite. Try again while the puzzle is active.';
        feedback.className = 'stage2-feedback is-incorrect';
        const guessList = document.getElementById('stage2-guess-list');
        if (guessList.querySelector('.empty-guesses')) guessList.innerHTML = '';
        const li = document.createElement('li');
        li.textContent = value;
        guessList.appendChild(li);
        input.value = '';
        focusWithoutScroll(input);
      }
    });
    updateProgress();
    if (timed) {
      interval = window.setInterval(function () {
        remaining -= 1;
        const countdown = document.getElementById('stage2-countdown');
        if (countdown) countdown.textContent = remaining + 's';
        if (remaining <= 0) {
          stopTimer();
          card.innerHTML = '<p class="stage2-timeout">Time is up for this puzzle.</p>';
          window.setTimeout(function () { queueIndex += 1; showPuzzle(); }, 700);
        }
      }, 1000);
    }
    const input = document.getElementById('stage2-answer');
    focusWithoutScroll(input);
  }

  function finish() {
    stopTimer();
    updateProgress();
    card.innerHTML = '<div class="stage2-complete"><div class="success-check" aria-hidden="true">✓</div><h2>Stage 2 complete!</h2><p>You solved all six picture puzzles.</p><a class="begin-link" href="./stage3-instructions.html">Continue to Stage 3</a></div>';
  }

  loadProgress();
  if (Object.keys(solved).filter(function (id) { return solved[id]; }).length === 6) finish();
  else beginRound(1);
}());