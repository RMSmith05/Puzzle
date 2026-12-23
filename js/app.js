(function () {
  'use strict';

  const content = window.PUZZLE_CONTENT;
  const storageKey = content && content.storageKey ? content.storageKey : 'christmas-puzzle-progress-v1';
  const stagesRoot = document.getElementById('stages');
  const progressText = document.getElementById('progress-text');
  const progressBar = document.querySelector('.progress-track');
  const progressFill = document.querySelector('.progress-fill');
  const storageNotice = document.getElementById('storage-notice');
  let storageAvailable = true;
  let state = loadState();

  if (!content || !Array.isArray(content.stages)) {
    stagesRoot.innerHTML = '<p class="notice">Puzzle content could not be loaded. Check data/puzzles.js.</p>';
    return;
  }

  document.title = content.title || document.title;
  document.getElementById('page-title').textContent = content.title || 'A Puzzle Journey';
  document.getElementById('page-intro').textContent = content.intro || '';

  function loadState() {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (!saved) return { answers: {}, hints: {} };
      const parsed = JSON.parse(saved);
      return {
        answers: parsed && parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
        hints: parsed && parsed.hints && typeof parsed.hints === 'object' ? parsed.hints : {}
      };
    } catch (error) {
      storageAvailable = false;
      return { answers: {}, hints: {} };
    }
  }

  function saveState() {
    if (!storageAvailable) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (error) {
      storageAvailable = false;
      storageNotice.hidden = false;
      storageNotice.textContent = 'Progress could not be saved in this browser. You can keep playing, but it may not persist after closing the page.';
    }
  }

  function normalizeAnswer(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase()
      .replace(/[^\p{L}\p{N}]/gu, '');
  }

  function acceptedAnswers(item) {
    const values = Array.isArray(item.acceptedAnswers) ? item.acceptedAnswers : [];
    if (item.answer !== undefined && item.answer !== null) values.unshift(item.answer);
    return [...new Set(values.map(normalizeAnswer).filter(Boolean))];
  }

  function isCorrect(item) {
    const response = normalizeAnswer(state.answers[item.id]);
    return response.length > 0 && acceptedAnswers(item).includes(response);
  }

  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }

  function getAllItems() {
    return content.stages.flatMap(function (stage) { return stage.items || []; });
  }

  function stageComplete(stage) {
    return (stage.items || []).length > 0 && stage.items.every(isCorrect);
  }

  function stageUnlocked(stageIndex) {
    return stageIndex === 0 || content.stages.slice(0, stageIndex).every(stageComplete);
  }

  function renderCells(item) {
    const answer = (item.answer || (item.acceptedAnswers || [])[0] || '').toString();
    const length = Math.max(1, Array.from(normalizeAnswer(answer)).length);
    return '<div class="answer-cells" aria-hidden="true">' + Array.from({ length: length }).map(function () {
      return '<span class="answer-cell"></span>';
    }).join('') + '</div>';
  }

  function renderCrosswordGrid(stage) {
    if (stage.type !== 'crossword' || !stage.gridRows || !stage.gridCols) return '';

    const occupied = new Map();
    const starts = new Map();
    (stage.items || []).forEach(function (item) {
      if (item.gridRow === undefined || item.gridCol === undefined) return;
      const answer = normalizeAnswer(item.answer);
      for (let index = 0; index < answer.length; index += 1) {
        const row = item.gridRow + (item.gridDirection === 'down' ? index : 0);
        const col = item.gridCol + (item.gridDirection === 'across' ? index : 0);
        const key = row + ':' + col;
        const expected = answer[index];
        const existing = occupied.get(key);
        if (existing && existing !== expected) return;
        occupied.set(key, expected);
      }
      starts.set(item.gridRow + ':' + item.gridCol, item.number);
    });

    let html = '<div class="crossword-grid" role="grid" aria-label="Crossword grid" style="--grid-columns:' + stage.gridCols + '">';
    for (let row = 0; row < stage.gridRows; row += 1) {
      for (let col = 0; col < stage.gridCols; col += 1) {
        const key = row + ':' + col;
        const letter = occupied.get(key);
        if (!letter) {
          html += '<span class="crossword-cell is-block" role="gridcell"></span>';
          continue;
        }
        const solvedLetter = (stage.items || []).some(function (item) {
          if (!isCorrect(item) || item.gridRow === undefined || item.gridCol === undefined) return false;
          const answer = normalizeAnswer(item.answer);
          for (let index = 0; index < answer.length; index += 1) {
            const itemRow = item.gridRow + (item.gridDirection === 'down' ? index : 0);
            const itemCol = item.gridCol + (item.gridDirection === 'across' ? index : 0);
            if (itemRow === row && itemCol === col) return true;
          }
          return false;
        });
        const startNumber = starts.get(key);
        html += '<span class="crossword-cell' + (solvedLetter ? ' is-filled' : '') + '" role="gridcell">' +
          (startNumber ? '<span class="crossword-number">' + escapeHTML(startNumber) + '</span>' : '') +
          (solvedLetter ? '<span class="crossword-letter">' + escapeHTML(letter.toUpperCase()) + '</span>' : '') +
          '</span>';
      }
    }
    html += '</div>';
    return html;
  }

  function renderItem(item, stageType) {
    const correct = isCorrect(item);
    const value = state.answers[item.id] || '';
    const hint = item.hint;
    const hintOpen = Boolean(state.hints[item.id]);
    const inputId = 'answer-' + item.id;
    const feedbackId = 'feedback-' + item.id;
    const className = 'puzzle-card' + (correct ? ' is-correct' : '');
    const slot = stageType === 'crossword' ? renderCells(item) : '';

    return '<article class="' + className + '" data-item-id="' + escapeHTML(item.id) + '">' +
      '<div class="puzzle-card-heading"><span class="item-number">' + escapeHTML(item.number || '') + '</span>' +
      '<label for="' + escapeHTML(inputId) + '">' + escapeHTML(item.prompt || 'Puzzle prompt placeholder') + '</label></div>' +
      slot +
      '<div class="answer-row"><input id="' + escapeHTML(inputId) + '" class="answer-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-answer-input="' + escapeHTML(item.id) + '" value="' + escapeHTML(value) + '" aria-describedby="' + escapeHTML(feedbackId) + '" placeholder="Your answer"' + (correct ? ' aria-invalid="false"' : '') + '>' +
      '<span id="' + escapeHTML(feedbackId) + '" class="feedback" aria-live="polite">' + (correct ? 'Correct — answer saved.' : (value ? 'Not quite. Try again.' : '')) + '</span></div>' +
      (hint ? '<div class="hint-area"><button class="hint-button" type="button" data-hint-button="' + escapeHTML(item.id) + '" aria-expanded="' + hintOpen + '">' + (hintOpen ? 'Hide hint' : 'Show hint') + '</button><p class="hint-text" data-hint-text="' + escapeHTML(item.id) + '"' + (hintOpen ? '' : ' hidden') + '>' + escapeHTML(hint) + '</p></div>' : '') +
      '</article>';
  }

  function renderStage(stage, index) {
    const unlocked = stageUnlocked(index);
    const complete = stageComplete(stage);
    const status = complete ? 'Complete' : (unlocked ? 'Ready' : 'Locked');
    const stageId = 'stage-' + escapeHTML(stage.id);
    const grid = renderCrosswordGrid(stage);
    const items = (stage.items || []).map(function (item) { return renderItem(item, stage.type); }).join('');
    const reveal = stage.type === 'final' && complete
      ? '<div class="gift-reveal"><h3>' + escapeHTML(content.revealHeading || 'Your reveal') + '</h3><p>' + escapeHTML(content.giftReveal || 'Your gift reveal goes here.') + '</p></div>'
      : '';

    return '<section class="stage-card' + (unlocked ? '' : ' is-locked') + (complete ? ' is-complete' : '') + '" id="' + stageId + '" aria-labelledby="heading-' + escapeHTML(stage.id) + '">' +
      '<div class="stage-heading"><div><p class="eyebrow">Stage ' + (index + 1) + '</p><h2 id="heading-' + escapeHTML(stage.id) + '">' + escapeHTML(stage.title || 'Puzzle stage') + '</h2></div><span class="stage-status">' + status + '</span></div>' +
      (stage.description ? '<p class="stage-description">' + escapeHTML(stage.description) + '</p>' : '') +
      (!unlocked ? '<p class="lock-message">Complete the previous stage to unlock this one.</p>' : '') +
      grid +
      '<div class="puzzle-list">' + items + '</div>' + reveal +
      '</section>';
  }

  function render() {
    stagesRoot.innerHTML = content.stages.map(renderStage).join('');
    updateProgress();
  }

  function updateProgress() {
    const items = getAllItems();
    const solved = items.filter(isCorrect).length;
    const percent = items.length ? Math.round((solved / items.length) * 100) : 0;
    progressText.textContent = solved + ' of ' + items.length + ' answers solved';
    progressBar.setAttribute('aria-valuenow', String(percent));
    progressFill.style.width = percent + '%';
  }

  stagesRoot.addEventListener('input', function (event) {
    const input = event.target.closest('[data-answer-input]');
    if (!input) return;
    const itemId = input.getAttribute('data-answer-input');
    const before = content.stages.map(stageComplete).join(',');
    state.answers[itemId] = input.value;
    saveState();
    const item = getAllItems().find(function (entry) { return entry.id === itemId; });
    const feedback = document.getElementById('feedback-' + itemId);
    const correct = item && isCorrect(item);
    feedback.textContent = correct ? 'Correct — answer saved.' : (input.value ? 'Not quite. Try again.' : '');
    input.setAttribute('aria-invalid', correct || !input.value ? 'false' : 'true');
    const after = content.stages.map(stageComplete).join(',');
    if (before !== after) render();
    else {
      const card = input.closest('.puzzle-card');
      if (card) card.classList.toggle('is-correct', Boolean(correct));
      updateProgress();
    }
  });

  stagesRoot.addEventListener('click', function (event) {
    const button = event.target.closest('[data-hint-button]');
    if (!button) return;
    const itemId = button.getAttribute('data-hint-button');
    state.hints[itemId] = !state.hints[itemId];
    saveState();
    const text = stagesRoot.querySelector('[data-hint-text="' + CSS.escape(itemId) + '"]');
    if (text) text.hidden = !state.hints[itemId];
    button.setAttribute('aria-expanded', String(Boolean(state.hints[itemId])));
    button.textContent = state.hints[itemId] ? 'Hide hint' : 'Show hint';
  });

  document.getElementById('reset-progress').addEventListener('click', function () {
    if (!window.confirm('Reset all saved answers and hint states in this browser?')) return;
    state = { answers: {}, hints: {} };
    saveState();
    render();
  });

  if (!storageAvailable) {
    storageNotice.hidden = false;
    storageNotice.textContent = 'Browser storage is unavailable, so progress may not persist after closing the page.';
  }

  render();
}());
