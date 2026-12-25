(function () {
  'use strict';

  const content = window.PUZZLE_CONTENT;
  const storageKey = content && content.storageKey ? content.storageKey : 'christmas-puzzle-progress-v1';
  const stagesRoot = document.getElementById('stages');
  const storageNotice = document.getElementById('storage-notice');
  const crossword = content && Array.isArray(content.stages)
    ? content.stages.find(function (stage) { return stage.type === 'crossword'; })
    : null;
  let storageAvailable = true;
  let grid;
  let cellInputs;
  let activeEntryId = null;
  let state = loadState();

  if (!crossword) {
    stagesRoot.innerHTML = '<p class="notice">Crossword content could not be loaded. Check data/puzzles.js.</p>';
    return;
  }

  try {
    grid = buildGrid(crossword);
  } catch (error) {
    stagesRoot.innerHTML = '<p class="notice">The crossword layout is invalid. Check the entries and grid positions in data/puzzles.js.</p>';
    return;
  }

  cellInputs = new Map();
  document.title = 'Christmas Crossword';

  function loadState() {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (!saved) return { grid: {}, submitted: false, hints: {} };
      const parsed = JSON.parse(saved);
      let savedGrid = parsed && parsed.grid && typeof parsed.grid === 'object' ? parsed.grid : null;
      if (!savedGrid && parsed && parsed.answers && crossword) {
        savedGrid = migrateAnswers(parsed.answers);
      }
      return {
        grid: savedGrid || {},
        submitted: Boolean(parsed && parsed.submitted),
        hints: parsed && parsed.hints && typeof parsed.hints === 'object' ? parsed.hints : {}
      };
    } catch (error) {
      storageAvailable = false;
      return { grid: {}, submitted: false, hints: {} };
    }
  }

  function saveState() {
    if (!storageAvailable) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({
        grid: state.grid,
        submitted: state.submitted,
        hints: state.hints
      }));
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

  function cellKey(row, col) {
    return row + ':' + col;
  }

  function itemCells(item) {
    const answer = normalizeAnswer(item.answer).toUpperCase();
    return Array.from(answer).map(function (_letter, index) {
      return {
        row: item.gridRow + (item.gridDirection === 'down' ? index : 0),
        col: item.gridCol + (item.gridDirection === 'across' ? index : 0)
      };
    });
  }

  function buildGrid(stage) {
    if (!stage.gridRows || !stage.gridCols || !Array.isArray(stage.items)) {
      throw new Error('Missing grid dimensions or entries.');
    }

    const cells = new Map();
    stage.items.forEach(function (item) {
      if (item.gridDirection !== 'across' && item.gridDirection !== 'down') {
        throw new Error('Unknown entry direction.');
      }
      const answer = normalizeAnswer(item.answer).toUpperCase();
      itemCells(item).forEach(function (position, index) {
        if (position.row < 0 || position.row >= stage.gridRows || position.col < 0 || position.col >= stage.gridCols) {
          throw new Error('Entry extends beyond the grid.');
        }
        const key = cellKey(position.row, position.col);
        const cell = cells.get(key) || { row: position.row, col: position.col, letter: answer[index], number: null, entries: [] };
        if (cell.letter !== answer[index]) throw new Error('Crossing answers do not match.');
        cell.entries.push({ item: item, index: index });
        cells.set(key, cell);
      });
      const startCell = cells.get(cellKey(item.gridRow, item.gridCol));
      if (startCell.number && startCell.number !== item.number) {
        throw new Error('Two entries have different numbers at the same start square.');
      }
      startCell.number = item.number;
    });
    return cells;
  }

  function migrateAnswers(answers) {
    const migrated = {};
    crossword.items.forEach(function (item) {
      const answer = normalizeAnswer(item.answer).toUpperCase();
      const savedAnswer = normalizeAnswer(answers[item.id]).toUpperCase();
      if (answer !== savedAnswer) return;
      itemCells(item).forEach(function (position, index) {
        migrated[cellKey(position.row, position.col)] = answer[index];
      });
    });
    return migrated;
  }

  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }

  function entryLabel(item) {
    return item.number + ' ' + (item.gridDirection === 'across' ? 'Across' : 'Down');
  }

  function renderClue(item) {
    const hintOpen = Boolean(state.hints[item.id]);
    return '<li class="clue-entry" data-clue-entry="' + escapeHTML(item.id) + '">' +
      '<button class="clue-trigger" type="button" data-clue-item="' + escapeHTML(item.id) + '">' +
      '<span class="clue-number">' + escapeHTML(item.number) + '</span>' +
      '<span class="clue-copy"><span class="clue-direction-label">' + (item.gridDirection === 'across' ? 'Across' : 'Down') + '</span>' +
      escapeHTML(item.prompt || 'Clue placeholder') + '</span></button>' +
      (item.hint ? '<button class="hint-button" type="button" data-hint-button="' + escapeHTML(item.id) + '" aria-expanded="' + hintOpen + '">' +
        (hintOpen ? 'Hide hint' : 'Show hint') + '</button>' +
        '<p class="hint-text" data-hint-text="' + escapeHTML(item.id) + '"' + (hintOpen ? '' : ' hidden') + '>' + escapeHTML(item.hint) + '</p>' : '') +
      '</li>';
  }

  function renderClues(direction) {
    const entries = crossword.items.filter(function (item) { return item.gridDirection === direction; });
    return '<section class="clue-direction" aria-labelledby="clues-' + direction + '">' +
      '<h3 id="clues-' + direction + '">' + (direction === 'across' ? 'Across' : 'Down') + '</h3>' +
      '<ol class="clue-list">' + entries.map(renderClue).join('') + '</ol></section>';
  }

  function renderCell(cell) {
    if (!cell) return '<span class="crossword-block" aria-hidden="true"></span>';

    const key = cellKey(cell.row, cell.col);
    const value = state.grid[key] || '';
    const number = cell.number
      ? '<span class="crossword-number" aria-hidden="true">' + escapeHTML(cell.number) + '</span>'
      : '';
    const classes = ['crossword-input'];
    if (state.submitted) {
      const correct = cell.entries.every(function (entry) { return isCorrect(entry.item); });
      classes.push(correct ? 'is-correct' : 'is-incorrect');
    }
    const membership = cell.entries.map(function (entry) { return entry.item.id; }).join(' ');
    const label = cell.entries.map(function (entry) {
      return entryLabel(entry.item) + ', letter ' + (entry.index + 1);
    }).join(' and ');

    return '<label class="crossword-cell">' + number +
      '<input class="' + classes.join(' ') + '" type="text" inputmode="text" maxlength="1" autocomplete="off" autocapitalize="characters" spellcheck="false"' +
      ' aria-label="' + escapeHTML(label) + '"' +
      (state.submitted ? ' aria-invalid="' + String(!cell.entries.every(function (entry) { return isCorrect(entry.item); })) + '"' : '') +
      ' data-grid-input="' + key + '" data-row="' + cell.row + '" data-col="' + cell.col + '" data-entries="' + escapeHTML(membership) + '"' +
      ' value="' + escapeHTML(value) + '"></label>';
  }

  function renderCrosswordGrid() {
    let html = '<div class="crossword-grid" role="group" aria-label="Crossword grid" style="--grid-columns:' +
      crossword.gridCols + ';--grid-rows:' + crossword.gridRows + '">';
    for (let row = 0; row < crossword.gridRows; row += 1) {
      for (let col = 0; col < crossword.gridCols; col += 1) {
        html += renderCell(grid.get(cellKey(row, col)));
      }
    }
    html += '</div>';
    return html;
  }

  function renderStage() {
    const html = '<section class="crossword-stage" aria-labelledby="crossword-heading">' +
      '<h2 id="crossword-heading" class="visually-hidden">Crossword puzzle</h2>' +
      '<div class="crossword-mobile-tabs" role="tablist" aria-label="Crossword sections">' +
      '<button class="crossword-view-tab is-selected" type="button" role="tab" aria-selected="true" data-crossword-view="board">Crossword</button>' +
      '<button class="crossword-view-tab" type="button" role="tab" aria-selected="false" data-crossword-view="clues">Clues</button>' +
      '</div>' +
      '<div class="crossword-layout">' +
      '<div class="crossword-board-panel" role="tabpanel" aria-label="Crossword board">' + renderCrosswordGrid() + '</div>' +
      '<div class="clue-panel" role="tabpanel" aria-label="Crossword clues">' +
      renderClues('across') + renderClues('down') +
      '</div></div>' +
      '<div class="crossword-submit-area">' +
      '<button id="submit-crossword" class="submit-button" type="button"' + (allCellsFilled() ? '' : ' hidden') + '>Submit answers</button>' +
      '<p id="crossword-feedback" class="crossword-feedback" role="status" aria-live="polite"></p>' +
      '</div></section>';
    stagesRoot.innerHTML = html;
    cellInputs = new Map();
    stagesRoot.querySelectorAll('[data-grid-input]').forEach(function (input) {
      cellInputs.set(input.getAttribute('data-grid-input'), input);
    });
    setMobileView('board');
    updateResult();
  }

  function isCorrect(item) {
    const entered = itemCells(item).map(function (position) {
      return state.grid[cellKey(position.row, position.col)] || '';
    }).join('');
    return normalizeAnswer(entered) === normalizeAnswer(item.answer);
  }

  function allCellsFilled() {
    return Array.from(grid.keys()).every(function (key) {
      return normalizeAnswer(state.grid[key]).length === 1;
    });
  }

  function updateSubmitAvailability() {
    const button = document.getElementById('submit-crossword');
    if (button) button.hidden = !allCellsFilled();
  }

  function updateResult() {
    const feedback = document.getElementById('crossword-feedback');
    if (!feedback) return;

    crossword.items.forEach(function (item) {
      const clue = stagesRoot.querySelector('[data-clue-entry="' + CSS.escape(item.id) + '"]');
      if (clue) {
        clue.classList.toggle('is-correct', state.submitted && isCorrect(item));
        clue.classList.toggle('is-incorrect', state.submitted && !isCorrect(item));
      }
    });
    cellInputs.forEach(function (input, key) {
      input.classList.remove('is-correct', 'is-incorrect');
      input.removeAttribute('aria-invalid');
      if (!state.submitted) return;
      const cell = grid.get(key);
      const correct = cell.entries.every(function (entry) { return isCorrect(entry.item); });
      input.classList.add(correct ? 'is-correct' : 'is-incorrect');
      input.setAttribute('aria-invalid', String(!correct));
    });

    if (!state.submitted) {
      feedback.textContent = '';
      return;
    }
    const complete = crossword.items.every(isCorrect);
    feedback.textContent = complete
      ? 'Every answer is correct. Crossword complete!'
      : 'Some answers are incorrect. Correct entries are green; incorrect entries are red.';
    feedback.classList.toggle('is-complete', complete);
    feedback.classList.toggle('has-errors', !complete);
  }

  function setActiveEntry(itemId) {
    activeEntryId = itemId;
    stagesRoot.querySelectorAll('[data-clue-entry]').forEach(function (clue) {
      clue.classList.toggle('is-active', clue.getAttribute('data-clue-entry') === itemId);
    });
    cellInputs.forEach(function (input, key) {
      const cell = grid.get(key);
      input.classList.toggle('is-active', cell.entries.some(function (entry) { return entry.item.id === itemId; }));
    });
  }

  function setMobileView(view) {
    const layout = stagesRoot.querySelector('.crossword-layout');
    if (!layout) return;
    layout.classList.toggle('show-clues', view === 'clues');
    stagesRoot.querySelectorAll('[data-crossword-view]').forEach(function (button) {
      const selected = button.getAttribute('data-crossword-view') === view;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
  }

  function focusWithoutScroll(input) {
    if (input) input.focus({ preventScroll: true });
  }

  function focusEntry(item) {
    setActiveEntry(item.id);
    setMobileView('board');
    const start = cellInputs.get(cellKey(item.gridRow, item.gridCol));
    focusWithoutScroll(start);
  }

  function focusNextCell(item, row, col) {
    const cells = itemCells(item);
    const currentIndex = cells.findIndex(function (position) { return position.row === row && position.col === col; });
    const next = currentIndex >= 0 ? cells[currentIndex + 1] : null;
    if (next) {
      const nextInput = cellInputs.get(cellKey(next.row, next.col));
      focusWithoutScroll(nextInput);
    }
  }

  function clearSubmission() {
    if (!state.submitted) return;
    state.submitted = false;
    const feedback = document.getElementById('crossword-feedback');
    if (feedback) feedback.classList.remove('is-complete', 'has-errors');
    updateResult();
  }

  function showSuccessModal() {
    if (document.querySelector('.success-modal')) return;
    const modal = document.createElement('div');
    modal.className = 'success-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'crossword-success-title');
    modal.innerHTML =
      '<div class="success-modal-backdrop"></div>' +
      '<div class="success-modal-card">' +
      '<div class="success-check" aria-hidden="true">✓</div>' +
      '<h2 id="crossword-success-title">Crossword complete!</h2>' +
      '<p>Every answer is correct.</p>' +
      '<a class="begin-link" href="./stage2-instructions.html">Continue to Stage 2</a>' +
      '</div>';
    document.body.appendChild(modal);
    modal.querySelector('.begin-link').focus();
  }

  stagesRoot.addEventListener('focusin', function (event) {
    const input = event.target.closest('[data-grid-input]');
    if (!input) return;
    const cell = grid.get(input.getAttribute('data-grid-input'));
    const activeIsHere = cell.entries.some(function (entry) { return entry.item.id === activeEntryId; });
    if (!activeIsHere && cell.entries.length) setActiveEntry(cell.entries[0].item.id);
  });

  stagesRoot.addEventListener('keydown', function (event) {
    const input = event.target.closest('[data-grid-input]');
    if (!input) return;
    const row = Number(input.getAttribute('data-row'));
    const col = Number(input.getAttribute('data-col'));
    const directions = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1]
    };
    if (directions[event.key]) {
      const delta = directions[event.key];
      const next = cellInputs.get(cellKey(row + delta[0], col + delta[1]));
      if (next) {
        event.preventDefault();
        focusWithoutScroll(next);
      }
      return;
    }
    if (event.key === 'Backspace' && !input.value && activeEntryId) {
      const item = crossword.items.find(function (entry) { return entry.id === activeEntryId; });
      if (!item) return;
      const cells = itemCells(item);
      const index = cells.findIndex(function (position) { return position.row === row && position.col === col; });
      if (index > 0) {
        event.preventDefault();
        const previous = cells[index - 1];
        const previousInput = cellInputs.get(cellKey(previous.row, previous.col));
        focusWithoutScroll(previousInput);
      }
    }
  });

  stagesRoot.addEventListener('input', function (event) {
    const input = event.target.closest('[data-grid-input]');
    if (!input) return;
    const key = input.getAttribute('data-grid-input');
    const value = Array.from(normalizeAnswer(input.value).toUpperCase()).slice(-1).join('');
    input.value = value;
    if (value) state.grid[key] = value;
    else delete state.grid[key];
    clearSubmission();
    saveState();
    updateSubmitAvailability();
    if (value && activeEntryId) {
      const activeItem = crossword.items.find(function (item) { return item.id === activeEntryId; });
      if (activeItem) {
        focusNextCell(
          activeItem,
          Number(input.getAttribute('data-row')),
          Number(input.getAttribute('data-col'))
        );
      }
    }
  });

  stagesRoot.addEventListener('click', function (event) {
    const viewButton = event.target.closest('[data-crossword-view]');
    if (viewButton) {
      setMobileView(viewButton.getAttribute('data-crossword-view'));
      return;
    }

    const submit = event.target.closest('#submit-crossword');
    if (submit) {
      if (!allCellsFilled()) return;
      state.submitted = true;
      saveState();
      updateResult();
      if (crossword.items.every(isCorrect)) {
        showSuccessModal();
      }
      return;
    }

    const clueButton = event.target.closest('[data-clue-item]');
    if (clueButton) {
      const item = crossword.items.find(function (entry) {
        return entry.id === clueButton.getAttribute('data-clue-item');
      });
      if (item) focusEntry(item);
      return;
    }

    const hintButton = event.target.closest('[data-hint-button]');
    if (hintButton) {
      const itemId = hintButton.getAttribute('data-hint-button');
      state.hints[itemId] = !state.hints[itemId];
      saveState();
      const text = stagesRoot.querySelector('[data-hint-text="' + CSS.escape(itemId) + '"]');
      if (text) text.hidden = !state.hints[itemId];
      hintButton.setAttribute('aria-expanded', String(Boolean(state.hints[itemId])));
      hintButton.textContent = state.hints[itemId] ? 'Hide hint' : 'Show hint';
    }
  });

  if (!storageAvailable) {
    storageNotice.hidden = false;
    storageNotice.textContent = 'Browser storage is unavailable, so progress may not persist after closing the page.';
  }

  renderStage();
  updateSubmitAvailability();
}());
