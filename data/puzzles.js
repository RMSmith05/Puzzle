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
      description: 'Answer each question.',
      items: [
        { id: 'trivia-01', number: 1, prompt: 'Famously EMINEM’s hometown, this 8 mile road can be found in which US city?', answer: 'Detroit', blankText: 'EMINEM', acceptedAnswers: ['Detroit'] },
        { id: 'trivia-02', number: 2, prompt: 'The lead actor in the emotionally filled drama about a WEST VIRGINIA college football team’s rebuild following a devastating plane crash.', answer: 'Matthew McConaughey', blankText: 'WEST VIRGINIA', acceptedAnswers: ['Matthew McConaughey'] },
        { id: 'trivia-03', number: 3, prompt: 'The 2000 St. Louis Rams, led by that year’s MVP, took down this “MUSIC CITY Miracle” NFL team in Super Bowl XXXIV, the game which famously ended “1 yard short”', answer: 'Tennessee Titans', blankText: 'MVP', acceptedAnswers: ['Tennessee Titans', 'Titans'] },
        { id: 'trivia-04', number: 4, prompt: 'What vehicle does the popular DALMATIAN on the TV show Paw Patrol operate?', answer: 'Fire truck', blankText: 'DALMATIAN', acceptedAnswers: ['Fire truck', 'Firetruck'] },
        { id: 'trivia-05', number: 5, prompt: 'Well known LAWYER and justice Thoroughgood, or Thurgood, most famously led the legal defense on this 1954 Supreme Court case.', answer: 'Brown v Board of Education', blankText: 'LAWYER', acceptedAnswers: ['Brown v Board of Education', 'Brown vs Board of Education', 'Brown v. Board of Education'] },
        { id: 'trivia-06', number: 6, prompt: 'What was the primary occupation of Jason Segel’s character in HOW I MET YOUR MOTHER?', answer: 'Lawyer/Judge', blankText: 'HOW I MET YOUR MOTHER', acceptedAnswers: ['Lawyer', 'Judge', 'Lawyer/Judge', 'Lawyer Judge'] }
      ]
    },
    {
      id: 'final',
      type: 'final',
      title: 'Final reveal',
      description: 'Solve the final riddle.',
      items: [
        { id: 'final-answer', number: 1, prompt: 'The object of this riddle can be found in the subject of the questions', answer: 'Marshall', acceptedAnswers: ['Marshall'] }
      ]
    }
  ]
};
