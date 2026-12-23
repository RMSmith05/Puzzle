# Christmas Puzzle Journey

A small static HTML, CSS, and vanilla JavaScript experience intended for GitHub Pages. No build step, dependencies, accounts, or backend are required.

## Preview locally

Open `index.html` in a modern browser for the Christmas intro page. Select **Begin** to open `puzzles.html`, or open that file directly. The site uses relative paths (`./css/...`, `./js/...`, `./data/...`) so it works from a GitHub Pages project-repository URL as well as a root-domain URL. The intro uses a photo hosted by Unsplash.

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
- Crossword entries use `gridRow`, `gridCol`, and `gridDirection` to place answers in the visual grid. Row and column values are zero-based.
- Edit `giftReveal` and `revealHeading` for the final gift message.
- The crossword currently contains 14 configured entries. Later stages still contain placeholder data until their content is supplied.

Changing a puzzle's `id` or `storageKey` starts a fresh local progress record. To clear saved progress manually, use **Reset saved progress** on the page.

## Progress and privacy

Answers and hint visibility are stored in the browser's `localStorage` on the current device and browser. They do not sync across devices. Answers are included in the static JavaScript content and can be inspected by anyone with access to the site, so this is not intended for secret or secure answer validation.

Stages unlock in order when every answer in the preceding stage is correct. Hints do not affect completion. The final gift message appears after the final answer is correct.

## Publish with GitHub Pages

In the repository's GitHub settings, open **Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save. GitHub will show the published URL in the Pages settings when deployment is ready. This repository did not have Pages enabled when the starter framework was added.
