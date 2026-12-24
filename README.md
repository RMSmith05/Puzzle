# Christmas Puzzle Journey

A small static HTML, CSS, and vanilla JavaScript experience intended for GitHub Pages. No build step, dependencies, accounts, or backend are required.

## Preview locally

Open `index.html` in a modern browser for the Christmas gift title page. Select **Get Started** to read `intro.html`, then select **Continue to Stage 1** for the instructions and **Begin** to open `puzzles.html`. The site uses relative paths (`./css/...`, `./js/...`, `./data/...`) so it works from a GitHub Pages project-repository URL as well as a root-domain URL. The gift title page uses a photo hosted by Unsplash.

## Edit the puzzle content

All prompts, answers, hints, stage titles, and the final reveal are in [`data/puzzles.js`](data/puzzles.js). The application behavior is in `js/app.js`; visual styles are in `css/styles.css`.

Each puzzle item uses this shape:

```js
{ id: 'unique-id', number: 1, prompt: 'Your prompt', answer: 'Your answer', acceptedAnswers: ['Optional alternative'], hint: 'Optional single hint' }
```

- Give every item a unique, stable `id`.
- `answer` is the primary accepted answer. `acceptedAnswers` is optional and can contain accepted variants.
- Use one `hint` string per item, or omit `hint` to have no hint button.
- Matching ignores case, punctuation, spaces, and accents.
- Crossword entries use `gridRow`, `gridCol`, and `gridDirection` to place answers in the visual grid. Row and column values are zero-based. Players enter letters in the grid, select a clue to focus its first square, and submit after filling every square.
- Optional crossword audio embeds are configured in that stage's `audioClues` array in `data/puzzles.js`. Set each clue's `id`, `title`, `description`, `provider: 'youtube'`, `videoId`, `startSeconds`, and `endSeconds`; the privacy-enhanced player stays inline and scales to the available width. YouTube playback needs a user click, and viewers may still seek outside the configured excerpt.
- Edit `giftReveal` and `revealHeading` for the final gift message.
- The crossword currently contains 14 configured entries. Later stages still contain placeholder data until their content is supplied.

Changing a puzzle's `id` or `storageKey` starts a fresh local progress record. Progress is saved under `christmas-puzzle-progress-v1` in this site's browser storage.

## Progress and privacy

Grid letters, submission status, and hint visibility are stored in the browser's `localStorage` on the current device and browser. They do not sync across devices. Answers are included in the static JavaScript content and can be inspected by anyone with access to the site, so this is not intended for secret or secure answer validation.

The current puzzle page displays only the crossword. Answers and hint visibility are saved locally; clues can be selected to focus their first square, and a submit button appears after every grid square has a letter. A submitted crossword outlines correct entries green and incorrect entries red.

## Publish with GitHub Pages

GitHub Pages serves the `main` branch root at [https://rmsmith05.github.io/Puzzle/](https://rmsmith05.github.io/Puzzle/).
