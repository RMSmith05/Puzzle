window.PUZZLE_CONTENT = {
  // Edit this file to add your puzzle content. Keep IDs unique and stable so saved answers remain associated.
  storageKey: 'christmas-puzzle-progress-v1',
  title: 'A Christmas Puzzle Journey',
  intro: 'Solve each stage to continue. Your progress is saved in this browser.',
  revealHeading: 'Your gift reveal',
  giftReveal: 'Your gift reveal goes here.',
  stages: [
    {
      id: 'crossword',
      type: 'crossword',
      title: 'Crossword',
      description: 'Fill in the crossword answers. Correct entries will appear in the grid.',
      gridRows: 18,
      gridCols: 16,
      audioClues: [
        {
          id: 'country-roads-clue',
          title: 'Audio Clue',
          description: 'Listen to the following recording to solve this clue.',
          src: 'https://embed.music.apple.com/us/album/take-me-home-country-roads-original-version/1617388064?i=1617388079&itscg=30200&itsct=music_box_player&ls=1&app=music&mttnsubad=1617388079&theme=auto'
        }
      ],
      items: [
        { id: 'crossword-01', number: 1, prompt: 'Famous actor, John ______, famously known as Uncle Buck, in this movie about an irresponsible uncle stepping in to babysit his niece and nephew', answer: 'CANDY', gridRow: 2, gridCol: 3, gridDirection: 'down' },
        { id: 'crossword-02', number: 2, prompt: 'Mauna Kea, Everest, and Kangchenjunga are some of the tallest ___________ in the world', answer: 'MOUNTAINS', gridRow: 17, gridCol: 7, gridDirection: 'across' },
        { id: 'crossword-03', number: 3, prompt: 'Traveling east on I-70 from Pickerington will lead you to this city in the Mountain State', answer: 'WHEELING', gridRow: 2, gridCol: 13, gridDirection: 'down' },
        { id: 'crossword-04', number: 4, prompt: 'Mascot for Vanderbilt University', answer: 'COMMODORES', gridRow: 8, gridCol: 3, gridDirection: 'down' },
        { id: 'crossword-05', number: 5, prompt: 'Official term for the “bad guy” of a story', answer: 'ANTAGONIST', gridRow: 8, gridCol: 11, gridDirection: 'down' },
        { id: 'crossword-06', number: 6, prompt: 'Name of a sub shop chain', answer: 'FIREHOUSE', hint: 'Parker’s dad worked in one of these for 20 years', gridRow: 13, gridCol: 6, gridDirection: 'across' },
        { id: 'crossword-07', number: 7, prompt: '“I’m Mr. Green Christmas, I’m Mr. Sun, I’m Mr. Heat Blister, I’m Mr. _________ ___ ___”', answer: 'Hundred and One', hint: '“They call me Heat Miser, whatever I touch, starts to melt in my clutch, I’m too much!”', gridRow: 4, gridCol: 1, gridDirection: 'across' },
        { id: 'crossword-08', number: 8, prompt: 'Courtroom exclamation', answer: 'OBJECTION', gridRow: 9, gridCol: 3, gridDirection: 'across' },
        { id: 'crossword-09', number: 9, prompt: 'A formal request to a higher authority', answer: 'APPEAL', hint: 'What a banana is covered in', gridRow: 1, gridCol: 6, gridDirection: 'down' },
        { id: 'crossword-10', number: 10, prompt: 'Batman’s sidekick', answer: 'ROBIN', gridRow: 0, gridCol: 9, gridDirection: 'down' },
        { id: 'crossword-11', number: 11, prompt: '“You’ll shoot your eye out!” — A Christmas _______', answer: 'STORY', gridRow: 2, gridCol: 11, gridDirection: 'down' },
        { id: 'crossword-12', number: 12, prompt: 'A formal court session before a judge or to resolve specific legal or factual questions', answer: 'HEARING', gridRow: 15, gridCol: 0, gridDirection: 'across' },
        { id: 'crossword-13', number: 13, prompt: 'A person who creates art or practices the arts using conscious skill and creative imagination', answer: 'ARTIST', gridRow: 4, gridCol: 8, gridDirection: 'down' },
        { id: 'crossword-14', number: 14, prompt: 'Famous street in NY, nicknamed “The Great White Way”', answer: 'BROADWAY', gridRow: 0, gridCol: 8, gridDirection: 'across' }
      ]
    },
    {
      id: 'anagrams',
      type: 'anagrams',
      title: 'Anagrams',
      description: 'Replace each placeholder with an anagram prompt and its answer.',
      items: [
        { id: 'anagram-01', number: 1, prompt: 'Placeholder anagram 01 — replace with your prompt.', answer: 'ANAGRAM01', hint: 'Placeholder hint 01 — replace with your hint.' },
        { id: 'anagram-02', number: 2, prompt: 'Placeholder anagram 02 — replace with your prompt.', answer: 'ANAGRAM02', hint: 'Placeholder hint 02 — replace with your hint.' },
        { id: 'anagram-03', number: 3, prompt: 'Placeholder anagram 03 — replace with your prompt.', answer: 'ANAGRAM03', hint: 'Placeholder hint 03 — replace with your hint.' },
        { id: 'anagram-04', number: 4, prompt: 'Placeholder anagram 04 — replace with your prompt.', answer: 'ANAGRAM04', hint: 'Placeholder hint 04 — replace with your hint.' },
        { id: 'anagram-05', number: 5, prompt: 'Placeholder anagram 05 — replace with your prompt.', answer: 'ANAGRAM05', hint: 'Placeholder hint 05 — replace with your hint.' },
        { id: 'anagram-06', number: 6, prompt: 'Placeholder anagram 06 — replace with your prompt.', answer: 'ANAGRAM06', hint: 'Placeholder hint 06 — replace with your hint.' },
        { id: 'anagram-07', number: 7, prompt: 'Placeholder anagram 07 — replace with your prompt.', answer: 'ANAGRAM07', hint: 'Placeholder hint 07 — replace with your hint.' },
        { id: 'anagram-08', number: 8, prompt: 'Placeholder anagram 08 — replace with your prompt.', answer: 'ANAGRAM08', hint: 'Placeholder hint 08 — replace with your hint.' },
        { id: 'anagram-09', number: 9, prompt: 'Placeholder anagram 09 — replace with your prompt.', answer: 'ANAGRAM09', hint: 'Placeholder hint 09 — replace with your hint.' },
        { id: 'anagram-10', number: 10, prompt: 'Placeholder anagram 10 — replace with your prompt.', answer: 'ANAGRAM10', hint: 'Placeholder hint 10 — replace with your hint.' }
      ]
    },
    {
      id: 'trivia',
      type: 'trivia',
      title: 'Questions',
      description: 'Replace each placeholder with your question and answer.',
      items: [
        { id: 'trivia-01', number: 1, prompt: 'Placeholder question 01 — replace with your question.', answer: 'ANSWER01', hint: 'Placeholder hint 01 — replace with your hint.' },
        { id: 'trivia-02', number: 2, prompt: 'Placeholder question 02 — replace with your question.', answer: 'ANSWER02', hint: 'Placeholder hint 02 — replace with your hint.' },
        { id: 'trivia-03', number: 3, prompt: 'Placeholder question 03 — replace with your question.', answer: 'ANSWER03', hint: 'Placeholder hint 03 — replace with your hint.' },
        { id: 'trivia-04', number: 4, prompt: 'Placeholder question 04 — replace with your question.', answer: 'ANSWER04', hint: 'Placeholder hint 04 — replace with your hint.' },
        { id: 'trivia-05', number: 5, prompt: 'Placeholder question 05 — replace with your question.', answer: 'ANSWER05', hint: 'Placeholder hint 05 — replace with your hint.' },
        { id: 'trivia-06', number: 6, prompt: 'Placeholder question 06 — replace with your question.', answer: 'ANSWER06', hint: 'Placeholder hint 06 — replace with your hint.' },
        { id: 'trivia-07', number: 7, prompt: 'Placeholder question 07 — replace with your question.', answer: 'ANSWER07', hint: 'Placeholder hint 07 — replace with your hint.' },
        { id: 'trivia-08', number: 8, prompt: 'Placeholder question 08 — replace with your question.', answer: 'ANSWER08', hint: 'Placeholder hint 08 — replace with your hint.' }
      ]
    },
    {
      id: 'final',
      type: 'final',
      title: 'Final reveal',
      description: 'Replace this placeholder with your connecting clue or riddle.',
      items: [
        { id: 'final-answer', number: 1, prompt: 'Placeholder final clue — replace with your clue.', answer: 'FINAL', hint: 'Placeholder hint — replace with your hint.' }
      ]
    }
  ]
};
